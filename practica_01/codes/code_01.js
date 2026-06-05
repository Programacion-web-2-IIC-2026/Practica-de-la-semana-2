var btnGuardar = document.getElementById("btnGuardar");
var btnMostrar = document.getElementById("btnMostrar");

var txtNombre = document.getElementById("txtNomb");
var txtEmail = document.getElementById("txtEmail");
var txtContra = document.getElementById("txtContra");

var resultados = document.getElementById("Datos");

var lista_de_users = [];
var posi = 0;


// Evento Guardar
btnGuardar.addEventListener("click", function(){

    var lst = JSON.parse(localStorage.getItem("lista_de_users"));

    var usuario = {
        nombre: txtNombre.value,
        email: txtEmail.value
    };

    if(lst != null){
        lista_de_users = lst;
        posi = lst.length;
    }else{
        posi = 0;
    }

    lista_de_users[posi] = usuario;

    localStorage.setItem(
        "lista_de_users",
        JSON.stringify(lista_de_users)
    );

    txtNombre.value = "";
    txtEmail.value = "";
    txtContra.value = "";

    txtNombre.focus();
});

/*
// Evento Mostrar
btnMostrar.addEventListener("click", function(){

    var lst = JSON.parse(
        localStorage.getItem("lista_de_users")
    );

    if(lst == null || lst.length == 0){
        resultados.innerHTML = "<h3>No hay datos almacenados</h3>";
        return;
    }

    var salida = "<h3>Datos Recuperados</h3>";

    for(var i = 0; i < lst.length; i++){
        salida += lst[i].nombre + "<br>";
        salida += lst[i].email + "<br>";
        salida += "---------------------<br>";
    }

    resultados.innerHTML = salida;
});


// Limpiar todo
function limpiarTodo(){
    localStorage.clear();
}


// Eliminar lista de usuarios
function eliminarItem(){
    if(localStorage){
        localStorage.removeItem("lista_de_users");
    }

}
    */