import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./posts/posts').then((m) => m.PostsComponent),
  },
  {
    path: 'add',
    loadComponent: () =>
      import('./add-post/add-post').then((m) => m.AddPostComponent),
  },
];
