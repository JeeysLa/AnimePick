import { Component } from '@angular/core';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.page.html',
  styleUrls: ['./setting.page.scss'],
  standalone: false,
})
export class SettingPage {
  darkMode = false;

  constructor() {
    this.darkMode = document.body.classList.contains('dark');
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('dark', this.darkMode);
    localStorage.setItem('dark_mode_enabled', JSON.stringify(this.darkMode));
  }

  ngOnInit() {
    const stored = localStorage.getItem('dark_mode_enabled');
    if (stored !== null) {
      this.darkMode = JSON.parse(stored);
      document.body.classList.toggle('dark', this.darkMode);
    }
  }
}
