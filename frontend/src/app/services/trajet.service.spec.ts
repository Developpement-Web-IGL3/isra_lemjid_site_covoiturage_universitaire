import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Trajet, TrajetInput } from '../models/trajet.model';
import { TrajetService } from './trajet.service';

const trajet = (id: number, dateDepart: string, placesRestantes = 2): Trajet => ({
  id,
  depart: 'FST',
  arrivee: 'Ariana',
  dateDepart,
  places: 3,
  prix: 3,
  conducteur: 'Sarra',
  conducteurId: 2,
  placesRestantes,
});

describe('TrajetService', () => {
  let service: TrajetService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TrajetService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('charger() fait un GET /api/trajets et remplit le signal', () => {
    const donnees = [trajet(1, '2026-12-20T08:00:00'), trajet(2, '2026-12-18T08:00:00', 1)];

    service.charger().subscribe();
    expect(service.chargement()).toBe(true);

    const req = http.expectOne('/api/trajets');
    expect(req.request.method).toBe('GET');
    req.flush(donnees);

    expect(service.trajets()).toEqual(donnees);
    expect(service.chargement()).toBe(false);
  });

  it('trajetsTries et totalPlacesLibres sont des computed à jour', () => {
    service.charger().subscribe();
    http
      .expectOne('/api/trajets')
      .flush([trajet(1, '2026-12-20T08:00:00', 2), trajet(2, '2026-12-18T08:00:00', 1)]);

    expect(service.trajetsTries().map((t) => t.id)).toEqual([2, 1]);
    expect(service.totalPlacesLibres()).toBe(3);
  });

  it('creer() fait un POST et ajoute le trajet à la liste', () => {
    const input: TrajetInput = {
      depart: 'FST',
      arrivee: 'Radès',
      dateDepart: '2026-12-20T08:00:00',
      places: 2,
      prix: 5,
    };
    service.creer(input).subscribe();

    const req = http.expectOne('/api/trajets');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(input);
    req.flush(trajet(7, input.dateDepart));

    expect(service.trajets().map((t) => t.id)).toEqual([7]);
  });

  it('modifier() fait un PUT et remplace le trajet', () => {
    service.charger().subscribe();
    http.expectOne('/api/trajets').flush([trajet(1, '2026-12-20T08:00:00')]);

    const maj = { ...trajet(1, '2026-12-20T08:00:00'), prix: 10 };
    service.modifier(1, maj).subscribe();
    const req = http.expectOne('/api/trajets/1');
    expect(req.request.method).toBe('PUT');
    req.flush(maj);

    expect(service.trajets()[0].prix).toBe(10);
  });

  it('supprimer() fait un DELETE et retire le trajet', () => {
    service.charger().subscribe();
    http
      .expectOne('/api/trajets')
      .flush([trajet(1, '2026-12-20T08:00:00'), trajet(2, '2026-12-21T08:00:00')]);

    service.supprimer(1).subscribe();
    const req = http.expectOne('/api/trajets/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null, { status: 204, statusText: 'No Content' });

    expect(service.trajets().map((t) => t.id)).toEqual([2]);
  });

  it('obtenir() ajoute un trajet absent de la liste', () => {
    service.obtenir(3).subscribe();
    http.expectOne('/api/trajets/3').flush(trajet(3, '2026-12-20T08:00:00'));
    expect(service.trajets().length).toBe(1);
  });
});
