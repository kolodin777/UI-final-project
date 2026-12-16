import './styles/main.scss';
import type { State, DeezerArtist, DeezerAlbum } from './types/deezer';
import { searchArtists, getArtistAlbums } from './api/deezer';
import { favorites } from './storage/favorites';
import {
  renderArtistCard,
  renderAlbumCard,
  renderLoading,
  renderError,
  renderEmpty,
} from './ui/render';

const app = document.querySelector<HTMLDivElement>('#app')!;

let state: State<DeezerArtist[]> = { status: 'loading' };
let selectedArtist: DeezerArtist | null = null;
let albums: DeezerAlbum[] = [];
let currentQuery = 'Tame Impala';
let showFavoritesOnly = false;
let visibleCount = 10;

function renderHeader(): string {
  const theme = document.documentElement.getAttribute('data-theme') || 'light';
  return `
    <header class="header">
      <button class="header__brand" data-nav="home" type="button">
        <span class="header__logo">MS</span>
        <span class="header__name">Music Service</span>
      </button>
      <nav class="header__nav">
        <button class="header__link" data-nav="home">Главная</button>
        <button class="header__link" data-nav="catalog">Каталог</button>
        <button class="header__link" data-nav="fav">Избранное</button>
      </nav>
      <div class="header__theme">
        <span class="header__theme-label">${theme === 'dark' ? 'Тёмная тема' : 'Светлая тема'}</span>
        <div class="theme-switch" role="group" aria-label="Переключатель темы">
          <button class="theme-switch__btn ${theme === 'light' ? 'is-active' : ''}" data-theme-set="light" aria-label="Светлая тема">☀</button>
          <button class="theme-switch__btn ${theme === 'dark' ? 'is-active' : ''}" data-theme-set="dark" aria-label="Тёмная тема">☾</button>
        </div>
      </div>
    </header>
  `;
}

function renderHero(): string {
  return `
    <section class="hero">
      <div class="hero__content">
        <p class="hero__eyebrow">01 / ТВОЯ МУЗЫКА</p>
        <h1 class="hero__title">Music Service</h1>
        <p class="hero__text">Находи любимых исполнителей и их альбомы. Сохраняй открытия, чтобы вернуться к ним позже.</p>
        <div class="hero__search">
          <input id="search" class="field__input" placeholder="Исполнитель или альбом" value="${currentQuery}" />
          <button id="btn-search" class="btn btn--primary">Найти</button>
        </div>
        <div class="hero__tags">
          <span>Попробуй:</span>
          <button class="tag" data-query="Tame Impala">Tame Impala</button>
          <button class="tag" data-query="The Weeknd">The Weeknd</button>
          <button class="tag" data-query="Billie Eilish">Billie Eilish</button>
        </div>
      </div>
    </section>
  `;
}

