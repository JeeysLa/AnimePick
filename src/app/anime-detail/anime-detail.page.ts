import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimeService } from '../services/anime';
import { Location } from '@angular/common';

@Component({
  selector: 'app-anime-detail',
  templateUrl: './anime-detail.page.html',
  styleUrls: ['./anime-detail.page.scss'],
  standalone: false,
})
export class AnimeDetailPage implements OnInit {

  anime: any;

  constructor(
    private route: ActivatedRoute,
    private animeService: AnimeService,
    private location: Location,
    private router: Router // ✅ fix
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.animeService.getAnimeDetail(Number(id)).subscribe((res: any) => {
        this.anime = res.data;
      });
    }
  }

  goBack() {
    this.location.back();
  }

  goToGenre(id: number) {
    this.router.navigate(['/genre', id]);
  }
}