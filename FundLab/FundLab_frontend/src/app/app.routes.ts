import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { Register } from './register/register';
import { Adddetails } from './adddetails/adddetails';
import { authGuard } from './Auth/auth-guard';
import { Profile } from './profile/profile';
import { Transaction } from './transaction/transaction';
import { Wallet } from './wallet/wallet';
import { Holdings } from './holdings/holdings';
import { Invest } from './invest/invest';
import { Folios } from './folios/folios';
import { SellMF } from './sell-mf/sell-mf';



export const routes: Routes = [
    {path:'',component:Login},
    {path:'registration',component:Register},
    {path:'home', component:Dashboard, canActivate: [authGuard]},
    {path:'details', component:Adddetails},
    {path:'profile', component:Profile, canActivate: [authGuard]},
    {path:'transactions', component:Transaction, canActivate: [authGuard]},
    {path:'wallet', component:Wallet, canActivate: [authGuard]},
    {path:'holdings', component:Holdings, canActivate: [authGuard]},
    {path:'invest', component:Invest, canActivate: [authGuard]},
    {path:'folios', component:Folios, canActivate: [authGuard]},
    {path:'sell',component:SellMF, canActivate: [authGuard]},
    {path:'**',component:Login}
];
