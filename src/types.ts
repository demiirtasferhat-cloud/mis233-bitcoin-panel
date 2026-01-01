type SeriesSize = 'sm' | 'md' | 'lg';

export interface SimpleOptions {
  text: string;
  showSeriesCount: boolean;
  seriesCountSize: SeriesSize;
  backgroundColor: string;
  fontSize: number;
  // BONUS: API'den veri çekmek için bir URL alanı ekliyoruz
  apiUrl: string;
}
