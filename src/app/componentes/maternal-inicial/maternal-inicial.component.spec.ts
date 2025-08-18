import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaternalInicialComponent } from './maternal-inicial.component';

describe('MaternalInicialComponent', () => {
  let component: MaternalInicialComponent;
  let fixture: ComponentFixture<MaternalInicialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaternalInicialComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaternalInicialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
