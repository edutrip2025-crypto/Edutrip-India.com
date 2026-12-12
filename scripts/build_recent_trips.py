"""Rebuild the static Recent Trips section after editing src/data/recent-trips.json.

Uses the Python standard library; run from any working directory.
"""
import json
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'src/data/recent-trips.json').read_text(encoding='utf-8'))


def photo(item, cover=False):
    sizes = item['sizes']
    small, medium, large = (sizes[str(n)] for n in (480, 960, 1600))
    for size in sizes.values():
        if not (ROOT / size['src']).is_file():
            raise FileNotFoundError(size['src'])
    return f'''<button type="button" class="recent-trips-photo{' recent-trips-cover' if cover else ''}"
      data-recent-photo data-full="{escape(large['src'])}" aria-label="View photo: {escape(item['alt'])}">
      <img src="{escape(medium['src'])}"
        srcset="{escape(small['src'])} {small['width']}w, {escape(medium['src'])} {medium['width']}w, {escape(large['src'])} {large['width']}w"
        sizes="{'(max-width: 900px) 90vw, 45vw' if cover else '(max-width: 600px) 90vw, (max-width: 900px) 44vw, 28vw'}"
        width="{medium['width']}" height="{medium['height']}" loading="lazy" decoding="async"
        alt="{escape(item['alt'])}">
      <span>{escape(item['caption'])}</span>
    </button>'''


def tags(items):
    return '<ul class="recent-trips-tags">' + ''.join(f'<li>{escape(x)}</li>' for x in items) + '</ul>'


start = '<!-- BEGIN RECENT EDUCATIONAL TRIPS (generated; see docs/RECENT_TRIPS.md) -->'
end = '<!-- END RECENT EDUCATIONAL TRIPS -->'
schema = {
    '@context': 'https://schema.org', '@type': 'ImageGallery',
    '@id': 'https://www.edutripindia.com/#recent-trips',
    'url': 'https://www.edutripindia.com/#recent-trips',
    'name': data['heading'], 'description': data['description'],
    'about': ['School educational trips', 'District exposure visits'],
    'hasPart': [
        {'@type': 'ImageObject', 'contentUrl': 'https://www.edutripindia.com/' + item['sizes']['1600']['src'],
         'caption': item['caption'], 'description': item['alt']}
        for item in data['photos']
    ]
}
section = f'''{start}
      <section id="recent-trips" class="page" data-theme="mist" aria-labelledby="recent-trips-heading">
        <span id="trip-gallery" aria-hidden="true"></span>
        <div class="page-content">
          <div class="recent-trips-intro">
            <div>
              <p class="recent-trips-eyebrow">From our journeys</p>
              <h2 id="recent-trips-heading">{escape(data['heading'])}</h2>
              <p class="recent-trips-lead">{escape(data['description'])}</p>
            </div>
            {photo(data['photos'][0], True)}
          </div>
          <div class="recent-trips-facts">
            <div><h3>Exposure visit districts</h3>{tags(data['districts'])}</div>
            <div><h3>Institutions visited across the exposure trips</h3>{tags(data['institutions'])}</div>
          </div>
          <p class="recent-trips-note">{escape(data['note'])}</p>
          <div class="recent-trips-gallery-heading">
            <h3 id="recent-trips-gallery-heading">School trips &amp; exposure visits</h3>
            <p>Select a photograph to explore</p>
          </div>
          <div class="recent-trips-gallery" role="group" aria-labelledby="recent-trips-gallery-heading">
            {''.join(photo(item) for item in data['photos'][1:])}
          </div>
          <div class="recent-trips-cta">
            <p>Where will your next learning journey take you?</p>
            <a class="btn-primary" href="#contact">Plan a Similar Trip</a>
          </div>
        </div>
      </section>
      <script type="application/ld+json">{json.dumps(schema, ensure_ascii=False).replace('<', chr(92) + 'u003c')}</script>
{end}'''
path = ROOT / 'index.html'
page = path.read_text(encoding='utf-8')
if start in page:
    before, rest = page.split(start, 1)
    _, after = rest.split(end, 1)
    page = before + section + after
else:
    anchor = '      <!-- Page 4: Trip Gallery -->'
    if anchor not in page:
        raise ValueError('Gallery insertion point not found')
    page = page.replace(anchor, section + '\n\n' + anchor, 1)
path.write_text(page, encoding='utf-8')
print('Rebuilt Recent Educational Trips with', len(data['photos']), 'photos.')
