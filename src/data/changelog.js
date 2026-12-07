// Two audiences, kept separate on purpose:
// - CLOUD: what changed for FlowForm Cloud customers, in product terms. No infrastructure
//   internals and no vulnerability details (those belong in the engine's security notes).
// - ENGINE: open-source releases for self-hosters. Short highlights here; the full notes,
//   upgrade steps and security advisories live in CHANGELOG.md / GitHub Releases.

export const CATEGORIES = {
  new: 'New',
  improved: 'Improved',
  fixed: 'Fixed',
  security: 'Security',
};

export const CLOUD = [
  {
    date: '2026-12-07',
    title: 'Webhook delivery log and API reference',
    items: [
      {
        category: 'new',
        text: 'Webhook delivery log: open a form and see every webhook attempt with its status and response, then retry a failed delivery with one click.',
      },
      {
        category: 'new',
        text: 'Full API reference for API v1, with an OpenAPI 3 spec you can import into Postman, generate SDKs from or hand to an AI coding agent.',
        link: { href: 'https://api.flowformhq.com/docs/', label: 'Open the API reference' },
      },
      {
        category: 'improved',
        text: 'Google and GitHub sign-in matches your email address regardless of capitalisation.',
      },
      {
        category: 'fixed',
        text: 'New accounts created with Google or GitHub are now marked as verified.',
      },
      {
        category: 'security',
        text: 'Signing in with Google or GitHub now needs an email address the provider has verified, and only connects to an existing FlowForm account whose email is verified too. If you created your account with an email and password, keep signing in with your password.',
      },
      {
        category: 'security',
        text: 'We no longer keep the access tokens Google and GitHub issue when you sign in with them. Tokens stored before this update have been deleted.',
      },
    ],
  },
  {
    date: '2026-11-27',
    title: 'Integrations, uploads and notifications',
    summary: 'Everything released since the public launch, rolled up.',
    items: [
      {
        category: 'new',
        text: 'Scoped API tokens with an expiry date, a submissions list API for polling, and webhook subscriptions, so automation tools can subscribe to new submissions.',
      },
      {
        category: 'new',
        text: 'File uploads on endpoint forms, plus Slack, Discord and Telegram notifications per form.',
      },
      {
        category: 'new',
        text: 'A per-form server secret for posting from WordPress page builders and other servers, and redirects back to any of your allowed domains.',
      },
      {
        category: 'new',
        text: 'Turnstile and hCaptcha, verified notification recipients, field-level encryption, GDPR export and erasure, and an MCP server for AI agents.',
      },
      {
        category: 'security',
        text: 'Hardened submission access, redirects and webhook delivery.',
      },
    ],
  },
];

export const ENGINE = [
  {
    version: '0.2.0',
    date: '2026-12-07',
    url: 'https://github.com/Flowformhq/flowform/releases/tag/v0.2.0',
    highlights: [
      'Webhook delivery log with manual retry, and an OpenAPI 3 spec served by every instance at /docs/.',
      'Docker: one command to a working instance (automatic migrations, APP_KEY, queue worker and scheduler), plus Render, DigitalOcean and Railway configs.',
      'Security fixes for social login account linking and client-IP handling in rate limits.',
      'Telemetry is now off by default.',
    ],
    upgrade: 'One migration. Read the upgrade notes for the new Docker entrypoint, the Compose sqlite volume move to /data, TRUSTED_PROXIES, social login, and telemetry now being off by default.',
  },
  {
    version: '0.1.0',
    date: '2026-11-27',
    url: 'https://github.com/Flowformhq/flowform/releases/tag/v0.1.0',
    highlights: [
      'Form endpoints, multi-step forms, uploads, notifications, signed webhooks and subscriptions, scoped API tokens, encryption and an MCP server.',
    ],
  },
];
