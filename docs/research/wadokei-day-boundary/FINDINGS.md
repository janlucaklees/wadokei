---
topic: wadokei-day-boundary
created: 2026-12-25
last_verified: 2026-12-25
status: active
depth: deep
anchors: required
related: []
sources:
  - id: naoj-wiki-yoake
    url: https://eco.mtk.nao.ac.jp/koyomi/wiki/C7F6CCC02FCCEBCCC0A4C8C6FCCAEB.html
    fetched: 2026-12-25
  - id: naoj-topics-hakumei
    url: https://eco.mtk.nao.ac.jp/koyomi/topics/html/topics1992.html
    fetched: 2026-12-25
  - id: naoj-wiki-chuuya-kokusu
    url: https://eco.mtk.nao.ac.jp/koyomi/wiki/C3EBCCEBA4CEB9EFBFF4.html
    fetched: 2026-12-25
  - id: hoyanagi-1977-chigaku
    url: https://www.jstage.jst.go.jp/article/jgeography1889/86/5/86_5_273/_article
    fetched: 2026-12-25
  - id: hashimoto-utcp-tanaka
    url: https://utcp.c.u-tokyo.ac.jp/publications/pdf/CollectionUTCP6_Hashimoto_02.pdf
    fetched: 2026-12-25
  - id: seiko-edo-time-system
    url: https://museum.seiko.co.jp/en/knowledge/relation_16/
    fetched: 2026-12-25
  - id: seiko-trad-clock
    url: https://museum.seiko.co.jp/en/collections/traditional_Japanese_clock/
    fetched: 2026-12-25
  - id: jawiki-wadokei
    url: https://ja.wikipedia.org/wiki/和時計
    fetched: 2026-12-25
---

# Where the wadokei splits day and night

## Summary

In the Edo-period temporal hour system, ake-mutsu (明六つ) and kure-mutsu (暮六つ) marked dawn and dusk, the start and end of civil twilight, not sunrise and sunset [@naoj-wiki-yoake; @naoj-topics-hakumei; @hashimoto-utcp-tanaka; @jawiki-wadokei]. Before 1798 the almanacs fixed them at 2.5 koku (36 min) before sunrise and after sunset [@naoj-wiki-yoake; @hashimoto-utcp-tanaka]. From the Kansei calendar (1798) until 1871 they were the moments the sun's centre stood 7°21′40″ below the horizon [@naoj-wiki-yoake; @hoyanagi-1977-chigaku]. At Kyoto's equinox the "day" was therefore 55 koku (13.2 h) instead of 50 (12 h) [@naoj-wiki-chuuya-kokusu]. Wadokei were reset once per solar term, about every 15 days [@seiko-edo-time-system; @jawiki-wadokei]. Inference from a suncalc computation: at 52°N each boundary moves 43–64 min, and a day period grows by 15–22 min [@naoj-wiki-yoake].

## Findings

### Sunrise/sunset or dawn/dusk

The National Astronomical Observatory of Japan (NAOJ) defines 夜明 and 日暮 as the times before sunrise and after sunset when it is still bright enough for everyday work, equates them with civil twilight, and states that in the Edo period 夜明 was called 明六つ and 日暮 暮六つ, the border between day and night [@naoj-wiki-yoake; @naoj-topics-hakumei]. Hashimoto (University of Tokyo) writes that the boundary points were pragmatically defined as the moments three lines on the palm became visible or invisible [@hashimoto-utcp-tanaka]; this palm rule is single-sourced. Japanese Wikipedia says the reference was the pale light before sunrise and the dusk when faces can no longer be told apart, generally about 30 min before sunrise and after sunset [@jawiki-wadokei].

### Official definition

Before the Kansei calendar the boundary was fixed at 2.5 koku before sunrise and after sunset; with 100 koku per day that is 36 min [@naoj-wiki-yoake; @hashimoto-utcp-tanaka]. The Kansei calendar (寛政暦, in force from 1798) switched to a sun depression angle: Takahashi Yoshitoki computed 7°21′40″ in 1797 from the equinox at Kyoto, and the definition stayed in use until 1871 [@hoyanagi-1977-chigaku; @naoj-topics-hakumei]. The angle is 2.5 koku (9° of rotation) at Kyoto's equinox, from sin h = −cos φ sin 9° with φ = 35°00′36″; the Kansei calendar book prints 7°21′36″, NAOJ derives 7°21′41″, and modern almanacs print 7°21′40″ [@naoj-wiki-yoake; @hashimoto-utcp-tanaka]. The Tenpō calendar kept the same value [@naoj-wiki-yoake]. The Kansei treatise writes the angle in centesimal units as 7.36° (7度36分, i.e. 7°21′36″); 7°21′40″ comes from a slightly different latitude for Kyoto used in the modern almanac definition printed since 1912 [@naoj-wiki-yoake]. The new values first appear in the 1799 almanac [@naoj-wiki-chuuya-kokusu].

Sources disagree on when the rule ended: Hoyanagi says it was used until 1871 [@hoyanagi-1977-chigaku], while NAOJ ties 明六つ/暮六つ to the time before the end of Meiji 5 [@naoj-wiki-yoake] and Japanese Wikipedia dates the switch to equal hours to Meiji 5/12/3, i.e. 1 January 1873 [@jawiki-wadokei]. The page says "until the calendar reform at the end of 1872".

