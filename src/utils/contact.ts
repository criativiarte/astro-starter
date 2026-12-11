/** Campos do formulário de contato, usados pela página, pela rota e pelo e-mail. */
export const contactFields = [
  { name: "nome", label: "Nome", autocomplete: "name", maxLength: 120, required: true },
  { name: "email", label: "E-mail", type: "email", autocomplete: "email", maxLength: 254, required: true },
  { name: "telefone", label: "Telefone", type: "tel", autocomplete: "tel", maxLength: 30, required: false },
  { name: "mensagem", label: "Mensagem", multiline: true, maxLength: 1500, required: true },
] as const;

export type ContactMessage = Record<(typeof contactFields)[number]["name"], string>;

/** Ação do Turnstile conferida pela rota, para que tokens de outros widgets não sejam aceitos. */
export const contactAction = "contact";

/** Com a chave pública do Turnstile, a página mostra o widget e a rota exige o token. */
export const turnstileSiteKey = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY?.trim();
