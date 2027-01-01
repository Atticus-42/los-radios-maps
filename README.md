# Los Radios map builder

Builds the phone coverage maps (Smart, Globe and DITO) that Los Radios downloads, from public terrain and tower lists.

The maps are estimates from the Longley-Rice model, never measurements.

- `build.mjs` runs one part of a map, or joins finished parts into the map.
- `cli.mjs` and `worker.mjs` are the built program.
- The terrain, land cover and tower lists come from [los-radios-packs](https://github.com/Atticus-42/los-radios-packs).
- **Check build** models one province three ways and fails if the maps differ by one byte.
- **Island terrain** downloads and packs the ground height (Copernicus DEM GLO-30) and land cover for Visayas and Mindanao.
- **Country map** models Luzon, Visayas and Mindanao together and cuts one pack for each.
- **Full map** models the whole map in parts on many machines and joins them.

See `CREDITS.md` for the data sources.
