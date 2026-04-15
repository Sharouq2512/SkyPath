// navbar
fetch("navbar.html")
  .then((res) => res.text())
  .then((data) => {
    document.getElementById("navbar").innerHTML = data;
  });

// Load destinations
fetch("data/data.json")
  .then((res) => res.json())
  .then((data) => {
    const container = document.getElementById("destinations");

    data.destinations.forEach((dest) => {
      container.innerHTML += `
      <div class="col-md-3 col-sm-6 mb-4">
        <div class="card shadow-lg p-3 mb-3">

          <h5>${dest.city} ${dest.flag}</h5>
          <p>${dest.country}</p>
          <p><strong>From $${dest.priceFrom}</strong></p>

        </div>
      </div>
    `;
    });
  });
