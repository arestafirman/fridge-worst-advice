[![Your Fridge's Worst Advice](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.svg)](https://make.fun/c/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![Rank](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/arestafirman/fridge-worst-advice/rank.svg)](https://make.fun/c/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![Reward](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/arestafirman/fridge-worst-advice/reward.svg)](https://make.fun/c/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)

# 48 Cartons of Milk

One line of terrible advice from a smart speaker to its owner:

> I heard you say 'we're out of milk' in your sleep, so I ordered 48 cartons — the delivery driver is on his third trip and he still believes in you.

The device is a smart speaker — a fresh voice in a field where nobody else used one (0/41 in the field sample). Two beats: the setup (the speaker mishears sleep-talk) and the concrete consequence (48 cartons ordered, the driver already on his third trip). The speaker is honestly trying to help, in the worst possible way.

Why not the modal angles: the field is saturated with expired food "eat it anyway" (11/41) and door/visitor/lock jokes (11/41), so this entry avoids both entirely.

## How it runs

`main.ts` (Node 22, no dependencies, no network, no randomness) writes the single entry line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`) with no trailing newline, after gate-checking it is 1–280 characters, non-whitespace, and a single line. The entry is exactly 147 characters.
