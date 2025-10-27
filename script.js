window.onload = function() {
  const mensajes = [
    "Mi vida",
    "Mi niño hermoso",
    "Mi pimpollo",
    "Te amo💖"
  ];

  const mensajeRecuadro = document.getElementById("mensajeRecuadro");
  const sobreBoton = document.getElementById("sobreBoton");
  const sobre = document.getElementById("sobre");
  const cartaContainer = document.getElementById("cartaContainer");
  const carta = document.getElementById("carta");

  let index = 0;

  // ===== Corazones flotantes =====
  function crearCorazon() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "💖";
    // posición aleatoria alrededor del mensaje
    heart.style.left = Math.random() * 100 + "%";
    mensajeRecuadro.appendChild(heart);
    // eliminar corazón después de animación
    setTimeout(() => heart.remove(), 3000);
  }

  function animarCorazones() {
    crearCorazon();
    setTimeout(animarCorazones, 400); // cada 0.4s
  }

  animarCorazones();

  // ===== Mostrar mensajes uno por uno =====
  function mostrarMensaje() {
    if (index < mensajes.length) {
      mensajeRecuadro.innerHTML = `<div class="mensajeRecuadro">${mensajes[index]}</div>`;
      index++;
      setTimeout(() => {
        mensajeRecuadro.innerHTML = "";
        mostrarMensaje();
      }, 2000);
    } else {
      // terminar animación de corazones
      mensajeRecuadro.innerHTML = "";
      sobre.style.display = "block";
      sobreBoton.style.display = "inline-block";
    }
  }

  mostrarMensaje();

  // ===== Abrir carta =====
  function abrirSobre() {
    sobreBoton.style.display = "none";
    mensajeRecuadro.style.display = "none";
    sobre.classList.add("abierto");

    setTimeout(() => {
      sobre.style.display = "none";
      cartaContainer.classList.add("visible");

      const cartaTexto = `Mi pimpollo:
Quizás ahora seamos jóvenes, quizás aún tengamos mucho camino por recorrer, muchos sueños por alcanzar y errores por cometer… pero si hay algo que tengo claro desde lo más profundo de mi corazón, es que quiero quedarme contigo.
No deseo otros amores, no busco otras sonrisas, no me interesan otros ojos que no sean los tuyos.
Quiero seguir escuchando tu risa como mi melodía favorita, abrazando tu alma con la mía.
Contigo entendí lo que es el amor verdadero. Y no quiero que esto termine nunca.

¡Feliz 4 meses, mi amor! Gracias por hacerme tan feliz cada día 💖✨`;

      let i = 0;
      carta.innerHTML = "";
      carta.style.opacity = 1;

      function escribirLetra() {
        if (i < cartaTexto.length) {
          const char = cartaTexto[i];
          if (char === "\n") carta.innerHTML += "<br>";
          else if (char === " ") carta.innerHTML += "&nbsp;";
          else carta.innerHTML += char;
          i++;
          setTimeout(escribirLetra, 35);
        }
      }

      escribirLetra();
    }, 1000);
  }

  sobreBoton.addEventListener("click", abrirSobre);
};