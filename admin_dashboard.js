document.addEventListener("DOMContentLoaded", function () {
    const tableBody = document.querySelector("#bookingTable tbody");
    const totalContainersDisplay = document.querySelector("#totalContainers p");
    const bookedContainersDisplay = document.querySelector("#bookedContainers p");
    const availableContainersDisplay = document.querySelector("#availableContainers p");

    // Assume total physical containers facility has, for example 500
    const TOTAL_FACILITY_CONTAINERS = 500;

    function loadBookings() {
        let bookings = JSON.parse(localStorage.getItem("kuruKalanBookings")) || [];
        let bookedCount = 0;

        tableBody.innerHTML = "";

        if (bookings.length === 0) {
            tableBody.innerHTML = "<tr><td colspan='10' style='text-align:center;'>No bookings found.</td></tr>";
        }

        bookings.forEach((booking) => {
            const containersReq = parseInt(booking.containersRequired) || 0;
            bookedCount += containersReq;

            const tr = document.createElement("tr");

            let photoHtml = booking.photoUrl
                ? `<img src="${booking.photoUrl}" style="width:50px; height:50px; border-radius:4px; object-fit:cover;">`
                : "<span>No Photo</span>";

            tr.innerHTML = `
        <td><strong>${booking.id}</strong></td>
        <td>${photoHtml}</td>
        <td>${booking.name}</td>
        <td>${booking.contact}</td>
        <td>${booking.address}</td>
        <td>${booking.landValue} ${booking.landUnit}</td>
        <td>${booking.estimatedPaddy}</td>
        <td>${booking.containerSize}</td>
        <td>${booking.containersRequired}</td>
        <td>${booking.bookingDate}</td>
      `;
            tableBody.appendChild(tr);
        });

        totalContainersDisplay.innerText = TOTAL_FACILITY_CONTAINERS;
        bookedContainersDisplay.innerText = bookedCount;
        availableContainersDisplay.innerText = Math.max(0, TOTAL_FACILITY_CONTAINERS - bookedCount);
    }

    loadBookings();
});
