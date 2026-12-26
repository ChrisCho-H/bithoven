#![cfg(not(target_family = "wasm"))]
//! Spends every path of every contract in `example/` under Bitcoin Core's
//! consensus code (`libbitcoinconsensus`): legacy, SegWit and taproot.
//!
//! `example/examples.json` lists the spends: the witness items, who signs and
//! which timelock applies. For each one this test builds the transaction it
//! describes and requires Bitcoin Core to accept it. It then breaks the spend in
//! the ways the contract should stop, and requires Bitcoin Core to reject every
//! one:
//!
//! * one block (or one second) before the timelock opens,
//! * each signature left out, or made by a stranger's key,
//! * each secret replaced with a wrong one,
//! * each branch flag flipped.
//!
//! The docs are built from the same file, so the witnesses they show have run.
//! Keys and secrets come from their names (`demo_key`, `demo_secret`), so anyone
//! can repeat the spends.
//!
//! ```text
//! cargo test --test example_spends
//! ```

use std::collections::BTreeSet;
use std::fs;
use std::path::PathBuf;

use bitcoin::absolute::LockTime;
use bitcoin::consensus::serialize;
use bitcoin::hashes::{sha256, Hash};
use bitcoin::key::{Keypair, UntweakedPublicKey};
use bitcoin::script::{Builder, PushBytesBuf};
use bitcoin::secp256k1::{Message, Secp256k1, SecretKey};
use bitcoin::sighash::{EcdsaSighashType, Prevouts, SighashCache, TapSighashType};
use bitcoin::taproot::{LeafVersion, TapLeafHash, TaprootBuilder};
use bitcoin::{
    transaction, Amount, OutPoint, ScriptBuf, Sequence, Transaction, TxIn, TxOut, Txid, Witness,
};
use regex::Regex;
use serde::Deserialize;

/// Value of the output being spent.
const DEPOSIT: Amount = Amount::from_sat(100_000);

/// The BIP-341 point with no known private key. As the internal key of a taproot
/// output it leaves the script as the only way to spend.
const NO_KEY: &str = "50929b74c1a04954b78b4b6035e97a5e078a5a0f28ec96d547bfee9ace803ac0";

#[derive(Deserialize)]
struct Index {
    examples: Vec<Example>,
}

#[derive(Deserialize)]
struct Example {
    id: String,
    spends: Vec<Spend>,
}

#[derive(Deserialize)]
struct Spend {
    /// Which declaration in the contract this spend uses, counted from 1.
    path: usize,
    name: String,
    /// Blocks since the deposit confirmed, for `older`.
    older: Option<u16>,
    /// Block height or Unix time, for `after`.
    after: Option<u32>,
    /// `variable = value`, first declared item (top of the stack) first.
    witness: Vec<String>,
}

#[derive(Clone)]
enum Item {
    True,
    Empty,
    Signature(String),
    Secret(String),
    WrongSecret,
}

fn parse_item(text: &str) -> Item {
    let (_, value) = text
        .split_once(" = ")
        .unwrap_or_else(|| panic!("witness item {text:?} is not `variable = value`"));
    let argument = |prefix: &str| {
        value
            .strip_prefix(prefix)?
            .strip_suffix(')')
            .map(str::to_string)
    };
    match value {
        "true" => Item::True,
        // `false` is an empty item in Bitcoin Script.
        "false" | "empty" => Item::Empty,
        _ => argument("signature(")
            .map(Item::Signature)
            .or_else(|| argument("secret(").map(Item::Secret))
            .unwrap_or_else(|| panic!("unknown witness value {value:?}")),
    }
}

/// SHA-256 of `bithoven demo key: <name>`, used as a private key.
fn demo_key(name: &str) -> SecretKey {
    let digest = sha256::Hash::hash(format!("bithoven demo key: {name}").as_bytes());
    SecretKey::from_slice(digest.as_byte_array()).unwrap()
}

/// SHA-256 of `bithoven demo secret: <name>`, used as a 32-byte secret.
fn demo_secret(name: &str) -> Vec<u8> {
    let digest = sha256::Hash::hash(format!("bithoven demo secret: {name}").as_bytes());
    digest.as_byte_array().to_vec()
}

fn example_dir() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("example")
}

fn load_index() -> Vec<Example> {
    let json = fs::read_to_string(example_dir().join("examples.json")).unwrap();
    serde_json::from_str::<Index>(&json).unwrap().examples
}

