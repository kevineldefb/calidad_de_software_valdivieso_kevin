const { costoTotalCombustible } = require('../src/costoTotalCombustible');

test('costoTotalCombustible', () => {
    const resultado = costoTotalCombustible(50, 2, 0.1);
    expect(resultado).toBe(110);
});

test('Calcula el costo total de combustible con impuesto', () => {  
    const resultado = costoTotalCombustible(100, 3, 0.15);
    expect(resultado).toBe(345);
});

test('Calcula el costo total de combustible sin impuesto', () => {  
    const resultado = costoTotalCombustible(80, 4, 0);
    expect(resultado).toBe(320);
});

