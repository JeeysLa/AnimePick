import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Bookmark {

  private storageKey = 'anime_bookmarks';

  constructor() {}

  getBookmarks() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveBookmarks(bookmarks: any[]) {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(bookmarks)
    );
  }

  addBookmark(anime: any) {
    const bookmarks = this.getBookmarks();

    const exists = bookmarks.some(
      (item: any) => item.mal_id === anime.mal_id
    );

    if (!exists) {
      bookmarks.push(anime);
      this.saveBookmarks(bookmarks);
    }
  }

  removeBookmark(id: number) {
    const bookmarks = this.getBookmarks().filter(
      (item: any) => item.mal_id !== id
    );

    this.saveBookmarks(bookmarks);
  }

  isBookmarked(id: number): boolean {
    return this.getBookmarks().some(
      (item: any) => item.mal_id === id
    );
  }
}