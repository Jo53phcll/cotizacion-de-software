// Lógica de cálculo adaptada estrictamente a la guía de JavaScript

document.addEventListener("DOMContentLoaded", function() {
    const TARIFA_HORA = 20;

    const form = document.getElementById("formCotizador");
    const lblHoras = document.getElementById("lblHoras");
    const lblTotal = document.getElementById("lblTotal");
    const btnGuardar = document.getElementById("btnGuardar");
    const btnPDF = document.getElementById("btnPDF");

    function calcularPresupuesto() {
        const tipoProducto = document.getElementById("tipoProducto").value;
        let horasBase = 0;

        if (tipoProducto === "landing") {
            horasBase = 15;
        } else if (tipoProducto === "web") {
            horasBase = 30;
        } else if (tipoProducto === "software") {
            horasBase = 60;
        } else if (tipoProducto === "ecommerce_prod") {
            horasBase = 50;
        }

        const fe = document.getElementById("techFrontend").value;
        let horasFe = 0;
        if (fe === "tailwind") {
            horasFe = 10;
        } else if (fe === "react") {
            horasFe = 25;
        } else if (fe === "html") {
            horasFe = 5;
        }

        const be = document.getElementById("techBackend").value;
        let horasBe = 0;
        if (be === "node" || be === "php") {
            horasBe = 20;
        } else if (be === "python") {
            horasBe = 25;
        }

        const db = document.getElementById("techDatabase").value;
        let horasDb = 0;
        if (db !== "none") {
            horasDb = 15;
        }

        const hosting = document.getElementById("techHosting").value;
        let horasHosting = 0;
        if (hosting === "vps") {
            horasHosting = 5;
        }

        let totalHoras = horasBase + horasFe + horasBe + horasDb + horasHosting;

        const modalidad = document.getElementById("modalidadServicio").value;
        if (modalidad === "asesoramiento") {
            totalHoras = Math.round(totalHoras * 0.5);
        }

        let totalPrecio = totalHoras * TARIFA_HORA;

        lblHoras.textContent = totalHoras;
        lblTotal.textContent = totalPrecio.toFixed(2);

        return { totalHoras, totalPrecio };
    }

    if (form) {
        form.addEventListener("input", calcularPresupuesto);
        form.addEventListener("change", calcularPresupuesto);
    }

    calcularPresupuesto();

    if (btnGuardar) {
        btnGuardar.addEventListener("click", function() {
            let cliente = document.getElementById("nombreCliente").value;
            let empresa = document.getElementById("razonSocial").value;

            if (cliente === "" || empresa === "") {
                alert("Por favor, ingresa el nombre del cliente y la razón social.");
                return;
            }

            let resultado = calcularPresupuesto();

            let nuevaCotizacion = {
                id: Date.now(),
                fecha: new Date().toLocaleDateString(),
                cliente: cliente,
                empresa: empresa,
                modelo: document.getElementById("modeloNegocio").value,
                producto: document.getElementById("tipoProducto").value,
                modalidad: document.getElementById("modalidadServicio").value,
                requerimiento: document.getElementById("requerimiento").value,
                horas: resultado.totalHoras,
                total: resultado.totalPrecio
            };

            let historial = JSON.parse(localStorage.getItem("cotizacionesJCSoft")) || [];
            historial.push(nuevaCotizacion);
            localStorage.setItem("cotizacionesJCSoft", JSON.stringify(historial));

            alert("¡Cotización guardada exitosamente en el historial!");
        });
    }

    if (btnPDF) {
        btnPDF.addEventListener("click", function() {
            let cliente = document.getElementById("nombreCliente").value;
            if (cliente === "") {
                alert("Por favor, ingresa los datos del cliente antes de generar el contrato.");
                return;
            }
            window.print();
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const planGuardado = JSON.parse(localStorage.getItem('planSeleccionado'));
    
    let precioBase = 0;
    
    if (planGuardado) {
        const campoPlan = document.getElementById('plan-nombre');
        const campoPrecioBase = document.getElementById('precio-base');

        if (campoPlan) campoPlan.value = planGuardado.nombre;
        if (campoPrecioBase) campoPrecioBase.textContent = `$${planGuardado.precioBase}`;
        
        precioBase = Number(planGuardado.precioBase) || 0;
    }

    function calcularTotal() {
        let total = precioBase;

        const extras = document.querySelectorAll('.extra-checkbox:checked');
        extras.forEach(extra => {
            total += Number(extra.value) || 0;
        });

        const selectorUrgencia = document.getElementById('select-urgencia');
        if (selectorUrgencia && selectorUrgencia.value === 'expres') {
            total += 100;
        }

        const totalElemento = document.getElementById('monto-total');
        if (totalElemento) {
            totalElemento.textContent = `$${total.toFixed(2)}`;
        }
    }

    const formulario = document.getElementById('formulario-cotizacion');
    if (formulario) {
        formulario.addEventListener('input', calcularTotal);
        formulario.addEventListener('change', calcularTotal);
    }

    calcularTotal();
});