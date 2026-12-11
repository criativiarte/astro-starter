/** Campos do formulário de contato, usados pela página, pela rota e pelo e-mail. */
export const contactFields = [
  { name: "nome", label: "Nome", autocomplete: "name", maxLength: 120, required: true },
  { name: "email", label: "E-mail", type: "email", autocomplete: "email", maxLength: 254, required: true },
  // A máscara "phone" formata o número como "(11) 91234-5678", com até 11 dígitos.
  // O example aparece no aviso de número incompleto.
  { name: "telefone", label: "Telefone", type: "tel", autocomplete: "tel", mask: "phone", example: "(11) 91234-5678", pattern: String.raw`\([1-9]\d\) \d{4,5}-\d{4}`, maxLength: 15, required: false },
  // O campo começa com minRows linhas e cresce com o texto.
  { name: "mensagem", label: "Mensagem", multiline: true, minRows: 4, maxLength: 1500, required: true },
] as const;

export type ContactMessage = Record<(typeof contactFields)[number]["name"], string>;

/** Ação do Turnstile conferida pela rota, para que tokens de outros widgets não sejam aceitos. */
export const contactAction = "contact";

/** Página exibida após um envio bem-sucedido. Ao renomear src/pages/obrigado.astro, atualize aqui. */
export const contactSuccessPath = "/obrigado/";

/** Com a chave pública do Turnstile, a página mostra o widget e a rota exige o token. */
export const turnstileSiteKey = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY?.trim();
