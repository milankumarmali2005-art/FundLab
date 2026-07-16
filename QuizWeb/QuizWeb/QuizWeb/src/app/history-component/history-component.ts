import { Component, inject } from '@angular/core';
import { AuthService } from '../Services/auth-service';
import { QuizService } from '../Services/quiz-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-history-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history-component.html',
  styleUrl: './history-component.scss',
})
export class HistoryComponent {
history: any[] = [];
  private quizService = inject(QuizService);
  private auth = inject(AuthService);

  ngOnInit() {
    this.quizService.getHistory(this.auth.getUserId()).subscribe(res => this.history = res);
  }
}
