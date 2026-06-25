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


  constructor(
    private animeService: AnimeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadAnime();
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



  // 🔥 NAVIGASI
  goToSearch() {
    this.router.navigate(['/search']);
  }

  goToDetail(id: number) {
    this.router.navigate(['/anime', id]);
  }



  trackById(index: number, item: any) {
  return item.mal_id;
}
}