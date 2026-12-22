const params = new URLSearchParams(location.search);

// ⚠️ COMPLETÁ ESTOS DOS DATOS CON LOS TUYOS
const USUARIO_GITHUB = "sergio120978";       // ej: "juanperez"
const REPO_GITHUB = "cancionero";          // nombre del repositorio

async function initCategoria() {
  const carpeta = params.get("carpeta");   // ej: "iglesia/1 - Canto de Entrada"
  const titulo = params.get("titulo") || carpeta;
  const lista = document.getElementById("lista");
  document.getElementById("titulo").textContent = titulo;

  // La API de GitHub espera la ruta codificada
  const ruta = encodeURIComponent(carpeta);
  const url = `https://api.github.com/repos/${USUARIO_GITHUB}/${REPO_GITHUB}/contents/${ruta}`;

  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("No se pudo leer la carpeta");
    const archivos = await resp.json();

    // Filtrar solo PDF
    const pdfs = archivos.filter(a => a.type === "file" && a.name.toLowerCase().endsWith(".pdf"));

    if (pdfs.length === 0) {
      lista.innerHTML = "<li>No hay archivos PDF en esta carpeta.</li>";
      return;
    }

    lista.innerHTML = pdfs.map(pdf => {
      const nombre = pdf.name.replace(/\.pdf$/i, "");
      return `
        <li>
          <span>🎵 ${nombre}</span>
          <a class="btn" href="${pdf.download_url}" target="_blank">Abrir PDF</a>
        </li>
      `;
    }).join("");

  } catch (e) {
    lista.innerHTML = `<li>Error al cargar: ${e.message}</li>`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.page === "categoria") initCategoria();
});