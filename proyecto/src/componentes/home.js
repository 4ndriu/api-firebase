export default async function mostrarHome() {
  const appContainer = document.getElementById("app");
  appContainer.innerHTML = "<h2>Cargando datos del FBI...</h2>";

  try {
    // 👉 Nueva URL
    const response = await fetch("https://api.fbi.gov/@wanted");
    const data = await response.json();

    // El API devuelve { total, items: [...] }
    const proyectos = data.items;

    // Limpiar contenedor
    appContainer.innerHTML = "";

    // Recorrer cada persona y crear card
    proyectos.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("app-card");

      card.innerHTML = `
        <img src="${item.images?.[0]?.large || item.images?.[0]?.thumb || ''}" alt="Foto">
        <div class="app-info">
            <h2>${item.title || "Sin título"}</h2>
            <p><strong>Descripción:</strong> ${item.description || "No disponible"}</p>
            <p><strong>Sexo:</strong> ${item.sex || "No informado"}</p>
            <p><strong>Nacionalidad:</strong> ${item.nationality || "No informada"}</p>
            <p><a href="${item.url}" target="_blank">Ver ficha oficial del FBI</a></p>
        </div>
      `;
      appContainer.appendChild(card);
    });
  } catch (error) {
    console.error("Error al cargar los datos:", error);
    appContainer.innerHTML = "<p>Error al cargar información del FBI 😢</p>";
  }
}