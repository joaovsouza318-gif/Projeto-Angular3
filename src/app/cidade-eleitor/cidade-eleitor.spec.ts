import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CidadeEleitor } from './cidade-eleitor';

describe('CidadeEleitor', () => {
  let component: CidadeEleitor;
  let fixture: ComponentFixture<CidadeEleitor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CidadeEleitor],
    }).compileComponents();

    fixture = TestBed.createComponent(CidadeEleitor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