fn load_source(id: &str) -> String {
    fs::read_to_string(example_dir().join(format!("{id}.bithoven"))).unwrap()
}

/// The first capture of `pattern` in every match, comments removed first.
fn captures(source: &str, pattern: &str) -> Vec<String> {
    let comments = Regex::new(r"(?s)/\*.*?\*/|//[^\n]*").unwrap();
    let code = comments.replace_all(source, "").into_owned();
    let found = Regex::new(pattern).unwrap();
    found
        .captures_iter(&code)
        .map(|c| c[1].to_string())
        .collect()
}

fn target_of(source: &str) -> String {
    captures(source, r"pragma\s+bithoven\s+target\s+(\w+)\s*;").remove(0)
}

fn number_of_paths(source: &str) -> usize {
    captures(source, r"\(\s*(\w+)\s*:\s*(?:bool|number|string|signature)").len()
}

/// Builds the spend and asks Bitcoin Core whether it is valid.
fn is_accepted(
    target: &str,
    script: &ScriptBuf,
    items: &[Item],
    older: Option<u16>,
    after: Option<u32>,
) -> bool {
    let secp = Secp256k1::new();
    let internal: UntweakedPublicKey = NO_KEY.parse().unwrap();
    let taproot = TaprootBuilder::new()
        .add_leaf(0, script.clone())
        .unwrap()
        .finalize(&secp, internal)
        .unwrap();
    let deposit = TxOut {
        value: DEPOSIT,
        script_pubkey: match target {
            "legacy" => script.to_p2sh(),
            "segwit" => script.to_p2wsh(),
            "taproot" => ScriptBuf::new_p2tr_tweaked(taproot.output_key()),
            other => panic!("unknown target {other}"),
        },
    };

    let mut tx = Transaction {
        version: transaction::Version::TWO,
        // `after` is checked against nLockTime, `older` against nSequence.
        lock_time: LockTime::from_consensus(after.unwrap_or(0)),
        input: vec![TxIn {
            previous_output: OutPoint::new(Txid::all_zeros(), 0),
            script_sig: ScriptBuf::new(),
            sequence: match older {
                Some(blocks) => Sequence::from_height(blocks),
                None => Sequence::ENABLE_LOCKTIME_NO_RBF,
            },
            witness: Witness::new(),
        }],
        output: vec![TxOut {
            value: DEPOSIT - Amount::from_sat(1_000),
            script_pubkey: deposit.script_pubkey.clone(),
        }],
    };

    let sign = |name: &str| -> Vec<u8> {
        let key = demo_key(name);
        let mut cache = SighashCache::new(&tx);
        let ecdsa = |digest: [u8; 32]| {
            let signature = secp.sign_ecdsa(&Message::from_digest(digest), &key);
            let mut bytes = signature.serialize_der().to_vec();
            bytes.push(EcdsaSighashType::All as u8);
            bytes
        };
        match target {
            "legacy" => {
                let kind = EcdsaSighashType::All.to_u32();
                let hash = cache.legacy_signature_hash(0, script, kind).unwrap();
                ecdsa(hash.to_byte_array())
            }
            "segwit" => {
                let hash = cache
                    .p2wsh_signature_hash(0, script, DEPOSIT, EcdsaSighashType::All)
                    .unwrap();
                ecdsa(hash.to_byte_array())
            }
            _ => {
                let leaf = TapLeafHash::from_script(script, LeafVersion::TapScript);
                let hash = cache
                    .taproot_script_spend_signature_hash(
                        0,
                        &Prevouts::All(&[&deposit]),
                        leaf,
                        TapSighashType::Default,
                    )
                    .unwrap();
                let pair = Keypair::from_secret_key(&secp, &key);
                let message = Message::from_digest(hash.to_byte_array());
                let signature = secp.sign_schnorr_no_aux_rand(&message, &pair);
                signature.serialize().to_vec()
            }
        }
    };

    // The first declared item is the top of the stack, so it is written last.
    let stack: Vec<Vec<u8>> = items
        .iter()
        .rev()
        .map(|item| match item {
            Item::True => vec![1],
            Item::Empty => vec![],
            Item::Signature(name) => sign(name),
            Item::Secret(name) => demo_secret(name),
            Item::WrongSecret => vec![0; 32],
        })
        .collect();

    if target == "legacy" {
        let mut script_sig = Builder::new();
        for item in stack.into_iter().chain([script.to_bytes()]) {
            script_sig = script_sig.push_slice(PushBytesBuf::try_from(item).unwrap());
        }
        tx.input[0].script_sig = script_sig.into_script();
    } else {
        let mut witness = Witness::from_slice(&stack);
        witness.push(script.as_bytes());
        if target == "taproot" {
            let leaf = (script.clone(), LeafVersion::TapScript);
            witness.push(taproot.control_block(&leaf).unwrap().serialize());
        }
        tx.input[0].witness = witness;
    }

    let spent = bitcoinconsensus::Utxo {
        script_pubkey: deposit.script_pubkey.as_bytes().as_ptr(),
        script_pubkey_len: deposit.script_pubkey.len() as u32,
        value: DEPOSIT.to_sat() as i64,
    };
    bitcoinconsensus::verify(
        deposit.script_pubkey.as_bytes(),
        DEPOSIT.to_sat(),
        &serialize(&tx),
        Some(&[spent]),
        0,
    )
    .is_ok()
}

