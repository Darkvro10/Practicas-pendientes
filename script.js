const actividad = document.getElementById("actividad");
const boton = document.getElementById("agregar");
const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {
    let texto = actividad.value.trim();

    if (texto === "") {
        mensaje.textContent = "Error: Escribe una actividad.";
    } else {

        const nuevoElemento = document.createElement("li");
        
        nuevoElemento.textContent = texto;

        nuevoElemento.classList.add("pendiente");

        lista.append(nuevoElemento);

        actividad.value = "";

        mensaje.textContent = "";
    }
});
