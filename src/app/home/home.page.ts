import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { AnimeService } from '../services/anime';
import { Router } from '@angular/router';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {

  @ViewChild('swiperRef') swiperRef!: ElementRef;

  airingAnime: any[] = [];
  topAnime: any[] = [];
  genres: any[] = []; // 🔥 TAMBAHAN

  constructor(
    private animeService: AnimeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadAnime();
    this.loadGenres(); // 🔥 TAMBAHAN
  }

  // 🔥 SWIPER
  initSwiper() {
    if (!this.swiperRef) return;

    const swiperEl = this.swiperRef.nativeElement;

    if (swiperEl.swiper) {
      swiperEl.swiper.destroy(true, true);
    }

    Object.assign(swiperEl, {
      slidesPerView: 1,
      spaceBetween: 12,
      centeredSlides: false,

      loop: false,

      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },

      speed: 1000,

      pagination: {
        clickable: true,
      },
    });

    swiperEl.initialize();
  }

  // 🔥 LOAD ANIME
  loadAnime() {
    this.animeService.getAiringAnime().subscribe((res: any) => {
      this.airingAnime = res.data.filter(
        (item: any, index: number, self: any[]) =>
          index === self.findIndex((a) => a.mal_id === item.mal_id)
      );
    });

    this.animeService.getTopAnime().subscribe((res: any) => {
      this.topAnime = res.data;

      setTimeout(() => {
        this.initSwiper();
      }, 300);
    });
  }

  // 🔥 LOAD GENRE (BARU)
loadGenres() {
  this.animeService.getGenres().subscribe((res: any) => {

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
  });
}

  // 🔥 NAVIGASI
  goToSearch() {
    this.router.navigate(['/search']);
  }

  goToDetail(id: number) {
    this.router.navigate(['/anime', id]);
  }

  goToGenre(id: number) { // 🔥 TAMBAHAN
    this.router.navigate(['/genre', id]);
  }

  trackById(index: number, item: any) {
  return item.mal_id;
}
}