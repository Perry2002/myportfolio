import { Resend } from 'resend';

export interface Env {
  RESEND_API_KEY: string;
}

// Seuls ces sites peuvent utiliser le formulaire (évite que d'autres sites s'en servent pour t'envoyer du spam).
const ALLOWED_ORIGINS = ['https://perrydoyigbe.com', 'https://www.perrydoyigbe.com', 'https://perrydoyigbe.vercel.app'];

function esc(v: unknown): string {
  return String(v ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const corsHeaders = {
  'Access-Control-Allow-Origin': ALLOWED_ORIGINS[0],
  'Vary': 'Origin',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    // En-têtes calculés à chaque requête (ne jamais modifier un objet partagé entre requêtes).
    const origin = request.headers.get('Origin') ?? '';
    const isPreview = /^https:\/\/(myportfolio|perrydoyigbe)[a-z0-9-]*\.vercel\.app$/.test(origin);
    const cors = { ...corsHeaders, 'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) || isPreview ? origin : ALLOWED_ORIGINS[0] };
    // Preflight CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: cors });
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    try {
      const { name, email, message } = await request.json<{
        name: string;
        email: string;
        message: string;
      }>();

      if (!name || !email || !message || String(name).length > 200 || String(message).length > 5000 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email))) {
        return new Response(JSON.stringify({ error: 'Champs manquants' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json', ...cors },
        });
      }

      const resend = new Resend(env.RESEND_API_KEY);

      await resend.emails.send({
        from: 'Portfolio <onboarding@resend.dev>', // remplacer par votre domaine vérifié
        to: 'perrydoyigbe197@gmail.com',
        replyTo: email,
        subject: `📩 Nouveau message de ${String(name).replace(/[\r\n]+/g, ' ').slice(0, 100)}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #111;">Nouveau message depuis votre portfolio</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #666; width: 80px;"><strong>Nom</strong></td>
                <td style="padding: 8px 0;">${esc(name)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666;"><strong>Email</strong></td>
                <td style="padding: 8px 0;"><a href="mailto:${esc(email)}">${esc(email)}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666; vertical-align: top;"><strong>Message</strong></td>
                <td style="padding: 8px 0; white-space: pre-wrap;">${esc(message)}</td>
              </tr>
            </table>
          </div>
        `,
      });

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', ...cors },
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: 'Erreur serveur' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...cors },
      });
    }
  },
};