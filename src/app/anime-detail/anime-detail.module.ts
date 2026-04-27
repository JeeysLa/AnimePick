import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { AnimeDetailPageRoutingModule } from './anime-detail-routing.module';
import { AnimeDetailPage } from './anime-detail.page';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AnimeDetailPageRoutingModule
  ],
  declarations: [AnimeDetailPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class AnimeDetailPageModule {}