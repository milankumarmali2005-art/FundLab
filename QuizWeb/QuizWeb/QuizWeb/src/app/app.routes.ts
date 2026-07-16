import { Routes } from '@angular/router';
import { LoginComponent } from './login-component/login-component';
import { RegisterComponent } from './register-component/register-component';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { QuizPlayerComponent } from './quiz-player-component/quiz-player-component';
import { HistoryComponent } from './history-component/history-component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'play', component: QuizPlayerComponent },
  { path: 'history', component: HistoryComponent }
];
