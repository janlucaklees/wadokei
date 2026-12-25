# Wadokei

What does it feel like to measure time the old Japanese way?

<p align="center">
  <img src="./static/screenshot.png" alt="Wadokei clock showing twelve traditional Japanese time periods arranged in a circle with a clock hand pointing to the current time." width="600">
  <br />
  <em>Wadokei showing today's periods, calculated for the current location.</em>
</p>

## About

> Time flows differently when the day is measured by the sun.

Wadokei (和時計) is an animated clock that renders the traditional Japanese time system, where day and night are each divided into six unequal periods - their length shifting with the seasons, tied to dawn and dusk at your location.

The clock is a single-page web app: no backend, no account, no tracking.
Point your browser at it, share your location, and watch the hand sweep through the day the way it was measured in the Edo period.

**[Open Wadokei →](https://janlucaklees.github.io/wadokei/)**

## How it works

The clock face is divided into twelve periods: six for daytime (dawn to dusk) and six for night (dusk to the next dawn). As in Edo-period Japan, the day begins when the sun is 7.36° below the horizon; the settings can switch this to 36 minutes before sunrise or to sunrise itself, and the article below the clock explains why. Unlike a modern clock, the length of each period changes throughout the year — summer days bring long daytime periods and short nights; winter reverses this.

Each period is labeled with:

- a **Chinese zodiac sign** (e.g. 午 · Horse marks noon)
- a **Japanese numeral** (九 down to 四, starting over at noon and at midnight)
- a **solar time name** (sunrise, morning, noon, afternoon, sunset, midnight, before dawn)

A ring of 24 fixed modern hours is also visible on the face, so both time systems can be read side by side.

Out of the box, the clock estimates your location from your time zone, which can put the periods several minutes off. For precise local sunrise and sunset times, share your location with the browser or enter your coordinates by hand. Your choice is stored only in your browser and never sent anywhere. The page is available in English, German and Japanese and follows your browser's language unless you pick one with the switcher at the top right.

## Donations

The most valuable contribution to this project is your time and ideas.

If you would like to support the project financially, you can do so through the following options:

- [PayPal](https://www.paypal.com/donate/?hosted_button_id=8DBMRF3D9GUFY)

Thank you for using, sharing, contributing and/or supporting the project in whatever way makes sense to you.

## License

Free for noncommercial use under the [PolyForm Noncommercial License 1.0.0](LICENSES/PolyForm-Noncommercial-1.0.0.txt).
For commercial use, a separate licence is available on request: <email@janlucaklees.de>.
The self-hosted fonts in `public/fonts/` keep their own licence, the [SIL Open Font License 1.1](LICENSES/OFL-1.1.txt).

---

**Wadokei** is a digital reimagining of the traditional Japanese wadokei clock (和時計) - a challenge, an experiment in what a centuries-old way of measuring time actually feels like, and a small act of preservation.
