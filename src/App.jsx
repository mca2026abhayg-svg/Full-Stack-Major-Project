import React, { useState } from "react";

const shades = [
  { code: "W-101", name: "Apricot Glow", hex: "#E9AE86", family: "warm" },
  { code: "W-102", name: "Cinnamon Dust", hex: "#BD8065", family: "warm" },
  { code: "W-103", name: "Soft Terracotta", hex: "#C87861", family: "warm" },
  { code: "W-104", name: "Golden Hour", hex: "#E6C477", family: "warm" },
  { code: "W-105", name: "Rosewood", hex: "#AD6B66", family: "warm" },
  { code: "W-106", name: "Peach Linen", hex: "#F0CDB5", family: "warm" },
  { code: "W-107", name: "Spiced Honey", hex: "#D59A4C", family: "warm" },
  { code: "W-108", name: "Clay Pot", hex: "#B9694F", family: "warm" },
  { code: "C-201", name: "Quiet Lagoon", hex: "#7FAEAA", family: "cool" },
  { code: "C-202", name: "Blue Haze", hex: "#9DB8C7", family: "cool" },
  { code: "C-203", name: "Sage Water", hex: "#A4B7A0", family: "cool" },
  { code: "C-204", name: "Misty Fjord", hex: "#718E9C", family: "cool" },
  { code: "C-205", name: "Pale Mint", hex: "#C4D7C6", family: "cool" },
  { code: "C-206", name: "Lavender Sky", hex: "#B7ADC9", family: "cool" },
  { code: "C-207", name: "Deep Eucalyptus", hex: "#668779", family: "cool" },
  { code: "C-208", name: "Coastal Rain", hex: "#809DAE", family: "cool" },
  { code: "N-301", name: "Warm Oat", hex: "#D7C8AD", family: "neutral" },
  { code: "N-302", name: "Soft Chalk", hex: "#EEE9DD", family: "neutral" },
  { code: "N-303", name: "Mushroom Cap", hex: "#B6A899", family: "neutral" },
  { code: "N-304", name: "Pebble Path", hex: "#AAA9A0", family: "neutral" },
  { code: "N-305", name: "Vanilla Cream", hex: "#F1E2BE", family: "neutral" },
  { code: "N-306", name: "Linen Thread", hex: "#D9D0C2", family: "neutral" },
  { code: "N-307", name: "Driftwood", hex: "#9A8D7D", family: "neutral" },
  { code: "N-308", name: "Cloud Cover", hex: "#D5D8D5", family: "neutral" },
];

const filters = [
  { family: "all", label: "All shades" },
  { family: "warm", label: "Warm" },
  { family: "cool", label: "Cool" },
  { family: "neutral", label: "Neutral" },
];

