import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { GroceryStore } from './grocery-store';

@Component({
  selector: 'app-grocery-detail-page',
  imports: [RouterLink],
  templateUrl: './grocery-detail-page.html',
})
export class GroceryDetailPage {
  protected readonly store = inject(GroceryStore);
  private readonly route = inject(ActivatedRoute);
  private readonly itemId = toSignal(
    this.route.paramMap.pipe(map((params) => Number(params.get('id')))),
    { initialValue: 0 },
  );

  protected readonly item = computed(() => this.store.itemById(this.itemId()));
}
