import { PrixPipe } from './prix-pipe';

describe('PrixPipe', () => {
  const pipe = new PrixPipe();

  it('formate en dinars avec 3 décimales', () => {
    expect(pipe.transform(3)).toBe('3,000 DT');
    expect(pipe.transform(2.5)).toBe('2,500 DT');
  });

  it('multiplie par la quantité', () => {
    expect(pipe.transform(3, 2)).toBe('6,000 DT');
  });

  it('affiche "Gratuit" pour 0 et un tiret pour une valeur absente', () => {
    expect(pipe.transform(0)).toBe('Gratuit');
    expect(pipe.transform(null)).toBe('—');
  });
});
