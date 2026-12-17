// Shared by index.html and add.html: reads data/authors.csv and data/places.csv.

// Colors given to authors who are not listed in authors.csv (or have no color there).
const SPARE_COLORS = ["#8b4513", "#4b0082", "#008b8b", "#9acd32", "#dc143c", "#4682b4",
                      "#9932cc", "#556b2f", "#cd5c5c", "#20b2aa", "#a0522d", "#5f9ea0"];

// Turns CSV text into a list of objects keyed by the header row.
// Handles quoted fields, commas and line breaks inside quotes, and "" as an escaped quote.
function parseCSV(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const nonEmpty = rows.filter(r => r.some(v => v.trim() !== ""));
  if (!nonEmpty.length) return [];
  const header = nonEmpty[0].map(h => h.trim().toLowerCase());
  return nonEmpty.slice(1).map(r => Object.fromEntries(header.map((h, i) => [h, (r[i] || "").trim()])));
}

// Writes one CSV field, quoting it when needed.
function csvField(v) {
  v = v == null ? "" : String(v);
  return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
}

const PLACE_COLUMNS = ["author", "type", "work", "quote", "page", "place", "historical_address",
                       "modern_address", "dates", "source", "notes", "lat", "lon"];

// Reads both files. Returns { authors: [{name, color}], places: [...], skipped: [...] }.
async function loadData() {
  const get = async path => {
    const res = await fetch(path, { cache: "no-cache" });
    if (!res.ok) throw new Error(`Could not load ${path} (${res.status})`);
    return parseCSV(await res.text());
  };
  const [authorRows, placeRows] = await Promise.all([get("data/authors.csv"), get("data/places.csv")]);

  const authors = [];
  const byName = new Map();
  const addAuthor = (name, color) => {
    if (!name || byName.has(name)) return;
    const a = { name, color: color || SPARE_COLORS[(authors.length) % SPARE_COLORS.length] };
    authors.push(a); byName.set(name, a);
  };
  authorRows.forEach(r => addAuthor(r.author, r.color));

  const places = [], skipped = [];
  placeRows.forEach(r => {
    const lat = parseFloat(r.lat), lon = parseFloat(r.lon);
    const type = /^w/i.test(r.type) ? "Wrote about" : "Lived";
    if (!r.author || !r.place || isNaN(lat) || isNaN(lon)) { skipped.push(r); return; }
    addAuthor(r.author); // an author who appears only in places.csv still gets listed and colored
    places.push({
      id: places.length, author: r.author, type, work: r.work, quote: r.quote, page: r.page,
      place: r.place, hist: r.historical_address, modern: r.modern_address, dates: r.dates,
      source: r.source, notes: r.notes, lat, lon
    });
  });
  return { authors, places, skipped };
}
