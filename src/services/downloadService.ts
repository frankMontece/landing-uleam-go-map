import type {
  DownloadStatsResponse,
  TriggerDownloadResponse,
} from '../types/stats';

const DOWNLOADS_ENDPOINT = '/api/downloads';
const TRIGGER_DOWNLOAD_ENDPOINT = '/api/download';
const PUBLIC_FALLBACK_APK_URL =
  'https://github.com/WinterPovea/nav-uleam-campus/releases/download/v1.0.0/Uleam_Go_Map.apk';

const ALLOWED_APK_HOSTS = new Set([
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function normalizeCount(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
    return Math.floor(value);
  }
  return null;
}

function sanitizeDownloadUrl(value: unknown): string {
  if (typeof value !== 'string') {
    return PUBLIC_FALLBACK_APK_URL;
  }

  try {
    const parsed = new URL(value.trim());
    if (parsed.protocol === 'https:' && ALLOWED_APK_HOSTS.has(parsed.hostname)) {
      return parsed.toString();
    }
  } catch {
    // Fallback seguro
  }

  return PUBLIC_FALLBACK_APK_URL;
}

export async function fetchDownloadCount(
  signal?: AbortSignal
): Promise<DownloadStatsResponse> {
  try {
    const response = await fetch(DOWNLOADS_ENDPOINT, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      cache: 'no-store',
      signal,
    });

    if (!response.ok) {
      return { count: 0 };
    }

    const payload: unknown = await response.json();
    if (!isRecord(payload)) {
      return { count: 0 };
    }

    return {
      count: normalizeCount(payload.count) ?? 0,
    };
  } catch {
    return { count: 0 };
  }
}

export async function registerAndGetDownload(): Promise<TriggerDownloadResponse> {
  try {
    const response = await fetch(TRIGGER_DOWNLOAD_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        count: null,
        downloadUrl: PUBLIC_FALLBACK_APK_URL,
      };
    }

    const payload: unknown = await response.json();
    if (!isRecord(payload)) {
      return {
        count: null,
        downloadUrl: PUBLIC_FALLBACK_APK_URL,
      };
    }

    return {
      count: normalizeCount(payload.count),
      downloadUrl: sanitizeDownloadUrl(payload.downloadUrl),
    };
  } catch {
    return {
      count: null,
      downloadUrl: PUBLIC_FALLBACK_APK_URL,
    };
  }
}
