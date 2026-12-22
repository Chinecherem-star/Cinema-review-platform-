import { useEffect, useState } from 'react';
import { supabase } from './supabase';

export type Movie = {
  id: string;
  slug: string;
  title: string;
  year: number | null;
  runtime: number | null;
  language: string | null;
  country: string | null;
  director: string | null;
  synopsis: string | null;
  genres: string[];
  poster_url: string | null;
  backdrop_url: string | null;
  accent: string;
  rating: number | null;
  popularity: number;
  is_featured: boolean;
  download_url: string | null;
  download_provider: string | null;
};

export const MOVIE_COLUMNS = [
  'id',
  'slug',
  'title',
  'year',
  'runtime',
  'language',
  'country',
  'director',
  'synopsis',
  'genres',
  'poster_url',
  'backdrop_url',
  'accent',
  'rating',
  'popularity',
  'is_featured',
  'download_url',
  'download_provider',
].join(',');

export async function listMovies(): Promise<Movie[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('movies')
    .select(MOVIE_COLUMNS)
    .order('popularity', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as Movie[];
}

export function genresOf(movies: Movie[]): string[] {
  return Array.from(new Set(movies.flatMap((m) => m.genres))).sort();
}

type MoviesState = { movies: Movie[]; loading: boolean; error: string | null };

export function useMovies(): MoviesState {
  const [state, setState] = useState<MoviesState>({ movies: [], loading: true, error: null });

  useEffect(() => {
    let active = true;
    listMovies().then(
      (movies) => {
        if (active) setState({ movies, loading: false, error: null });
      },
      (e: Error) => {
        if (active) setState({ movies: [], loading: false, error: e.message });
      },
    );
    return () => {
      active = false;
    };
  }, []);

  return state;
}
