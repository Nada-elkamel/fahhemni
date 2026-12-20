// Fonction Supabase (Edge Function) : envoie un e-mail à l'administrateur quand un élève dépose un reçu.
// Elle est appelée par un « Database Webhook » sur l'insertion d'une ligne dans la table payments.
// Secrets à définir (Edge Functions > Secrets) : ADMIN_EMAIL, SMTP_USER, SMTP_PASS, WEBHOOK_SECRET, SITE_URL (facultatif).
import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts";

const esc = (t) => String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const LEVELS = { "2": "2ème année", "3": "3ème année", "4": "Bac" };
const SECTIONS = { sci: "Scientifiques", info: "Informatique", eco: "Économie et gestion" };
const classLabel = (p) => (p && LEVELS[p.level] ? LEVELS[p.level] + " · " + (SECTIONS[p.section] || "") : "Non choisie");

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("méthode non autorisée", { status: 405 });
  // Les espaces ou retours à la ligne avant et après le secret sont ignorés (erreur de copier-coller fréquente).
  const secret = (Deno.env.get("WEBHOOK_SECRET") || "").trim();
  const sent = (req.headers.get("x-webhook-secret") || "").trim();
  if (!secret) return new Response("erreur : le secret WEBHOOK_SECRET n'est pas défini dans Edge Functions > Secrets", { status: 500 });
  if (!sent) return new Response("non autorisé : l'en-tête x-webhook-secret est absent du webhook", { status: 401 });
  if (sent !== secret) return new Response("non autorisé : la valeur de x-webhook-secret est différente de WEBHOOK_SECRET", { status: 401 });

  let body;
  try { body = await req.json(); } catch (e) { return new Response("corps invalide", { status: 400 }); }
  const rec = body && body.record;
  if (!body || body.type !== "INSERT" || body.table !== "payments" || !rec) return new Response("ignoré", { status: 200 });

  // Coordonnées de l'élève (si la lecture échoue, l'e-mail part quand même avec les données du paiement)
  let prof = {};
  try {
    const url = Deno.env.get("SUPABASE_URL"), key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const headers = { apikey: key };
    if (!String(key).startsWith("sb_")) headers.Authorization = "Bearer " + key;
    const r = await fetch(url + "/rest/v1/profiles?user_id=eq." + encodeURIComponent(rec.user_id) + "&select=first_name,last_name,phone,level,section", { headers });
    const rows = await r.json();
    prof = (Array.isArray(rows) && rows[0]) || {};
  } catch (e) { prof = {}; }

  const name = ((prof.first_name || "") + " " + (prof.last_name || "")).trim() || rec.email || "Élève";
  const offer = rec.plan === "monthly" ? "Mensuel" : "Annuel";
  const amount = (rec.amount_millimes || 0) / 1000;
  const site = (Deno.env.get("SITE_URL") || "https://fahhemni.elkamelnada71.workers.dev").replace(/\/$/, "");
  const lines = [
    ["Élève", name], ["Téléphone", prof.phone || "—"], ["E-mail", rec.email || "—"],
    ["Classe", classLabel(prof)], ["Offre", offer + " · " + amount + " DT"],
  ];
  const text = "Nouveau reçu de paiement à vérifier\n\n" + lines.map((l) => l[0] + " : " + l[1]).join("\n") + "\n\nVérifier et valider : " + site + "/admin.html\n";
  const html = '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#17192B"><div style="background:#141A6B;color:#fff;padding:18px 22px;font-size:20px;font-weight:bold">Nouveau reçu à vérifier</div>' +
    '<table style="width:100%;border-collapse:collapse;margin:14px 0">' + lines.map((l) => '<tr><td style="padding:8px 10px;color:#4B5070;border-bottom:1px solid #E6EBFA">' + esc(l[0]) + '</td><td style="padding:8px 10px;font-weight:bold;border-bottom:1px solid #E6EBFA">' + esc(l[1]) + "</td></tr>").join("") + "</table>" +
    '<p><a href="' + esc(site) + '/admin.html" style="background:#1E2FA0;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none;font-weight:bold;display:inline-block">Vérifier et valider</a></p>' +
    '<p style="color:#4B5070;font-size:13px">Compare le virement à ton relevé bancaire avant de valider.</p></div>';

  try {
    const user = Deno.env.get("SMTP_USER");
    const client = new SMTPClient({ connection: { hostname: "smtp.gmail.com", port: 465, tls: true, auth: { username: user, password: Deno.env.get("SMTP_PASS") } } });
    await client.send({ from: "Fahhemni <" + user + ">", to: Deno.env.get("ADMIN_EMAIL"), subject: "Nouveau reçu : " + name + " (" + offer + ", " + amount + " DT)", content: text, html });
    await client.close();
  } catch (e) {
    return new Response("envoi impossible", { status: 500 });
  }
  return new Response("ok", { status: 200 });
});
