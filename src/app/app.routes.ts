import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ALLPrints } from './all-prints/all-prints';
import { Jdm } from './jdm/jdm';
import { OffRoad } from './off-road/off-road';
import { Wheels } from './wheels/wheels';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: "home", component: Home },
{ path: "jdm", component: Jdm },
  { path: "off-road", component: OffRoad },
{ path: "wheels", component: Wheels },
  { path: "all-prints", component: ALLPrints  },
  { path: '**', redirectTo: 'home' }
];
