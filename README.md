# Literary Philadelphia

An interactive map of where writers lived in Philadelphia, and the places they put into their work. Modeled on Tyechia Lynn Thompson's [Baldwin's Paris](https://baldwinsparis.com/).

**Live site:** https://26ghan-cmd.github.io/docker/ (once GitHub Pages is turned on; see below)

This site lives on the `literary-philadelphia` branch of this repository, separate from the `main` branch.

- Round pins: places a writer lived or worked.
- Diamond pins: places that appear in their writing, with the quotation.
- Pin color: the author.

## Adding places and authors

Everything on the map comes from two spreadsheet files in the `data` folder. You never need to edit the HTML.

| File | One row per | Columns |
|---|---|---|
| `data/places.csv` | place | `author, type, work, quote, page, place, historical_address, modern_address, dates, source, notes, lat, lon` |
| `data/authors.csv` | author | `author, color` |

### Easiest: the Add a Place page

1. Open **[add.html](https://26ghan-cmd.github.io/docker/add.html)** on the live site (also linked at the bottom of the map page).
2. Pick an author, or choose **New author…** and pick a color.
3. Type the address and click **Find**, or just click the map, to set the pin.
4. Fill in the rest and click **Add to list**. Repeat for as many places as you like.
5. Click **Copy rows**, open `data/places.csv` on GitHub, click the pencil icon, paste at the end, and click **Commit changes**.
6. For a new author, paste their line into `data/authors.csv` the same way.

The site updates a minute or two after you commit.

### Other ways

- **Edit on GitHub directly.** Open `data/places.csv`, click the pencil, and add a line. Columns you don't need can be left empty, but every row needs `author`, `place`, `lat` and `lon`.
- **From a spreadsheet.** Open `places.csv` in Google Sheets or Excel, add rows, then export it as CSV (File → Download → Comma-separated values) and upload it to the `data` folder on GitHub, replacing the old file. Keep the header row exactly as it is.

### Rules of thumb

- `type` is either `Lived` or `Wrote about`.
- A new author can appear in `places.csv` without being in `authors.csv`. They'll get a color automatically. Add them to `authors.csv` only to choose their color or their place in the author list.
- The author's name must be spelled the same way in every row.
- Leave out quotation marks around quotes. The site adds them.
- Get `lat` and `lon` from the Add a Place page, or right-click a spot in Google Maps and click the numbers at the top of the menu to copy them.

## Publishing with GitHub Pages

In the repository, go to **Settings → Pages**. Under "Build and deployment", set **Source** to "Deploy from a branch", choose the **literary-philadelphia** branch and the **/ (root)** folder, and click **Save**. The site appears at https://26ghan-cmd.github.io/docker/ within a few minutes.

## Running it on your own computer

The pages read the CSV files, which browsers block when you double-click an HTML file. From this folder, run:

```
python3 -m http.server
```

Then open http://localhost:8000.

## Credits

Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Map library: [Leaflet](https://leafletjs.com/). Inspired by *Baldwin's Paris* by Tyechia Lynn Thompson.
