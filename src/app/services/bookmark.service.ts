import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BookmarkService {
  private storageKey = 'anime_bookmarks';

  getBookmarks(): any[] {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) : [];
  }

  saveBookmarks(bookmarks: any[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(bookmarks));
  }

  addBookmark(anime: any) {
    const bookmarks = this.getBookmarks();
    if (!bookmarks.find((item: any) => item.mal_id === anime.mal_id)) {
      bookmarks.unshift(anime);
      this.saveBookmarks(bookmarks);
    }
  }

  removeBookmark(id: number) {
    const bookmarks = this.getBookmarks().filter((item: any) => item.mal_id !== id);
    this.saveBookmarks(bookmarks);
  }

  isBookmarked(id: number): boolean {
    return this.getBookmarks().some((item: any) => item.mal_id === id);
  }

  toggleBookmark(anime: any) {
    if (this.isBookmarked(anime.mal_id)) {
      this.removeBookmark(anime.mal_id);
    } else {
      this.addBookmark(anime);
    }
  }
}
