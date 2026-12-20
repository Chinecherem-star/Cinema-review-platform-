export type Movie = {
  id: string;
  title: string;
  year: number;
  genres: string[];
  rating: number;
  popularity: number;
  runtime: number;
  language: string;
  country: string;
  director: string;
  synopsis: string;
  accent: string;
};

// DEMONSTRATION DATA. Invented titles for development only. Replaced by TMDB in Phase 2.
export const DEMO_MOVIES: Movie[] = [
  {
    id: 'midnight-harbour',
    title: 'Midnight Harbour',
    year: 2026,
    genres: ['Thriller', 'Drama'],
    rating: 8.1,
    popularity: 98,
    runtime: 118,
    language: 'English',
    country: 'United Kingdom',
    director: 'Demo Director A',
    synopsis: 'A harbour pilot discovers the night ferry is carrying more than cargo, and must decide who to trust before the tide turns.',
    accent: '#1f3a5f',
  },
  {
    id: 'the-glass-orchard',
    title: 'The Glass Orchard',
    year: 2025,
    genres: ['Drama', 'Romance'],
    rating: 7.6,
    popularity: 91,
    runtime: 104,
    language: 'English',
    country: 'United States',
    director: 'Demo Director B',
    synopsis: "Two estranged siblings return to their late grandmother's orchard and rediscover what they lost in the years apart.",
    accent: '#5b3a1e',
  },
  {
    id: 'city-of-echoes',
    title: 'City of Echoes',
    year: 2026,
    genres: ['Sci-Fi', 'Mystery'],
    rating: 8.4,
    popularity: 95,
    runtime: 132,
    language: 'English',
    country: 'Canada',
    director: 'Demo Director C',
    synopsis: 'An audio archivist hears a voice from a city that was erased from every map, and begins a search that rewrites her past.',
    accent: '#2b2d5c',
  },
  {
    id: 'red-lantern-road',
    title: 'Red Lantern Road',
    year: 2024,
    genres: ['Action', 'Crime'],
    rating: 7.2,
    popularity: 84,
    runtime: 126,
    language: 'Mandarin',
    country: 'Hong Kong',
    director: 'Demo Director D',
    synopsis: 'A courier with a stolen ledger has one night to reach the harbour before the syndicate that wants it finds him.',
    accent: '#6b1620',
  },
  {
    id: 'salt-and-thunder',
    title: 'Salt and Thunder',
    year: 2023,
    genres: ['Adventure', 'Fantasy'],
    rating: 6.9,
    popularity: 77,
    runtime: 112,
    language: 'English',
    country: 'Ireland',
    director: 'Demo Director E',
    synopsis: 'A young cartographer joins a crew of sea-worn sailors charting waters that no map has ever shown.',
    accent: '#244d3f',
  },
  {
    id: 'ashes-of-the-north',
    title: 'Ashes of the North',
    year: 2025,
    genres: ['Historical', 'Drama'],
    rating: 8.0,
    popularity: 88,
    runtime: 141,
    language: 'Norwegian',
    country: 'Norway',
    director: 'Demo Director F',
    synopsis: 'In a winter village, a widow keeps a promise to rebuild the church her husband died trying to save.',
    accent: '#3b3b3b',
  },
  {
    id: 'paper-satellites',
    title: 'Paper Satellites',
    year: 2026,
    genres: ['Comedy', 'Sci-Fi'],
    rating: 7.0,
    popularity: 69,
    runtime: 97,
    language: 'English',
    country: 'Australia',
    director: 'Demo Director G',
    synopsis: 'A struggling science club builds a satellite out of recycled cardboard and accidentally becomes a national sensation.',
    accent: '#7a4f14',
  },
  {
    id: 'the-quiet-hour',
    title: 'The Quiet Hour',
    year: 2024,
    genres: ['Horror', 'Mystery'],
    rating: 7.4,
    popularity: 80,
    runtime: 99,
    language: 'Spanish',
    country: 'Spain',
    director: 'Demo Director H',
    synopsis: 'A night-shift nurse notices that every patient in the ward wakes at exactly the same minute, and that she is the only one counting.',
    accent: '#14262e',
  },
];

export const GENRES: string[] = Array.from(
  new Set(DEMO_MOVIES.flatMap((m) => m.genres)),
).sort();

export function findMovie(id: string | undefined): Movie | undefined {
  return DEMO_MOVIES.find((m) => m.id === id);
}
