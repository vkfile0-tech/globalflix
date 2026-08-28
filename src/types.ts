export type Region = 'All' | 'Asia' | 'Europe' | 'Americas' | 'Middle East & Africa' | 'Oceania';

export interface StreamingPlatform {
  name: string;
  type: 'Subscription' | 'Rent/Buy' | 'Free with Ads' | 'Free with Library' | 'Free';
  logoColor?: string;
}

export interface Movie {
  id: number;
  title: string;
  originalTitle: string;
  nativeTitleLanguage?: string;
  region: Region;
  country: string;
  countryCode: string;
  flagEmoji: string;
  language: string;
  genres: string[];
  year: number;
  decade: string;
  rating: number; // out of 10
  rottenTomatoesScore?: number; // percentage
  runtimeMinutes: number;
  poster: string;
  backdrop: string;
  synopsis: string;
  culturalContext?: string;
  director: string;
  cast: string[];
  awards?: string[];
  streamingPlatforms: StreamingPlatform[];
  trailerYoutubeId: string;
  featured?: boolean;
}

export interface WatchlistEntry {
  movieId: number;
  addedAt: string;
  watched: boolean;
  userRating?: number;
  userNotes?: string;
}

export type SortOption = 'rating-desc' | 'year-desc' | 'year-asc' | 'title-asc' | 'runtime-desc';
