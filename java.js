
const botones = document.querySelectorAll(".proyecto h3");

botones.forEach(function (boton) {
  boton.addEventListener("click", function () {
    const detalle = boton.nextElementSibling;
    const estabaAbierto = detalle.classList.contains("abierto");

    document.querySelectorAll(".detalle").forEach(function (d) {
      d.classList.remove("abierto");
    });

    if (!estabaAbierto) {
      detalle.classList.add("abierto");
    }
  });
});


const formulario = document.getElementById("formulario-contacto");
const estado = document.getElementById("estado-mensaje");

formulario.addEventListener("submit", async function (e) {

  e.preventDefault();

  const boton = formulario.querySelector(".boton-contacto");
  const datos = new FormData(formulario);
  const informacion = Object.fromEntries(datos);

  estado.textContent = "Enviando mensaje...";
  boton.disabled = true;

  try {
    const respuesta = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(informacion)
    });

    const resultado = await respuesta.json();

    if (respuesta.ok && resultado.success) {
      estado.textContent = "¡Mensaje enviado correctamente! Gracias por contactarme.";
      formulario.reset();
    } else {
      estado.textContent = "No se pudo enviar el mensaje. Inténtalo nuevamente.";
    }

  } catch (error) {
    estado.textContent = "Error de conexión. Inténtalo nuevamente.";
    console.error(error);
  } finally {
    boton.disabled = false;
  }
});
const botonMenu = document.getElementById("boton-menu");
const menuDerecha = document.getElementById("menu-derecha");

botonMenu.addEventListener("click", function () {

    menuDerecha.classList.toggle("menu-abierto");

    const abierto = menuDerecha.classList.contains("menu-abierto");

    botonMenu.setAttribute("aria-expanded", abierto);

});

document.querySelectorAll(".menu-enlaces a").forEach(function (enlace) {

    enlace.addEventListener("click", function () {
        menuDerecha.classList.remove("menu-abierto");
        botonMenu.setAttribute("aria-expanded", "false");
    });

});