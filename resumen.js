document.addEventListener("DOMContentLoaded", () => {
  const datos = JSON.parse(sessionStorage.getItem("datosPersonales") || "{}");
  const materias = JSON.parse(sessionStorage.getItem("materiasSeleccionadas") || "[]");

  const listaDatos = document.getElementById("listaDatos");
  for (const [clave, valor] of Object.entries(datos)) {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = `${clave.charAt(0).toUpperCase() + clave.slice(1)}: ${valor}`;
    listaDatos.appendChild(li);
  }

  const diasSemana = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa"];
  const tablaMaterias = document.getElementById("tablaMaterias");

  materias.forEach(m => {
    const fila = document.createElement("tr");
    const celdaMateria = document.createElement("td");
    celdaMateria.textContent = m.nombre;
    fila.appendChild(celdaMateria);

    diasSemana.forEach(dia => {
      const celdaDia = document.createElement("td");
      celdaDia.textContent = m.horario.startsWith(dia) ? m.horario : "";
      fila.appendChild(celdaDia);
    });

    tablaMaterias.appendChild(fila);
  });

  // volver al inicio
  const volverInicioBtn = document.getElementById("volverInicio");
  if (volverInicioBtn) {
    volverInicioBtn.addEventListener("click", function (e) {
      e.preventDefault();
      sessionStorage.clear();
      window.location.href = "home.html";
    });
  }
});
