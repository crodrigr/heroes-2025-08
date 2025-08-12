import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroeTarjeta } from './heroe-tarjeta';

describe('HeroeTarjeta', () => {
  let component: HeroeTarjeta;
  let fixture: ComponentFixture<HeroeTarjeta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroeTarjeta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroeTarjeta);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
