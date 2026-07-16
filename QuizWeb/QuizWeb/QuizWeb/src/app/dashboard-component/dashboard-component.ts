import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../Services/quiz-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.scss',
})
export class DashboardComponent {
categories: any[] = [];
  private quizService = inject(QuizService);
  private router = inject(Router);

  ngOnInit() {
    this.quizService.getCategories().subscribe(res => this.categories = res);
  }

  play(apiId: number, dbId: number) {
    this.router.navigate(['/play'], { queryParams: { apiId, dbId } });
  }
}
