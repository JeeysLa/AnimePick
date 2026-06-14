import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimeService } from '../services/anime';
import { BookmarkService } from '../services/bookmark.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-anime-detail',
  templateUrl: './anime-detail.page.html',
  styleUrls: ['./anime-detail.page.scss'],
  standalone: false,
})
export class AnimeDetailPage implements OnInit {

  anime: any;
  isBookmarked = false;

  constructor(
    private route: ActivatedRoute,
    private animeService: AnimeService,
    private bookmarkService: BookmarkService,
    private location: Location,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      const animeId = Number(id);
      this.animeService.getAnimeDetail(animeId).subscribe((res: any) => {
        this.anime = res.data;
        this.isBookmarked = this.bookmarkService.isBookmarked(this.anime.mal_id);
      });
    }
  }

  goBack() {
    this.location.back();
  }

  goToGenre(id: number) {
    this.router.navigate(['/genre', id]);
  }

  toggleBookmark() {
    if (!this.anime) {
      return;
    }

    this.bookmarkService.toggleBookmark(this.anime);
    this.isBookmarked = this.bookmarkService.isBookmarked(this.anime.mal_id);
  }
}