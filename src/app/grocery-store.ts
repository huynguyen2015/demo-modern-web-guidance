import { Injectable, computed, signal } from '@angular/core';

export type GroceryStatus = 'To buy' | 'In cart' | 'Purchased';
export type GroceryFilter = 'All' | GroceryStatus;

export interface GroceryItem {
  id: number;
  name: string;
  category: string;
  quantity: string;
  note: string;
  store: string;
  status: GroceryStatus;
  color: string;
  emoji: string;
  updatedAt: string;
}

const INITIAL_GROCERIES: GroceryItem[] = [
  {
    id: 1,
    name: 'Avocados',
    category: 'Produce',
    quantity: '4 pieces',
    note: 'Choose firm ones—we will use them for tacos on Friday.',
    store: 'Green Market',
    status: 'To buy',
    color: '#dff2cf',
    emoji: '🥑',
    updatedAt: '10:24 AM',
  },
  {
    id: 2,
    name: 'Sourdough bread',
    category: 'Bakery',
    quantity: '1 loaf',
    note: 'Whole grain if available. Ask for it sliced.',
    store: 'Corner Bakery',
    status: 'In cart',
    color: '#f4e2bd',
    emoji: '🍞',
    updatedAt: '9:42 AM',
  },
  {
    id: 3,
    name: 'Oat milk',
    category: 'Dairy & alternatives',
    quantity: '2 cartons',
    note: 'Barista edition, unsweetened.',
    store: 'Green Market',
    status: 'To buy',
    color: '#e7e4dc',
    emoji: '🥛',
    updatedAt: 'Yesterday',
  },
  {
    id: 4,
    name: 'Cherry tomatoes',
    category: 'Produce',
    quantity: '2 boxes',
    note: 'One red and one mixed-color box.',
    store: 'Farmers Market',
    status: 'Purchased',
    color: '#ffd9d4',
    emoji: '🍅',
    updatedAt: 'Yesterday',
  },
  {
    id: 5,
    name: 'Penne pasta',
    category: 'Pantry',
    quantity: '2 packs',
    note: 'Any bronze-cut option under $5.',
    store: 'Green Market',
    status: 'To buy',
    color: '#fff0ba',
    emoji: '🍝',
    updatedAt: 'Mon',
  },
  {
    id: 6,
    name: 'Fresh basil',
    category: 'Produce',
    quantity: '1 bunch',
    note: 'For pesto—check the leaves for dark spots.',
    store: 'Farmers Market',
    status: 'To buy',
    color: '#d2f2dd',
    emoji: '🌿',
    updatedAt: 'Mon',
  },
  {
    id: 7,
    name: 'Dark chocolate',
    category: 'Snacks',
    quantity: '2 bars',
    note: '70% cocoa or higher.',
    store: 'Corner Shop',
    status: 'Purchased',
    color: '#e3d2c9',
    emoji: '🍫',
    updatedAt: 'Sun',
  },
];

@Injectable({ providedIn: 'root' })
export class GroceryStore {
  readonly groceries = signal<GroceryItem[]>(INITIAL_GROCERIES);
  readonly searchQuery = signal('');
  readonly activeFilter = signal<GroceryFilter>('All');
  readonly compactRows = signal(false);
  readonly showPurchased = signal(true);
  readonly emailDigest = signal(true);
  readonly archivedCount = signal(0);

  readonly filteredGroceries = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const filter = this.activeFilter();

    return this.groceries().filter((item) => {
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.store.toLowerCase().includes(query);
      const matchesFilter = filter === 'All' || item.status === filter;
      const matchesPurchasedSetting = this.showPurchased() || item.status !== 'Purchased';
      return matchesQuery && matchesFilter && matchesPurchasedSetting;
    });
  });

  readonly openCount = computed(
    () => this.groceries().filter((item) => item.status !== 'Purchased').length,
  );

  itemById(id: number): GroceryItem | undefined {
    return this.groceries().find((item) => item.id === id);
  }

  setFilter(filter: GroceryFilter): void {
    this.activeFilter.set(filter);
  }

  togglePurchased(id: number): void {
    this.groceries.update((items) =>
      items.map((item) => {
        if (item.id !== id) {
          return item;
        }

        const status: GroceryStatus = item.status === 'Purchased' ? 'To buy' : 'Purchased';
        return { ...item, status };
      }),
    );
  }

  archive(id: number): void {
    this.remove(id);
    this.archivedCount.update((count) => count + 1);
  }

  delete(id: number): void {
    this.remove(id);
  }

  private remove(id: number): void {
    this.groceries.update((items) => items.filter((item) => item.id !== id));
  }
}
