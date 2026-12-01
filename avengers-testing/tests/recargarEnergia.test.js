const {recargarEnergia}
 = require('../src/recargarEnergia');

 test('recargarEnergia', () => {
    const resultado = 
    recargarEnergia(100, 50);
    expect(resultado).toBe(150);
 });