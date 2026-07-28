import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { GroceryStore } from './grocery-store';

interface SwipeStart {
  x: number;
  y: number;
}

@Component({
  selector: 'app-grocery-list-page',
  templateUrl: './grocery-list-page.html',
})
export class GroceryListPage {
  protected readonly store = inject(GroceryStore);
  private readonly router = inject(Router);
  private readonly swipeStarts = new Map<number, SwipeStart>();
  protected readonly swipeOffsets = signal<Partial<Record<number, number>>>({});

  protected openItem(id: number): void {
    void this.router.navigate(['/items', id]);
  }

  protected archive(id: number, event?: Event): void {
    event?.stopPropagation();
    this.store.archive(id);
  }

  protected delete(id: number, event?: Event): void {
    event?.stopPropagation();
    this.store.delete(id);
  }

  protected onPointerDown(id: number, event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }

    this.swipeStarts.set(id, { x: event.clientX, y: event.clientY });
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  protected onPointerMove(id: number, event: PointerEvent): void {
    const start = this.swipeStarts.get(id);
    if (!start) {
      return;
    }

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaY) > Math.abs(deltaX)) {
      return;
    }

    event.preventDefault();
    const offset = Math.max(-112, Math.min(112, deltaX));
    this.swipeOffsets.update((offsets) => ({ ...offsets, [id]: offset }));
  }

  protected onPointerUp(id: number, event: PointerEvent): void {
    const offset = this.swipeOffsets()[id] ?? 0;
    this.swipeStarts.delete(id);

    if (offset >= 72) {
      event.preventDefault();
      this.archive(id);
      return;
    }

    if (offset <= -72) {
      event.preventDefault();
      this.delete(id);
      return;
    }

    this.resetSwipe(id);
  }

  protected onPointerCancel(id: number): void {
    this.swipeStarts.delete(id);
    this.resetSwipe(id);
  }

  private resetSwipe(id: number): void {
    this.swipeOffsets.update((offsets) => ({ ...offsets, [id]: 0 }));
  }
}
