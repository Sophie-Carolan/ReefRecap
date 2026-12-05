# Reef Recap — Sophie Carolan

A static academic website designed for free GitHub Pages hosting. No build step or paid website builder is required.

## Pages and editing

- `index.html`: about and introduction
- `research.html`: research interests and projects
- `publications.html`: publications and preprints
- `teaching.html`: teaching and resources
- `talks.html`: presentations and posters
- `cv.html`: education, experience, skills, and service
- `styles.css`: shared colours, typography, and responsive layout
- `assets/mark.svg`: site icon

Open `index.html` in your browser to preview. The pages are populated from the supplied 2026 CV and publication. The sidebar uses a CSS decagonal frame around the supplied portrait. The original CV download is in assets/documents. Publications link to Frontiers; the standalone paper PDF is intentionally not distributed here. The ICRS talk title has been added from the supplied presentation slide. NHSN talk details remain to be confirmed. Shared navigation and profile details appear in each HTML page, so update them consistently. Fonts load from Google Fonts with system fallbacks.

## Enable GitHub Pages

In Sophie-Carolan/ReefRecap, open Settings → Pages. Select Deploy from a branch, then main and / (root), and save. If the default branch differs, select that branch instead. Before attaching a domain, the site should be served at https://sophie-carolan.github.io/ReefRecap/.

GitHub Free requires a public repository for Pages. If the repository is private, decide whether to make its source public or use a plan supporting Pages from private repositories. No repository visibility changes have been made.

## Attach reefrecap.com

The CNAME file declares reefrecap.com as the intended domain. It alone does not configure hosting or DNS.

1. In your GitHub account Settings → Pages, verify reefrecap.com using the TXT record GitHub provides. This record is specific to your account.
2. Enable Pages in the repository, then set its custom domain to reefrecap.com.
3. In Squarespace domain DNS settings, set the apex (@) A records to GitHub Pages addresses:
   - 185.199.108.153
   - 185.199.109.153
   - 185.199.110.153
   - 185.199.111.153
4. Set the www CNAME to Sophie-Carolan.github.io (without /ReefRecap).
5. Replace only conflicting website records. Keep domain-verification and email records intact. Check the official documentation for current DNS values before making changes.
6. Once GitHub's DNS check and certificate setup finish, enable Enforce HTTPS.

The domain stays registered with Squarespace. No Squarespace website subscription is needed; domain renewal fees still apply. DNS and GitHub Pages settings have not been changed by creating these files.

Official documentation:
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Identification tools — adaptation in progress

The Teaching page links to the existing fish and coral tools while hosting for adapted copies is being decided. Both originals include shared uploads and moderation, which require a server. GitHub Pages can serve the study features but not those shared workflows. The source and bundled images have been retrieved locally; they are not yet published as adapted copies.

The standalone publication PDF has been removed from the current website so that readers go to Frontiers. Earlier Git commits may still contain that PDF.
