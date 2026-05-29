document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Declaramos la variable global dentro del evento
    let carrito = []; 
    
    // Elementos del HTML
    const contador = document.getElementById('contador-carrito');
    const listaPedidos = document.getElementById('lista-pedidos');
    const sumaTotalHtml = document.getElementById('suma-total');
    const modalResumen = document.getElementById('modal-resumen-carrito');
    const btnVerCarrito = document.getElementById('btn-ver-carrito');
    const btnCerrarResumen = document.getElementById('cerrar-resumen');
    const btnFinalizarTodo = document.getElementById('btn-finalizar-todo');
    
    const modalCompra = document.getElementById('modal-compra');
    const productoSeleccionadoTxt = document.getElementById('producto-seleccionado');

    // ==========================================
    // NUEVO: LÓGICA DE REGISTRO PARA OFERTAS
    // ==========================================
    const formRegistro = document.getElementById('formRegistroOfertas');

    if (formRegistro) {
        formRegistro.onsubmit = function(e) {
            e.preventDefault(); // Evita que la página se recargue
            
            const nombre = document.getElementById('nombreUsuario').value;
            const email = document.getElementById('emailUsuario').value;

            // Guardamos en LocalStorage
            let registros = JSON.parse(localStorage.getItem('usuariosPinkys')) || [];
            registros.push({ 
                nombre: nombre, 
                email: email, 
                fecha: new Date().toLocaleDateString() 
            });
            localStorage.setItem('usuariosPinkys', JSON.stringify(registros));

            // Cerramos el modal de Bootstrap
            const modalElement = document.getElementById('modalRegistroOfertas');
            const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
            modalInstance.hide();
            
            alert(`¡Excelente ${nombre}! Ya estás en la lista de ofertas. ✨`);
            formRegistro.reset();
            
            // Muestra en consola para tu control
            console.log("Registrados actualmente:", registros);
        };
    }

    // ==========================================
    // --- AGREGAR PRODUCTOS AL CARRITO ---
    // ==========================================
    document.querySelectorAll('.btn-comprar').forEach(boton => {
        boton.addEventListener('click', function() {
            const nombre = this.getAttribute('data-producto');
            const precioTexto = this.parentElement.querySelector('.precio').textContent;
            const precio = parseFloat(precioTexto.replace('S/', ''));

            // Ventana de "Excelente Elección"
            if(productoSeleccionadoTxt && modalCompra) {
                productoSeleccionadoTxt.textContent = nombre;
                modalCompra.style.display = 'block';
            }

            // Alarma de oferta para el de Corazones
            if (nombre.toLowerCase().includes("corazon")) {
                lanzarAlertaOferta();
            }

            carrito.push({ nombre, precio });
            contador.textContent = carrito.length;
        });
    });

    // --- VER CARRITO ---
    btnVerCarrito.onclick = function() {
        renderizarCarrito();
        modalResumen.style.display = 'block';
    };

    function renderizarCarrito() {
        listaPedidos.innerHTML = "";
        let total = 0;
        if (carrito.length === 0) {
            listaPedidos.innerHTML = "<p style='text-align:center'>Tu carrito está vacío </p>";
        } else {
            carrito.forEach((item, index) => {
                total += item.precio;
                listaPedidos.innerHTML += `
                    <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid #ffeef2;">
                        <span>${item.nombre}</span>
                        <span>
                            <strong>S/${item.precio.toFixed(2)}</strong>
                            <button onclick="eliminarItem(${index})" style="background:none; border:none; color:#ff69b4; cursor:pointer; font-weight:bold; margin-left:10px;">✕</button>
                        </span>
                    </div>
                `;
            });
        }
        sumaTotalHtml.textContent = `S/${total.toFixed(2)}`;
    }

    // --- FINALIZAR COMPRA ---
    btnFinalizarTodo.onclick = function() {
        if (carrito.length === 0) {
            alert("Tu carrito está vacío, añade algunos termos primero 🥤");
            return;
        }

        modalResumen.style.display = 'none';

        const elementExito = document.getElementById('modalExitoPinky');
        const modalExito = new bootstrap.Modal(elementExito);
        modalExito.show();

        carrito = [];
        contador.textContent = "0";
    };

    // --- FUNCIONES DE CIERRE Y ELIMINAR ---
    window.eliminarItem = function(index) {
        carrito.splice(index, 1);
        contador.textContent = carrito.length;
        renderizarCarrito();
    };

    btnCerrarResumen.onclick = () => modalResumen.style.display = 'none';
    
    const btnCerrarOriginal = document.querySelector('#modal-compra .close-modal');
    if(btnCerrarOriginal) btnCerrarOriginal.onclick = () => modalCompra.style.display = 'none';
    
    const btnConfirmarOriginal = document.getElementById('btn-confirmar');
    if(btnConfirmarOriginal) btnConfirmarOriginal.onclick = () => modalCompra.style.display = 'none';

    function lanzarAlertaOferta() {
        const alerta = document.createElement('div');
        alerta.style.cssText = `
            position: fixed; top: 120px; right: 20px; background: #ff69b4; color: white;
            padding: 15px; border-radius: 12px; z-index: 11000; font-weight: bold;
            box-shadow: 0 8px 20px rgba(255,105,180,0.4); border: 2px solid white;
        `;
        alerta.innerHTML = ` ¡OFERTA ACTIVA!<br><small>Recibe un mini-termo GRATIS.</small>`;
        document.body.appendChild(alerta);
        setTimeout(() => { alerta.remove(); }, 3000);
    }
});