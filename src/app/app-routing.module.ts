import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';


const routes: Routes = [

  {
    path:'',
    redirectTo:'tabs',
    pathMatch:'full'
  },


  {
    path:'tabs',
    loadChildren:() =>
      import('./tabs/tabs.module')
      .then(m=>m.TabsPageModule)
  },


  {
    path:'search',
    loadChildren:() =>
      import('./search/search.module')
      .then(m=>m.SearchPageModule)
  },


  {
    path:'genre/:id',
    loadChildren:() =>
      import('./genre/genre.module')
      .then(m=>m.GenrePageModule)
  },


  {
    path:'anime/:id',
    loadChildren:() =>
      import('./anime-detail/anime-detail.module')
      .then(m=>m.AnimeDetailPageModule)
  }


];


@NgModule({
imports:[
 RouterModule.forRoot(
 routes,
 {
  preloadingStrategy:PreloadAllModules
 }
 )
],
exports:[RouterModule]
})
export class AppRoutingModule {}