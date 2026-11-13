const inputNombre = document.getElementById("input-nombre");
const boton = document.getElementById("btnSaludar");
const resultado = document.getElementById("mensaje-saludo");

    function saludar() {
      const nombre = inputNombre.value.trim();

      if (nombre === "") {
        resultado.textContent = "Por favor, escribe tu nombre";
        return;
      }

      resultado.textContent = `¡Hola, ${nombre}! Bienvenida.`;
    }

    boton.addEventListener("click", saludar);