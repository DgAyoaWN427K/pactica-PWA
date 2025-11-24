async function fetchCharacter() {
  const id = document.getElementById("charId").value;
  const details = document.getElementById("characterDetails");

  try {
    const response = await fetch(`https://dragonball-api.com/api/characters/${id}`);

    if (!response.ok) throw new Error("Personaje no encontrado");

    const character = await response.json();

    details.style.display = "block";
    details.innerHTML = `
      <img src="${character.image}" alt="${character.name}">
      <h2>${character.name}</h2>
      <p><strong>Raza:</strong> ${character.race || "Desconocida"}</p>
      <p><strong>Género:</strong> ${character.gender || "N/A"}</p>
      <p><strong>Base Ki:</strong> ${character.baseKi || "No especificado"}</p>
      <p><strong>Afiliación:</strong> ${character.affiliation || "N/A"}</p>
    `;
  } catch (error) {
    details.style.display = "block";
    details.innerHTML = `<p style="color:red">❌ ${error.message}</p>`;
  }
}

