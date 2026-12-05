[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/alfian-triadi/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/alfian-triadi/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

# news-image-20261205 — The World in One Day

Entry for the make.fun competition **"Sum up 5 December's world news in one
image"** (news-image-20261205).

The image is a one-page newspaper front page for **Saturday, 5 December
2026**, drawn programmatically (see `draw.py` in the build workspace) and
shipped as `entry.png`. `main.ts` (Node 22, standard library only) copies it
to `/output/entry.png`; it runs with no network and is byte-for-byte
deterministic.

## Stories pictured

1. **United States** — First US Army execution in 65 years: Nidal Hasan, who
   killed 13 at Fort Hood in 2009, dies by firing squad after the Supreme
   Court clears the way.
2. **Lebanon** — Grenade attack wounds 3 soldiers amid Hezbollah protests.
3. **Pakistan** — Gunmen seize hostages at Barrick's Reko Diq copper-gold
   mine in Balochistan.
4. **Markets** — Bitcoin slides below $50,000 on encryption-security concerns.
5. **India** — Reserve Bank lifts the repo rate to 6% to tame inflation.
6. **World Chess** — World Championship Game 9 drawn in Geneva; Sindarov
   leads Gukesh 5.5–3.5.

Also noted: John Bolton jailed for 6 months; Kim Jong Un ends his first
state visit to China; the UN seeks $2.8bn for the Horn of Africa; winter
rain floods Gaza displacement camps; Germany summons Russia's envoy.

Sources: Reuters, BBC, AP, The Wall Street Journal, Al Jazeera.

## Local run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
