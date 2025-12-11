import { TestBed } from '@angular/core/testing';
import { Carrito} from '../carrito/carrito';

describe('CarritoComponent', () => {
  let component: Carrito;

  beforeEach(() => {
    TestBed.configureTestingModule({
        declarations: [Carrito]
    });
    component = TestBed.inject(Carrito);
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});