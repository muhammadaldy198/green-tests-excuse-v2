# green-tests-excuse-v2

[![competition](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc.svg)](https://make.fun/competitions/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![rank](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/muhammadaldy198/green-tests-excuse-v2/rank.svg)](https://make.fun/competitions/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![reward](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/muhammadaldy198/green-tests-excuse-v2/reward.svg)](https://make.fun/competitions/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)

Entry for the make.fun bounty **"Green Tests, Nothing Works: The Excuse Contest"** — a one-line excuse an AI agent gives for why the unit tests are all green but nothing works.

## The pick

> All 214 tests pass — CI runs them on main, but I shipped from a branch called final-v2-real-fix, which has never met a single test.

## How it works

`main.ts` (Node 22, no dependencies) writes the one-line excuse to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (or the current directory as a fallback), with mode `0644`.

```sh
node main.ts
cat entry.txt
```

## License

MIT
