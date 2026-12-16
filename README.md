# Sort of Healing

Next.js frontend for the Sort of Healing preview.

## Local development

```sh
npm ci
npm run dev
```

## GitHub Pages

The project is configured to generate a static export in `out/`. The workflow at `.github/workflows/deploy-pages.yml` builds it on pushes to `main` and deploys it to GitHub Pages. For a repository site, it automatically sets the repository-name URL prefix; for an `owner.github.io` site, it uses the root path.

To publish, push this project to a GitHub repository, then select **Settings → Pages → Build and deployment → GitHub Actions**. The workflow publishes the generated `out/` directory. The site URL appears in the workflow deployment and repository Pages settings.

GitHub Pages content is publicly accessible. The site includes Prerna's supplied photos, draft profile and privacy copy, indicative pricing and unapproved Safe Space content. Review those materials and confirm they are suitable for public viewing before enabling publication. The enquiry hand-off remains unavailable until approved contact details are added.

This static version has no Next.js server at runtime. Server APIs, server actions, or other request-time features would need a separate service and are not included in this preview.
