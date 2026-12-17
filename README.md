# SnoozeTax ST-01 (`AscentLabs_PitchIt`)

Landing page for **SnoozeTax ST-01** — a fictional bedside alarm puck that transfers ₹50 to your chosen friend every time you hit snooze, and only stops ringing once you stand on a pressure-sensitive floor mat across the room.

Built for **Ascent Labs — Level 1, Task 1 (Pitch It)**.

## What's Inside

- **Hero & Product Specs**: Introduces the ST-01 puck with a custom inline SVG hardware illustration and key specs.
- **4 Core Feature Cards**: Covers the mechanical snooze dome, thermal floor mat, buddy roast receipts, and anti-unplug battery lock.
- **Interactive Snooze Simulator**: Lets visitors tap the snooze button to watch the clock advance, penalty totals climb, and live receipts appear—or step on the floor mat to disarm the alarm.
- **Pricing with Currency Switcher**: Three hardware bundles with an `INR / USD` toggle and demo reservation feedback.
- **Testimonials & Footer**: Beta tester reviews and hardware fine print.

## Project Structure

```text
.
├── index.html       # Semantic HTML5 markup
├── styles.css       # Custom CSS using Grid, Flexbox, and responsive breakpoints
├── script.js        # Interactive simulator, mobile menu, and currency toggle
├── screenshots/     # Desktop and mobile preview captures
└── README.md        # Project overview and setup instructions
```

## How to Run Locally

No build tools or dependencies required.

1. Clone or download this repository.
2. Open `index.html` directly in any browser, **or** start a quick local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Preview Screenshots

### Desktop View
![SnoozeTax ST-01 desktop landing page](desktop.png)

### Mobile View
![SnoozeTax ST-01 mobile landing page](mobile.png)
