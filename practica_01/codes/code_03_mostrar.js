var tablaClientes = document.getElementById("tablaClientes");

/* Leer lista del localStorage */
var lista = JSON.parse(localStorage.getItem("lista_de_users"));



if (lista === null || lista.length === 0) {

  tablaClientes.innerHTML = `
    <tr>
      <td colspan="5" style="text-align:center; padding:20px; color:#888;">
        No hay clientes registrados
      </td>
    </tr>
  `;

} else {

  var salida = "";

  for (var i = 0; i < lista.length; i++) {

    /* Clase alterna para filas pares */
    var claseFilaAlterna = (i % 2 === 0) ? "" : "fila-alterna";

    salida += `
      <tr class="${claseFilaAlterna}">

        <td>${lista[i].idcard}</td>

        <td>${lista[i].nombre}</td>

        <td>
          <a href="mailto:${lista[i].email}">
            ${lista[i].email}
          </a>
        </td>

        <td>
          <span class="modificar"
                onclick="modificar(${i})">
            Modificar
          </span>
        </td>

        <td>
          <span class="borrar"
                onclick="borrar(${i})">
            Borrar
          </span>
        </td>

      </tr>
    `;
  }

  tablaClientes.innerHTML = salida;
}


/* ════════════════════════════════
   FUNCIÓN: BORRAR
   Con confirmación (punto 7)
   ════════════════════════════════ */
function borrar(posicion) {

  /* BUG CORREGIDO (punto 7): confirmar antes de borrar */
  var cliente = lista[posicion];
  var confirmar = confirm(
    "¿Eliminar al cliente \"" + cliente.nombre + "\"?\n" +
    "Esta acción no se puede deshacer."
  );

  if (!confirmar) return;   /* El usuario canceló → no hacer nada */

  /* Leer la lista más reciente (por si cambió desde que se cargó) */
  var listaActual = JSON.parse(localStorage.getItem("lista_de_users"));

  listaActual.splice(posicion, 1);

  localStorage.setItem(
    "lista_de_users",
    JSON.stringify(listaActual)
  );

  /* Recargar para reflejar el cambio */
  location.reload();
}


/* ════════════════════════════════
   FUNCIÓN: MODIFICAR
   Guarda la posición en localStorage
   y redirige a la página de edición.
   ════════════════════════════════ */
function modificar(posicion) {

  /* Guardar la posición para que modificarDatos.html la use */
  localStorage.setItem("cliente_modificar_pos", posicion);

  window.location.href = "modificarDatos.html";

  
}