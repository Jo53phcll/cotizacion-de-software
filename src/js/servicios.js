
function seleccionarPlan(nombrePlan, precioPlan) {
    const datosPlan = {
        nombre: nombrePlan,
        precioBase: precioPlan
    };

   
    localStorage.setItem('planSeleccionado', JSON.stringify(datosPlan));

    
    window.location.href = 'index.html';
}