import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BookmarkService } from '../services/bookmark.service';

@Component({
  selector: 'app-bookmark',
  templateUrl: './bookmark.page.html',
  styleUrls: ['./bookmark.page.scss'],
  standalone: false,
})
export class BookmarkPage {
  bookmarks: any[] = [];

  constructor(
    private bookmarkService: BookmarkService,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.loadBookmarks();
  }

  loadBookmarks() {
    this.bookmarks = this.bookmarkService.getBookmarks();
  }

  removeBookmark(id: number) {
    this.bookmarkService.removeBookmark(id);
    this.loadBookmarks();
  }

  goToDetail(id: number) {
    this.router.navigate(['/anime', id]);
  }
}
