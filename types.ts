export enum VideoCategory {
  NEW = 'new',
  CAR = 'car',
  LYRICAL = 'lyrical',
  WEDDING = 'wedding'
}

export interface VideoItem {
  id: string; // YouTube Video ID
  title: string;
  category: VideoCategory[];
  description?: string;
  keywords?: string[]; // Specific SEO keywords for this video context
}

export interface ChannelInfo {
  name: string;
  url: string;
  handle: string;
}