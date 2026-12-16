export interface DeezerArtist {
  id: number;
  name: string;
  picture_medium: string;
  picture_big: string;
  nb_album: number;
  nb_fan: number;
  link: string;
}

export interface DeezerAlbum {
  id: number;
  title: string;
  cover_medium: string;
}

export interface ArtistSearchResponse {
  data: DeezerArtist[];
  total: number;
}

export interface AlbumResponse {
  data: DeezerAlbum[];
  total: number;
}

export type State<T> =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'empty' }
  | { status: 'success'; data: T };