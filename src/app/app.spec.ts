import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App routing and shell', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('renders the grocery list without a detail pane on the list route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Weekly groceries');
    expect(compiled.querySelectorAll('.grocery-row')).toHaveLength(7);
    expect(compiled.querySelector('.detail-panel')).toBeFalsy();
  });

  it('navigates to a routed grocery detail page', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const location = TestBed.inject(Location);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    fixture.debugElement.queryAll(By.css('.grocery-row'))[1].triggerEventHandler('click');
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(location.path()).toBe('/items/2');
    expect(compiled.querySelector('.detail-content h1')?.textContent).toContain('Sourdough bread');
    expect(compiled.querySelector('.list-panel')).toBeFalsy();
  });

  it('opens and closes profile settings', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    fixture.debugElement.query(By.css('.avatar-button')).triggerEventHandler('click');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.settings-drawer')).toBeTruthy();

    fixture.debugElement.query(By.css('.drawer-heading .icon-button')).triggerEventHandler('click');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.settings-drawer')).toBeFalsy();
  });
});
