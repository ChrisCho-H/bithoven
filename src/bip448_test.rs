//! BIP448 (`pragma bithoven target bip448;`). Every build refuses its opcodes
//! under other targets; only a build with the `bip448` feature compiles it.
#[cfg(test)]
mod tests {
    use crate::{compile_program, BithovenOutput, CompileError};

    const K: &str = "79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798";
    const K2: &str = "c6047f9441ed7d6d3045406e95c07cd85c778e4b8cef3ca7abac09b95c709ee5";
    const H: &str = "5f16f3c9c3c660498ddb6d10afc83627cb3ffe67f5cfd9aee0f2a5c1d8b1e8c2";

    /// `$K` and `$H` in `body` stand for the literals `K` and `H`.
    fn compile(target: &str, decls: &str, body: &str) -> Result<BithovenOutput, CompileError> {
        let body = body
            .replace("$K", &format!("\"{K}\""))
            .replace("$H", &format!("\"{H}\""));
        compile_program(format!(
            "pragma bithoven version 0.0.1;\npragma bithoven target {target};\n{decls}\n{{\n{body}\n}}\n"
        ))
    }

    /// The error's `Debug` form, such as `UselessSig("...")`.
    fn err(target: &str, decls: &str, body: &str) -> String {
        match compile(target, decls, body) {
            Ok(out) => panic!("{body}: compiled to {}", out.asm()),
            Err(e) => format!("{:?}", e.kind),
        }
    }

    #[test]
    fn opcodes_need_target_bip448() {
        for target in ["legacy", "segwit", "taproot"] {
            for (decls, body) in [
                ("()", "return templatehash == $H;"),
                ("(sig: signature)", "return checksig(sig, internalkey);"),
                (
                    "(sig: signature)",
                    "return checksigfromstack(sig, templatehash, $K);",
                ),
                (
                    "(sig: signature, m: string)",
                    "return checksigfromstack(sig, m, $K);",
                ),
            ] {
                let e = err(target, decls, body);
                assert!(
                    e.starts_with("InvalidOperation") && e.contains("target bip448"),
                    "{e}"
                );
                assert_eq!(e.contains("OP_SUCCESS"), target == "taproot", "{e}");
            }
        }
    }

    #[cfg(not(feature = "bip448"))]
    #[test]
    fn target_bip448_needs_the_feature() {
        let e = err(
            "bip448",
            "(sig: signature)",
            "return checksig(sig, internalkey);",
        );
        assert!(e.starts_with("ExtensionDisabled"), "{e}");
    }

