document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("bookingForm");
  const landInput = document.getElementById("land");
  const unitSelect = document.getElementById("landUnit");
  const containerSelect = document.querySelector('select[name="container_size"]');
  const paddyDisplay = document.getElementById("paddy");
  const containersDisplay = document.getElementById("containers");

  // Basic calculation logic (approximate yields per unit)
  function updateCalculations() {
    let landValue = parseFloat(landInput.value) || 0;
    let unit = unitSelect.value;
    
    // Convert to Hectare for baseline estimation
    let hectares = 0;
    switch(unit) {
      case 'hectare': hectares = landValue; break;
      case 'acre': hectares = landValue * 0.404686; break;
      case 'veli': hectares = landValue * 2.62; break; // approximate
      case 'maa': hectares = landValue * 0.132; break;
      case 'kuli': hectares = landValue * 0.00132; break;
      case 'cent': hectares = landValue * 0.00404686; break;
      case 'sqm': hectares = landValue / 10000; break;
      case 'sqft': hectares = landValue * 0.0000092903; break;
    }

    // Rough estimate: 6000 kg per hectare
    let estimatedPaddy = hectares * 6000;
    paddyDisplay.innerText = Math.round(estimatedPaddy);

    // Container size capacity
    let containerCapacity = containerSelect.value === '100sac' ? 5000 : 2500;
    let containersNeeded = Math.ceil(estimatedPaddy / containerCapacity);
    containersDisplay.innerText = containersNeeded || 0;
  }

  landInput.addEventListener("input", updateCalculations);
  unitSelect.addEventListener("change", updateCalculations);
  containerSelect.addEventListener("change", updateCalculations);

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const booking = {
      id: "BK" + Date.now().toString().slice(-6),
      name: formData.get("name"),
      contact: formData.get("contact"),
      address: formData.get("address"),
      landValue: formData.get("land_value"),
      landUnit: formData.get("land_unit"),
      estimatedPaddy: paddyDisplay.innerText,
      containerSize: formData.get("container_size") === '100sac' ? '100 Sacks (5000kg)' : '50 Sacks (2500kg)',
      containersRequired: containersDisplay.innerText,
      bookingDate: formData.get("start_date")
    };

    // Handle photo file - convert to Base64 to store in localStorage
    const file = formData.get("photo");
    if (file && file.size > 0) {
      const reader = new FileReader();
      reader.onload = function(event) {
        booking.photoUrl = event.target.result;
        saveBooking(booking);
      };
      reader.readAsDataURL(file);
    } else {
      booking.photoUrl = "";
      saveBooking(booking);
    }
  });

  function saveBooking(booking) {
    let bookings = JSON.parse(localStorage.getItem("kuruKalanBookings")) || [];
    bookings.push(booking);
    localStorage.setItem("kuruKalanBookings", JSON.stringify(bookings));
    alert("Booking Slot Confirmed Successfully!\nBooking ID: " + booking.id);
    form.reset();
    updateCalculations();
    
    // Optional: Redirect to dashboard to check
    // window.location.href = "admin-dashboard.html"; 
  }
});
