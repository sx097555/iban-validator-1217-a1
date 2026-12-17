# iban-validator-1217-a1

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/sx097555/iban-validator-1217-a1/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/sx097555/iban-validator-1217-a1/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Fastest Bulk IBAN Checksum Validator in Node: one pass over the input
bytes, spaces skipped and a-z upper-cased as they come, the tail number
accumulated in a double and reduced mod 97 only when it grows large
(the head's 6 digits fold in at line end via 10^6 mod 97 = 27).
Answers are written into a preallocated buffer, one `CC VALID` /
`CC INVALID` line per input line.

## Run it

```sh
node main.ts
```

Reads the only file in `/input` (or `$MAKEFUN_INPUT_DIR`) and writes the
answers to `/output` (or `$MAKEFUN_OUTPUT_DIR`) with the same base name
and a `.out` extension.
