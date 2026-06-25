import { Component, OnInit } from '@angular/core';
import { Platform, ToastController } from '@ionic/angular';
import { InAppReview } from '@capacitor-community/in-app-review';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false,
})
export class SettingsPage implements OnInit {
  private playStoreUrl = 'https://play.google.com/store/apps/details?id=com.animepick.app';

  constructor(
    private platform: Platform,
    private toastController: ToastController
  ) { }

  ngOnInit() {
  }

  async rateApp() {
    // Check if running on a native platform (Android/iOS)
    if (this.platform.is('hybrid')) {
      try {
        await InAppReview.requestReview();
        await this.showToast('Terima kasih atas penilaian Anda!');
      } catch (error) {
        console.error('In-App Review failed, falling back to browser:', error);
        // Fallback to opening store URL in browser/store app
        this.openStoreUrl();
      }
    } else {
      // Fallback for Web/Development environment
      await this.showToast('Membuka halaman rating di Play Store...');
      setTimeout(() => {
        this.openStoreUrl();
      }, 1000);
    }
  }

  openStoreUrl() {
    window.open(this.playStoreUrl, '_system');
  }

  async shareApp() {
    const shareData = {
      title: 'AnimePick',
      text: 'Cek aplikasi AnimePick untuk menemukan anime favoritmu!',
      url: this.playStoreUrl
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback to copy link
      try {
        await navigator.clipboard.writeText(this.playStoreUrl);
        await this.showToast('Link aplikasi berhasil disalin ke clipboard!');
      } catch (err) {
        console.error('Could not copy text: ', err);
        await this.showToast('Silakan bagikan link ini: ' + this.playStoreUrl);
      }
    }
  }

  private async showToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 3000,
      position: 'bottom',
      cssClass: 'custom-toast'
    });
    await toast.present();
  }
}