### Day length from 六 to 六 in the almanacs

| Calendar period    | Equinox sunrise→sunset | Equinox 六→六 | Summer solstice sunrise→sunset | Summer solstice 六→六 | Winter solstice sunrise→sunset | Winter solstice 六→六 | Source                     |
| ------------------ | ---------------------- | ------------- | ------------------------------ | --------------------- | ------------------------------ | --------------------- | -------------------------- |
| 1729–1798          | 50 koku                | 55 koku       | 60                             | 65                    | 40                             | 45                    | [@naoj-wiki-chuuya-kokusu] |
| 1799–1843 (Kansei) | 50+                    | 55+           | 59.5+                          | 65.5+                 | 40+                            | 45.5+                 | [@naoj-wiki-chuuya-kokusu] |
| 1844– (Tenpō)      | 50                     | 55            | 59.5+                          | 65.5+                 | 40+                            | 45.5+                 | [@naoj-wiki-chuuya-kokusu] |

Before Kansei the twilight margin is a flat 2.5 koku per side; under Kansei and Tenpō it grows to about 3 koku per side at the solstices, because the time the sun needs to reach a fixed depression depends on season and latitude [@naoj-wiki-chuuya-kokusu; @naoj-wiki-yoake]. Hashimoto independently rebuilds 55, 55.25 and 55 koku at the equinox for 1777, 1800 and 1844 [@hashimoto-utcp-tanaka].

### What the clocks did

The almanac values changed 24 times a year, at the solar terms (sekki) [@hashimoto-utcp-tanaka]. Double-foliot clocks (from the late 17th century) and warikoma dial clocks were reset once per solar term, about every 15 days [@seiko-edo-time-system; @jawiki-wadokei]. Tanaka Hisashige's Myriad Year Clock (1851) builds in roughly 3 koku of twilight for ake-mutsu and kure-mutsu and changes the day length continuously [@hashimoto-utcp-tanaka].

### Difference at 52°N compared with Edo

Inference: computed with suncalc (the library this repo uses), depression 7°21′40″ against the apparent sunrise and sunset, for 52°N 9°E and Edo (35.69°N), applying the definition in [@naoj-wiki-yoake]. In minutes:

| Place      | Date            | Ake-mutsu before sunrise (= kure-mutsu after sunset) | Day period sunrise-based → twilight-based | Night period sunrise-based → twilight-based | Source             |
| ---------- | --------------- | ---------------------------------------------------- | ----------------------------------------- | ------------------------------------------- | ------------------ |
| 52°N       | Equinox         | 43                                                   | 121 → 136                                 | 119 → 104                                   | [@naoj-wiki-yoake] |
| 52°N       | Summer solstice | 64                                                   | 167 → 189                                 | 73 → 51                                     | [@naoj-wiki-yoake] |
| 52°N       | Winter solstice | 51                                                   | 77 → 94                                   | 163 → 146                                   | [@naoj-wiki-yoake] |
| Edo 35.7°N | Equinox         | 32                                                   | 121 → 132                                 | 119 → 108                                   | [@naoj-wiki-yoake] |
| Edo 35.7°N | Summer solstice | 38                                                   | 146 → 159                                 | 94 → 81                                     | [@naoj-wiki-yoake] |
| Edo 35.7°N | Winter solstice | 36                                                   | 97 → 109                                  | 143 → 131                                   | [@naoj-wiki-yoake] |

The Edo equinox row agrees with the almanac's 55 koku = 13.2 h [@naoj-wiki-chuuya-kokusu]. The 36 min of the old rule were counted from the geometric sunrise; against the modern apparent sunrise the same moment is about 32 min earlier [@naoj-wiki-yoake].

## Insights

- The Kansei change replaced a fixed time offset with an angle because brightness depends on how deep the sun is, and the sun reaches a given depth faster at the equinox than at the solstices; the angle was calibrated to reproduce the old 36 min at Kyoto's equinox [@naoj-wiki-yoake; @hoyanagi-1977-chigaku].
- Inference: a clock using sunrise and sunset starts the day periods late and ends them early; the error grows with latitude and toward the solstices, so at 52°N it is roughly 1.5–2× what it would be in Edo [@naoj-wiki-yoake].
- Inference: switching an implementation only means computing the sun's crossing of −7.361° instead of −0.833°; above about 59°N the sun never gets that low around midsummer, so ake-mutsu needs a fallback there [@naoj-topics-hakumei].

## Strongest objection

The Seiko Museum states that day and night were defined by sunrise and sunset [@seiko-trad-clock], and Hoyanagi says the early Edo boundaries were the times of sunrise and sunset in the castle towns [@hoyanagi-1977-chigaku]. For the 18th–19th-century system printed in the almanacs and built into clocks, the twilight definition is supported by NAOJ, Hashimoto and the almanac tables [@naoj-wiki-yoake; @hashimoto-utcp-tanaka; @naoj-wiki-chuuya-kokusu].

## Discarded approaches

| Approach | Why dropped | Date |
| -------- | ----------- | ---- |

## Open questions

- How precisely everyday clocks and temple bells were set in practice: no source found.
- The palm-lines rule rests on one source.

## Timeline

- 2026-12-25 - initial entry
- 2026-12-25 - after a fact check of the page: added the 7.36° notation, the 1799 almanac start and the 1871/1872 disagreement
