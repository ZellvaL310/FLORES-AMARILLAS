const flores = [
  "img/flor1.png",
  "img/flor2.png",
  "img/flor3.png",
  "img/flor4.png"
];

const texto = "Te amo Kari siempre trataré de darte tus flores amarillas y..💛Todas estas flores que caen son para ti🌻";

function empezar() {
  document.getElementById("inicio").style.opacity = "0";

  setTimeout(() => {
    document.getElementById("inicio").style.display = "none";

    let final = document.getElementById("final");
    final.style.opacity = "1";
    final.style.pointerEvents = "auto";

    document.getElementById("musica").play();

    escribirTexto();
    lanzarFlores();
    lanzarParticulas();

    // 🔥 mostrar imágenes después
    setTimeout(() => {
      document.querySelectorAll(".imagen-final").forEach(img => {
        img.style.opacity = "1";
        img.style.transform = "scale(1)";
      });
    }, 2000);

  }, 1000);
}

function escribirTexto() {
  let i = 0;
  function escribir() {
    if (i < texto.length) {
      document.getElementById("mensaje").innerHTML += texto.charAt(i);
      i++;
      setTimeout(escribir, 50);
    }
  }
  escribir();
}

function lanzarFlores() {
  setInterval(() => {
    let flor = document.createElement("img");
    flor.src = flores[Math.floor(Math.random() * flores.length)];
    flor.classList.add("flor");

    flor.style.left = Math.random() * 100 + "vw";
    flor.style.width = (25 + Math.random() * 50) + "px";
    flor.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(flor);
    setTimeout(() => flor.remove(), 8000);
  }, 120);
}

function lanzarParticulas() {
  setInterval(() => {
    let p = document.createElement("div");
    p.classList.add("particula");

    p.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(p);
    setTimeout(() => p.remove(), 6000);
  }, 250);
}
