export interface DownloadStatsResponse {
  readonly count: number;
}

export interface TriggerDownloadResponse {
  readonly count: number | null;
  readonly downloadUrl: string;
  readonly deduplicated?: boolean;
}
