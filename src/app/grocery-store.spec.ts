import { TestBed } from '@angular/core/testing';
import { GroceryStore } from './grocery-store';

describe('GroceryStore', () => {
  let store: GroceryStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    store = TestBed.inject(GroceryStore);
  });

  it('archives an item and tracks the archived count', () => {
    store.archive(1);

    expect(store.itemById(1)).toBeUndefined();
    expect(store.archivedCount()).toBe(1);
  });

  it('deletes an item without changing the archived count', () => {
    store.delete(2);

    expect(store.itemById(2)).toBeUndefined();
    expect(store.archivedCount()).toBe(0);
  });
});
