# Updating Recent Educational Trips

The section combines existing school photographs and completed district exposure visits in one gallery. School photographs do not imply a district-to-institution mapping. Districts and institutions
are intentionally separate lists: their individual mappings are not confirmed.
Do not turn these into district-specific trip cards until those mappings are supplied.

1. Edit `src/data/recent-trips.json`. Only use confirmed information supplied by
   Edutrip. Omit unconfirmed dates, participant counts, testimonials, activities,
   outcomes and proposed or approval-pending institutional visits.
2. Photographs live in `assets/recent-trips/`. Each photograph has 480, 960 and
   1600-pixel WebP variants (never upscale a smaller original). Preserve the original
   photograph separately, correct EXIF orientation and strip EXIF metadata on export.
   Update the paths and actual image dimensions in the JSON. The `source` field
   records the original supplied filename; it is not rendered on the website.
3. Add descriptive, factual alt text based on what is visible. Avoid identifying
   a district from an image without confirmation. Keep captions equally factual.
4. Run `python scripts/build_recent_trips.py` to regenerate the static HTML.
   No JavaScript fetch or build tool is required by visitors. Pillow is only needed
   if processing new images; rebuilding the HTML uses the Python standard library.
5. Preview on localhost, check desktop and mobile, and test photo controls, Escape,
   keyboard focus and the enquiry link. Do not submit the live enquiry form as a test.

The first photo is the cover; the remaining photos form the gallery. The responsive
styles are in `src/styles/recent-trips.css`; the native dialog viewer is in
`src/scripts/recent-trips.js`. The CTA targets the existing `#contact` enquiry form.

Nothing in this workflow publishes or deploys the site.

The generator also rebuilds ImageGallery structured data from the same photo records. Keep page metadata factual; do not add ranking claims, ratings or unsupported outcomes. Localhost changes cannot be indexed by Google or Gemini. Publishing and subsequent discovery are separate steps and are not performed here.
