# Reef Recap identification tools

These are editable, rebranded copies of Sophie Carolan’s original fish and coral learning tools. The main website embeds the copies through fish-id.html and coral-id.html.

## Published copies

- Fish: https://reefrecap-fish-id.s-carolan1.chatgpt.site
- Coral: https://reefrecap-coral-id.s-carolan1.chatgpt.site

The original SFS-branded Sites are unchanged. Each copy has its own D1 database and R2 photo storage. Community records and uploads from the originals were not copied. Bundled study images were retained.

The study tools, uploads and peer reviews are public. Two matching peer reviews can approve a contribution. Owner moderation uses Sign in with ChatGPT and the existing owner account, s.carolan1@newcastle.ac.uk. A password is not required. When using an embedded tool, open owner sign-in in its separate window. Signing in may require refreshing the embedded page or using the full-window version if the browser blocks third-party cookies.

## Development and deployment

Each directory is a standalone React/Vinext Worker application. Use Node >=22.13 and the pinned pnpm version in package.json. Install dependencies with the package manager and configure the portable execution profile before using the Sites build helper on macOS. The Sites source repository remains the deployment source for each hosted tool; this GitHub copy is an editable snapshot. Editing this snapshot alone does not deploy the hosted tools.

D1/R2 bindings and project identity are declared in .openai/hosting.json. Keep deployment identities when updating the existing copies. Migrations are in drizzle; never edit previously applied migrations. Do not commit local environment files, credentials, database records, uploaded photos, or runtime caches.

The code is offered under LICENSE. This licence excludes third-party dependencies, official organisation logos, and study photographs/diagrams: their existing rights and licences remain with their respective creators. Source availability does not establish redistribution rights to every educational image. Contributions should only contain photographs the contributor has permission to share.
