// Bindings e segredos do Worker, definidos em wrangler.jsonc e na Cloudflare.
declare module "cloudflare:workers" {
  export const env: {
    CONTACT_FROM: string;
    CONTACT_TO: string;
    TURNSTILE_SECRET_KEY?: string;
    CONTACT_EMAIL: {
      send(message: {
        from: { name: string; email: string };
        to: string;
        replyTo: string;
        subject: string;
        text: string;
        html: string;
      }): Promise<unknown>;
    };
    CONTACT_RATE_LIMIT: {
      limit(options: { key: string }): Promise<{ success: boolean }>;
    };
  };
}
