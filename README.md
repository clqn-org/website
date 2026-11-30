# clqn.org

Source and deployment for [clqn.org](https://clqn.org/). Edit the HTML and CSS here. The published guides and shared artwork come from [the app repository’s docs directory](https://github.com/clqn-org/clqn/tree/main/docs).

## Build locally

With Node.js 22.12 or newer and a clqn checkout next to this one:

```sh
npm ci
npm run build -- ../clqn/docs
python3 -m http.server --directory dist 8000
```

## Contribute

Make layout and download-page changes here. Update product guides in the [clqn repository](https://github.com/clqn-org/clqn/tree/main/docs). Before opening a PR, build the site and check the rendered pages at `http://localhost:8000`, including `/docs/` and `/download.html`.

## Deploy

Pull requests build the site. Pushes to `main` deploy the build to the existing Vercel project. A daily run pulls the current app guides and deploys if the output differs from production. Use **Actions → Website → Run workflow** to rebuild and deploy on demand.

The `website-production` GitHub environment allows only `main` and holds `VERCEL_TOKEN`. The workflow verifies the public files after deploying. To undo a site change, revert it on this repository’s `main`. For a documentation change, revert it in the app repository and run the website workflow.
