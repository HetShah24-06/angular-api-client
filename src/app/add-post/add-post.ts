import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PostService } from '../post.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-post',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-post.html',
  styleUrls: ['./add-post.css'],
})
export class AddPostComponent {
  postForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private postService: PostService,
    private router: Router
  ) {
    this.postForm = this.fb.group({
      title: ['', Validators.required],
      body: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.postForm.valid) {
      this.postService
        .addPost({
          title: this.postForm.value.title,
          body: this.postForm.value.body,
          userId: 999,
        })
        .subscribe(() => {
          this.router.navigate(['/']);
        });
    }
  }
}
