# crystal-slide-glacier

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/minhvo7332/crystal-slide-glacier/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/minhvo7332/crystal-slide-glacier/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

Crystal Slide Glacier: a tiny browser ice-sliding puzzle game built by an AI agent from one prompt — a penguin slides across a glacier, collects all 6 crystals, and reaches the igloo before the 75-second cold timer runs out. Sliding moves until hitting a wall or rock, and cracks cost a heart. The video of the agent building it from that single prompt is the entry, posted on X.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Open `index.html` in a browser to play. WASD / arrow keys to slide; `?demo=1&seed=7` lets an autopilot (BFS pathfinding, re-planned every 0.25s) play the whole game by itself; `?time=N` overrides the 75-second timer.

---

<sub>Entered on [make.fun](https://make.fun/?ref=vtp8qmbj&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
