import { PlacesPipe } from './places-pipe';

describe('PlacesPipe', () => {
  const pipe = new PlacesPipe();

  it('accorde au singulier / pluriel', () => {
    expect(pipe.transform(0)).toBe('Complet');
    expect(pipe.transform(1)).toBe('1 place');
    expect(pipe.transform(3)).toBe('3 places');
    expect(pipe.transform(2, 'restantes')).toBe('2 places restantes');
  });
});
