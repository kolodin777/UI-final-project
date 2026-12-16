import type {
  DeezerArtist,
  DeezerAlbum,
  ArtistSearchResponse,
  AlbumResponse,
} from '../types/deezer';

function jsonp<T>(url: string): Promise<T> {
  return new Promise((resolve, reject) => {
    const callbackName = 'deezerCallback_' + Math.round(Math.random() * 1e9);
    const script = document.createElement('script');
    const w = window as unknown as Record<string, (data: T) => void>;

    w[callbackName] = (data: T) => {
      resolve(data);
      script.remove();
      delete w[callbackName];
    };

    script.src = `${url}&output=jsonp&callback=${callbackName}`;
    script.onerror = () => reject(new Error('Ошибка запроса к Deezer API'));
    document.body.appendChild(script);
  });
}

export async function searchArtists(query: string): Promise<DeezerArtist[]> {
  const res = await jsonp<ArtistSearchResponse>(
    `https://api.deezer.com/search/artist?q=${encodeURIComponent(query)}`
  );
  return res.data;
}

export async function getArtistAlbums(artistId: number): Promise<DeezerAlbum[]> {
  const res = await jsonp<AlbumResponse>(
    `https://api.deezer.com/artist/${artistId}/albums`
  );
  return res.data;
}