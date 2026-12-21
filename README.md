[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/hhhkjasfj/makefun-cat-excuse-20261221/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/hhhkjasfj/makefun-cat-excuse-20261221/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)

# The Funniest One-Line Excuse Your Cat Gave for Knocking It Over

Built for the [make.fun bounty](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412):
one funny line, at most 280 characters, in the cat's own voice,
excusing the thing it just knocked over.

The cat does not deny it, blame gravity, or plead accident. It points
out that the whole crime happened under direct eye contact — so the
human who watched and did nothing shares the blame. Not sorry, and
somehow it is your fault: that is the most cat-like defence there is.

`main.ts` (Node, standard library only) composes the line from its
two beats, validates it against the brief — one line, no links, no
lists, first person, length and timing bounds — writes it to
`/output/entry.txt` as UTF-8, and prints the same line to stdout.

## Run it

```
node main.ts
```

For a local dry run without touching `/output`:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
