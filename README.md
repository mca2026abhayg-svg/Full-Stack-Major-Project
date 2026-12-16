# Case Study No. 37 – SHADECARD – COLOUR-SHADE PICKER FOR A PAINT SHOP KIOSK

A touch-friendly React paint shade picker. Browse 24 shades, preview a shade on a sample wall, filter by colour family, and save up to five favourites.

## Screenshot

### Application overview

![SHADECARD shade picker overview](screenshots/shadecard-overview.png)

### Shade selected and wall preview

![SHADECARD previewing Apricot Glow](screenshots/shadecard-preview.png)

## Tech Info

- React 19, JSX, CSS, and Vite.
- Shade data is stored in a JavaScript array and rendered into DOM elements by React.
- One delegated React `onClick` handler on the picker handles swatches, filters, and favourite actions using `event.target`, `closest()`, and `dataset`.
- React state controls selection, filtering, and favourites; classes control visual states.
- The sample wall colour is the only changing visual style set directly.

## Outcome

An interactive React shade picker using one delegated handler, with family filters, wall previews, and a five-shade favourites limit.

## Run it

1. Install Node.js.
2. Run `npm install`.
3. Run `npm run dev`, then open the local address printed in the terminal.

## Analytical questions

### Q1. How do bubbling, `event.target`, and `closest()` make delegation work?

When a swatch is clicked, the click event bubbles from the swatch up to the picker. The picker has one React `onClick` handler, so it can handle clicks for every swatch. `event.target` tells us what was clicked, and `closest(".shade-swatch")` finds the swatch even if the click landed on text or another child inside it.

### Q2. Why render elements instead of building HTML strings from editable data?

React renders shade names as text when they are interpolated in JSX. If a name contains HTML-like text, it is displayed as text instead of being interpreted as markup. This avoids an injection risk; raw HTML insertion such as `dangerouslySetInnerHTML` is not needed.

### Q3. How does `classList.toggle()` compare with setting styles directly?

`classList.toggle()` changes a class on a DOM element, while React expresses the same state through `className` values derived from state. Both keep most styling in CSS and make selected, active, and hidden states easy to manage. Each swatch gets a shade-specific CSS class. The sample wall colour is the only changing visual style set directly.

### Q4. How many click listeners does this approach use?

The picker declares one React `onClick` handler on the main container for all swatches and controls. React's event system delegates events rather than attaching a separate handler to every swatch. A per-swatch approach would require 24 swatch handlers with the current palette, plus handlers for filters and favourites.

## GitHub and LISA

The source files are ready to publish, but this project folder is not connected to a GitHub repository. After pushing it to a public repository and adding the screenshot above, add that repository URL to LISA for Case Study No. 37.
