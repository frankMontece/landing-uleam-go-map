import { createClient } from '@supabase/supabase-js';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const STATS_ROW_ID = 'apk_main';

function parseCount(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
    return Math.floor(value);
  }
  if (typeof value === 'string') {
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  }
  if (Array.isArray(value) && value.length > 0) {
    return parseCount(value[0]);
  }
  if (value && typeof value === 'object') {
    if ('total_downloads' in value) {
      return parseCount((value as { total_downloads: unknown }).total_downloads);
    }
    if ('get_downloads' in value) {
      return parseCount((value as { get_downloads: unknown }).get_downloads);
    }
  }
  return null;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<VercelResponse> {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('CDN-Cache-Control', 'no-store');
  res.setHeader('Vercel-CDN-Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('[api/downloads] Missing Supabase environment variables');
    return res.status(200).json({ count: 0 });
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { data, error } = await supabase.rpc('get_downloads', {
      row_id: STATS_ROW_ID,
    });

    if (error) {
      console.error('[api/downloads] Supabase RPC error:', {
        code: error.code,
        message: error.message,
      });
      return res.status(200).json({ count: 0 });
    }

    return res.status(200).json({
      count: parseCount(data) ?? 0,
    });
  } catch (err) {
    console.error(
      '[api/downloads] Unexpected error:',
      err instanceof Error ? err.message : err
    );
    return res.status(200).json({ count: 0 });
  }
}
