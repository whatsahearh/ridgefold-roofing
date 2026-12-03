# Ridgefold Roofing Co.

**[View the live website](https://whatsahearh.github.io/ridgefold-roofing/)**

A responsive website built by Denys Hurov for a fictional roofing company in Austin, Texas. Homeowners can explore roofing materials, plan a replacement budget, and check whether their town is in the service area.

## Try the demo

1. Open **Plan your roof** and use the slider to set the roof area.
2. Switch between architectural shingles and standing-seam metal to see how the estimate changes.
3. Enter a budget, such as **$20,000**, to compare it with the estimated price range.
4. Save the estimate in your browser or download a text summary.

You can also drag the **before-and-after slider** to compare two roofs on the same house, select a town on the **service area map**, or use the **click-to-call** button on mobile.

## Built with

HTML, CSS, and vanilla JavaScript. The site includes responsive layouts, keyboard-accessible controls, and support for reduced motion.

## Run locally

Open a terminal in the project folder and run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Customize the project

| File | What to change |
| --- | --- |
| `index.html` | Company name, services, phone number, towns, and map pins |
| `style.css` | Colors, typography, layout, and animations |
| `app.js` | Pricing rates, calculator logic, saved estimates, and text export |
| `assets/` | Before-and-after roof images |

The company, imagery, phone number, and pricing are demonstration content.
