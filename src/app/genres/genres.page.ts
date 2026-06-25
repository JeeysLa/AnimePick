import { Component, OnInit } from '@angular/core';
import { AnimeService } from '../services/anime';
import { Router } from '@angular/router';

@Component({
  selector: 'app-genres',
  templateUrl: './genres.page.html',
  styleUrls: ['./genres.page.scss'],
  standalone: false,
})
export class GenresPage implements OnInit {

  genres: any[] = [];

  constructor(
    private animeService: AnimeService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadGenres();
  }

  loadGenres() {
    const cachedGenres = localStorage.getItem('anime_genres_cache');
    if (cachedGenres) {
      try {
        const parsed = JSON.parse(cachedGenres);
        if (parsed && parsed.length > 0) {
          this.genres = parsed;
          return;
        }
      } catch (e) {
        console.error('Error parsing cached genres:', e);
      }
    }

    this.animeService.getGenres().subscribe({
      next: (res: any) => {
        const excludedGenres = [
          'Hentai',
          'Boys Love',
          'Girls Love',
          'Avant Garde',
          'Award Winning',
          'Suspense',
          'Erotica',
          'Adult Cast',
          'Anthropomorphic',
          'CGDCT',
          'Childcare',
          'Combat Sports',
          'Crossdressing',
          'Delinquents',
          'Detective',
          'Gag Humor',
          'Gore',
          'High Stakes Game',
          'Idols (Female)',
          'Idols (Male)',
          'Historical',
          'Pets',
          'Performing Arts',
          'Otaku Culture',
          'Racing',
          'Showbiz',
          'Vampire',
          'Time Travel',
          'Organized Crime',
          'Strategy Game',
          'Team Sports',
          'Urban Fantasy',
          'Super Power',
          'Reverse Harem',
          'Kids',
          'Villainess',
          'Magical Sex Shift',
          'Love Polygon',
          'Love Status Quo',
          'Iyashikei',
          'Video Game',
        ];

        this.genres = res.data
          .filter((genre: any) => !excludedGenres.includes(genre.name))
          .slice(0, 50);

        localStorage.setItem('anime_genres_cache', JSON.stringify(this.genres));
      },
      error: (err) => {
        console.error('Failed to load genres:', err);
      }
    });
  }

  goToGenre(id: number) {
    this.router.navigate(['/genre', id]);
  }

  trackById(index: number, item: any) {
    return item.mal_id;
  }
}
