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

## Integrated identification tools

The Teaching cards open fish-id.html and coral-id.html inside this website. Each page embeds its own rebranded, published Sites copy, preserving photo uploads and peer review. The main website can remain on GitHub Pages; the hosted tools provide their independent server/database/storage functions and do not need a local server or VPN.

Editable source snapshots and licensing notes are in learning-tools/. The full tool URLs are documented there. The originals remain unchanged, and their existing community records/photos were not copied.

The homepage and publications page include a collaboration invitation. Official funding/partner logos are stored locally in assets/logos and linked to the organisations. Logo sources: ONE Planet DTP’s official page (research.ncl.ac.uk/one-planet/) for ONE Planet, NERC/UKRI, Newcastle, and Northumbria; Operation Wallacea’s official site (opwall.com) for its logo. Keep logos in their original colours and proportions.

The publication PDF is intentionally not served here; visitors go to Frontiers. Earlier Git commits may still contain the previously added PDF.

## Latest news

The homepage introduces Sophie first, then shows Latest news. news.js retires news items using the current date in Europe/London whenever a visitor loads or returns to the page; it also checks once a minute while open. No local server, scheduled task, or laptop needs to stay running. A talk is removed from news the day after its date; a publication is removed six calendar months after publication. Set each data-news-expires value to the first date it should no longer appear. Current examples: NHSN talk expires 2027-01-12, paper expires 2027-04-06. Full entries remain on the Talks and Publications pages, and the NHSN entry changes to Past talk after 11 January.
