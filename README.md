# Tiny spreadsheet

From-scratch evaluator for make.fun's formula subset (SPEC.md): tokenizer,
recursive-descent parser, spec coercions, all error codes, Excel date serials,
circular references as `#CIRC!`. Run: `node main.ts` reads `/input`,
writes `/output` (`MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` override).
