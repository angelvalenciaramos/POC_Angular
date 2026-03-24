import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RestocksComponent } from './restocks.component';

describe('RestocksComponent', () => {
  let component: RestocksComponent;
  let fixture: ComponentFixture<RestocksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RestocksComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RestocksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
