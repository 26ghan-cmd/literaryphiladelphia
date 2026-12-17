# Literary Philadelphia

An interactive map of where writers lived in Philadelphia, and the places they put into their work.

**Live site: https://26ghan-cmd.github.io/literaryphiladelphia/**
**Add a place: https://26ghan-cmd.github.io/literaryphiladelphia/add.html**

On the map:

- **Round pins** mark places a writer lived or worked.
- **Diamond pins** mark places that appear in their writing, with the quotation that names the place.
- **Pin color** shows the author. The list on the left shows or hides each writer.

---

## Background: modeled on *Baldwin's Paris*

This project is modeled on [*Baldwin's Paris*](https://baldwinsparis.com/), a digital humanities project by Tyechia Lynn Thompson. *Baldwin's Paris* is an interactive map of Paris that pins the places James Baldwin refers to across ten of his published works. Each marker gives the place's name and the passage where Baldwin describes or uses it, and markers are color-coded by the work they come from, so a reader can follow one book through the city or see where several books overlap. One review of the project points to the natural next step: the same approach applied to another city.

*Literary Philadelphia* takes that method to Philadelphia, with three changes:

1. **Many writers instead of one.** The map follows writers from Benjamin Franklin, who arrived at the Market Street wharf in 1723, to John Edgar Wideman, whose *Philadelphia Fire* (1990) returns to the 1985 MOVE bombing on Osage Avenue. Colors mark the author rather than the book.
2. **Two kinds of geography.** *Baldwin's Paris* maps the city as it appears in Baldwin's writing. This map adds where each writer actually lived and worked (round pins) beside the places their writing names (diamond pins). That shows where biography and literature meet, such as Du Bois living inside the Seventh Ward he was surveying, and where they don't.
3. **Open, editable data.** Every place is a row in a plain spreadsheet file, so new writers and locations can be added without touching any code (see below).

Some choices made along the way:

- Walt Whitman lived across the Delaware in Camden, N.J. He's included for the ferry crossings he wrote about in *Specimen Days*.
- Sonia Sanchez's Germantown home is a private residence and is left off the map. Her pin marks Temple University, where she taught from 1977 to 1999.
- Sources disagree on where Du Bois lived in 1896–97 (700 Lombard St. or the College Settlement on Rodman St.), so both are shown.
- Where a building is gone or a source gives only a street, the pin is approximate and the place's notes say so.

---

## How to add new locations

Everything on the map comes from two files in the `data` folder:

| File | What it holds |
|---|---|
| `data/places.csv` | One row per place. This is the file you'll edit most. |
| `data/authors.csv` | One row per author, with the color of their pins. Optional for new authors. |

You never need to edit the HTML. When you save a change to either file on GitHub, the site updates by itself, usually within one or two minutes.

### Method 1: the Add a Place page (easiest)

This page fills in the spreadsheet row for you, including the map coordinates.

**Step 1. Open the page.**
Go to **https://26ghan-cmd.github.io/literaryphiladelphia/add.html**. There's also a link at the bottom of the map page. Existing places show as faint dots, so you can see what's already there.

**Step 2. Choose the author.**
Pick them from the **Author** menu. For a writer who isn't on the map yet, choose **New author…** at the bottom of the menu, type their full name, and pick a pin color.

**Step 3. Choose the kind of place.**
- **Lived or worked here**: a home, school, workplace, church or grave.
- **Appears in the writing**: a place named in one of their works. This adds three more boxes: **Work**, **Quotation** and **Page**.

**Step 4. Name the place.**
Use the name a reader would recognize, like "Mother Bethel AME Church" or "Market Street wharf." This is the title shown on the map.

**Step 5. Set the pin.** Either:
- type the address in **Find the address** and click **Find**. The pin drops on the map; check it and drag it if it's slightly off. Or
- click the right spot on the map. This works best for demolished buildings or places with no address.

The latitude and longitude boxes fill in automatically.

**Step 6. Fill in the details.** All of these are optional, but the more you add, the better the place's panel reads.

| Box | What to put | Example |
|---|---|---|
| Historical address | The address as your source gives it | `617 Carver (now Rodman) St.` |
| Modern address | Today's address | `S 6th St & Rodman St` |
| Date(s) | When the writer was there, or when the event happened | `1896–97` |
| Work | Title and year (only for "Appears in the writing") | `The Philadelphia Negro (1899)` |
| Quotation | The passage that names the place. Leave off the quotation marks; the site adds them. | `landed at the Market-street wharf` |
| Page | The page number in your edition | `24` |
| Source | Where the information comes from | `NPS; PHMC historical marker` |
| Notes | One or two sentences shown under the place's name | `The building is gone. Pin marks the intersection.` |

**Step 7. Add it to your list.**
Click **Add to list**. The row appears under **Your new rows**, and the form clears for the next place. Add as many as you like. The list is kept if you reload the page.

**Step 8. Copy the rows.**
Click **Copy rows**. (If your browser blocks copying, select the text in the box and copy it yourself.)

**Step 9. Paste them into `places.csv` on GitHub.**
1. Click the **data/places.csv on GitHub** link on the Add a Place page. It opens the file in GitHub's editor. (You need to be signed in to GitHub.)
2. Click at the very end of the last line, press **Enter** to start a new line, and paste.
3. Check there's no empty line between the old rows and your new ones.
4. Click **Commit changes…**, write a short message such as "Add three Fauset locations," leave **Commit directly to the main branch** selected, and click **Commit changes**.

**Step 10. If you added a new author.**
A second box under **Your new rows** shows the author's line, for example `Christopher Morley,#8b4513`. Paste it at the end of `data/authors.csv` the same way, so they keep the color you chose and appear in the author list in that order. If you skip this step, the author still shows up, with an automatic color.

**Step 11. Check the site.**
Wait a minute or two, then reload the live site. If the change hasn't appeared, wait another minute: you can watch the update under the repository's **Actions** tab, where a green check means it's live.

### Method 2: edit the file on GitHub directly

Good for a quick fix, like adding a page number or correcting a typo.

1. In the repository, open `data` → `places.csv`.
2. Click the **pencil icon** (Edit this file).
3. Change a value, or add a new line at the end in this order:

   ```
   author,type,work,quote,page,place,historical_address,modern_address,dates,source,notes,lat,lon
   ```

   For example, this is the row for Frances Harper's house:

   ```
   Frances E.W. Harper,Lived,,,,Frances Ellen Watkins Harper House,1006 Bainbridge St.,1006 Bainbridge St,1870/71 – 1911,"NPS (National Historic Landmark); PHMC marker","Harper's home for the last forty years of her life. Private residence.",39.9417,-75.1594
   ```

4. Click **Commit changes**.

Two rules when typing rows by hand:
- If a value contains a comma, wrap it in double quotes: `"Poe house, N. Seventh St."`.
- If a value contains a double quote, wrap the whole value in double quotes and double the inner quote: `"the ""ghost structure"" outline"`.

The Add a Place page handles both of these for you, which is the main reason it's the easier method.

### Method 3: use a spreadsheet

Good for adding many places at once.

1. Download `data/places.csv` (open it on GitHub and click the **download** icon).
2. Open it in Google Sheets (File → Import → Upload) or Excel.
3. Add rows underneath. Keep the header row and the column order exactly as they are.
4. Export as CSV: in Google Sheets, **File → Download → Comma-separated values (.csv)**; in Excel, **File → Save As → CSV UTF-8**.
5. Rename the file to `places.csv` if needed. On GitHub, open the `data` folder, click **Add file → Upload files**, drop the file in, and click **Commit changes**. It replaces the old one.

To get coordinates for a spreadsheet row: right-click the spot in Google Maps and click the two numbers at the top of the menu to copy them. The first number is `lat`, the second is `lon`.

### Column reference

| Column | Required | Meaning |
|---|---|---|
| `author` | Yes | Writer's name. Spell it exactly the same in every row, or they'll show up as two authors. |
| `type` | Yes | `Lived` or `Wrote about` |
| `place` | Yes | Place name shown on the map |
| `lat`, `lon` | Yes | Map coordinates, such as `39.9617` and `-75.1503`. Rows without them are skipped. |
| `work` | For "Wrote about" | Title, with the year in parentheses, e.g. `Philadelphia Fire (1990)`. Works are listed automatically under **Works referenced**. |
| `quote` | No | The passage, without quotation marks |
| `page` | No | Page number. If it's blank, the site shows "page to be added." |
| `historical_address` | No | Address as the source gives it |
| `modern_address` | No | Today's address |
| `dates` | No | Free text, e.g. `c. 1838–1842` |
| `source` | No | Where the information comes from |
| `notes` | No | Short description shown on the place's panel |

### Editing or removing a place

Open `data/places.csv` with the pencil icon, change or delete that row, and commit. To remove an author entirely, delete all their rows in `places.csv` and their line in `authors.csv`.

### Troubleshooting

- **A new place doesn't appear.** Check that the row has `author`, `place`, `lat` and `lon`. Then reload the page, or wait a couple of minutes for the update to finish.
- **An author appears twice in the list.** Their name is spelled differently in some rows (for example `W.E.B. Du Bois` and `W. E. B. Du Bois`). Make the spellings match.
- **The columns look shifted.** A value with a comma is missing its double quotes. Re-adding the place through the Add a Place page fixes it.
- **The pin is in the wrong spot.** The latitude and longitude may be swapped. In Philadelphia, `lat` is about 39.9 to 40.1 and `lon` is about -75.0 to -75.3.

---

## Publishing

The site is published with GitHub Pages from the `main` branch (**Settings → Pages**). Every commit to `main` republishes it automatically.

## Running it on your own computer

The pages read the CSV files, which browsers block when you double-click an HTML file. From this folder, run:

```
python3 -m http.server
```

Then open http://localhost:8000.

## Credits

Modeled on [*Baldwin's Paris*](https://baldwinsparis.com/) by Tyechia Lynn Thompson. Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Map library: [Leaflet](https://leafletjs.com/). Address search: [Nominatim](https://nominatim.org/).
