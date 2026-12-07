// import { Component } from '@angular/core';

// @Component({
//   imports: [],
//   selector: 'app-posts',
//   styleUrl: './posts.css',
//   templateUrl: './posts.html',
// })
// export class Posts {}

import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PostsService } from '../services/posts';  

@Component({
  selector: 'app-posts',
  imports: [AsyncPipe],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {
  private readonly postsService = inject(PostsService);
  readonly posts$ = this.postsService.getPosts();
}