function App() {
  const [selectedCode, setSelectedCode] = useState(null);
  const [activeFamily, setActiveFamily] = useState("all");
  const [favouriteCodes, setFavouriteCodes] = useState([]);
  const [message, setMessage] = useState("");

  const selectedShade = shades.find((shade) => shade.code === selectedCode);
  const selectedIsFavourite = selectedShade
    ? favouriteCodes.includes(selectedShade.code)
    : false;

  function handleAppClick(event) {
    if (!(event.target instanceof Element)) {
      return;
    }

    const swatch = event.target.closest(".shade-swatch");
    if (swatch && event.currentTarget.contains(swatch)) {
      setSelectedCode(swatch.dataset.shadeCode);
      setMessage("");
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton || !event.currentTarget.contains(actionButton)) {
      return;
    }

    if (actionButton.dataset.action === "filter") {
      setActiveFamily(actionButton.dataset.family);
      setMessage("");
    } else if (actionButton.dataset.action === "toggle-favourite") {
      toggleSelectedFavourite();
    } else if (actionButton.dataset.action === "remove-favourite") {
      setFavouriteCodes((currentCodes) =>
        currentCodes.filter((code) => code !== actionButton.dataset.shadeCode),
      );
      setMessage("");
    }
  }

  function toggleSelectedFavourite() {
    if (!selectedShade) {
      return;
    }

    if (selectedIsFavourite) {
      setFavouriteCodes((currentCodes) =>
        currentCodes.filter((code) => code !== selectedShade.code),
      );
      setMessage("");
      return;
    }

    if (favouriteCodes.length >= 5) {
      setMessage("You can save up to 5 favourites. Remove one to add another.");
      return;
    }

    setFavouriteCodes((currentCodes) => [...currentCodes, selectedShade.code]);
    setMessage("");
  }

  const visibleShades = shades.filter(
    (shade) => activeFamily === "all" || shade.family === activeFamily,
  );
  const favouriteShades = favouriteCodes
    .map((code) => shades.find((shade) => shade.code === code))
    .filter(Boolean);

  return (
    <main className="app" id="shade-picker" onClick={handleAppClick}>
      <header className="page-header">
        <p className="eyebrow">YOUR COLOUR, YOUR HOME</p>
        <h1>Find your shade</h1>
        <p className="intro">
          Explore the palette, preview a colour on the wall, and save up to five
          favourites.
        </p>
      </header>

      <section className="workspace" aria-label="Shade picker">
        <div className="palette-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE PALETTE</p>
              <h2>Choose a colour</h2>
            </div>
            <span className="shade-count">{shades.length} shades</span>
          </div>

          <div className="filters" role="group" aria-label="Filter shades by family">
            {filters.map((filter) => (
              <button
                className={`filter-button${activeFamily === filter.family ? " is-active" : ""}`}
                type="button"
                data-action="filter"
                data-family={filter.family}
                aria-pressed={activeFamily === filter.family}
                key={filter.family}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="swatch-grid" aria-label="Available shades">
            {visibleShades.map((shade) => (
              <button
                className={`shade-swatch${selectedCode === shade.code ? " is-selected" : ""}`}
                type="button"
                data-shade-code={shade.code}
                data-family={shade.family}
                aria-label={`${shade.name}, ${shade.code}`}
                aria-pressed={selectedCode === shade.code}
                key={shade.code}
              >
                <span
                  className={`swatch-colour shade-colour--${shade.code}`}
                  aria-hidden="true"
                />
                <span className="swatch-details">
                  <span className="swatch-name">{shade.name}</span>
                  <span className="swatch-code">{shade.code}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <aside className="preview-panel" aria-label="Shade preview and favourites">
          <div className="section-heading preview-heading">
            <div>
              <p className="eyebrow">ROOM PREVIEW</p>
              <h2>On your wall</h2>
            </div>
            <span className="preview-indicator" aria-hidden="true" />
          </div>

          <div className="sample-room">
            <div
              className="sample-wall"
              aria-label="Sample wall"
              style={{ backgroundColor: selectedShade?.hex ?? "#E9D8BD" }}
            />
            <div className="sample-floor" aria-hidden="true" />
            <div className="sample-plant" aria-hidden="true">
              <span className="plant-leaf plant-leaf-one" />
              <span className="plant-leaf plant-leaf-two" />
              <span className="plant-leaf plant-leaf-three" />
              <span className="plant-stem" />
              <span className="plant-pot" />
            </div>
            <div className="sample-frame" aria-hidden="true">
              <span />
            </div>
          </div>

          <div className="selected-shade" aria-live="polite">
            <div className="selected-copy">
              <p className="eyebrow">SELECTED SHADE</p>
              <h3>{selectedShade?.name ?? "Choose a swatch"}</h3>
              <p className="shade-code">
                {selectedShade
                  ? `${selectedShade.code} · ${selectedShade.hex}`
                  : "Tap a colour to preview it"}
              </p>
            </div>
            <button
              className={`favourite-button${selectedIsFavourite ? " is-favorited" : ""}`}
              type="button"
              data-action="toggle-favourite"
              aria-pressed={selectedIsFavourite}
              disabled={!selectedShade}
            >
              <span className="heart" aria-hidden="true">
                {selectedIsFavourite ? "♥" : "♡"}
              </span>
              <span>{selectedIsFavourite ? "Saved" : "Favourite"}</span>
            </button>
          </div>

          <p
            className={`status-message${message ? " is-visible" : ""}`}
            role="status"
            aria-live="polite"
          >
            {message}
          </p>

          <div className="favourites-section">
            <div className="section-heading favourites-heading">
              <div>
                <p className="eyebrow">YOUR SHORTLIST</p>
                <h2>Favourites</h2>
              </div>
              <span className="favourite-count">{favouriteCodes.length} / 5</span>
            </div>
            <ul className="favourites-list" aria-label="Favourite shades">
              {favouriteShades.map((shade) => (
                <li className="favourite-item" key={shade.code}>
                  <span
                    className={`favourite-chip shade-colour--${shade.code}`}
                    aria-hidden="true"
                  />
                  <span className="favourite-item-name">{shade.name}</span>
                  <span className="favourite-item-code">{shade.code}</span>
                  <button
                    className="remove-favourite"
                    type="button"
                    data-action="remove-favourite"
                    data-shade-code={shade.code}
                    aria-label={`Remove ${shade.name} from favourites`}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
            {favouriteShades.length === 0 && (
              <p className="empty-favourites">
                Your saved shades will appear here.
              </p>
            )}
          </div>
        </aside>
      </section>

      <footer className="page-footer">
        <span className="footer-dot" aria-hidden="true" />
        <p>Made for imagining a home in colour.</p>
      </footer>
    </main>
  );
}

export default App;
