Deploy: push these files to a GitHub repo. Static website files live in the public folder. The functions folder stays at the repo root (Cloudflare Pages Functions).
Cloudflare deploy command: npx wrangler pages deploy public --project-name flawless-touch
Pages project needs: R2 bucket binding named MEDIA, and a secret named ADMIN_PASSWORD (12+ characters).
In the Pages project, open Custom domains and add flawlesstouch.com.ng (and www).
Pixels: add IDs at the top of public/app.js.
