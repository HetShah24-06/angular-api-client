import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostService, IPost } from '../post.service';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './posts.html',
  styleUrls: ['./posts.css'],
})
export class PostsComponent implements OnInit {
  posts: IPost[] = [];

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.postService.getPosts().subscribe({
      next: (data) => (this.posts = data),
      error: (err) => console.error('Error fetching posts:', err),
    });
  }
}
