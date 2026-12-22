// functions/send-contact.js
// Formularz kontaktowy Pasieki i Wanilii i Migdałów.
// Netlify > Site settings > Environment variables:
//   EMAIL_USER, EMAIL_PASS (hasło aplikacji), OWNER_EMAIL (domyślnie dobrapszczola@o2.pl)
// Opcjonalnie własny SMTP: SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, FROM_EMAIL.
// Bez EMAIL_USER/EMAIL_PASS funkcja zwraca 503, a strona używa Netlify Forms.
const nodemailer = require('nodemailer');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean = (s, max) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
const json = (statusCode, obj) => ({ statusCode, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, body: JSON.stringify(obj) });
function transportConfig() {
  const user = process.env.SMTP_USER || process.env.EMAIL_USER;
  const pass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
  if (!user || !pass) return null;
  if (process.env.SMTP_HOST) return { host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 465), secure: String(process.env.SMTP_SECURE || 'true') === 'true', auth: { user, pass } };
  return { service: 'gmail', auth: { user, pass } };
}
exports.handler = async (event) => {
  if (event.httpMethod === 'GET') {
    return json(200, { ok: true, configured: Boolean(transportConfig()), ownerEmailSet: Boolean(process.env.OWNER_EMAIL) });
  }
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method Not Allowed' });
  let data;
  try { data = JSON.parse(event.body || '{}'); } catch (_) { return json(400, { error: 'Nieprawidłowe dane formularza.' }); }
  if (data['bot-field'] || data.botField) return json(200, { ok: true, spam: true });
  const name = clean(data.name, 120);
  const email = clean(data.email, 160);
  const phone = clean(data.phone, 40);
  const subject = clean(data.subject, 160) || 'Nowa wiadomość';
  const message = String(data.message ?? '').trim().slice(0, 5000);
  const brandName = data.brand === 'wanilia' ? 'Wanilia i Migdały' : 'Pasieka Dobra Pszczoła';
  if (name.length < 2) return json(400, { error: 'Podaj imię i nazwisko.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json(400, { error: 'Podaj prawidłowy adres e-mail.' });
  if (message.length < 5) return json(400, { error: 'Wpisz treść wiadomości.' });
  if ((message.match(/https?:\/\//gi) || []).length > 5) return json(400, { error: 'Wiadomość zawiera zbyt wiele linków.' });
  const cfg = transportConfig();
  if (!cfg) return json(503, { error: 'not_configured' });
  const ownerEmail = process.env.OWNER_EMAIL || 'dobrapszczola@o2.pl';
  const fromEmail = process.env.FROM_EMAIL || cfg.auth.user;
  const transporter = nodemailer.createTransport(cfg);
  try {
    await transporter.sendMail({
      from: `"Formularz – ${brandName}" <${fromEmail}>`,
      to: ownerEmail,
      replyTo: email,
      subject: `[${brandName}] ${subject} – od ${name}`,
      text: [`Marka: ${brandName}`, `Imię i nazwisko: ${name}`, `E-mail zwrotny: ${email}`, `Telefon: ${phone || '–'}`, `Temat: ${subject}`, '', message].join('\n'),
      html: `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto"><div style="background:#3B1F0A;padding:22px 28px;border-radius:12px 12px 0 0"><h2 style="color:#F5C842;margin:0">${esc(brandName)}</h2><p style="color:rgba(255,255,255,.65);margin:4px 0 0;font-size:.85rem">Nowa wiadomość z formularza kontaktowego</p></div><div style="background:#fdf8ee;padding:24px 28px;border:1px solid #e8d8c0;border-radius:0 0 12px 12px"><p><strong>Imię i nazwisko:</strong> ${esc(name)}<br><strong>E-mail zwrotny:</strong> <a href="mailto:${esc(email)}">${esc(email)}</a><br><strong>Telefon:</strong> ${esc(phone || '–')}<br><strong>Temat:</strong> ${esc(subject)}</p><div style="margin-top:16px;padding:16px;background:#fff;border-radius:8px;border-left:4px solid #D4A017"><strong>Wiadomość:</strong><p style="white-space:pre-wrap">${esc(message)}</p></div><p style="font-size:.8rem;color:#9a7a5a">Odpowiedz bezpośrednio na tę wiadomość – trafi do nadawcy (${esc(email)}).</p></div></div>`,
    });
  } catch (err) {
    console.error('send-contact: wysyłka do właściciela nieudana:', err && err.code ? err.code : 'error');
    return json(502, { error: 'send_failed' });
  }
  try {
    await transporter.sendMail({
      from: `"${brandName}" <${fromEmail}>`, to: email,
      subject: `Otrzymaliśmy Twoją wiadomość – ${brandName}`,
      text: `Dziękujemy za kontakt, ${name}.\n\nOtrzymaliśmy Twoją wiadomość i odpiszemy najszybciej, jak to możliwe. W pilnych sprawach zadzwoń: Pasieka 609 239 345, Wanilia i Migdały 533 863 133.\n\nPozdrawiamy,\nMałgorzata i Rafał Zacharscy\nMałyszyn Dolny 20, 27-220 Mirzec`,
    });
  } catch (err) {
    console.error('send-contact: auto-odpowiedź nieudana:', err && err.code ? err.code : 'error');
  }
  return json(200, { ok: true });
};
