document.addEventListener("DOMContentLoaded", () => {
  const datos = JSON.parse(sessionStorage.getItem("datosPersonales") || "{}");
  const carrera = datos.carrera;

 const materiasPorCarrera = {
  software: ["Fundamento de Programación", "Programación 1", "Programación 2", "Programación 3", "Programación Paralela"],
  redes: ["Redes 1", "Redes 2", "Servidores", "Infraestructura", "Seguridad en Redes"],
  multimedia: ["Diseño Gráfico", "Animación", "Edición de Video", "Edicion 3D", "Diseño Web"],
  seguridad: ["Ciberseguridad Básica", "Ética Hacking", "Introducion a seguridad ingormatica", "Vulnerabilidad 1", "Seguridad de Redes"],
  mecatronica: ["Circuito 1", "Circuito 2", "Electrónica", "Controladores", "Robótica"]
};

const horariosPorMateria = {
  // Software
  "Fundamento de Programación": ["Lu 08:00 - 10:00", "Ma 10:00 - 12:00", "Mi 14:00 - 16:00", "Ju 16:00 - 18:00"],
  "Programación 1": ["Lu 08:00 - 10:00", "Ma 14:00 - 16:00", "Mi 08:00 - 10:00", "Ju 18:00 - 20:00"],
  "Programación 2": ["Lu 14:00 - 16:00", "Ma 08:00 - 10:00", "Mi 10:00 - 12:00", "Ju 14:00 - 16:00"],
  "Programación 3": ["Lu 14:00 - 16:00", "Ma 16:00 - 18:00", "Mi 16:00 - 18:00", "Ju 08:00 - 10:00"], 
  "Programación Paralela": ["Lu 18:00 - 20:00", "Ma 18:00 - 20:00", "Mi 18:00 - 20:00", "Ju 10:00 - 12:00"],

  // Redes
  "Redes 1": ["Lu 10:00 - 12:00", "Ma 10:00 - 12:00", "Mi 12:00 - 14:00", "Vi 08:00 - 10:00"],
  "Redes 2": ["Lu 10:00 - 12:00", "Ma 12:00 - 14:00", "Mi 14:00 - 16:00", "Vi 10:00 - 12:00"], 
  "Servidores": ["Lu 14:00 - 16:00", "Ma 08:00 - 10:00", "Mi 16:00 - 18:00", "Vi 12:00 - 14:00"],
  "Infraestructura": ["Lu 16:00 - 18:00", "Ma 14:00 - 16:00", "Mi 08:00 - 10:00", "Vi 14:00 - 16:00"],
  "Seguridad en Redes": ["Lu 18:00 - 20:00", "Ma 16:00 - 18:00", "Mi 10:00 - 12:00", "Vi 16:00 - 18:00"],

  // Multimedia
  "Diseño Gráfico": ["Lu 08:00 - 10:00", "Ma 12:00 - 14:00", "Mi 10:00 - 12:00", "Ju 14:00 - 16:00"],
  "Animación": ["Lu 10:00 - 12:00", "Ma 14:00 - 16:00", "Mi 12:00 - 14:00", "Ju 16:00 - 18:00"],
  "Edición de Video": ["Lu 14:00 - 16:00", "Ma 08:00 - 10:00", "Mi 10:00 - 12:00", "Ju 08:00 - 10:00"], 
  "Edicion 3D": ["Lu 16:00 - 18:00", "Ma 10:00 - 12:00", "Mi 16:00 - 18:00", "Ju 10:00 - 12:00"],
  "Diseño Web": ["Lu 18:00 - 20:00", "Ma 16:00 - 18:00", "Mi 08:00 - 10:00", "Ju 12:00 - 14:00"],

  // Seguridad
  "Ciberseguridad Básica": ["Lu 08:00 - 10:00", "Ma 08:00 - 10:00", "Mi 10:00 - 12:00", "Ju 14:00 - 16:00"],
  "Ética Hacking": ["Lu 10:00 - 12:00", "Ma 10:00 - 12:00", "Mi 12:00 - 14:00", "Ju 16:00 - 18:00"],
  "Introducion a seguridad ingormatica": ["Lu 14:00 - 16:00", "Ma 14:00 - 16:00", "Mi 14:00 - 16:00", "Ju 08:00 - 10:00"],
  "Vulnerabilidad 1": ["Lu 16:00 - 18:00", "Ma 16:00 - 18:00", "Mi 16:00 - 18:00", "Ju 10:00 - 12:00"],
  "Seguridad de Redes": ["Lu 18:00 - 20:00", "Ma 18:00 - 20:00", "Mi 18:00 - 20:00", "Ju 12:00 - 14:00"],

  // Mecatrónica
  "Circuito 1": ["Lu 08:00 - 10:00", "Ma 12:00 - 14:00", "Mi 10:00 - 12:00", "Vi 08:00 - 10:00"],
  "Circuito 2": ["Lu 10:00 - 12:00", "Ma 14:00 - 16:00", "Mi 12:00 - 14:00", "Vi 10:00 - 12:00"],
  "Electrónica": ["Lu 14:00 - 16:00", "Ma 08:00 - 10:00", "Mi 10:00 - 12:00", "Vi 12:00 - 14:00"], 
  "Controladores": ["Lu 16:00 - 18:00", "Ma 10:00 - 12:00", "Mi 16:00 - 18:00", "Vi 14:00 - 16:00"],
  "Robótica": ["Lu 18:00 - 20:00", "Ma 16:00 - 18:00", "Mi 08:00 - 10:00", "Vi 16:00 - 18:00"]
};



  const materias = materiasPorCarrera[carrera] || [];
  const contenedor = document.getElementById("contenedorMaterias");
  const seleccionadasPrevias = JSON.parse(sessionStorage.getItem("materiasSeleccionadas") || "[]");

  if (materias.length === 0) {
    contenedor.innerHTML = "<p class='text-danger'>No se encontraron materias para la carrera seleccionada.</p>";
    return;
  }

  const accordion = document.createElement("div");
  accordion.className = "accordion";
  accordion.id = "accordionMaterias";

  materias.forEach((materia, i) => {
    const item = document.createElement("div");
    item.className = "accordion-item";

    const horarioPrevio = seleccionadasPrevias.find(m => m.nombre === materia)?.horario || "";

    let opcionesHTML = (horariosPorMateria[materia] || []).map((horario, j) => {
      const id = `h${i}_${j}`;
      return `
        <div class="form-check">
          <input class="form-check-input horario-radio" type="radio" name="horario${i}" id="${id}" value="${horario}"
            ${horarioPrevio === horario ? "checked" : ""}>
          <label class="form-check-label" for="${id}">${horario}</label>
        </div>
      `;
    }).join("");

    item.innerHTML = `
      <h2 class="accordion-header" id="heading${i}">
        <button class="accordion-button ${i !== 0 ? 'collapsed' : ''}" type="button"
          data-bs-toggle="collapse" data-bs-target="#collapse${i}" 
          aria-expanded="${i === 0 ? 'true' : 'false'}" 
          aria-controls="collapse${i}">
          ${materia}
        </button>
      </h2>
      <div id="collapse${i}" class="accordion-collapse collapse ${i === 0 ? 'show' : ''}" 
        aria-labelledby="heading${i}" data-bs-parent="#accordionMaterias">
        <div class="accordion-body">
          ${opcionesHTML}
        </div>
      </div>
    `;
    accordion.appendChild(item);
  });

  contenedor.appendChild(accordion);

  function actualizarDisponibilidad() {
    const seleccionadas = [];

    materias.forEach((materia, i) => {
      const horario = document.querySelector(`input[name="horario${i}"]:checked`);
      if (horario) {
        seleccionadas.push({ nombre: materia, horario: horario.value });
      }
    });

    document.querySelectorAll(".horario-radio").forEach(input => {
      input.disabled = false;
    });

    seleccionadas.forEach(({ nombre, horario }) => {
      materias.forEach((materia, i) => {
        if (materia !== nombre) {
          document.querySelectorAll(`input[name="horario${i}"]`).forEach(input => {
            if (input.value === horario) {
              input.disabled = true;
            }
          });
        }
      });
    });

    sessionStorage.setItem("materiasSeleccionadas", JSON.stringify(seleccionadas));
  }

  document.querySelectorAll(".horario-radio").forEach(input => {
    input.addEventListener("change", actualizarDisponibilidad);
  });

  actualizarDisponibilidad();

  document.getElementById("btnAceptar").addEventListener("click", () => {
    const seleccionadas = [];

    materias.forEach((materia, i) => {
      const horario = document.querySelector(`input[name="horario${i}"]:checked`);
      if (horario) {
        seleccionadas.push({ nombre: materia, horario: horario.value });
      }
    });

    if (seleccionadas.length === 0) {
      mostrarMensaje("Debes seleccionar al menos una materia.", "danger");
      return;
    }

    const horariosUsados = new Set();
    for (const { horario } of seleccionadas) {
      if (horariosUsados.has(horario)) {
        mostrarMensaje("No puedes seleccionar dos materias con el mismo horario.", "danger");
        return;
      }
      horariosUsados.add(horario);
    }

    sessionStorage.setItem("materiasSeleccionadas", JSON.stringify(seleccionadas));
    window.location.href = "resumen.html";
  });

  function mostrarMensaje(mensaje, tipo) {
    let alerta = document.getElementById("alertaMensaje");
    if (!alerta) {
      alerta = document.createElement("div");
      alerta.id = "alertaMensaje";
      alerta.className = `alert alert-${tipo} mt-3`;
      document.querySelector(".card-body").prepend(alerta);
    }
    alerta.textContent = mensaje;
    alerta.className = `alert alert-${tipo} mt-3`;
  }
});
