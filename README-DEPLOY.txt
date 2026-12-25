RMBS PROPERTY CARE — CORRECTED WEBSITE FILES
============================================

Contents
- index.html: existing site design and content retained; SEO metadata, social
  sharing metadata and LocalBusiness structured data added; contact phone
  corrected to 063 630 3586.
- robots.txt: allows crawling and points crawlers to the sitemap.
- sitemap.xml: one-page sitemap for the current website.
- _headers: security header configuration for Cloudflare Pages/static hosting.
- cloudflare-worker-security-headers.js: safe helper snippet to merge into
  the existing Cloudflare Worker response logic if the site is deployed using
  a Worker rather than Pages.

IMPORTANT
The _headers file is normally honored by Cloudflare Pages, not automatically
by a custom Cloudflare Worker. If the website is currently served by a Worker,
merge the security header helper into the existing Worker code and preserve
its current routing/static-asset behavior. Do not replace the Worker with the
snippet alone.

Upload/replace index.html, robots.txt and sitemap.xml in the website's
repository root. Use _headers only if your hosting setup supports it.
After publishing, test the live domain and check the security response headers.
The Google Business Profile, customer reviews and any real street/service
address should be added only with verified business details. No review text
or address has been invented here.
