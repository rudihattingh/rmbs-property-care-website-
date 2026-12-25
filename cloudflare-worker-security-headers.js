// Security headers helper for a Cloudflare Worker serving the website.
// Merge this into your existing Worker response handling; do not replace
// your current routing/static asset logic with this snippet alone.
const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Content-Security-Policy": "default-src 'self' https: data:; img-src 'self' https: data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; script-src 'self' 'unsafe-inline'; connect-src 'self' https:; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'self'"
};

async function addSecurityHeaders(request, response) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(securityHeaders)) {
    headers.set(name, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

// Example integration in your existing fetch handler:
// const response = await YOUR_EXISTING_STATIC_ASSET_OR_ROUTING_HANDLER(request);
// return addSecurityHeaders(request, response);
