import {
  Component,
  OnInit,
  ViewChild,
  AfterViewInit
} from '@angular/core';

import { IonSearchbar } from '@ionic/angular';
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
export class SearchPage implements OnInit, AfterViewInit {

  @ViewChild('searchBar')
  searchBar!: IonSearchbar;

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

    this.searchSubject
      .pipe(debounceTime(500))
      .subscribe(query => {
        this.fetchAnime(query);
      });

  }

  ngOnInit() {
    this.loadRandomAnime();
  }

  async ngAfterViewInit() {

    setTimeout(async () => {

      if (this.searchBar) {
        await this.searchBar.setFocus();
      }

    }, 500);

  }

  goBack() {
    this.location.back();
  }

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

        this.results = res.data.filter(
          (anime: any) =>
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
        .filter(
          (anime: any) =>
            anime.rating !== 'Rx - Hentai'
        )
        .sort(() => Math.random() - 0.5)
        .slice(0, 21);

    });

  }

  goToDetail(id: number) {
    this.router.navigate(['/anime', id]);
  }

}