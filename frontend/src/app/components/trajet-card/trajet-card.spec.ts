import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Trajet } from '../../models/trajet.model';
import { TrajetCard } from './trajet-card';

describe('TrajetCard', () => {
  let fixture: ComponentFixture<TrajetCard>;
  let element: HTMLElement;

  const trajet: Trajet = {
    id: 1,
    depart: 'fst',
    arrivee: 'ariana',
    dateDepart: '2099-12-15T08:00:00',
    places: 3,
    prix: 3,
    conducteur: 'Sarra',
    conducteurId: 2,
    placesRestantes: 2,
  };

  async function creer(t: Trajet, gerable = false) {
    fixture = TestBed.createComponent(TrajetCard);
    fixture.componentRef.setInput('trajet', t);
    fixture.componentRef.setInput('gerable', gerable);
    await fixture.whenStable();
    element = fixture.nativeElement;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrajetCard],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('affiche les villes, le conducteur et le prix', async () => {
    await creer(trajet);
    const texte = element.textContent ?? '';
    expect(texte).toContain('fst');
    expect(texte).toContain('ariana');
    expect(texte).toContain('Sarra');
    expect(texte).toContain('3,000 DT');
    expect(texte).toContain('2 places');
  });

  it('affiche "Complet" avec le badge rouge quand il ne reste aucune place', async () => {
    await creer({ ...trajet, placesRestantes: 0 });
    const badge = element.querySelector('.badge');
    expect(badge?.textContent).toContain('Complet');
    expect(badge?.classList).toContain('badge-complet');
  });

  it("n'affiche pas les boutons de gestion par défaut, mais propose de réserver", async () => {
    await creer(trajet);
    expect(element.querySelector('.btn-danger')).toBeNull();
    expect(element.textContent).not.toContain('Modifier');
    expect(element.querySelector('.btn-accent')?.textContent).toContain('Réserver');
  });

  it('ne propose pas "Réserver" au conducteur ni sur un trajet complet', async () => {
    await creer(trajet, true);
    expect(element.querySelector('.btn-accent')).toBeNull();

    await creer({ ...trajet, placesRestantes: 0 });
    expect(element.querySelector('.btn-accent')).toBeNull();
  });

  it('émet (supprimer) et (modifier) avec le trajet', async () => {
    await creer(trajet, true);
    const supprimes: Trajet[] = [];
    const modifies: Trajet[] = [];
    fixture.componentInstance.supprimer.subscribe((t) => supprimes.push(t));
    fixture.componentInstance.modifier.subscribe((t) => modifies.push(t));

    (element.querySelector('.btn-danger') as HTMLButtonElement).click();
    (element.querySelector('button.btn-ghost') as HTMLButtonElement).click();

    expect(supprimes).toEqual([trajet]);
    expect(modifies).toEqual([trajet]);
  });
});
