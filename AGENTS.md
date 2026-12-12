# Rebuild Bingfan Wu’s academic homepage

Work in the local checkout of `serelive.github.io`. Fully rewrite the public website in English and update the existing `Resume.tex` in place. Build the updated CV PDF and make it available from the site. The audience is a researcher or prospective mentor who wants to understand what Bingfan is studying, what he has worked on, and how to reach him.

## Content and navigation

Read `materials.md` before editing. Use its draft prose as a starting point and its dated records to resolve conflicts with the old site. Write in the first person. Lead with Bingfan’s academic identity and one research question. Give his current VISoR work a short paragraph of its own. Describe theoretical questions as interests, imaging work through actual contributions, and computer science as a minor in progress.

Make the homepage, research content, downloadable CV, and contact link easy to find. Research may live on the homepage or on a dedicated page. Place an **Interests** group in the navigation or on the homepage. Create four distinct pages, each reachable by a normal link and by its own URL.

| Page title | Page body |
| --- | --- |
| Philosophy | Under construction. |
| Psychology | Under construction. |
| Trading | Under construction. |
| Writing | Under construction. |

Use the shared navigation and a visible page title on each. Omit sample entries, invented publications, and empty academic sections.

## Visual direction

Design a black-and-white academic site with a clear reading order and generous margins. Use typography, alignment, and whitespace to distinguish the name, section headings, prose, and links. A restrained serif for headings and a readable body face would fit. Keep paragraphs at a comfortable line length and links recognizable in monochrome.

Include one understated neuroscience detail. For example, a small static branching neurite drawing could sit beside the introduction and recede on a narrow screen. Treat a schematic used as ornament as decorative for assistive technology. Leave the choice of layout, typography, and motif to the implementer.

## Update the CV

Locate the source corresponding to the old `Resume.pdf`. Edit that TeX source and compile it using the repository’s working toolchain. Use the updated degree, GPA, cohort rank, and ranking period in `materials.md`. Replace stale course statuses and make room for research experience before extracurricular activities. Use concise descriptions that say what Bingfan actually did. Retain relevant awards and skills as space allows.

Use the public name **Bingfan Wu** throughout. Carry the same site and contact links into the CV, resolving the email discrepancy as described in `materials.md`. Use a clean monochrome layout and check the rendered PDF for clipped text, awkward breaks, and functional links. Point the site’s CV link to this newly compiled file.

## Repository and verification

After each coherent change, verify it and commit it locally without waiting for a separate request. Stage only files or hunks from that change, including any regenerated site pages. Leave unrelated user edits untouched. Pushing and deployment require a separate request.

1. Inspect the checkout, existing routes, assets, build commands, and GitHub Pages publishing configuration. Reuse the working deployment mechanism and preserve unrelated local changes. If the repository uses a custom domain, retain the configuration and flag any conflict with the requested URL.
2. Keep transcripts, rank proof, and editorial handoff files out of the published output. If Pages serves directly from a branch, check which files that configuration exposes. Use only the public-facing CV and intended site assets.
3. Build and preview locally. Check the homepage on a phone-width screen and a desktop screen, follow all four interest links, reload their URLs directly, and open the CV from the rendered site. Check keyboard navigation, visible focus, and contact link destinations.
4. Report the changed paths, the commands used to build the site and CV, and any unresolved factual or build issue. The requested handoff is a working local revision. Deployment requires a separate request from the author.
