import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimeService } from '../services/anime';

@Component({
  selector: 'app-genre',
  templateUrl: './genre.page.html',
  styleUrls: ['./genre.page.scss'],
  standalone: false,
})
export class GenrePage implements OnInit {

  animeList: any[] = [];
  genreId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,            // 🔥 INI PENTING
    private animeService: AnimeService
  ) {}

  ngOnInit() {
    this.genreId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadAnime();
  }

  loadAnime() {
    this.animeService.getAnimeByGenre(this.genreId).subscribe((res: any) => {
      this.animeList = res.data;
    });
  }

  // 🔥 TARUH DI SINI (DALAM CLASS)
  goToDetail(id: number) {
    this.router.navigate(['/anime', id]);
  }
}