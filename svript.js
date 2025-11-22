// Generate Surah Navigation
const surahSelect = document.getElementById('surahSelect');
for (let i = 1; i <= 114; i++) {
  const option = document.createElement('option');
  option.value = i;
  option.textContent = `Surah ${i}`;
  surahSelect.appendChild(option);
}

// Theme Switch
const themeSwitch = document.getElementById('themeSwitch');
themeSwitch.addEventListener('change', () => {
  document.body.classList.toggle('dark');
});

// Select Surah
function selectSurah() {
  const number = surahSelect.value;
  fetchSurah(number);
}

// Fetch Surah
async function fetchSurah(number = 1) {
  const container = document.getElementById('surahContainer');
  container.innerHTML = "<p style='text-align:center;'>Loading...</p>";

  const url = `https://api.alquran.cloud/v1/surah/${number}/editions/quran-uthmani,en.asad`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("API Error: " + response.status);

    const data = await response.json();

    // Arabic and English editions
    const arabic = data.data[0].ayahs;
    const english = data.data[1].ayahs;

    container.innerHTML = `<div class="surah-title">Surah ${number}: ${data.data[0].englishName} (${data.data[0].name})</div>`;

    arabic.forEach((ayah, idx) => {
      const ayahDiv = document.createElement('div');
      ayahDiv.classList.add('ayah-card');
      ayahDiv.innerHTML = `
        <div class="ayah-number">Ayah ${ayah.numberInSurah}</div>
        <div class="ayah-text">${ayah.text}</div>
        <div class="ayah-translation">${english[idx].text}</div>
      `;
      container.appendChild(ayahDiv);
    });

    // Set selected option
    surahSelect.value = number;

  } catch (error) {
    container.innerHTML = `<p style='text-align:center;color:red;'>Error fetching Surah. ${error}</p>`;
    console.error(error);
  }
}

// Load first Surah
fetchSurah(1);
