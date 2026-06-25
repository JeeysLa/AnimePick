import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
children:[

{
 path:'home',
 loadChildren:()=> import('../home/home.module')
 .then(m=>m.HomePageModule)
},


{
 path:'genres',
 loadChildren:()=> import('../genres/genres.module')
 .then(m=>m.GenresPageModule)
},


{
 path:'bookmark',
 loadChildren:()=> import('../bookmark/bookmark.module')
 .then(m=>m.BookmarkPageModule)
},


{
 path:'settings',
 loadChildren:()=> import('../settings/settings.module')
 .then(m=>m.SettingsPageModule)
},

{
 path:'',
 redirectTo:'home',
 pathMatch:'full'
}

]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
