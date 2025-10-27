function convertTo24(hour, minute, ampm) {
  hour = parseInt(hour);
  minute = parseInt(minute);

  if (ampm === "PM" && hour < 12) hour += 12;
  if (ampm === "AM" && hour === 12) hour = 0;

  return hour * 60 + minute; // Total minutes
}

function calculateCost() {
  const crop = document.getElementById('crop').value;
  const startHour = document.getElementById('startHour').value;
  const startMinute = document.getElementById('startMinute').value;
  const startAMPM = document.getElementById('startAMPM').value;

  const endHour = document.getElementById('endHour').value;
  const endMinute = document.getElementById('endMinute').value;
  const endAMPM = document.getElementById('endAMPM').value;

  const result = document.getElementById('result');

  // Validate fields
  if (!crop || !startHour || !startMinute || !endHour || !endMinute) {
    alert("Please fill all time fields correctly.");
    return;
  }

  const startTotal = convertTo24(startHour, startMinute, startAMPM);
  let endTotal = convertTo24(endHour, endMinute, endAMPM);

  // Handle overnight scenario
  if (endTotal <= startTotal) {
    endTotal += 24 * 60; // Add 24 hours in minutes
  }

  const minutesWorked = endTotal - startTotal;
  const hours = minutesWorked / 60;

  // Rates
  const rate = crop === "maize" ? 2500 : 1500;
  const cost = Math.round(hours * rate);

  // Show result
  result.classList.remove("d-none", "alert-danger");
  result.classList.add("alert-info");
  result.innerHTML = `
    ⏱️ Total Time: <strong>${hours.toFixed(2)} hrs</strong><br>
    💰 Rate: ₹${rate}/hr<br>
    ✅ <strong>Total Cost: ₹${cost}</strong>
  `;
}
