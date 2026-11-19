# Bingfan Wu’s academic homepage

Plain English HTML/CSS website for GitHub Pages. No client-side JavaScript or external fonts are required.

## Build and preview

```sh
sh tools/build-cv.sh
ruby tools/build-site.rb
ruby -run -e httpd _site -p 8000
```

Open http://localhost:8000/. The CV command uses the installed `latexmk`/pdfLaTeX toolchain and copies the result to [documents/Resume.pdf](documents/Resume.pdf). Its fallback creates missing TeX formats locally, without changing the system installation. It requires TeX Live and Latin Modern fonts. Preview requires Ruby and WEBrick.

Edit homepage copy in [templates/home.html](templates/home.html), the shared page layout in [templates/layout.html.erb](templates/layout.html.erb), navigation and page generation in [tools/build-site.rb](tools/build-site.rb), styling in [styles/index.css](styles/index.css), and the original CV source in [materials/Resume.tex](materials/Resume.tex). Rebuild after editing. Commit the generated HTML and public PDF alongside their sources when ready to publish.

## Publishing and privacy

The existing root-level HTML and [CNAME](CNAME) are retained. No deployment was performed or workflow replaced. This checkout has no GitHub Actions publishing workflow; the remote Pages branch/folder setting could not be confirmed because the GitHub API was rate-limited. Before deployment, verify that Pages uses the existing root branch/Jekyll build. Do not upload the whole checkout as a raw artifact.

[_config.yml](_config.yml) excludes materials, editorial instructions, tooling, and templates from branch-based Jekyll output. The local builder creates [_site/](_site/) using an explicit public-file allowlist. Private source PDFs and editorial materials are ignored by Git; the updated TeX source is intentionally trackable but excluded from Pages. Git ignore rules do not remove already published files from repository history.

The retained custom domain is **serelive.com**. The requested homepage link in the site and CV is **https://serelive.github.io/**; GitHub Pages may redirect this URL to the custom domain. Resolving that difference requires the author’s domain decision before deployment.

## Local verification (19 November 2026)

- Compiled and visually inspected the one-page CV; verified all three PDF URI annotations.
- Opened the rendered site’s CV link.
- Followed all four interest links and reloaded each URL directly; checked titles and placeholder text.
- Checked phone rendering, phone and desktop layout geometry, keyboard focus, and email destinations. No horizontal overflow was found at the measured 312px and 1152px viewport widths.
- Desktop screenshots from the integrated browser did not match its reported viewport geometry; a reliable desktop visual capture remains outstanding. The browser integration became unavailable during the final attempt.
- Confirmed the preview artifact contains only intended HTML, CSS, avatar, public CV, and CNAME.
- Jekyll is not installed locally, so the local build uses the static allowlist builder; remote Pages configuration remains unverified.

Unused legacy fonts, images, animation scripts, and stylesheets have been removed. Generated preview and TeX cache files are ignored; private reference materials remain local. The existing CV page URL is retained for incoming links.

The reference materials provide no research start date or public Branchfold URL; neither was invented.
