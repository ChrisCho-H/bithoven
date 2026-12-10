//! `target bip448`: OP_TEMPLATEHASH (BIP446), OP_CHECKSIGFROMSTACK (BIP348) and
//! OP_INTERNALKEY (BIP349). Experimental: a build opts in with the `bip448`
//! feature, and the analyzer does not check its contracts for signature
//! necessity.

use crate::ast::*;

/// Runs before the analyzer. Refuses `target bip448` in a build without the
/// `bip448` feature, and BIP448 opcodes under any other target: under legacy
/// and segwit they are invalid, under taproot they are OP_SUCCESSx, which make
/// the output spendable by anyone.
pub fn check(ast: &[Statement], target: &Target) -> Result<(), CompileError> {
    if matches!(target, Target::Bip448) {
        if cfg!(feature = "bip448") {
            return Ok(());
        }
        return Err(CompileError {
            loc: Location {
                start: 0,
                end: 0,
                line: 2,
                column: 1,
            },
            kind: ErrorKind::ExtensionDisabled(
                "`target bip448` needs the BIP448 extension pack, which this build of Bithoven was compiled without (cargo feature `bip448`). BIP448 is not active on mainnet: its scripts are only meaningful where OP_TEMPLATEHASH, OP_CHECKSIGFROMSTACK and OP_INTERNALKEY are enforced, such as an emulating co-signer or bitcoin-inquisition signet."
                    .to_string(),
            ),
        });
    }
    fn expr(e: &Expression) -> Option<(&'static str, &Location)> {
        match e {
            Expression::IntrospectionExpression { loc, op } => Some((
                match op {
                    IntrospectionOp::TemplateHash => "templatehash (OP_TEMPLATEHASH, BIP446)",
                    IntrospectionOp::InternalKey => "internalkey (OP_INTERNALKEY, BIP349)",
                },
                loc,
            )),
            Expression::CheckSigExpression {
                loc,
                op: CheckSigOp::CheckSigFromStack,
                ..
            } => Some(("checksigfromstack (OP_CHECKSIGFROMSTACK, BIP348)", loc)),
            Expression::CheckSigExpression { operand, .. } => factor(operand),
            Expression::LogicalExpression { lhs, rhs, .. }
            | Expression::CompareExpression { lhs, rhs, .. }
            | Expression::BinaryMathExpression { lhs, rhs, .. } => expr(lhs).or_else(|| expr(rhs)),
            Expression::UnaryMathExpression { operand, .. }
            | Expression::UnaryCryptoExpression { operand, .. }
            | Expression::ByteExpression { operand, .. } => expr(operand),
            _ => None,
        }
    }
    fn factor(f: &Factor) -> Option<(&'static str, &Location)> {
        match f {
            Factor::SingleSigFactor { sig, pubkey, .. } => expr(sig).or_else(|| expr(pubkey)),
            Factor::MultiSigFactor { n, .. } => n.iter().find_map(factor),
            Factor::MessageSigFactor { .. } => None, // reported as its checksigfromstack
        }
    }
    fn stmts(ast: &[Statement]) -> Option<(&'static str, &Location)> {
        ast.iter().find_map(|stmt| match stmt {
            Statement::VerifyStatement(_, e) | Statement::ExpressionStatement(_, e) => expr(e),
            Statement::IfStatement {
                condition_expr,
                if_block,
                else_block,
                ..
            } => expr(condition_expr)
                .or_else(|| stmts(if_block))
                .or_else(|| else_block.as_deref().and_then(stmts)),
            Statement::LocktimeStatement { .. } => None,
        })
    }
    match stmts(ast) {
        Some((name, loc)) => Err(CompileError {
            loc: loc.to_owned(),
            kind: ErrorKind::InvalidOperation(format!(
                "{} is a BIP448 tapscript opcode and requires `pragma bithoven target bip448;` (in a build with the `bip448` feature). Under {:?} it is {}.",
                name,
                target,
                if matches!(target, Target::Taproot) {
                    "an OP_SUCCESS opcode, which would make the output spendable by anyone"
                } else {
                    "not a valid opcode"
                },
            )),
        }),
        None => Ok(()),
    }
}
