# Best Quality Foods

**https://mowleed2000.github.io/qualityfoods/**

That is the GitHub Pages address for `github.com/mowleed2000/qualityfoods`. It is not serving the site yet. A request on 7 December 2026 returned **HTTP 404**. Canonical, Open Graph, Twitter image, and LocalBusiness JSON-LD already use this URL.

Pushing `main` from this environment failed with:

```
fatal: could not read Username for 'https://github.com': No such device or address
```

`gh auth status` reports: `You are not logged into any GitHub hosts. To log in, run: gh auth login`. The GitHub connection used for reading the repo can see `mowleed2000/qualityfoods` (public, empty, and GitHub reports push and admin on that connection), but this shell has no git credential and the available GitHub tools cannot create commits or enable Pages. The owner needs to do the push and the Pages switch.

### Finish GitHub Pages

The site is plain static files. `index.html` is at the repository root. [`.github/workflows/pages.yml`](.github/workflows/pages.yml) publishes that root with GitHub Actions.

1. On a machine logged in as **mowleed2000**, or with a fine-grained personal access token for that account (Contents: Read and write, Pages: Read and write, and Administration: Read and write if the token must also turn Pages on), push this `main` branch to `https://github.com/mowleed2000/qualityfoods.git`. The repository is empty, so a normal push is enough. If this agent should do it, log `gh` in here or put that token where `git`/`gh` can use it, and grant the Cursor GitHub app access if a later run still cannot authenticate.
2. In the repository, open **Settings → Pages → Build and deployment**, and set **Source** to **GitHub Actions**.
3. The workflow runs on every push to `main`. The first run can take a minute. Then open `https://mowleed2000.github.io/qualityfoods/` and confirm HTTP 200, the new address, the phone link, and the hours.

A one-page site for Best Quality Foods, the family-run convenience store now at **4 E Bradbury Yard, Brentford TW8 8AN**. It announces the move, gives the hours and the phone number, and explains a regulars’ list that matches the recommendation in [`docs/research.md`](docs/research.md).

The old shop, Albany Parade, is mentioned once, in the line “We’ve moved from Albany Parade.” It is not used as an address anywhere else, including the map links and the structured data.

To preview before that, from this folder:

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

## What’s on the page

- The move, the new address, and Unit 12 (that is how the door is identified on the licence register).
- Directions to a Google Maps search for `4 E Bradbury Yard, Brentford TW8 8AN`. No map is embedded.
- Opening hours, and a line that says open or closed in the London time zone.
- A `tel:` link for 020 4631 1406.
- What the shop sells, including the off-sales range, with no drinks prices and no drinks discount.
- A regulars’ list: the counter book is the real method; the form is waiting for an endpoint.
- The Brentford Card, with the offer marked as coming soon. The card is £29 a year.
- A Deliveroo control that does not pretend to be a listing.
- The 5.0 Google rating. The “16 reviews” figure is from the Google listing screenshot supplied with the brief. Change it in the page and in the JSON-LD when the public count changes.
- Contact block, Open Graph tags, and `ConvenienceStore` schema for the new address only.

The shopfront is a line drawing of the glass door and the white fascia. There is no stock photograph.

## Placeholders still to replace

**Deliveroo.** No listing was found. The button is:

```html
<!-- TODO: replace href="#deliveroo-link-tbc" with the shop's Deliveroo URL. -->
<a id="deliveroo-link-tbc" href="#deliveroo-link-tbc">Deliveroo</a>
```

Put the real store URL in `href` and remove the placeholder id if you no longer need it. The words “Link to come” sit above the button until you do.

**Regulars’ form.** It does not store or send anything. The `onsubmit` handler blocks the post on purpose, so a name and mobile number cannot end up in a server log by accident.

```html
<!-- TODO: replace action="#loyalty-form-endpoint-tbc" with a real form endpoint,
     and remove the onsubmit blocker, before this collects names. -->
<form action="#loyalty-form-endpoint-tbc" method="post" onsubmit="event.preventDefault(); …">
```

When you have an endpoint (a form service the shop is happy to trust), set `action` to it, delete the `onsubmit` attribute, and delete the “Not connected” label. Until then, staff take names in the counter book. A QR code, if you print one later, should open `https://mowleed2000.github.io/qualityfoods/#loyalty` and only after that URL is actually live.

**Shopfront photograph.** The drawing is marked in `index.html` with `PHOTO SLOT`. When there is a real photo of the Bradbury Yard door:

```html
<img src="assets/shopfront.jpg" width="720" height="960" alt="Glass door and white fascia of Best Quality Foods at 4 E Bradbury Yard, Brentford.">
```

**Review count, canonical URL, map.** Update the “16” if it has moved. Update the canonical and `og:url` if Pages is served from another host. The map links are a search for the new address, not a saved Place ID.

## Screenshots

Taken from the local page, full height, at the two widths asked for:

- [`docs/preview-390.png`](docs/preview-390.png) — 390px wide
- [`docs/preview-1280.png`](docs/preview-1280.png) — 1280px wide

## Research

[`docs/research.md`](docs/research.md) covers the shop sites looked at, then Loyverse, Square Loyalty, SumUp, and a lightweight list (including Loopy Loyalty if a wallet pass is wanted later). Prices are quoted only from pages that were opened, with the URLs. The recommendation is the counter book: no new till, no monthly fee, no app.

## Type

Newsreader and Schibsted Grotesk, subset to the characters this page uses, in `fonts/`. Both are under the SIL Open Font License. The license text and the copyright lines are in [`fonts/OFL.txt`](fonts/OFL.txt).

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page |
| `css/styles.css` | Layout and type |
| `js/main.js` | Open or closed, in Europe/London |
| `assets/og.png` | Social image, 1200×630. `assets/og-card.html` is the source; reshoot it at 1200×630 if the wording changes |
| `assets/favicon.svg` | Tab icon |
| `.github/workflows/pages.yml` | GitHub Pages deploy |
| `docs/research.md` | The short research note |
