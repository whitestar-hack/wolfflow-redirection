// Interrupteur « en pause » piloté depuis me.wolfflow.dev
(() => {
  const S = 'wolfflow-redirection', U = 'https://api.github.com/repos/whitestar-hack/me-wolfflow/contents/etat.json?ref=etat&t=', R = 'https://raw.githubusercontent.com/whitestar-hack/me-wolfflow/etat/etat.json?t=';
  const T = 'https://ntfy.sh/wf-etat-9b7e54c8db0814b10e72', K = 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEsv72mVz2hx3Xw/ZfQGplGAThLk3S13vM18seYH6xOXooUlWcnMkQ0oKFXaI49c7mPqzMmHILAvdfEtpRKsqCMA==', oct = x => Uint8Array.from(atob(x), c => c.charCodeAt(0));
  let cle, dernier = 0;
  const ouvre = async x => { try { const { m, g } = JSON.parse(x); cle ??= await crypto.subtle.importKey('spki', oct(K), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']); if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, cle, oct(g), new TextEncoder().encode(m))) return null; const v = JSON.parse(m); if (v.t < dernier) return null; dernier = v.t; return v.s[S] !== false; } catch { return null; } };
  const lit = async () => {
    try { const r = await fetch(T + '/json?poll=1&since=12h', { cache: 'no-store', signal: AbortSignal.timeout(2500) }); let a = null; for (const l of (await r.text()).trim().split('\n')) { const v = await ouvre(JSON.parse(l).message); if (v !== null) a = v; } if (a !== null) return a; } catch { }
    for (const [u, h] of [[U, { Accept: 'application/vnd.github.raw+json' }], [R, {}]]) try { const r = await fetch(u + Date.now(), { headers: h, cache: 'no-store', signal: AbortSignal.timeout(2500) }); if (r.ok) return (await r.json())[S] !== false; } catch { } return null;
  };
  const pause = () => { if (document.documentElement.dataset.pause) return; document.documentElement.dataset.pause = '1'; document.title = 'En pause'; const b = document.createElement('body'), p = document.createElement('p'); p.textContent = 'Ce site est en pause.'; Object.assign(b.style, { margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0e1013', color: '#e8eaed', font: '18px system-ui' }); b.append(p); document.body.replaceWith(b); };
  lit().then(a => { if (a === false) pause(); });
})();
