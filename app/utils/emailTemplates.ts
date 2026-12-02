function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface EmailData {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export function buildOwnerEmailHtml({ name, email, projectType, message }: EmailData): string {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeType = escapeHtml(projectType);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  return `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:32px 16px;background-color:#E4E4E7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#171717;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background-color:#F4F4F5;border:1px solid #D4D4D8;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="padding:28px 32px;background-color:#09090B;">
        <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#A3A3A3;">REBATI ABD · Nouveau message</p>
        <h1 style="margin:8px 0 0;font-size:20px;font-weight:700;color:#FAFAFA;">Demande de projet : ${safeType}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;background-color:#F4F4F5;">
        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
          <tr>
            <td style="padding:8px 0;font-size:12px;color:#52525B;width:110px;">Client</td>
            <td style="padding:8px 0;font-size:14px;font-weight:600;color:#09090B;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-size:12px;color:#52525B;">Email</td>
            <td style="padding:8px 0;font-size:14px;color:#09090B;">
              <a href="mailto:${safeEmail}" style="color:#09090B;text-decoration:underline;">${safeEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-size:12px;color:#52525B;">Catégorie</td>
            <td style="padding:8px 0;">
              <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#FFFFFF;border:1px solid #D4D4D8;font-size:12px;font-weight:500;color:#09090B;">${safeType}</span>
            </td>
          </tr>
        </table>
        <div style="padding:16px 20px;background-color:#FFFFFF;border:1px solid #D4D4D8;border-radius:12px;">
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#71717A;">Message</p>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#27272A;">${safeMessage}</p>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px;background-color:#09090B;font-size:12px;color:#A3A3A3;">
        Répondez directement à cet email pour contacter ${safeName}.
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
}

export function buildClientConfirmationHtml({ name, email, projectType, message }: EmailData): string {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeType = escapeHtml(projectType);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  return `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:32px 16px;background-color:#E4E4E7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#171717;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background-color:#F4F4F5;border:1px solid #D4D4D8;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="padding:28px 32px;background-color:#09090B;">
        <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#A3A3A3;">REBATI ABD · Développeur Web</p>
        <h1 style="margin:8px 0 0;font-size:20px;font-weight:700;color:#FAFAFA;">Merci pour votre message, ${safeName}.</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;background-color:#F4F4F5;">
        <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#3F3F46;">
          Votre demande a bien été reçue. Je l&apos;étudie et je vous répondrai dans les plus brefs délais. Voici le récapitulatif complet de vos informations :
        </p>
        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
          <tr>
            <td style="padding:6px 0;font-size:12px;color:#52525B;width:120px;">Nom complet</td>
            <td style="padding:6px 0;font-size:14px;font-weight:600;color:#09090B;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:6px 0;font-size:12px;color:#52525B;">Email</td>
            <td style="padding:6px 0;font-size:14px;color:#09090B;">${safeEmail}</td>
          </tr>
          <tr>
            <td style="padding:6px 0;font-size:12px;color:#52525B;">Type de projet</td>
            <td style="padding:6px 0;">
              <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#FFFFFF;border:1px solid #D4D4D8;font-size:12px;font-weight:500;color:#09090B;">${safeType}</span>
            </td>
          </tr>
        </table>
        <div style="padding:16px 20px;background-color:#FFFFFF;border:1px solid #D4D4D8;border-radius:12px;">
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#71717A;">Votre message</p>
          <p style="margin:0;font-size:13px;line-height:1.6;color:#3F3F46;">${safeMessage}</p>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px;background-color:#09090B;font-size:12px;color:#A3A3A3;">
        © ${new Date().getFullYear()} REBATI ABD — Algérie · Remote
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
}
