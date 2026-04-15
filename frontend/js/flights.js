fetch("navbar.html")
  .then((res) => res.text())
  .then((data) => {
    document.getElementById("navbar").innerHTML = data;
  });

let flightsData = [];
let filteredFlights = [];

// elements
const form = document.getElementById("searchForm");
const flightsContainer = document.getElementById("flights");
const errorMsg = document.getElementById("errorMsg");

const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const sortSelect = document.getElementById("sort");
const classFilter = document.getElementById("classFilter");

// (date input, min = today)
const dateInput = document.getElementById("date");
const today = new Date().toISOString().split("T")[0];
dateInput.min = today;

// load data
async function loadFlights() {
  try {
    const res = await fetch("../data/data.json");
    const data = await res.json();
    flightsData = data.flights;
  } catch (err) {
    showError("Error loading data");
    console.error(err);
  }
}
loadFlights();

// search
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const origin = document.getElementById("origin").value;
  const destination = document.getElementById("destination").value;
  const date = document.getElementById("date").value;

  if (!origin || !destination || !date) {
    showError("Please fill all fields");
    return;
  }

  filteredFlights = flightsData.filter(
    (f) =>
      f.origin === origin && f.destination === destination && f.date === date,
  );

  applyFilters();
});

// filters
minPriceInput.addEventListener("input", applyFilters);
maxPriceInput.addEventListener("input", applyFilters);
sortSelect.addEventListener("change", applyFilters);
classFilter.addEventListener("change", applyFilters);

// apply filters
function applyFilters() {
  let results = [...filteredFlights];

  const minPrice = minPriceInput.value;
  const maxPrice = maxPriceInput.value;

  // price
  if (minPrice) {
    results = results.filter((f) => f.price >= minPrice);
  }

  if (maxPrice) {
    results = results.filter((f) => f.price <= maxPrice);
  }

  // class
  const selectedClass = classFilter.value;
  if (selectedClass) {
    results = results.filter((f) => f.class === selectedClass);
  }

  // sort
  const sort = sortSelect.value;
  if (sort === "low") {
    results.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    results.sort((a, b) => b.price - a.price);
  } else if (sort === "duration") {
    results.sort((a, b) => getMinutes(a.duration) - getMinutes(b.duration));
  }

  renderFlights(results);
}

// view trip
function renderFlights(flights) {
  flightsContainer.innerHTML = "";

  if (flights.length === 0) {
    showError("No flights found");
    return;
  }

  hideError();

  flights.forEach((f) => {
    const selectedId = Number(localStorage.getItem("selectedFlight"));
    const isSelected = selectedId === f.id;

    flightsContainer.innerHTML += `
      <div class="card mb-3 shadow-sm">
        <div class="card-body d-flex justify-content-between align-items-center">

          
          <div class="d-flex gap-3 align-items-center">

            <!-- Logo -->
            <div class="logo-box">
              <i class="fa fa-plane"></i>
            </div>

            <div>
              <h6>${f.airline || "SkyPath"} (${f.flightNumber})</h6>
              <p>${f.origin} → ${f.destination}</p>

              <small>
                ${f.departureTime} - ${f.arrivalTime}
              </small><br>

              <small>Duration: ${f.duration}</small><br>
              <small>Seats: ${f.seatsAvailable}</small>
            </div>
          </div>

          
          <div class="text-end">
            <h5>$${f.price}</h5>

            <button 
              class="btn btn-${isSelected ? "success" : "primary"}"
              onclick="selectFlight(${f.id})"
            >
              ${isSelected ? "Selected" : "Select Flight"}
            </button>
          </div>

        </div>
      </div>
    `;
  });
}

// duration to mins
function getMinutes(duration) {
  const parts = duration.split(" ");
  const h = parseInt(parts[0]);
  const m = parseInt(parts[1]);
  return h * 60 + m;
}

function selectFlight(id) {
  localStorage.setItem("selectedFlight", id);

  // to booking page
  window.location.href = "booking.html";
}
//error msg
function showError(msg) {
  errorMsg.textContent = msg;
  errorMsg.classList.remove("d-none");
}

// hide error
function hideError() {
  errorMsg.classList.add("d-none");
}
