# Luther Anderson

This portfolio presents nine interactive case studies in software engineering, data analytics and business analysis. It runs as a static site with plain HTML, CSS and JavaScript. The demos use sample data. They do not access employer systems, submit orders, or send messages. Closing a project clears its inputs. Only the color theme persists in the browser.

## Preview

Extract the archive into its own folder and open `index.html` in a browser. Alternatively, run `python3 -m http.server 8000` in the extracted folder and open `http://localhost:8000`.

## Publish to GitHub Pages

1. Open [the portfolio repository](https://github.com/lutheranders1/GA-First-Portfolio-website) on GitHub. Start a branch from `main` so you can review the changes before publishing.
2. Use **Add file** and **Upload files**. Drag all the extracted files and the whole `assets` folder onto the upload page. Keep `index.html` at the top level. Leave the ZIP itself out of the repository.
3. Check that the new `index.html` replaces the old one and that the PDF, fonts, licenses and images retain their paths under `assets/`. Review the résumé, contact information and work figures before making them public.
4. Commit to the branch, open a pull request against `main` and merge when ready. The old `bio.html`, `projects.html` and `resume.html` paths lead to the new sections or PDF. The old `styles.css` and `script.js` files are unused by the new site.
5. If Pages uses branch deployment, check **Settings → Pages** for `main` and `/ (root)`. Once the [Pages deployment](https://github.com/lutheranders1/GA-First-Portfolio-website/deployments/github-pages) succeeds, open [the public site](https://lutheranders1.github.io/GA-First-Portfolio-website/). Check a case study, the PDF and the email link. A revert of the merge commit restores the previous version.

## Editing the portfolio

- `index.html` contains the introduction, professional history, biography, training and contact links.
- `projects.js` contains case study text, project identifiers, technology lists, screenshots and GitHub references.
- `main.js` manages navigation, filters, project artwork and interactive demos. When updating the email address, also change the copy button value here.
- `terrain.js` draws the animated landscape and positions the three shortcuts. It respects reduced motion preferences.
- `style.css` contains layout, breakpoints, typography and theme colors. `icons.js` contains the SVG icons.
- To update the public résumé, replace `assets/Luther-Anderson-Resume.pdf` with a PDF of the same name.

Each case study has a shareable link. Append `#dispatch`, `#store`, `#performance`, `#watch`, `#counts`, `#notifications`, `#task`, `#diner` or `#heat` to the site URL. Keep these identifiers stable when changing titles.

The site bundles Inter, DM Mono and Lucide assets with their licenses in `assets/`.
