import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import { Resend } from 'resend';
import {
  getConfiguredPackageName,
  isPlayPublisherConfigured,
  processRtdnNotification,
  PRO_BASE_PLAN_ID,
  PRO_DISPLAY_NAME,
  PRO_DURATION_LABEL,
  PRO_FALLBACK_PRICE_TEXT,
  PRO_OFFER_ID,
  PRO_SUBSCRIPTION_PRODUCT_ID,
  safeEqualStrings,
  verifyAndAcknowledgeSubscription,
  verifyEntitlementToken,
} from './src/server/playBilling.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DEFAULT_RECIPIENT = 'isabilginc@gmail.com';
const DEFAULT_FROM = 'Makama Doğru <onboarding@resend.dev>';
const DEFAULT_ONESIGNAL_APP_ID = '273d6e8a-3596-4627-9084-5cac3cda1abe';
const ONESIGNAL_API_URL = 'https://api.onesignal.com/notifications';
const ALLOWED_SEGMENTS = new Set<string>(['Total Subscriptions', 'Active Subscriptions']);

const EMAIL_RE = /^[^\s@<>()[\]\\.,;:\s@"]+(?:\.[^\s@<>()[\]\\.,;:\s@"]+)*@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, number[]>();

type MailKind = 'contact' | 'report';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replaceAll('\r\n', '\n').trim().slice(0, maxLen);
}

