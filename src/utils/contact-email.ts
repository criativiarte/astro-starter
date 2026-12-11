import { SITE_TITLE } from "@/consts";
import { contactFields, type ContactMessage } from "@/utils/contact";

// Cores do tema em global.css, em hexadecimal para os clientes de e-mail.
const color = {
  canvas: "#fafafa",
  surface: "#ffffff",
  ink: "#09090b",
  body: "#52525b",
  muted: "#71717a",
  line: "#e4e4e7",
};
const font = "'Atkinson Hyperlegible Next', 'Atkinson Hyperlegible', Arial, sans-serif";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

/** Link do WhatsApp para telefones brasileiros, com ou sem o DDI 55. */
function whatsappLink(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const number = /^[1-9]\d{9,10}$/.test(digits) ? `55${digits}` : digits;
  return /^55[1-9]\d{9,10}$/.test(number) ? `https://wa.me/${number}` : undefined;
}

export function renderContactEmail(from: string, to: string, message: ContactMessage) {
  const fields = contactFields.filter(({ name }) => message[name]);
  const whatsapp = whatsappLink(message.telefone);
  const title = escapeHtml(SITE_TITLE);

  const rows = fields
    .map(({ name, label }, index) => {
      const border = index < fields.length - 1 ? `border-bottom:1px solid ${color.line};` : "";
      const value = escapeHtml(message[name]).replace(/\r\n|\r|\n/g, "<br>");
      return `<tr>
        <th scope="row" width="30%" align="left" valign="top" style="${border}padding:12px 16px;color:${color.muted};font-size:14px;font-weight:normal;line-height:20px">${label}</th>
        <td valign="top" style="${border}padding:12px 16px;color:${color.ink};font-size:15px;line-height:22px;overflow-wrap:anywhere">${value}</td>
      </tr>`;
    })
    .join("");

  const button = whatsapp
    ? `<a href="${whatsapp}" style="display:inline-block;margin-top:24px;padding:12px 16px;border-radius:8px;background:${color.ink};color:#ffffff;font-size:14px;font-weight:bold;line-height:20px;text-decoration:none">Conversar no WhatsApp</a>`
    : "";

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Nova mensagem · ${title}</title>
</head>
<body style="margin:0;background:${color.canvas};color:${color.ink};font-family:${font}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${color.canvas}">
    <tr><td align="center" style="padding:32px 16px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${color.surface};border:1px solid ${color.line};border-radius:12px;border-collapse:separate">
        <tr><td style="padding:32px">
          <p style="margin:0 0 12px;color:${color.muted};font-size:13px;font-weight:bold;letter-spacing:0.05em;text-transform:uppercase">${title}</p>
          <h1 style="margin:0;color:${color.ink};font-size:28px;line-height:34px">Nova mensagem</h1>
          <p style="margin:12px 0 24px;color:${color.body};font-size:16px;line-height:24px">Recebida pelo formulário de contato do site.</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${color.line};border-radius:8px;border-collapse:separate;table-layout:fixed">
            <tbody>${rows}</tbody>
          </table>
          ${button}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = [
    ...fields.map(({ name, label }) =>
      name === "mensagem" ? `\n${label}:\n${message[name]}` : `${label}: ${message[name]}`,
    ),
    ...(whatsapp ? ["", `Conversar no WhatsApp: ${whatsapp}`] : []),
  ].join("\n");

  return {
    from: { name: SITE_TITLE, email: from },
    to,
    replyTo: message.email,
    subject: `Nova mensagem pelo site ${SITE_TITLE}`,
    text,
    html,
  };
}
