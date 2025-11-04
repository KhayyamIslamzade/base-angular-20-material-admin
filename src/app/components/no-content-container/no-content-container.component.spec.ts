import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoContentContainerComponent } from './no-content-container.component';

describe('NoContentContainerComponent', () => {
  let component: NoContentContainerComponent;
  let fixture: ComponentFixture<NoContentContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NoContentContainerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NoContentContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
