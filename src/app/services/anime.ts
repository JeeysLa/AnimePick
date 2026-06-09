import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AnimeService {

  private baseUrl = 'https://api.jikan.moe/v4';

  constructor(private http: HttpClient) {}

  // Anime terbaru season sekarang
  getAiringAnime() {
    return this.http.get(`${this.baseUrl}/seasons/now`);
  }

  // TOP RATING TETEP ORIGINAL
  getTopAnime() {
    return this.http.get(`${this.baseUrl}/top/anime`);
  }

  // Search anime
  searchAnime(query: string) {
    return this.http.get(
      `${this.baseUrl}/anime?q=${query}&order_by=popularity&sort=desc&sfw=true`
    );
  }

  // Detail anime
  getAnimeDetail(id: number) {
    return this.http.get(`${this.baseUrl}/anime/${id}`);
  }

  // FIX GENRE BIAR GA ISI ANIME JADUL SEMUA
  getAnimeByGenre(id: number) {
    return this.http.get(
      `${this.baseUrl}/anime?genres=${id}&order_by=members&sort=desc&start_date=2018-01-01&sfw=true`
    );
  }

  // List genre
  getGenres() {
    return this.http.get(`${this.baseUrl}/genres/anime`);
  }
}