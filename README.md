# Workshop Series website

A dependency-free static website ready for GitHub Pages.

## Customize

Edit `site-data.js`. It contains the workshop name, introduction, latest edition, past editions, shared-task links, contact email, and GitHub URL. The HTML and CSS normally do not need to be changed.

### Edit the 2027 workshop page

The 2027 page uses Jekyll and Markdown, following the same maintenance pattern as the [Neurips](https://neurips2022-enlsp.github.io/) workshop site.

- Edit `2027/index.md` for all visible content: news, overview, call for papers, dates, submission instructions, speakers, shared tasks, organizers, and contact details.
- The short YAML block at the top controls the title, venue, date, and location in the page banner.
- `_layouts/workshop.html` contains the shared page frame and navigation. It normally does not need editing.
- `2027/styles.css` contains the visual styling. It normally does not need editing.

Markdown example:

```markdown
## New section

- A list item
- Another list item

[Submission site](https://example.com)
```

## Preview locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish as an organization homepage

1. In the `codi-crac` GitHub organization, create a **public** repository named exactly `codi-crac.github.io`.
2. Upload all files from this folder to the repository root and commit them to `main`.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
5. The website will be available at `https://codi-crac.github.io/` after GitHub finishes the deployment.

For future editions, create a separate repository such as `2027` and link to `https://ORGANIZATION.github.io/2027/`, or link to any existing external workshop website.
