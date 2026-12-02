const {generarReporteEscudo} = require('../../../src/matchers/toEqual/generarReporteEscudo');

describe('Generar reporte de escudo de Iron Man', () => {

    test('Calculo el daño absorbido y restante', () => {
        const danioInicial = 100;
        const porcentajeAbsorcion = 50;
        const resultado = generarReporteEscudo(
            danioInicial, porcentajeAbsorcion);
        expect(resultado).toEqual({
            danioInicial: 100,
            porcentajeAbsorcion: 50,
            danioAbsorbido: 50,
            danioRestante: 50
        });
    });
});
