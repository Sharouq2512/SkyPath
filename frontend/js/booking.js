// ================= NAVBAR =================
fetch("navbar.html")
  .then((res) => res.text())
  .then((data) => {
    document.getElementById("navbar").innerHTML = data;
  });

// ================= VARIABLES =================
let flight = null;

// ================= LOAD FLIGHT =================
async function loadFlight() {
  const res = await fetch("../data/data.json");
  const data = await res.json();

  const selectedId = Number(localStorage.getItem("selectedFlight"));
  flight = data.flights.find((f) => f.id === selectedId);

  if (!flight) return;

  renderFlight();
}

loadFlight();

// ================= RENDER FLIGHT =================
function renderFlight() {
  document.getElementById("flightSummary").innerHTML = `
    <p><strong>Flight Number:</strong> ${flight.flightNumber}</p>
    <p><strong>Destination:</strong> From ${flight.origin} To ${flight.destination}</p>
    <p><strong>Date:</strong> ${flight.date}</p>
    <p><strong>Price:</strong> ${flight.price} OMR</p>
  `;
}

// ================= CALCULATE PRICE =================
function calculatePrice() {
  if (!flight) return;

  let passengers = document.getElementById("passengers").value || 1;
  let cls = document.getElementById("seatClass").value;

  let multiplier = 1;
  if (cls === "Business") multiplier = 1.5;
  if (cls === "First") multiplier = 2.2;

  let total = flight.price * passengers * multiplier;

  document.getElementById("totalPrice").innerText = total.toFixed(2) + " OMR";
}

document.getElementById("seatClass").addEventListener("change", calculatePrice);

document.getElementById("passengers").addEventListener("input", calculatePrice);

// ================= VALIDATION =================
function validate() {
  let valid = true;

  function setError(id, msg) {
    document.getElementById(id).innerText = msg;
    if (msg) valid = false;
  }

  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const passport = document.getElementById("passport");
  const nationality = document.getElementById("nationality");
  const seatClass = document.getElementById("seatClass");
  const passengers = document.getElementById("passengers");
  const dob = document.getElementById("dob");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{8}$/;

  setError("firstNameError", firstName.value ? "" : "Required");
  setError("lastNameError", lastName.value ? "" : "Required");

  setError(
    "emailError",
    email.value
      ? emailRegex.test(email.value)
        ? ""
        : "Invalid email"
      : "Required",
  );

  setError(
    "phoneError",
    phoneRegex.test(phone.value) ? "" : "Enter valid phone (8 digits)",
  );

  setError("passportError", passport.value.length >= 6 ? "" : "Min 6 chars");

  setError("nationalityError", nationality.value ? "" : "Required");
  setError("classError", seatClass.value ? "" : "Required");
  setError("passengersError", passengers.value > 0 ? "" : "Required");

  if (dob.value) {
    let age = new Date().getFullYear() - new Date(dob.value).getFullYear();
    setError("dobError", age >= 12 ? "" : "Must be 12+");
  } else {
    setError("dobError", "Required");
  }

  return valid;
}

// ================= GENERATE REF =================
function generateRef() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// ================= SUBMIT =================
document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();

  if (!validate()) return;

  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const passport = document.getElementById("passport");

  const ref = generateRef();
  const total = document.getElementById("totalPrice").innerText;

  // hide page
  document.getElementById("bookingSection").style.display = "none";

  // show confirmation card
  document.getElementById("confirmation").innerHTML = `
  <div class="d-flex justify-content-center align-items-center" style="min-height: 60vh;">
    <div class="card p-3 shadow-sm text-center" style="max-width: 400px; width: 100%;">
      
      <h5 class="mb-3">Booking Confirmed</h5>

      <p><strong>Reference:</strong> ${ref}</p>

      <hr>

      <p><strong>Name:</strong> ${firstName.value} ${lastName.value}</p>
      <p><strong>Email:</strong> ${email.value}</p>
      <p><strong>Passport:</strong> ${passport.value}</p>

      <hr>

      <p><strong>Flight:</strong> ${flight.flightNumber}</p>
      <p>${flight.origin} → ${flight.destination}</p>

      <p><strong>Total:</strong> ${total}</p>

    </div>
  </div>
`;
});
