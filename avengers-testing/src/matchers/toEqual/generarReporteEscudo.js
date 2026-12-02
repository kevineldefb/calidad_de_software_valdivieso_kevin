function generarReporteEscudo(
    danioinicial,
    porcentajeAbsorcion
) {
    const danioAbsorbido = 
    danioinicial * (porcentajeAbsorcion / 100);
    const danioRestante = 
    danioinicial - danioAbsorbido;
    return {
        danioInicial,
        porcentajeAbsorcion,
        danioAbsorbido,
        danioRestante
    };
}

module.exports = { generarReporteEscudo };