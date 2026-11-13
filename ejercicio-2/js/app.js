    let puntos = 0;
 
    const contador = document.getElementById("contador");
    const btnSumar = document.getElementById("btnSumar");
    const btnReiniciar = document.getElementById("btnReiniciar");
 
    function mostrar() {
      contador.textContent = puntos;
 
      // Reto extra: verde al llegar a 10 o más
      if (puntos >= 10) {
        contador.style.color = "green";
      } else {
        contador.style.color = "red";
      }
    }
 
    function sumarPunto() {
      puntos = puntos + 1;
      mostrar();
    }
 
    function reiniciar() {
      puntos = 0;
      mostrar();
    }
 
    btnSumar.addEventListener("click", sumarPunto);
    btnReiniciar.addEventListener("click", reiniciar);
