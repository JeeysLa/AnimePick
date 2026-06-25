import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimeService } from '../services/anime';
import { Location } from '@angular/common';
import { Bookmark } from '../services/bookmark';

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
    private location: Location,
    private router: Router,
    private bookmarkService: Bookmark,
  ) {}


  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.animeService
      .getAnimeDetail(Number(id))
      .subscribe((res: any) => {

        this.anime = res.data;

        this.checkBookmark();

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

    if (!this.anime) return;


    if (this.isBookmarked) {


      this.bookmarkService
      .removeBookmark(this.anime.mal_id);


      this.isBookmarked = false;


    } else {
      this.bookmarkService
      .addBookmark(this.anime);


      this.isBookmarked = true;
    }
  }

  checkBookmark() {

    this.isBookmarked =
    this.bookmarkService
    .isBookmarked(this.anime.mal_id);

  }
}