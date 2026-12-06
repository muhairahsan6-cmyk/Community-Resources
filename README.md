# Commonplace

A responsive neighborhood resource guide with separate Community News, Find Resources, and Google Maps tabs. Recent news is fetched from Google News feeds. Nearby resource listings are fetched from OpenStreetMap and include location-specific map details when available.

## Website

Visit the live site: <https://muhairahsan6-cmyk.github.io/Community-Resources/>

## Run locally

Open `index.html` in a browser, or serve the project directory:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

News results show Google News headlines from the last 30 days. Nearby resources are OpenStreetMap/Nominatim search results within 5 miles of a US city or ZIP code, with up to 40 matches per search phrase. Coverage and tagged details vary, so results are not a guaranteed complete or verified directory. Resource searches are rate-limited to follow the public Nominatim service policy. The entered city or ZIP is sent to OpenStreetMap/Nominatim and Google News via RSS2JSON to retrieve results. Photos use map metadata when available and otherwise are illustrative category images. The app uses Google Maps for its map view.