function cleanSingleLine(value: unknown, maxLen: number): string {
  return cleanString(value, maxLen).replaceAll(/[\r\n]+/g, ' ');
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const existing = rateBuckets.get(ip) ?? [];
  const recent = existing.filter((ts) => ts > cutoff);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

function buildEmailContent(
  kind: MailKind,
  payload: Record<string, unknown>,
  replyTo: string
): { subject: string; html: string; text: string } | { error: string } {
  if (kind === 'contact') {
    const name = cleanSingleLine(payload.name, 120);
    const topic = cleanSingleLine(payload.topic, 120);
    const reference = cleanSingleLine(payload.reference, 200);
    const message = cleanString(payload.message, 4000);

    if (!name || !topic || !message) {
      return { error: 'Ad, konu başlığı ve mesaj alanları zorunludur.' };
    }

    const subject = `[Makama Doğru · İletişim] ${topic} (${name})`;
    const rows: Array<[string, string]> = [
      ['Gönderen', name],
      ['Konu Başlığı', topic],
      ['İlgili Kanun / Modül', reference || 'Belirtilmedi'],
      ['Yanıt E-postası', replyTo || 'Belirtilmedi'],
    ];

    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;line-height:1.6;">
        <div style="background:#0F2942;color:#ffffff;padding:16px 20px;border-radius:10px 10px 0 0;">
          <h2 style="margin:0;font-size:18px;">Makama Doğru — Yeni İletişim Mesajı</h2>
        </div>
        <div style="border:1px solid #cbd5e1;border-top:none;padding:20px;border-radius:0 0 10px 10px;background:#ffffff;">
          <table style="width:100%;border-collapse:collapse;margin-bottom:16px;font-size:13px;">
            ${rows
              .map(
                ([label, val]) => `
              <tr>
                <td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;font-weight:600;width:170px;color:#334155;">${escapeHtml(label)}</td>
                <td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${escapeHtml(val)}</td>
              </tr>`
              )
              .join('')}
          </table>
          <p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#334155;">Mesaj İçeriği:</p>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px 14px;white-space:pre-wrap;font-size:13px;">${escapeHtml(message)}</div>
        </div>
      </div>
    `;

    const text = [
      'Makama Doğru — Yeni İletişim Mesajı',
      ...rows.map(([l, v]) => `${l}: ${v}`),
      '',
      'Mesaj İçeriği:',
      message,
    ].join('\n');

    return { subject, html, text };
  }

  if (kind === 'report') {
    const subjectName = cleanSingleLine(payload.subjectName, 140);
    const questionId = cleanSingleLine(payload.questionId, 120);
    const questionStemSnippet = cleanString(payload.questionStemSnippet, 500);
    const manualReference = cleanSingleLine(payload.manualReference, 200);
    const errorType = cleanSingleLine(payload.errorType, 120);
    const suggestedOption = cleanSingleLine(payload.suggestedOption, 60);
    const legalReference = cleanSingleLine(payload.legalReference, 200);
    const description = cleanString(payload.description, 4000);

    if (!subjectName || !errorType || !description || (!questionId && !manualReference)) {
      return { error: 'Ders, hata türü, soru/referans ve açıklama zorunludur.' };
    }

    const refLabel = questionId || manualReference;
    const subject = `[Makama Doğru · Hatalı Soru] ${subjectName} — ${refLabel}`;
    const rows: Array<[string, string]> = [
      ['Ders', subjectName],
      ['Soru Kodu', questionId || 'Elle Girildi'],
      ['Test / Konu Referansı', manualReference || 'Belirtilmedi'],
      ['Hata Türü', errorType],
      ['Önerilen Doğru Şık', suggestedOption || 'Belirtilmedi'],
      ['Mevzuat Dayanağı', legalReference || 'Belirtilmedi'],
      ['Bildiren E-postası', replyTo || 'Belirtilmedi'],
    ];

    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;line-height:1.6;">
        <div style="background:#0F2942;color:#ffffff;padding:16px 20px;border-radius:10px 10px 0 0;">
          <h2 style="margin:0;font-size:18px;">Makama Doğru — Hatalı Soru Bildirimi</h2>
        </div>
        <div style="border:1px solid #cbd5e1;border-top:none;padding:20px;border-radius:0 0 10px 10px;background:#ffffff;">
          <table style="width:100%;border-collapse:collapse;margin-bottom:16px;font-size:13px;">
            ${rows
              .map(
                ([label, val]) => `
              <tr>
                <td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;font-weight:600;width:170px;color:#334155;">${escapeHtml(label)}</td>
                <td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${escapeHtml(val)}</td>
              </tr>`
              )
              .join('')}
          </table>
          ${
            questionStemSnippet
              ? `<p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#334155;">Soru Özeti:</p>
                 <div style="background:#F0F7FF;border:1px solid #bae6fd;border-radius:8px;padding:10px 14px;margin-bottom:14px;white-space:pre-wrap;font-size:13px;">${escapeHtml(questionStemSnippet)}</div>`
              : ''
          }
          <p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#334155;">Hata Açıklaması ve Gerekçe:</p>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px 14px;white-space:pre-wrap;font-size:13px;">${escapeHtml(description)}</div>
        </div>
      </div>
    `;

    const text = [
      'Makama Doğru — Hatalı Soru Bildirimi',
      ...rows.map(([l, v]) => `${l}: ${v}`),
      questionStemSnippet ? `\nSoru Özeti:\n${questionStemSnippet}` : '',
      '\nHata Açıklaması ve Gerekçe:',
      description,
    ]
      .filter(Boolean)
      .join('\n');

    return { subject, html, text };
  }

  return { error: 'Desteklenmeyen bildirim türü.' };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  const allowedMobileOrigins = new Set<string>([
    'https://localhost',
    'http://localhost',
    'capacitor://localhost',
  ]);
  const appUrlRaw = process.env.APP_URL?.trim();
  if (appUrlRaw && appUrlRaw !== 'MY_APP_URL') {
    try {
      allowedMobileOrigins.add(new URL(appUrlRaw).origin);
    } catch {
      // ignore malformed APP_URL
    }
  }

  app.use(['/api/billing', '/api/resend'], (req: Request, res: Response, next) => {
    const origin = req.headers.origin;
    if (typeof origin === 'string' && allowedMobileOrigins.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/notifications/config', (_req: Request, res: Response) => {
    const appId = process.env.ONESIGNAL_APP_ID?.trim() || DEFAULT_ONESIGNAL_APP_ID;
    const configured = Boolean(
      process.env.ONESIGNAL_REST_API_KEY?.trim() && process.env.ONESIGNAL_ADMIN_TOKEN?.trim()
    );
    res.json({
      ok: true,
      appId,
      configured,
    });
  });

  app.post('/api/notifications/send', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(`notifications-send:${clientIp}`)) {
      res.status(429).json({
        ok: false,
        error: 'Çok fazla bildirim isteği gönderildi. Lütfen kısa süre sonra tekrar deneyin.',
      });
      return;
    }

    const restApiKey = process.env.ONESIGNAL_REST_API_KEY?.trim();
    const adminToken = process.env.ONESIGNAL_ADMIN_TOKEN?.trim();
    if (!restApiKey || !adminToken) {
      res.status(503).json({
        ok: false,
        error: 'Sunucuda ONESIGNAL_REST_API_KEY veya ONESIGNAL_ADMIN_TOKEN yapılandırılmadı.',
      });
      return;
    }

    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.slice('Bearer '.length).trim()
        : '';
    if (!bearerToken || !safeEqualStrings(bearerToken, adminToken)) {
      res.status(401).json({ ok: false, error: 'Yetkisiz bildirim gönderim isteği.' });
      return;
    }

    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, error: 'Geçersiz istek gövdesi.' });
      return;
    }

    const title = cleanSingleLine(body.title, 100);
    const message = cleanString(body.message, 400);
    const rawSegment = cleanSingleLine(body.segment, 64);
    const segment = rawSegment && ALLOWED_SEGMENTS.has(rawSegment) ? rawSegment : 'Total Subscriptions';
    const rawUrl = cleanSingleLine(body.url, 500);

    if (!title || !message) {
      res.status(400).json({ ok: false, error: 'Bildirim başlığı ve mesajı zorunludur.' });
      return;
    }

    let safeUrl: string | undefined;
    if (rawUrl) {
      try {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== 'https:') {
          res.status(400).json({ ok: false, error: 'Bildirim bağlantısı yalnızca https:// olabilir.' });
          return;
        }
        safeUrl = parsed.toString();
      } catch {
        res.status(400).json({ ok: false, error: 'Geçersiz bildirim bağlantısı.' });
        return;
      }
    }

    const appId = process.env.ONESIGNAL_APP_ID?.trim() || DEFAULT_ONESIGNAL_APP_ID;
    const payload: Record<string, unknown> = {
      app_id: appId,
      target_channel: 'push',
      included_segments: [segment],
      headings: { tr: title, en: title },
      contents: { tr: message, en: message },
      ...(safeUrl ? { url: safeUrl } : {}),
    };

    try {
      const response = await fetch(ONESIGNAL_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Key ${restApiKey}`,
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        id?: string;
        errors?: unknown;
      } | null;

      if (!response.ok) {
        res.status(502).json({
          ok: false,
          error: 'OneSignal servisi bildirimi kabul etmedi.',
        });
        return;
      }

      res.json({
        ok: true,
        id: data?.id ?? null,
      });
    } catch {
      res.status(502).json({
        ok: false,
        error: 'OneSignal servisine bağlanılamadı.',
      });
    }
  });

  app.get('/api/billing/config', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      configured: isPlayPublisherConfigured(),
      packageName: getConfiguredPackageName(),
      productId: PRO_SUBSCRIPTION_PRODUCT_ID,
      basePlanId: PRO_BASE_PLAN_ID,
      offerId: PRO_OFFER_ID,
      displayName: PRO_DISPLAY_NAME,
      priceText: PRO_FALLBACK_PRICE_TEXT,
      durationLabel: PRO_DURATION_LABEL,
    });
  });

  app.get('/api/billing/status', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(`billing-status:${clientIp}`)) {
      res.status(429).json({
        ok: false,
        active: false,
        error: 'Çok fazla abonelik durumu sorgusu yapıldı.',
      });
      return;
    }

    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.json({
        ok: true,
        active: false,
        entitlement: null,
      });
      return;
    }

    const token = authHeader.slice('Bearer '.length).trim();
    const verified = verifyEntitlementToken(token);
    if (!verified.valid) {
      res.status(401).json({
        ok: false,
        active: false,
        entitlement: null,
        error: verified.reason || 'Abonelik oturumu doğrulanamadı.',
      });
      return;
    }

    res.json({
      ok: true,
      active: verified.active,
      entitlement: verified.entitlement ?? null,
      reason: verified.reason ?? null,
    });
  });

  app.post('/api/billing/verify', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(`billing-verify:${clientIp}`)) {
      res.status(429).json({
        ok: false,
        active: false,
        error: 'Çok fazla doğrulama isteği gönderildi. Lütfen kısa süre sonra tekrar deneyin.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, active: false, error: 'Geçersiz istek gövdesi.' });
      return;
    }

    const result = await verifyAndAcknowledgeSubscription({
      purchaseToken: typeof body.purchaseToken === 'string' ? body.purchaseToken : '',
      productId:
        typeof body.productId === 'string' ? body.productId : PRO_SUBSCRIPTION_PRODUCT_ID,
      basePlanId: typeof body.basePlanId === 'string' ? body.basePlanId : PRO_BASE_PLAN_ID,
    });

    res.status(result.statusCode).json({
      ok: result.ok,
      active: result.active,
      entitlement: result.entitlement ?? null,
      entitlementToken: result.entitlementToken ?? null,
      error: result.error ?? null,
    });
  });

  app.post('/api/billing/rtdn', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(`billing-rtdn:${clientIp}`)) {
      res.status(429).json({ ok: false, error: 'İstek limiti aşıldı.' });
      return;
    }

    const configuredToken = process.env.GOOGLE_PLAY_RTDN_TOKEN?.trim();
    if (!configuredToken) {
      res.status(503).json({
        ok: false,
        error: 'GOOGLE_PLAY_RTDN_TOKEN tanımlı olmadığı için RTDN uç noktası devre dışı.',
      });
      return;
    }

    const queryToken = typeof req.query.token === 'string' ? req.query.token.trim() : '';
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.slice('Bearer '.length).trim()
        : '';
    const providedToken = queryToken || bearerToken;

    if (!providedToken || !safeEqualStrings(providedToken, configuredToken)) {
      res.status(401).json({ ok: false, error: 'Yetkisiz RTDN isteği.' });
      return;
    }

    const outcome = await processRtdnNotification(req.body);
    res.status(outcome.statusCode).json({ ok: outcome.ok, message: outcome.message });
  });

  app.post('/api/resend/send', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Çok fazla gönderim denemesi yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, error: 'Geçersiz istek gövdesi.' });
      return;
    }

    const kind = body.type;
    if (kind !== 'contact' && kind !== 'report') {
      res.status(400).json({ ok: false, error: 'Desteklenmeyen bildirim türü.' });
      return;
    }

    const replyToRaw = cleanSingleLine(body.replyTo, 254);
    if (replyToRaw && !EMAIL_RE.test(replyToRaw)) {
      res.status(400).json({ ok: false, error: 'Geçerli bir yanıt e-posta adresi girin.' });
      return;
    }

    const payload =
      body.payload && typeof body.payload === 'object' && !Array.isArray(body.payload)
        ? (body.payload as Record<string, unknown>)
        : null;
    if (!payload) {
      res.status(400).json({ ok: false, error: 'Form verisi eksik.' });
      return;
    }

    const content = buildEmailContent(kind, payload, replyToRaw);
    if ('error' in content) {
      res.status(400).json({ ok: false, error: content.error });
      return;
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        configured: false,
        error: 'Sunucuda RESEND_API_KEY yapılandırılmadığı için e-posta gönderilemedi.',
      });
      return;
    }

    const recipient = process.env.RESEND_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
    if (!EMAIL_RE.test(recipient)) {
      res.status(500).json({
        ok: false,
        error: 'Sunucu alıcı e-posta yapılandırması geçersiz.',
      });
      return;
    }

    const fromAddress = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM;

    try {
      const resend = new Resend(apiKey);
      const { data, error } = await resend.emails.send({
        from: fromAddress,
        to: [recipient],
        ...(replyToRaw ? { replyTo: replyToRaw } : {}),
        subject: content.subject,
        html: content.html,
        text: content.text,
      });

      if (error) {
        res.status(502).json({
          ok: false,
          error: error.message || 'Resend e-posta servisi isteği reddetti.',
        });
        return;
      }

      res.json({ ok: true, id: data?.id ?? null });
    } catch {
      res.status(502).json({
        ok: false,
        error: 'E-posta servisine bağlanılamadı.',
      });
    }
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
        return;
      }
      res.status(404).send('Not found');
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
