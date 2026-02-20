const fetchBtn = document.getElementById("fetchBtn");
const citySelect = document.getElementById("citySelect");
const prayerTimesDiv = document.getElementById("prayerTimes");

fetchBtn.addEventListener("click", () => {
  const city = citySelect.value;
  if (!city) {
    alert("Please select a city");
    return;
  }

  // AlAdhan API URL
  const country = "Pakistan";
  const url = `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=2`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.code !== 200) {
        throw new Error("Unable to fetch prayer times");
      }
      const times = data.data.timings;

      prayerTimesDiv.innerHTML = `
        <h3 class="col-12">Prayer Times for ${city}</h3>
        <div class="col-md-3 col-sm-6 mb-2"><strong>Fajr:</strong> ${times.Fajr}</div>
        <div class="col-md-3 col-sm-6 mb-2"><strong>Sunrise:</strong> ${times.Sunrise}</div>
        <div class="col-md-3 col-sm-6 mb-2"><strong>Dhuhr:</strong> ${times.Dhuhr}</div>
        <div class="col-md-3 col-sm-6 mb-2"><strong>Asr:</strong> ${times.Asr}</div>
        <div class="col-md-3 col-sm-6 mb-2"><strong>Maghrib:</strong> ${times.Maghrib}</div>
        <div class="col-md-3 col-sm-6 mb-2"><strong>Isha:</strong> ${times.Isha}</div>
      `;
    })
    .catch(err => {
      prayerTimesDiv.innerHTML = `<p class="text-danger">Error: ${err.message}</p>`;
    });
});