import { Routes } from '@angular/router';
import { GroceryDetailPage } from './grocery-detail-page';
import { GroceryListPage } from './grocery-list-page';

export const routes: Routes = [
  { path: '', component: GroceryListPage, title: 'Weekly groceries · Pantry' },
  { path: 'items/:id', component: GroceryDetailPage, title: 'Grocery details · Pantry' },
  { path: '**', redirectTo: '' },
];
