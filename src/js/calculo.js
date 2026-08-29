// Lógica de cálculo adaptada estrictamente a la guía de JavaScript

document.addEventListener("DOMContentLoaded", function() {
    const TARIFA_HORA = 20;

    const form = document.getElementById("formCotizador");
    const lblHoras = document.getElementById("lblHoras");
    const lblTotal = document.getElementById("lblTotal");
    const btnGuardar = document.getElementById("btnGuardar");
    const btnPDF = document.getElementById("btnPDF");

    function calcularPresupuesto() {
        // 1. Horas base según el tipo de producto usando condicionales if / else if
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

        // 2. Horas adicionales por Stack Tecnológico con condicionales sencillos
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

        // 3. Ajuste por Modalidad
        const modalidad = document.getElementById("modalidadServicio").value;
        if (modalidad === "asesoramiento") {
            totalHoras = Math.round(totalHoras * 0.5);
        }

        // Operador aritmético de multiplicación para el precio total
        let totalPrecio = totalHoras * TARIFA_HORA;

        // Mostrar en pantalla
        lblHoras.textContent = totalHoras;
        lblTotal.textContent = totalPrecio.toFixed(2);

        return { totalHoras, totalPrecio };
    }

    // Escuchar cambios en el formulario
    if (form) {
        form.addEventListener("input", calcularPresupuesto);
        form.addEventListener("change", calcularPresupuesto);
    }

    // Calcular al cargar la página
    calcularPresupuesto();

    // Guardar en el LocalStorage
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

    // Botón para PDF / Impresión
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