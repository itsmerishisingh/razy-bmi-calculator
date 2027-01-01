# RAZY BMI Calculator

Calculate your Body Mass Index (BMI) from height and weight, see your WHO category on a colour gauge, and find the healthy weight range for your height. Runs entirely in the browser — nothing is uploaded.

## Features

- Metric and imperial units (cm / m / inches, kg / lb) with live recalculation
- WHO adult categories: underweight, healthy weight, overweight, obese class I–III
- Colour gauge showing where your BMI sits between 14 and 40
- Healthy weight range for your height, plus kilograms to gain or lose to reach it
- Copyable result, inputs auto-save in the browser (localStorage), responsive layout, no sign-up
- Clear validation instead of silent wrong answers (for example, centimetres entered as metres)

## Tech

- Plain HTML, CSS and JavaScript — no build step, no dependencies
- Pure logic in `src/logic.js`, covered by Node tests
- UI wiring in `src/app.js`

## Run locally

```bash
npm start        # serves the folder
# or open index.html in a browser
```

## Test

```bash
npm test         # node --test tests/*.test.js
```

## Project structure

```
index.html      Page markup
styles.css      Styling
src/logic.js    Pure BMI logic (browser + Node)
src/app.js      UI wiring
tests/          Node test suite for the logic
```

## Note

BMI is a screening measure for adults, not a diagnosis. It does not account for muscle mass, age or body composition.

## Author

Rishi Singh — Full Stack Developer | Product & Brand Designer, building **RAZY** (websites, apps & UI/UX).
Portfolio: https://www.razy.dpdns.org

## Licence

MIT — see [LICENSE](LICENSE).
