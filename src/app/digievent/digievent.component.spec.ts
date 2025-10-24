import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DigieventComponent } from './digievent.component';

describe('DigieventComponent', () => {
  let component: DigieventComponent;
  let fixture: ComponentFixture<DigieventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DigieventComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DigieventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
