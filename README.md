# news-image-04dec

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/encoderrrr/news-image-04dec/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/encoderrrr/news-image-04dec/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

Entry for the [make.fun "Sum up 4 December's world news in one image" bounty](https://make.fun/bounty/news-image-20261204).

## The image

A newspaper front page for Friday, 4 December 2026, drawn entirely in code
(`make_image.py`, Pillow flat vector art + DejaVu type — no external images):

- **Lead — Strait of Hormuz:** Iran says a tanker hit a mine in the strait;
  Saudi defences downed a Houthi missile over Riyadh; U.S. forces have turned
  back 163 ships under the blockade.
- **Caracas:** Edmundo Gonzalez, widely seen as the winner of Venezuela's 2024
  election, ends two years in exile with a hero's welcome.
- **Washington:** President Trump presses the Federal Reserve to cut interest
  rates and denies plans to replace Defence Secretary Pete Hegseth.
- **Also today:** the Nobel Peace Prize chief is ousted for the first time in
  the prize's 125-year history; John Bolton faces sentencing; the UN warns of
  flooding worsening Gaza's suffering.

All headlines were verified against reporting dated 4 December 2026 (Reuters,
Gulf News, AP, Al Jazeera, CNN, WMO) — see `submission-record.md` in the
bounty directory for sources.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024x1024 PNG, deterministic)
```

`main.ts` (Node 22, standard library only) copies the shipped `entry.png` to
the output directory, refusing to run if the image breaks the gate's limits
(1 MiB, 1024x1024). The image itself is built by `make_image.py`.
