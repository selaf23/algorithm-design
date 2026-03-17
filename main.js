
function retroceder(historial, pasos) {
    // Caso base 1: No quedan pasos o esta vacio esto
    if (pasos === 0 || historial.length === 0) {
        return historial;
    }

    // Caso base 2: Se detecta  error 404 antes de seguir retrocediendo
    const paginaActual = historial[historial.length - 1];
    if (paginaActual.includes("Error 404")) {
        console.warn(`encontrada "${paginaActual}"`);
        return historial;
    }

    historial.pop();
    return retroceder(historial, pasos - 1);
}

let mi_navegacion = [
    "google.com", 
    "uniminuto.edu", 
    "Error 404: Campus Virtual", 
    "github.com", 
    "stackoverflow.com"
];

console.log("historial inicial:", [...mi_navegacion]);

const historialFinal = retroceder(mi_navegacion, 3);

console.log("historial final:", historialFinal);
