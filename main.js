// main.js

document.addEventListener("DOMContentLoaded", function () {
  const toggleSwitch = document.getElementById("darkModeToggle");
  const body = document.body;
  const darkModeEnabled = localStorage.getItem("darkMode") === "enabled";
  if (darkModeEnabled) {
    body.classList.add("dark-mode");
    toggleSwitch.checked = true;
  }
  toggleSwitch.addEventListener("change", function () {
    if (this.checked) {
      body.classList.add("dark-mode");
      localStorage.setItem("darkMode", "enabled");
    } else {
      body.classList.remove("dark-mode");
      localStorage.setItem("darkMode", "disabled");
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const profileNameDisplay = document.getElementById("profileName");
  const editProfileBtn = document.getElementById("editProfileBtn");
  const logoutProfile = document.getElementById("logoutProfile");
  let profileName = localStorage.getItem("profileName") || "Guest";
  profileNameDisplay.textContent = profileName;
  editProfileBtn.addEventListener("click", function () {
    const newName = prompt("Enter your name:", profileName);
    if (newName && newName.trim() !== "") {
      profileName = newName.trim();
      profileNameDisplay.textContent = profileName;
      localStorage.setItem("profileName", profileName);
      showNotification(`Profile updated, ${profileName}!`);
    }
  });
  logoutProfile.addEventListener("click", function () {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      profileNameDisplay.textContent = "Guest";
      showNotification("Logged out successfully!");
    }
  });
  const jobTable = document.getElementById("jobTableBody");
  function loadJobs() {
    const savedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    savedJobs.forEach((job) => addJobToTable(job));
  }
  function saveJobs() {
    const jobs = [];
    document.querySelectorAll("#jobTableBody tr").forEach((row) => {
      const cells = row.querySelectorAll("td");
      jobs.push({
        company: cells[0].innerText,
        position: cells[1].innerText,
        status: cells[2].innerText,
      });
    });
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }
  function addJobToTable(job) {
    if (!jobTable) return;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${job.company}</td>
      <td>${job.position}</td>
      <td>${job.status}</td>
    `;
    jobTable.appendChild(row);
  }

  if (jobTable) loadJobs();
  const toast = document.createElement("div");
  toast.classList.add("toast-notification");
  document.body.appendChild(toast);

  function showNotification(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
  }
  setInterval(() => {
    showNotification("📅 Reminder: Check your upcoming interviews!");
  }, 60000); 
});
