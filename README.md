Deploy: push these files to a GitHub repo, then Cloudflare > Workers & Pages > Pages > connect the repo. No build command; output directory is /.
In the Pages project, open Custom domains and add flawlesstouch.com.ng (and www).
Pixels: add IDs at the top of app.js.

Gallery admin (the functions folder is picked up by Pages automatically):
1. Create an R2 bucket (Cloudflare > R2).
2. In the Pages project, open Settings > Bindings > add an R2 bucket binding named MEDIA and select your bucket.
3. Under Settings > Variables and Secrets, add a secret named ADMIN_PASSWORD (12+ characters).
4. Redeploy. Add photos and videos at /admin/.
