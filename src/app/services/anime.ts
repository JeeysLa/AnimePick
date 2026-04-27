import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AnimeService {

  private baseUrl = 'https://api.jikan.moe/v4';

  constructor(private http: HttpClient) {}

  getAiringAnime() {
    return this.http.get(`${this.baseUrl}/seasons/now`);
  }

  getTopAnime() {
    return this.http.get(`${this.baseUrl}/top/anime`);
  }

  searchAnime(query: string) {
    return this.http.get(`${this.baseUrl}/anime?q=${query}`);
  }

  getAnimeDetail(id: number) {
    return this.http.get(`${this.baseUrl}/anime/${id}`);
  }

  getAnimeByGenre(id: number) {
    return this.http.get(`${this.baseUrl}/anime?genres=${id}`);
  }

  getGenres() {
    return this.http.get(`${this.baseUrl}/genres/anime`);
  }
}
