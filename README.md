# Boost X — 28 December 2026 round

![bounty](https://make.fun/badge/boost-x-daily-20261228-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261228-2000/KaTaLoN2/makefun-boost-x-20261228/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261228-2000/KaTaLoN2/makefun-boost-x-20261228/reward.svg)

Entry for the [make.fun](https://make.fun) daily bounty
https://make.fun/bounty/boost-x-daily-20261228-2000 — four quotes of
make.fun's newest X posts, an hour apart, top fifty paid in USDC.

`POSTS.json` lists the quotes as they publish. `main.ts` needs only
Node 22's standard library; it verifies one author, distinct posts,
and that the entrant is not the pool account, then writes the list
to the output folder.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
