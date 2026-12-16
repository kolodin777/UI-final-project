class Favorites {
  private key = 'deezer-favorites';

  getAll(): number[] {
    try {
      return JSON.parse(localStorage.getItem(this.key) ?? '[]');
    } catch {
      return [];
    }
  }

  has(id: number): boolean {
    return this.getAll().includes(id);
  }

  toggle(id: number): void {
    const cur = this.getAll();
    const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
    localStorage.setItem(this.key, JSON.stringify(next));
  }

  count(): number {
    return this.getAll().length;
  }
}

export const favorites = new Favorites();