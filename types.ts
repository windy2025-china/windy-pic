export enum AspectRatio {
  SQUARE = "1:1",
  LANDSCAPE = "16:9",
  PORTRAIT = "9:16",
  WIDE = "21:9",
}

export interface GeneratedImage {
  url: string;
  timestamp: number;
}

export interface ProcessingState {
  isProcessing: boolean;
  error: string | null;
}
