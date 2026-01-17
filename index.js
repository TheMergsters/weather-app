document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("weather-input");
  const button = document.getElementById("weather-button");
  const location = document.getElementById("weather-location");
  const temp = document.getElementById("weather-temp");
  const desc = document.getElementById("weather-desc");
  const icon = document.getElementById("weather-icon");
  button.addEventListener("click", (e) => {
    e.preventDefault();
    const city = input.value.trim();
    if (!city) return alert("Please enter a city name!");
    const API_KEY = `d1096555106a03cf3bb7e65a7f02c55d`;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=Imperial&appid=${API_KEY}`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.cod !== 200) return alert("City not found");
        const weatherData = {
          city: data.name,
          country: data.sys.country,
          temp: data.main.temp,
          desc: data.weather[0].description,
          icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
        };
        location.innerHTML = `
            Location: ${weatherData.city}, ${weatherData.country}<br>
        `;
        temp.innerHTML = `
            Temperature: ${weatherData.temp}F
        `;
        desc.innerHTML = `
            Description: ${weatherData.desc}
        `;
        icon.src = weatherData.icon;
        icon.style.height = "150px";
        input.value = "";
      })
      .catch((error) => {
        alert("Error fetching data");
        console.log(error);
      });
  });
});
