import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let ctrl: HttpTestingController;
  let auth: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    ctrl = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
  });

  it("n'ajoute rien sans token", () => {
    http.get('/api/trajets').subscribe();
    expect(ctrl.expectOne('/api/trajets').request.headers.has('Authorization')).toBe(false);
  });

  it('ajoute le header Bearer quand un token existe', () => {
    vi.spyOn(auth, 'token').mockReturnValue('abc');
    http.get('/api/reservations').subscribe();
    expect(ctrl.expectOne('/api/reservations').request.headers.get('Authorization')).toBe(
      'Bearer abc',
    );
  });
});
