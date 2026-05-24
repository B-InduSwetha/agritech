function navigateTo(page) {
  window.location.href = page;
}

function updateDashboard() {
  document.getElementById("disease").textContent = Math.floor(Math.random() * 40 + 10) + "%";
  document.getElementById("crop").textContent = Math.floor(Math.random() * 30 + 70) + "%";
  document.getElementById("greenhouse").textContent = Math.floor(Math.random() * 20 + 80) + "%";
  document.getElementById("blockchain").textContent = Math.floor(Math.random() * 10 + 90) + "%";
}

setInterval(updateDashboard, 3000);
updateDashboard();
