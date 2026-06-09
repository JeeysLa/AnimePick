import { Component } from '@angular/core';
import { Platform } from '@ionic/angular';
import { App } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {

  constructor(
    private platform: Platform,
    private router: Router
  ) {

    this.platform.ready().then(async () => {

      // Splash screen muncul manual
      await SplashScreen.show({
        autoHide: false
      });

      // Delay splash
      setTimeout(async () => {

        // Hide dengan fade animation
        await SplashScreen.hide({
          fadeOutDuration: 1000
        });

      }, 2000);

      this.initializeBackButton();

    });

  }

  initializeBackButton() {

    App.addListener('backButton', () => {

      if (
        this.router.url === '/home' ||
        this.router.url === '/'
      ) {

        App.exitApp();

      } else {

        window.history.back();

      }

    });

  }

}