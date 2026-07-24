export interface HomeModel {
  title: string;
  year: string;
  poster: string;
  imdbID: string;
  type: string;
}

export interface HomeViewState {
  loading: boolean;
  error: string | null;
  movies: HomeModel[];
}
