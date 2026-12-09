import { createClient } from '@supabase/supabase-js';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const STATS_ROW_ID = 'apk_main';
const COOLDOWN_WINDOW_MS = 30_000;
const RPC_TIMEOUT_MS = 4_000;
const MAX_TRACKED_IPS = 1_000;
const FALLBACK_APK_URL =
  'https://github.com/WinterPovea/nav-uleam-campus/releases/download/v1.0.0/Uleam_Go_Map.apk';

const ALLOWED_DOWNLOAD_HOSTS = new Set([
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
]);

const recentDownloadByIp = new Map<string, number>();

function isSafeDownloadUrl(candidate: string): boolean {
  try {
    const parsed = new URL(candidate);
    return parsed.protocol === 'https:' && ALLOWED_DOWNLOAD_HOSTS.has(parsed.hostname);
  } catch {
    return false;
  }
}

function resolveDownloadUrl(): string {
  const configuredUrl = process.env.APK_DOWNLOAD_URL?.trim();
  if (configuredUrl && isSafeDownloadUrl(configuredUrl)) {
    return configuredUrl;
  }
  return FALLBACK_APK_URL;
}

function extractHeaderValue(header: string | string[] | undefined): string | null {
  if (typeof header === 'string' && header.trim().length > 0) {
    return header.split(',')[0].trim();
  }
  if (Array.isArray(header) && header.length > 0) {
    const first = header[0]?.split(',')[0]?.trim();
    return first && first.length > 0 ? first : null;
  }
  return null;
}

function extractClientIp(req: VercelRequest): string {
  return (
    extractHeaderValue(req.headers['x-vercel-forwarded-for']) ??
    extractHeaderValue(req.headers['x-real-ip']) ??
    extractHeaderValue(req.headers['x-forwarded-for']) ??
    req.socket?.remoteAddress?.trim() ??
    'unknown'
  );
}

function isCrossSiteRequest(req: VercelRequest): boolean {
  const fetchSite = extractHeaderValue(req.headers['sec-fetch-site']);
  if (
    fetchSite &&
    fetchSite !== 'same-origin' &&
    fetchSite !== 'same-site' &&
    fetchSite !== 'none'
  ) {
    return true;
  }

  const origin = extractHeaderValue(req.headers.origin);
  const host = extractHeaderValue(req.headers.host);
  if (origin && host) {
    try {
      return new URL(origin).host !== host;
    } catch {
      return true;
    }
  }

  return false;
}

function pruneExpiredIps(now: number): void {
  if (recentDownloadByIp.size <= MAX_TRACKED_IPS) {
    return;
  }

  for (const [ip, timestamp] of recentDownloadByIp.entries()) {
    if (now - timestamp >= COOLDOWN_WINDOW_MS) {
      recentDownloadByIp.delete(ip);
    }
  }
}

function isIpRateLimited(ip: string, now: number): boolean {
  const lastRequestAt = recentDownloadByIp.get(ip);
  if (typeof lastRequestAt === 'number' && now - lastRequestAt < COOLDOWN_WINDOW_MS) {
    return true;
  }

  pruneExpiredIps(now);
  recentDownloadByIp.set(ip, now);
  return false;
}

function parseRpcCount(payload: unknown): number | null {
  if (typeof payload === 'number' && Number.isFinite(payload) && payload >= 0) {
    return Math.floor(payload);
  }

  if (typeof payload === 'string') {
    const parsed = Number.parseInt(payload, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  }

  if (Array.isArray(payload) && payload.length > 0) {
    return parseRpcCount(payload[0]);
  }

  if (payload && typeof payload === 'object' && 'total_downloads' in payload) {
    return parseRpcCount((payload as { total_downloads: unknown }).total_downloads);
  }

  return null;
}

async function withTimeout<T>(promise: PromiseLike<T>, timeoutMs: number): Promise<T> {
  let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutHandle = setTimeout(() => {
      reject(new Error('Supabase RPC timed out'));
    }, timeoutMs);
  });

  try {
    return await Promise.race([Promise.resolve(promise), timeoutPromise]);
  } finally {
    if (timeoutHandle !== undefined) {
      clearTimeout(timeoutHandle);
    }
  }
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<VercelResponse> {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const downloadUrl = resolveDownloadUrl();

  if (isCrossSiteRequest(req)) {
    return res.status(200).json({
      count: null,
      downloadUrl,
    });
  }

  const clientIp = extractClientIp(req);
  const now = Date.now();

  if (isIpRateLimited(clientIp, now)) {
    return res.status(200).json({
      count: null,
      downloadUrl,
    });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    return res.status(200).json({
      count: null,
      downloadUrl,
    });
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { data, error } = await withTimeout(
      supabase.rpc('increment_downloads', { row_id: STATS_ROW_ID }),
      RPC_TIMEOUT_MS
    );

    if (error) {
      return res.status(200).json({
        count: null,
        downloadUrl,
      });
    }

    return res.status(200).json({
      count: parseRpcCount(data),
      downloadUrl,
    });
  } catch {
    return res.status(200).json({
      count: null,
      downloadUrl,
    });
  }
}
