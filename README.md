# Beibei Jing — Academic Website

Website: https://x-motion.github.io/

Static HTML, CSS, and JavaScript, published by GitHub Pages from the root of `main`. `.nojekyll` keeps publication simple; no build or package installation is required.

## Pages

- `index.html`: personal introduction, a selectable motion demonstration, and all publications. `#publications` opens the archive; existing paper and year anchors remain available.
- `about.html`: biography, current affiliation, education, research experience, honors, and contact.
- `projects.html`: 16 motion demonstrations with captions and project resources.
- `cv.html`: academic CV with a Print / Save PDF action and A4 print styles.

The shared visual system is in `style.css`: self-hosted Lato, cool white surfaces, dark ink, and marine teal. Navigation and layout adapt to phones, tablets, and desktops. Motion previews are muted, load near the viewport, pause when not visible, and respect reduced-motion preferences.

## Editing

Publication records are in `index.html`; keep the full author list, factual status, source links, and public paper IDs. Add the corresponding record to `cv.html`. BibTeX entries live in the `citations` object in `app.js`; a publication button's `data-citation` value must match that object's key and its inline panel ID. Citation panels support copying and downloading `.bib` files.

Photos, figures, videos, citation metadata, and fonts are in `assets/`. Motion demonstrations come from the author's MoVT and RV2M project pages and research presentation materials. UniMoFlow's teaser is linked from its authors' project website. No speculative figure is added for a paper without an available image. Lato uses the SIL Open Font License in `assets/fonts/OFL.txt`.

Citation counts retain their source and historical verification date. Do not silently present old counts as current. Keep factual education and publication affiliations distinct from the author's current employment.

When changing the shared stylesheet or application script, update their cache version in all four HTML heads. Check the four pages at phone and desktop widths, the motion picker and pause controls, all citation panels, internal links, and the CV's print output before publishing.
