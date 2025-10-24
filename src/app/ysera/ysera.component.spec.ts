import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YSERAComponent } from './ysera.component';

describe('YSERAComponent', () => {
  let component: YSERAComponent;
  let fixture: ComponentFixture<YSERAComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YSERAComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YSERAComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