/// Runs `check` on every listed spend, with the contract already compiled.
fn for_each_spend(check: impl Fn(&str, &str, &ScriptBuf, &Spend, &[Item])) {
    for example in load_index() {
        let source = load_source(&example.id);
        let target = target_of(&source);
        let output = bithoven::compile_program(source)
            .unwrap_or_else(|e| panic!("{} does not compile: {e}", example.id));
        let script = ScriptBuf::from_bytes(output.bytes());
        for spend in &example.spends {
            let items: Vec<Item> = spend.witness.iter().map(|i| parse_item(i)).collect();
            let label = format!("{}, {:?}", example.id, spend.name);
            check(&label, &target, &script, spend, &items);
        }
    }
}

#[test]
fn every_contract_and_every_path_is_listed() {
    let listed: BTreeSet<String> = load_index().into_iter().map(|e| e.id).collect();
    let on_disk: BTreeSet<String> = fs::read_dir(example_dir())
        .unwrap()
        .filter_map(|entry| {
            let name = entry.unwrap().file_name().into_string().unwrap();
            name.strip_suffix(".bithoven").map(str::to_string)
        })
        .collect();
    assert_eq!(listed, on_disk, "examples.json and example/ differ");

    for example in load_index() {
        let declared: BTreeSet<usize> = (1..=number_of_paths(&load_source(&example.id))).collect();
        let spent: BTreeSet<usize> = example.spends.iter().map(|s| s.path).collect();
        assert_eq!(
            spent, declared,
            "{}: every path needs a spend in examples.json",
            example.id
        );
    }
}

#[test]
fn every_listed_spend_is_valid() {
    for_each_spend(|label, target, script, spend, items| {
        assert!(
            is_accepted(target, script, items, spend.older, spend.after),
            "Bitcoin Core rejects {label}"
        );
    });
}

#[test]
fn every_broken_spend_is_invalid() {
    for_each_spend(|label, target, script, spend, items| {
        let rejected = |items: &[Item], older, after, why: &str| {
            assert!(
                !is_accepted(target, script, items, older, after),
                "Bitcoin Core accepts {label} {why}"
            );
        };
        if let Some(blocks) = spend.older {
            rejected(items, Some(blocks - 1), spend.after, "one block early");
            rejected(items, None, spend.after, "without the relative timelock");
        }
        if let Some(when) = spend.after {
            rejected(items, spend.older, Some(when - 1), "too early");
            rejected(items, spend.older, None, "without the absolute timelock");
        }
        for (i, item) in items.iter().enumerate() {
            let with = |replacement: Item| {
                let mut changed = items.to_vec();
                changed[i] = replacement;
                changed
            };
            let shown = &spend.witness[i];
            match item {
                Item::Signature(_) => {
                    for bad in [Item::Empty, Item::Signature("stranger".into())] {
                        let why = format!("without a valid {shown:?}");
                        rejected(&with(bad), spend.older, spend.after, &why);
                    }
                }
                Item::Secret(_) => {
                    let why = format!("with a wrong {shown:?}");
                    rejected(&with(Item::WrongSecret), spend.older, spend.after, &why);
                }
                Item::True => {
                    let why = format!("with {shown:?} flipped");
                    rejected(&with(Item::Empty), spend.older, spend.after, &why);
                }
                Item::Empty if shown.ends_with("= false") => {
                    let why = format!("with {shown:?} flipped");
                    rejected(&with(Item::True), spend.older, spend.after, &why);
                }
                _ => {}
            }
        }
    });
}
