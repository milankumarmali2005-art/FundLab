import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../Services/auth-service';
import { QuizService } from '../Services/quiz-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quiz-player-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz-player-component.html',
  styleUrl: './quiz-player-component.scss',
})
export class QuizPlayerComponent {
questions: any[] = [];
  currentIndex = 0;
  options: string[] = [];
  score = 0;
  isFinished = false;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private quizService = inject(QuizService);
  private auth = inject(AuthService);
  dbId!: number;

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.dbId = params['dbId'];
      this.quizService.getQuestions(params['apiId']).subscribe(res => {
        const data = typeof res === 'string' ? JSON.parse(res) : res;
        this.questions = data.results;
        this.setOptions();
      });
    });
  }

  setOptions() {
    const q = this.questions[this.currentIndex];
    this.options = [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5);
  }

  selectAnswer(answer: string) {
    if (answer === this.questions[this.currentIndex].correct_answer) this.score++;
    this.currentIndex++;
    if (this.currentIndex < this.questions.length) {
      this.setOptions();
    } else {
      this.isFinished = true;
      this.quizService.submitScore({ userId: this.auth.getUserId(), categoryId: this.dbId, score: this.score }).subscribe();
    }
  }

  goHome() { this.router.navigate(['/dashboard']); }
}
