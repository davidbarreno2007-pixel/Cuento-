
// ANIMACIÓN SUAVE AL APARECER LAS SECCIONES

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.12
  }
);

sections.forEach((section) => {
  observer.observe(section);
});


// EFECTO DE APARICIÓN

const style = document.createElement("style");

style.textContent = `
  .section {
    opacity: 0;
    transform: translateY(25px);
    transition: opacity 1s ease, transform 1s ease;
  }

  .section.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .hero {
    opacity: 1;
    transform: none;
  }
`;

document.head.appendChild(style);


// SI UNA IMAGEN NO CARGA, MOSTRAR UN FONDO ELEGANTE

document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => {
    image.style.display = "none";
    image.parentElement.classList.add("image-error");
  });
});


// REPRODUCTOR DE MÚSICA

const musicButton = document.getElementById("music-toggle");
const audioPlayer = document.getElementById("audio-player");
const backgroundMusic = document.getElementById("background-music");

if (musicButton && audioPlayer && backgroundMusic) {

  const updateMusicButton = (text) => {
    musicButton.innerHTML =
      `<span class="music-icon">♫</span> ${text}`;
  };

  // MOSTRAR EL REPRODUCTOR Y REPRODUCIR O REANUDAR

  musicButton.addEventListener("click", async () => {

    if (backgroundMusic.paused) {

      audioPlayer.hidden = false;

      try {
        await backgroundMusic.play();

        audioPlayer.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

      } catch (error) {
        updateMusicButton("NO SE PUDO REPRODUCIR EL AUDIO");
        console.error("No se pudo reproducir la música:", error);
      }

    } else {

      backgroundMusic.pause();

    }

  });


  // ACTUALIZAR EL BOTÓN AL REPRODUCIR

  backgroundMusic.addEventListener("play", () => {
    updateMusicButton("PAUSAR MELODÍA");
  });


  // ACTUALIZAR EL BOTÓN AL PAUSAR

  backgroundMusic.addEventListener("pause", () => {
    if (!backgroundMusic.ended) {
      updateMusicButton("ESCUCHAR NUESTRA MELODÍA");
    }
  });


  // CUANDO TERMINA LA CANCIÓN

  backgroundMusic.addEventListener("ended", () => {
    updateMusicButton("ESCUCHAR NUESTRA MELODÍA");
  });


  // SI OCURRE UN ERROR AL CARGAR EL AUDIO

  backgroundMusic.addEventListener("error", () => {
    updateMusicButton("NO SE PUDO CARGAR EL AUDIO");
    console.error("Error al cargar el archivo de música.");
  });

}
