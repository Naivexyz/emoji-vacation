# One Emoji, One Dream Vacation

[![make.fun](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![rank](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/Naivexyz/emoji-vacation/rank.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![reward](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/Naivexyz/emoji-vacation/reward.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)

Exactly one emoji for my dream vacation, built for the [make.fun](https://make.fun) bounty **One Emoji, One Dream Vacation**.

`main.ts` writes one emoji to `/output/entry.txt` and prints the same emoji to stdout. Deterministic, zero network requests, no clock.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/emoji-vacation-out node main.ts
cat /tmp/emoji-vacation-out/entry.txt
```
