import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetasFlipComponent } from './tarjetas-flip.component';

describe('TarjetasFlipComponent', () => {
  let component: TarjetasFlipComponent;
  let fixture: ComponentFixture<TarjetasFlipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetasFlipComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarjetasFlipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
