const modalDetalle = document.getElementById('modalFecha');

modalDetalle.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    const nombre = button.getAttribute('data-nombre');
    const precio = button.getAttribute('data-precio');
    const id = button.getAttribute('data-id');
    const descripcion = button.getAttribute('data-description');

    const modalNombre = modalDetalle.querySelector('#modalNombre');
    const modalPrecio = modalDetalle.querySelector('#modalPrecio');
    const modalId = modalDetalle.querySelector('#modalId');
    const modalDesc = modalDetalle.querySelector('#modalDescription');
    modalId.value = id;

    modalDesc.textContent = descripcion;
    modalNombre.textContent = nombre;
    modalPrecio.textContent = 'Precio: S/. ' + precio;
    modalId.textContent = id;

});


function abrirModal(elemento) {
  const nombre = elemento.getAttribute("data-nombre");
  const descripcion = elemento.getAttribute("data-description");
  const precio = elemento.getAttribute("data-precio");
  const id = elemento.getAttribute("data-id");
  const imagenUrl = elemento.getAttribute("data-imagen");

  document.getElementById("modalNombre").textContent = nombre;
  document.getElementById("modalPrecio").textContent = "S/. " + precio;
  document.getElementById("modalDescription").textContent = descripcion;
  document.getElementById("modalImagen").src = imagenUrl;

  document.getElementById("idProducto").value = id;
  document.getElementById("nombreProducto").value = nombre;

  document.getElementById("modalDetalle").style.display = "block";
}

function cerrarModal() {
  document.getElementById("modalDetalle").style.display = "none";
}


function cerrarModal() {
    document.getElementById('modalDetalle').style.display = 'none';
}
