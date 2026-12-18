# One-Pass CSV Dedupe

A short Node program that deduplicates CSV rows in a single pass,
keeping the first occurrence of each row in its original order.

Entry for the make.fun bounty: https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/sore-gustian/makefun-csv-dedupe-node/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/sore-gustian/makefun-csv-dedupe-node/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

The repository program writes the entered `main.mjs` text to
`/output/entry.txt`. That program reads the one file in `/input`,
splits it into lines, and writes the matching `.out` file in
`/output`.

Rows are compared as whole lines, never parsed into fields, so a
quoted comma cannot split a row into pieces that then compare equal
by accident. The header is held apart from the data: it is printed
once, unchanged, and a data row that happens to repeat the header
text still counts as a first occurrence. A single trailing empty
line is dropped before the scan, and every kept line is written
back with its newline.

Speed comes from doing each job once. The file is read and split in
one go, and membership is a single `Set` insertion per row: if the
set grows, the row is new and is kept, and if it does not, the row
is a duplicate and is skipped. There is no second lookup, no field
parsing, and no sorting, because the output order is simply the
order rows were first seen.
