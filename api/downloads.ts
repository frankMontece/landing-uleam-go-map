import { createClient } from '@supabase/supabase-js';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const STATS_ROW_ID = 'apk_main';

function parseCount(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
    return Math.floor(value);
  }
  if (typeof value === 'string') {
    const parsed = Number.parseInt(value, 10);
    if (Number.isFinite(parsed) && parsed >= 0) {
      return parsed;
    }
  }
  return 0;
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

    const { data, error } = await supabase
      .from('download_stats')
      .select('total_downloads')
      .eq('id', STATS_ROW_ID)
      .maybeSingle();

    if (error) {
      console.error('[api/downloads] Supabase query error:', {
        code: error.code,
        message: error.message,
      });
      return res.status(200).json({ count: 0 });
    }

    if (!data) {
      console.error('[api/downloads] Stats row not found:', STATS_ROW_ID);
      return res.status(200).json({ count: 0 });
    }

    return res.status(200).json({
      count: parseCount(data.total_downloads),
    });
  } catch (err) {
    console.error(
      '[api/downloads] Unexpected error:',
      err instanceof Error ? err.message : err
    );
    return res.status(200).json({ count: 0 });
  }
}
