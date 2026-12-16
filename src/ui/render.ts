import type { DeezerArtist, DeezerAlbum } from '../types/deezer';
import { favorites } from '../storage/favorites';

export function renderArtistCard(artist: DeezerArtist): string {
  const isFav = favorites.has(artist.id);
  return `
    <article class="card" data-id="${artist.id}">
      <img class="card__image" src="${artist.picture_medium}" alt="${artist.name}" loading="lazy" />
      <h3 class="card__title">${artist.name}</h3>
      <div class="card__meta">
        <span class="badge badge--info">${artist.nb_album} альбомов</span>
        <span class="badge badge--success">${artist.nb_fan.toLocaleString('ru-RU')} фанатов</span>
      </div>
      <button class="card__fav ${isFav ? 'is-active' : ''}" data-fav="${artist.id}" aria-label="${isFav ? 'Убрать из избранного' : 'В избранное'}">
        ${isFav ? '♥' : '♡'}
      </button>
    </article>
  `;
}

export function renderAlbumCard(album: DeezerAlbum): string {
  return `
    <article class="card card--album">
      <img class="card__image" src="${album.cover_medium}" alt="${album.title}" loading="lazy" />
      <h3 class="card__title">${album.title}</h3>
    </article>
  `;
}

export function renderLoading(): string {
  return `<div class="state" aria-busy="true">Загрузка...</div>`;
}

export function renderError(message: string): string {
  return `
    <div class="state" role="alert">
      Ошибка: ${message}
      <br />
      <button id="retry" class="btn btn--primary">Повторить</button>
    </div>
  `;
}

export function renderEmpty(): string {
  return `<div class="state">Ничего не найдено</div>`;
}