    /// `<K>` and `<H>` in the expected ASM stand for the pushes of `K` and `H`.
    #[cfg(feature = "bip448")]
    #[test]
    fn codegen() {
        for (decls, body, asm) in [
            (
                "(sig: signature)",
                "return checksigfromstack(sig, templatehash, internalkey);",
                "OP_TEMPLATEHASH OP_INTERNALKEY OP_CHECKSIGFROMSTACK",
            ),
            (
                "(sig: signature)",
                "return checksigfromstack(sig, templatehash, $K);",
                "OP_TEMPLATEHASH <K> OP_CHECKSIGFROMSTACK",
            ),
            // A message from the witness is swapped under the signature.
            (
                "(sig_o: signature, msg: string, sig_u: signature)",
                "verify checksigfromstack(sig_o, msg, $K); return checksig(sig_u, internalkey);",
                "OP_TOALTSTACK OP_FROMALTSTACK OP_SWAP <K> OP_CHECKSIGFROMSTACK OP_VERIFY OP_INTERNALKEY OP_CHECKSIG",
            ),
            (
                "(s1: signature, s2: signature)",
                "return checksig[2, (s1, internalkey), (s2, $K)];",
                "OP_INTERNALKEY OP_CHECKSIG <K> OP_CHECKSIGADD OP_PUSHNUM_2 OP_NUMEQUAL",
            ),
            (
                "(exit: bool, sig: signature)\n(exit: bool)",
                "if exit { older 144; return checksig(sig, $K); } else { return templatehash == $H; }",
                "OP_IF OP_PUSHBYTES_2 9000 OP_CSV OP_DROP <K> OP_CHECKSIG OP_ELSE OP_TEMPLATEHASH OP_TOALTSTACK <H> OP_FROMALTSTACK OP_SWAP OP_EQUAL OP_ENDIF",
            ),
            // A hashed template hash takes no num/bool guard; a hashed num does.
            (
                "(sig: signature)",
                "verify sha256(templatehash) == $H; return checksig(sig, internalkey);",
                "OP_TEMPLATEHASH OP_SHA256 OP_TOALTSTACK <H> OP_FROMALTSTACK OP_SWAP OP_EQUALVERIFY OP_INTERNALKEY OP_CHECKSIG",
            ),
            (
                "(sig_o: signature, n: number, sig: signature)",
                "verify checksigfromstack(sig_o, sha256(n), $K); return checksig(sig, internalkey);",
                "OP_TOALTSTACK OP_0 OP_ADD OP_SHA256 OP_FROMALTSTACK OP_SWAP <K> OP_CHECKSIGFROMSTACK OP_VERIFY OP_INTERNALKEY OP_CHECKSIG",
            ),
        ] {
            let push = |hex| format!("OP_PUSHBYTES_32 {hex}");
            let asm = asm.replace("<K>", &push(K)).replace("<H>", &push(H));
            assert_eq!(compile("bip448", decls, body).unwrap().asm(), asm, "{body}");
        }
        let leaf = "return checksigfromstack(sig, templatehash, internalkey);";
        let bytes = compile("bip448", "(sig: signature)", leaf).unwrap().bytes();
        assert_eq!(bytes, [0xce, 0xcb, 0xcc]);

        // Without the new opcodes, bip448 compiles exactly as taproot.
        let decls = "(c: bool, a: signature)\n(c: bool, x: signature, y: signature)";
        let body = format!("if c {{ older 10; return checksig(a, $K); }} else {{ return checksig[2, (x, $K), (y, \"{K2}\")]; }}");
        let taproot = compile("taproot", decls, &body).unwrap().bytes();
        assert_eq!(compile("bip448", decls, &body).unwrap().bytes(), taproot);
    }

    #[cfg(feature = "bip448")]
    #[test]
    fn rejections() {
        for (decls, body, kind) in [
            // Signature necessity: only a checksig, a checksigfromstack over
            // templatehash or `templatehash == <literal>` binds a path.
            ("()", "return templatehash != $H;", "NoSigRequired"),
            ("(h: string)", "return templatehash == h;", "NoSigRequired"),
            ("(f: bool)", "return templatehash == $H || f;", "NoSigRequired"),
            ("(sig: signature)", "return checksigfromstack(sig, $H, $K);", "UselessSig"),
            (
                "(sig: signature)",
                "return !checksigfromstack(sig, templatehash, internalkey);",
                "UselessSig",
            ),
            ("()", "verify false; return templatehash == $H;", "DeadPath"),
            // Types, literals and linearity.
            ("()", "return templatehash == \"abcd\";", "InvalidOperation"),
            (
                "(sig: signature)",
                "verify sha256(internalkey) == $H; return checksig(sig, internalkey);",
                "InvalidOperation",
            ),
            (
                "(sig: signature)",
                "verify len(templatehash) + templatehash == 32; return checksig(sig, internalkey);",
                "InvalidOperation",
            ),
            (
                "(sig: signature)",
                "return checksigfromstack(sig, templatehash, \"0279be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798\");",
                "MalformedPubkey",
            ),
            (
                "(sig: signature, pk: string)",
                "return checksigfromstack(sig, templatehash, pk);",
                "TypeMismatch",
            ),
            (
                "(sig: string)",
                "return checksigfromstack(sig, templatehash, internalkey);",
                "InvalidOperation",
            ),
            (
                "(sig: signature)",
                "verify checksigfromstack(sig, templatehash, internalkey); return checksig(sig, internalkey);",
                "VariableConsumed",
            ),
        ] {
            let e = err("bip448", decls, body);
            assert!(e.starts_with(kind), "{body}: {e}");
        }
        // An attestation alone is replayable, and the error says so.
        let e = err(
            "bip448",
            "(sig: signature, m: string)",
            "return checksigfromstack(sig, m, $K);",
        );
        assert!(
            e.starts_with("UselessSig") && e.contains("templatehash"),
            "{e}"
        );
    }
}
