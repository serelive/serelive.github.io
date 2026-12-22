# Bingfan Wu’s academic homepage

Static HTML for GitHub Pages. Ruby generates the pages from ERB templates. The site serves its own fonts and SVG illustrations. Navigation and reading work without JavaScript.

## Build and preview

Run these commands from the repository root with Ruby and WEBrick installed.

```sh
ruby tools/build-site.rb
ruby -run -e httpd _site -b 127.0.0.1 -p 8080
```

Open <http://127.0.0.1:8080/>. The build regenerates `index.html`, `pages/*.html` and the local preview in `_site/`. Keep the generated HTML alongside the sources for branch-based publishing.

## Edit the site

- Change shared navigation and contact links in `templates/layout.html.erb`.
- Edit the introduction in `templates/home.html.erb`, the research links in `tools/build-site.rb` and the longer articles in `templates/research.html.erb`.
- Selected projects appear in `templates/home.html.erb`. The Branchfold page, interactive Gantt chart and Markdown checklist use `templates/branchfold.html.erb` and `assets/branchfold.js`. Both links to the hosted app use `BRANCHFOLD_URL` in `tools/build-site.rb`.
- The decorative illustration in `assets/tracts.svg` uses abstract curves. The theme switch and menu shortcuts live in `assets/site.js`. Edit styles in `styles/index.css`. Local font licenses are in `assets/fonts/`.
- To refresh the public CV, copy the author-approved PDF to `documents/Resume.pdf`. The site build uses that PDF as supplied. Keep CV sources in the ignored `materials/` directory. The legacy `tools/build-cv.sh` script requires a local `materials/Resume.tex` and overwrites the public PDF.

## Preview and publishing

Check both narrow and wide screens. Test the Interests menu with Tab, Enter and Escape. Follow each research and interest link and reload it. Check that the CV opens and the contact link uses the correct academic address.

Only serve the generated preview directory locally. The builder uses a public-file allowlist. For GitHub Pages branch builds, `_config.yml` excludes the private materials, editorial instructions, templates and tooling. Keep those exclusions in sync with the preview. Avoid uploading the whole checkout as a raw artifact.

The existing `CNAME` specifies `serelive.com`. GitHub Pages may redirect `https://serelive.github.io/` to that domain. Confirm the remote Pages configuration before deployment.
