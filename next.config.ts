import type { NextConfig } from "next";

const production = process.env.NODE_ENV === "production";
// Static rendering needs Next's inline bootstrap. No remote scripts or frames.
// A nonce policy would require dynamic rendering; see docs/security.md.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${production ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${production ? "" : " ws: wss:"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-pg", "pg"],
  // Database-backed file paths cannot be discovered by static file tracing.
  outputFileTracingIncludes: {
    "/downloads/*": ["./content/private/downloads/**/*"],
  },
  // Next.js only serves blocking (correct-status-code) HTML to a known-bot
  // allowlist by default; every other client gets a streamed 200 shell even
  // for notFound()/redirect(). Matching every user agent here makes 404s and
  // redirects return real status codes for all clients, not just crawlers.
  htmlLimitedBots: /.*/,
  // The academy moved from /playground to /akademiya and Junior to /junior.
  // Old links and bookmarks keep working.
  async redirects() {
    return [
      { source: "/playground/junior", destination: "/junior", permanent: true },
      {
        source: "/playground/junior/:path*",
        destination: "/junior/:path*",
        permanent: true,
      },
      { source: "/playground", destination: "/akademiya", permanent: true },
      // Common spellings of the prompt engineering course address.
      ...[
        "/promptingenering",
        "/promptengineering",
        "/prompt-engineering-course",
      ].map((source) => ({
        source,
        destination: "/prompt-engineering",
        permanent: true,
      })),
      // Intermediate became its own area.
      {
        source: "/akademiya/intermediate",
        destination: "/intermediate",
        permanent: true,
      },
      {
        source: "/akademiya/http",
        destination: "/intermediate/http",
        permanent: true,
      },
      // Teaching pages moved from the admin panel to the teacher panel.
      {
        source:
          "/admin/:section(class|analytics|assignments|live|students|junior|kids|groups|materials|grading|results|assessments|trash|search)",
        destination: "/teacher/:section",
        permanent: false,
      },
      {
        source:
          "/admin/:section(class|analytics|assignments|live|students|junior|kids|groups|materials|grading|results|assessments|trash|search)/:path+",
        destination: "/teacher/:section/:path+",
        permanent: false,
      },
      {
        source: "/playground/:path*",
        destination: "/akademiya/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          // Isolates the browsing context from cross-origin popups/openers and
          // stops other sites embedding these responses (OG images stay
          // fetchable server-side by link-preview crawlers).
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-site" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          ...(production
            ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
            : []),
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // The service worker must update as soon as a new version ships.
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
        ],
      },
    ];
  },
};
export default config;
