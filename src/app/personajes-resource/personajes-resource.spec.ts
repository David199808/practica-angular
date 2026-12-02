import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PersonajesResource } from './personajes-resource';

describe('PersonajesResource', () => {
  let component: PersonajesResource;
  let fixture: ComponentFixture<PersonajesResource>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonajesResource],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonajesResource);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