function renderContent(): void {
  const content = document.getElementById('content');
  if (!content) return;

  if (selectedArtist) {
    content.innerHTML = `
      <section class="detail">
        <button id="back" class="btn btn--secondary">← Назад</button>
        <div class="detail__header">
          <img class="detail__img" src="${selectedArtist.picture_big}" alt="${selectedArtist.name}" />
          <div>
            <h2>${selectedArtist.name}</h2>
            <p>Альбомов: ${selectedArtist.nb_album}</p>
            <p>Фанатов: ${selectedArtist.nb_fan.toLocaleString('ru-RU')}</p>
            <a href="${selectedArtist.link}" target="_blank" rel="noopener" class="btn btn--secondary">Открыть в Deezer</a>
          </div>
        </div>
        <div class="grid">${albums.map(renderAlbumCard).join('')}</div>
      </section>
    `;
    document.getElementById('back')?.addEventListener('click', () => {
      selectedArtist = null;
      albums = [];
      renderContent();
    });
    return;
  }

  if (showFavoritesOnly) {
    const favIds = favorites.getAll();
    const favs = state.status === 'success' ? state.data.filter(a => favIds.includes(a.id)) : [];
    content.innerHTML = favs.length
      ? `<section class="popular"><div class="popular__head"><div><h2>Избранное</h2><p>Сохранённые исполнители</p></div></div><div class="grid">${favs.map(renderArtistCard).join('')}</div></section>`
      : `<div class="state">Нет избранных исполнителей</div>`;
    bindCards(content);
    return;
  }

  if (state.status === 'loading') { content.innerHTML = renderLoading(); return; }
  if (state.status === 'error') {
    content.innerHTML = renderError(state.error);
    document.getElementById('retry')?.addEventListener('click', load);
    return;
  }
  if (state.status === 'empty') { content.innerHTML = renderEmpty(); return; }

  const visible = state.data.slice(0, visibleCount);
  content.innerHTML = `
    <section class="popular">
      <div class="popular__head">
        <div>
          <h2>Популярные исполнители</h2>
          <p>Четыре имени, с которых можно начать</p>
        </div>
        <button class="btn btn--secondary btn--sm" data-nav="catalog">Открыть каталог →</button>
      </div>
      <div class="grid">${visible.map(renderArtistCard).join('')}</div>
      ${state.data.length > visibleCount
        ? `<div style="margin-top:16px"><button id="show-more" class="btn btn--secondary">Показать ещё</button></div>`
        : ''}
    </section>
  `;
  bindCards(content);

  document.getElementById('show-more')?.addEventListener('click', () => {
    visibleCount += 10;
    renderContent();
  });
}

function bindCards(root: HTMLElement): void {
  root.querySelectorAll<HTMLElement>('.card').forEach(card => {
    card.addEventListener('click', async (e) => {
      if ((e.target as HTMLElement).dataset.fav) return;
      const id = Number(card.dataset.id);
      const artist = state.status === 'success' ? state.data.find(a => a.id === id) : null;
      if (!artist) return;
      selectedArtist = artist;
      albums = await getArtistAlbums(id);
      renderContent();
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-fav]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      favorites.toggle(Number(btn.dataset.fav));
      renderAll();
    });
  });
}

function bindHeaderAndSearch(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-theme-set]').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.themeSet || 'light';
      document.documentElement.setAttribute('data-theme', theme);
      renderAll();
    });
  });

  document.getElementById('btn-search')?.addEventListener('click', () => {
    const input = document.getElementById('search') as HTMLInputElement | null;
    if (input) { currentQuery = input.value.trim(); load(); }
  });

  document.getElementById('search')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      currentQuery = (e.target as HTMLInputElement).value.trim();
      load();
    }
  });

  document.querySelectorAll<HTMLButtonElement>('.tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const q = tag.dataset.query ?? '';
      currentQuery = q;
      const input = document.getElementById('search') as HTMLInputElement | null;
      if (input) input.value = q;
      load();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = btn.dataset.nav;
      if (nav === 'fav') {
        showFavoritesOnly = true;
        renderContent();
      } else if (nav === 'home') {
        showFavoritesOnly = false;
        selectedArtist = null;
        currentQuery = 'Tame Impala';
        visibleCount = 10;
        load();
      } else {
        showFavoritesOnly = false;
        selectedArtist = null;
        renderAll();
      }
    });
  });
}

function renderAll(): void {
  app.innerHTML = `
    <div class="page">
      ${renderHeader()}
      ${renderHero()}
      <main id="content"></main>
      <footer class="footer">
        <span>Music Service</span>
        <span>Музыкальные данные предоставлены Deezer</span>
        <span>Поиск и коллекция</span>
      </footer>
    </div>
  `;
  bindHeaderAndSearch();
  renderContent();
}

async function load(): Promise<void> {
  state = { status: 'loading' };
  showFavoritesOnly = false;
  visibleCount = 10;
  renderContent();
  try {
    const data = await searchArtists(currentQuery);
    state = data.length ? { status: 'success', data } : { status: 'empty' };
  } catch (e) {
    state = { status: 'error', error: e instanceof Error ? e.message : 'Ошибка' };
  }
  renderContent();
}

renderAll();
load();