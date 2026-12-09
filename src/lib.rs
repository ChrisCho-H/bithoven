mod analyze;
mod analyze_test;
mod ast;
mod bip448_test;
mod compile;
mod examples_test;
mod necessity;
mod parser_test;
mod source;

// Re-export only type for error.
pub use ast::{CompileError, ErrorKind, Location};

use ast::*;
use compile::*;
use lalrpop_util::lalrpop_mod;

use serde::{Deserialize, Serialize};

use wasm_bindgen::prelude::*;

use crate::analyze::*;
use crate::source::*;

use lalrpop_util::ParseError;

use std::fmt::Debug;
use std::result::Result;

lalrpop_mod!(bithoven); // synthesized by LALRPOP

// Define the data structure you want to write to JSON
#[derive(Serialize, Deserialize, Debug, Clone)]
#[wasm_bindgen]
pub struct BithovenOutput {
    asm: String,
    hex: String,
    bytes: Vec<u8>,
}

#[wasm_bindgen]
impl BithovenOutput {
    #[wasm_bindgen(constructor)]
    pub fn new(asm: String, hex: String, bytes: Vec<u8>) -> Self {
        BithovenOutput { asm, hex, bytes }
    }
    #[wasm_bindgen]
    pub fn to_object(&self) -> JsValue {
        serde_wasm_bindgen::to_value(&self).unwrap()
    }
    #[wasm_bindgen]
    pub fn from_object(object: JsValue) -> BithovenOutput {
        serde_wasm_bindgen::from_value(object)
            .map_err(|e| JsValue::from_str(&format!("Failed to deserialize: {}", e)))
            .unwrap()
    }
    #[wasm_bindgen(getter)]
    pub fn asm(&self) -> String {
        self.asm.clone()
    }
    #[wasm_bindgen(getter)]
    pub fn hex(&self) -> String {
        self.hex.clone()
    }
    #[wasm_bindgen(getter)]
    pub fn bytes(&self) -> Vec<u8> {
        self.bytes.clone()
    }
}

fn parse(source: String) -> Result<Bithoven, CompileError> {
    let line_index = build_line_index(&source);
    match bithoven::BithovenParser::new().parse(&source) {
        Ok(mut utxo) => {
            set_stack_location(&mut utxo.input_stack, &line_index);
            set_ast_location(&mut utxo.output_script, &line_index);
            Ok(utxo)
        }
        Err(e) => {
            // FAILURE PATH: Use the index to report the parse error location.
            let location = match &e {
                ParseError::InvalidToken { location } => *location,
                ParseError::UnrecognizedEof { location, .. } => *location,
                ParseError::UnrecognizedToken { token, .. } => token.0,
                ParseError::ExtraToken { token, .. } => token.0,
                // Handle other error variants...
                _ => 0,
            };

            let (line, column) = get_line_and_column(&line_index, location);
            let invalid_statement = source[if line != line_index.len() {
                line_index[line - 1]..line_index[line]
            } else {
                line_index[line - 1]..source.len()
            }]
            .trim();

            Err(CompileError {
                loc: Location {
                    start: 0,
                    end: 0,
                    line,
                    column,
                },
                kind: ErrorKind::ParseError(format!(
                    "Invalid Statement: \"{}\"",
                    invalid_statement
                )),
            })
        }
    }
}
/// Compiles Bithoven source code into Bitcoin Script.
///
/// # Arguments
///
/// * `source` - A string containing the source code
///
/// # Returns
///
/// A `BithovenOutput` containing ASM, Hex, and Bytes.
#[wasm_bindgen]
pub fn compile_program(source: String) -> Result<BithovenOutput, CompileError> {
    // Parse
    let utxo: Bithoven = parse(source)?;

    // Analyze
    analyze(
        &utxo.output_script,
        utxo.input_stack.clone(),
        &utxo.pragma.target,
    )?;

    // Compile
    let script = compile(utxo.output_script, &utxo.input_stack, &utxo.pragma.target);

    let mut asm = bitcoin::Script::from_bytes(&script).to_asm_string();
    if matches!(utxo.pragma.target, Target::Bip448) {
        asm = bip448_asm(&asm);
    }

    Ok(BithovenOutput::new(
        asm,
        bitcoin::Script::from_bytes(&script).to_hex_string(),
        bitcoin::Script::from_bytes(&script).to_bytes(),
    ))
}

/// rust-bitcoin 0.32 predates BIP448 and prints 0xcb, 0xcc and 0xce as
/// `OP_RETURN_203/204/206`; name them as BIP448 (and bitcoin-inquisition) do.
fn bip448_asm(asm: &str) -> String {
    asm.split(' ')
        .map(|tok| match tok {
            "OP_RETURN_203" => "OP_INTERNALKEY",
            "OP_RETURN_204" => "OP_CHECKSIGFROMSTACK",
            "OP_RETURN_206" => "OP_TEMPLATEHASH",
            other => other,
        })
        .collect::<Vec<_>>()
        .join(" ")
}

/// The hard ceiling `B` on free atoms per path, above which a path is rejected
/// statically rather than analysed.
pub const MAX_FREE_ATOMS: usize = necessity::MAX_FREE_ATOMS;

/// Free atoms (`beta`) per terminating path, in path order; `len()` is `|Pi(P)|`.
///
/// Only the parser runs, so contracts the analyser rejects are measurable too.
pub fn program_complexity(source: String) -> Result<Vec<usize>, CompileError> {
    let utxo: Bithoven = parse(source)?;
    Ok(necessity::path_free_atoms(&utxo.output_script))
}
