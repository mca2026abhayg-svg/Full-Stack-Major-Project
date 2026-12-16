# ShadeCard — simple React project guide

## What this project does

This is a small paint-colour picker for a shop kiosk. It lets a customer:

1. Browse 24 paint colours.
2. Tap a colour to see it on a sample wall.
3. Filter colours into warm, cool, or neutral groups.
4. Save up to five colours as favourites.

## How to run it

1. Install Node.js if it is not already installed.
2. Open a terminal in this project folder and run `npm install`.
3. Run `npm run dev`.
4. Open the local web address shown in the terminal.

## What each file is for

- `index.html` — the page shell where React starts.
- `src/main.jsx` — starts the React app.
- `src/App.jsx` — the shade data, page UI, and click behaviour.
- `styles.css` — the colours, spacing, and responsive design.
- `package.json` — the React and Vite project setup.
- `README.md` — the case study details and written answers.

## The main idea

The shade list is an array of objects. React reads the array and renders each colour swatch. Each swatch keeps its shade code in a `data-shade-code` attribute.

Instead of adding a click handler to every swatch, the main picker has one delegated click handler. A click travels up to that handler, which works out what was clicked and responds.

React state remembers the selected shade, active filter, and favourites. The sample wall changes colour when you choose a shade; CSS classes control the other visual states.

## Try it

- Click a swatch and check the sample wall and selected shade details.
- Click **Warm**, **Cool**, or **Neutral** to filter the palette.
- Select a shade and click **Favourite** to save it.
- Save five shades, then try saving a sixth to see the limit message.
- Remove a favourite to make room for another.
- To inspect the generated swatch data, open browser DevTools, choose the **Elements** panel, and select a `.shade-swatch`.

## Viva preparation

### Short project introduction

“My project is called ShadeCard. It is a React paint shade picker for a shop kiosk. It shows 24 colours in warm, cool, and neutral groups. A customer can preview a colour on a sample wall and save up to five favourite shades. I used React state to keep track of the selection, filter, and favourites.”

### Common questions and simple answers

**1. What does your project do?**  
It lets customers browse paint colours, preview one on a sample wall, filter by colour family, and save up to five favourites.

**2. What is React?**  
React is a JavaScript library for building user interfaces from reusable components.

**3. What is JSX?**  
JSX lets me write HTML-like markup inside JavaScript. React uses it to describe the page.

**4. What is a component in your project?**  
`App` in `src/App.jsx` is the main React component. It renders the picker and handles its behaviour.

**5. What is state, and which state does your app use?**  
State is data React remembers and uses to update the screen. This app tracks the selected shade, active family filter, favourite shade codes, and any limit message.

**6. How are the swatches made?**  
They are rendered from the `shades` array with `.map()`. Each shade object contains its code, name, colour, and family.

**7. Why does each swatch have a `key`?**  
React uses the key to identify each item in a list when the list changes. The shade code is unique, so it makes a good key.

**8. How does clicking a swatch work?**  
There is one `onClick` handler on the main picker. The click bubbles up to it, and `event.target.closest(".shade-swatch")` finds the swatch that was clicked.

**9. What is event bubbling?**  
A click starts on the clicked element and travels up through its parent elements. This lets the picker handle clicks from its child buttons.

**10. What is `dataset` used for?**  
It reads data attributes from an element. For example, `data-shade-code` tells the click handler which shade was selected.

**11. How does the family filter work?**  
The selected family is stored in state. The app filters the shade array and renders only the matching shades.

**12. How does the app enforce the five-favourite limit?**  
Before saving a new favourite, it checks whether five are already saved. If so, it shows a message and does not add another.

**13. How does the wall preview change colour?**  
The selected shade's hex value is applied as the sample wall's background colour.

**14. How do you keep user-provided text safe?**  
Shade names are rendered as normal JSX text, not inserted as raw HTML. React displays text rather than treating it as markup.

**15. How many click handlers are written for the swatches?**  
One delegated `onClick` handler is written on the main picker, rather than a separate handler for each of the 24 swatches.

**16. What tools and technologies did you use?**  
React, JSX, JavaScript, CSS, and Vite. Vite runs the development server and builds the app.

### Quick demo order

1. Show all the colour swatches.
2. Click a shade and point out the wall preview, name, and code.
3. Use a family filter, then return to **All shades**.
4. Save five favourites and try adding a sixth.
5. Remove one favourite and show that another can now be saved.
