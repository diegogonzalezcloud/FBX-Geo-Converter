# Deploy

This project deploys automatically to GitHub Pages through `.github/workflows/deploy-pages.yml`.

For an existing repository, replace the updated source files and run:

```bash
git status
git add .
git commit -m "Update FBX Geo Converter to 1.0.2"
git push
```

GitHub Actions will compile Assimp/WebAssembly and redeploy the `web` application automatically.
