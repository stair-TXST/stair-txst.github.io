# STAIR Lab website

Website of STAIR Lab (Software Engineering for Trustworthy AI Research), Department of Computer Science, Texas State University. Directed by Dr. Shibbir Ahmed.

Plain static site for GitHub Pages: no build step, no dependencies.

## Updating content

Almost everything lives in **`assets/js/data.js`**:

- **New paper:** copy an entry in `publications`, edit it, and put it at the top. `type` is `conference`, `journal`, or `workshop`; `thrust` is `agents`, `llm4se`, or `trust`; `links` can hold `pdf`, `arxiv`, `code`, `doi`, or `slides`.
- **News:** add an entry at the top of `news`. `tag` is `award`, `paper`, `talk`, `people`, or `service`.
- **People:** add or edit entries in `people`. `group` is `pi`, `phd`, `ms`, `ug`, or `alumni`. Lab members' names are highlighted automatically in author lists.
- **Photos:** put a square photo (about 400x400) in `assets/img/people/` and set `photo: "assets/img/people/<file>.jpg"`. Without a photo, initials are shown.

## Files

- `index.html`, `research.html`, `people.html`, `publications.html`, `news.html`: pages
- `assets/css/style.css`: design (colors from the lab logo)
- `assets/js/main.js`: renders the header, footer, and page content from `data.js`
- `assets/img/`: logo variants, favicon, people photos

## Preview locally

    python3 -m http.server 8000

then open http://localhost:8000
