import { Component, OnInit } from '@angular/core';
import { AnimeService } from '../services/anime';
import { Router } from '@angular/router';
import { debounceTime, Subject } from 'rxjs';
import { Location } from '@angular/common';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: false,
})
export class SearchPage implements OnInit {

  query: string = '';
  results: any[] = [];
  randomAnime: any[] = []; 
  isLoading: boolean = false;

  private searchSubject = new Subject<string>();

  constructor(
    private animeService: AnimeService,
    private router: Router,
    private location: Location
  ) {
    this.searchSubject.pipe(debounceTime(500)).subscribe(q => {
      this.fetchAnime(q);
    });
  }

  ngOnInit() {
    this.loadRandomAnime();
  }

  goBack() {
    this.location.back();
  }

  // 🔍 INPUT SEARCH (INI YANG BENER)
  onSearchChange(event: any) {
    const value = event.detail.value || '';

    this.query = value.trim();

    if (!this.query) {
      this.results = [];
      this.isLoading = false;
      return;
    }

    this.isLoading = true;
    this.searchSubject.next(this.query);
  }

  fetchAnime(query: string) {
    this.animeService.searchAnime(query).subscribe({
      next: (res: any) => {
        this.results = res.data.filter((anime: any) => 
          anime.rating !== 'Rx - Hentai'
        );
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  loadRandomAnime() {
    this.animeService.getTopAnime().subscribe((res: any) => {
      this.randomAnime = res.data
        .filter((anime: any) => anime.rating !== 'Rx - Hentai')
        .sort(() => 0.5 - Math.random())
        .slice(0, 21);
    });
  }

  goToDetail(id: number) {
    this.router.navigate(['/anime', id]);
  }
}