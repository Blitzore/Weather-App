// API Key WeatherMap
const apiKey = "24855e4d8d6170213adac196b873ebfc";

// Fungsi Asynchronous
async function getWeather() {
    const city = document.getElementById('city-input').value;

    if (!city) {
        alert("Nama Kotanya belum diisin nih! 😅");
        return;
    }

    const url= `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=id`;

    try {
        // Fetch dan suruh tunggu
        const response = await fetch(url);

        // Cek apakah ok atau error
        if(!response.ok) {
            throw new Error("Kota tidak ditemukan!");
        }

        // Buka data dan convert ke json dan suruh tunggu
        const data = await response.json();

        console.log("Data Asli:", data);

        const weatherResult = document.getElementById('weather-result');

        // Ambil kode icon
        const iconCode = data.weather[0].icon;

        weatherResult.innerHTML = `
            <h2>${data.name}</h2>

            <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" alt="Icon Cuaca">

            <p>Suhu: ${data.main.temp}°C</p>
            <p>Langit: ${data.weather[0].description}</p>
            <p>Kelembapan: ${data.main.humidity}</p>
        `;
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

const cityInput = document.getElementById('city-input');
const search = document.getElementById('search-btn');
search.addEventListener('click', getWeather);
cityInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') getWeather()
});

