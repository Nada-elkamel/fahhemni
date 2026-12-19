// Aides partagées par les fonctions Cloudflare Pages (functions/api/*).

export const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

// Vérifie le jeton de l'élève auprès de Supabase et renvoie l'utilisateur, ou null.
export async function sbAuthUser(env, authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const r = await fetch(env.SUPABASE_URL + '/auth/v1/user', {
    headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: authHeader },
  });
  if (!r.ok) return null;
  const u = await r.json();
  return u && u.id ? u : null;
}

// Appel REST Supabase avec la clé service (jamais envoyée au navigateur).
export async function sbRest(env, path, { method = 'GET', body, prefer } = {}) {
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  const r = await fetch(env.SUPABASE_URL + '/rest/v1/' + path, {
    method,
    headers: {
      apikey: key,
      // Les nouvelles clés « sb_secret_… » ne sont pas des JWT : on n'envoie alors que l'en-tête apikey.
      ...(String(key).startsWith('sb_') ? {} : { Authorization: 'Bearer ' + key }),
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!r.ok) throw new Error('supabase ' + r.status + ' ' + (await r.text()));
  if (r.status === 204) return null;
  const text = await r.text();
  return text ? JSON.parse(text) : null;
}

export const sbRpc = (env, fn, args) => sbRest(env, 'rpc/' + fn, { method: 'POST', body: args });
