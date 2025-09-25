export interface DataItem {
  Id: number;
  Name: string;
  Value: number;
}

export interface StreamingStats {
  totalReceived: number;
  avgValue: number;
  isStreaming: boolean;
  error: string | null;
  itemsPerSecond: number;
  startTime: number | null;
}
