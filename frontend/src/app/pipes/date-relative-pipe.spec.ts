import { DateRelativePipe } from './date-relative-pipe';

describe('DateRelativePipe', () => {
  const pipe = new DateRelativePipe();
  const ref = new Date('2026-12-10T12:00:00');

  it('gère le futur', () => {
    expect(pipe.transform('2026-12-10T12:30:00', ref)).toBe('dans 30 min');
    expect(pipe.transform('2026-12-10T15:00:00', ref)).toBe('dans 3 h');
    expect(pipe.transform('2026-12-11T12:00:00', ref)).toBe('demain');
    expect(pipe.transform('2026-12-15T12:00:00', ref)).toBe('dans 5 jours');
  });

  it('gère le passé', () => {
    expect(pipe.transform('2026-12-09T12:00:00', ref)).toBe('hier');
    expect(pipe.transform('2026-12-10T10:00:00', ref)).toBe('il y a 2 h');
  });

  it('retourne une chaîne vide pour une valeur invalide', () => {
    expect(pipe.transform(null, ref)).toBe('');
    expect(pipe.transform('pas une date', ref)).toBe('');
  });
});
