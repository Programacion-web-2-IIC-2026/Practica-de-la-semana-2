

/* ── Referencias al DOM ── */
var btnGuardar = document.getElementById("btnGuardar");
var btnMostrar = document.getElementById("btnMostrar");

var txtNombre = document.getElementById("textNombre");
var txtIdcard = document.getElementById("textIdcard");
var txtEmail  = document.getElementById("textEmail");


var txtContra = document.getElementById("textContra");

/* Lista de usuarios en memoria */
var lista_de_users = [];


/* ════════════════════════════════
   EVENTO: GUARDAR
   ════════════════════════════════ */
btnGuardar.addEventListener("click", function(e) {

  e.preventDefault();

  /* ── Validación básica ── */
  if (txtNombre.value.trim() === "" ||
      txtIdcard.value.trim() === "" ||
      txtEmail.value.trim()  === "" ||
      txtContra.value.trim() === "") {
    alert("Por favor completá todos los campos.");
    return;
  }

  /* ── Recuperar lista existente del localStorage ── */
  var lst = JSON.parse(localStorage.getItem("lista_de_users"));

  if (lst !== null) {
    lista_de_users = lst;
  } else {
    lista_de_users = [];
  }

  /* ── Crear objeto usuario ── */
  var usuario = {
    idcard: txtIdcard.value.trim(),
    nombre: txtNombre.value.trim(),
    email:  txtEmail.value.trim(),
    contra: txtContra.value.trim()
  };

  /* ── Agregar al arreglo y guardar ── */
  lista_de_users.push(usuario);

  localStorage.setItem(
    "lista_de_users",
    JSON.stringify(lista_de_users)
  );

  /* ── Confirmación visual ── */
  document.getElementById("Datos").innerHTML =
    "<p style='color:#4ade80; margin-top:12px;'>✔ Cliente <strong>" +
    usuario.nombre + "</strong> registrado correctamente.</p>";

  /* ── Limpiar formulario ── */
  txtNombre.value = "";
  txtIdcard.value = "";
  txtEmail.value  = "";
  txtContra.value = "";

  txtNombre.focus();

});


/* ════════════════════════════════
   EVENTO: IR A MOSTRAR USUARIOS
   ════════════════════════════════ */
btnMostrar.addEventListener("click", function(e) {
  e.preventDefault();
  window.location.href = "mostrarDatos.html";
});

/* =====================================
   CARGAR DATOS PARA MODIFICAR
===================================== */

var posicionModificar = localStorage.getItem(
    "cliente_modificar_pos"
);

if(posicionModificar != null){

    var lista = JSON.parse(
        localStorage.getItem("lista_de_users")
    );

    var cliente = lista[posicionModificar];

    txtNombre.value = cliente.nombre;
    txtIdcard.value = cliente.idcard;
    txtEmail.value = cliente.email;
    txtContra.value = cliente.contra;

    btnGuardar.innerHTML = "Guardar o Actualizar Cliente";
}