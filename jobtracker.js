document.addEventListener('DOMContentLoaded', () => {
  const jobsTab = document.getElementById('jobs');

  jobsTab.innerHTML = `
    <div class="container">
      <h3 class="mb-3">Dashboard Summary</h3>
      <div class="row mb-4" id="dashboardSummary"></div>

      <h3 class="mb-3" id="formTitle">Add New Job Application</h3>
      <form id="jobForm" class="row g-3">
        <div class="col-md-4">
          <label for="company" class="form-label">Company</label>
          <input type="text" class="form-control" id="company" required />
        </div>
        <div class="col-md-4">
          <label for="role" class="form-label">Role</label>
          <input type="text" class="form-control" id="role" required />
        </div>
        <div class="col-md-4">
          <label for="status" class="form-label">Status</label>
          <select class="form-select" id="status" required>
            <option selected disabled value="">Choose...</option>
            <option>Applied</option>
            <option>Interview Scheduled</option>
            <option>Rejected</option>
            <option>Offer</option>
          </select>
        </div>
        <div class="col-md-4">
          <label for="date" class="form-label">Date Applied</label>
          <input type="date" class="form-control" id="date" required />
        </div>
        <div class="col-12">
          <button type="submit" class="btn btn-primary" id="submitBtn">Add Job</button>
          <button type="button" class="btn btn-secondary ms-2" id="cancelEditBtn" style="display:none;">Cancel</button>
        </div>
      </form>

      <hr class="my-4" />

      <h4 class="d-flex justify-content-between align-items-center">
        <span>Job Applications</span>
        <button class="btn btn-success" id="downloadCSV">Download CSV</button>
      </h4>

      <div class="row mb-3">
        <div class="col-md-6">
          <input type="text" class="form-control" id="searchInput" placeholder="Search by company or role..." />
        </div>
        <div class="col-md-3">
          <select class="form-select" id="statusFilter">
            <option value="all" selected>All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview Scheduled">Interview Scheduled</option>
            <option value="Rejected">Rejected</option>
            <option value="Offer">Offer</option>
          </select>
        </div>
      </div>

      <div class="table-responsive">
        <table class="table table-bordered table-striped mt-3">
          <thead class="table-dark">
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="jobList"></tbody>
        </table>
      </div>
    </div>
  `;

  const jobForm = document.getElementById('jobForm');
  const jobList = document.getElementById('jobList');
  const statusFilter = document.getElementById('statusFilter');
  const searchInput = document.getElementById('searchInput');
  const dashboardSummary = document.getElementById('dashboardSummary');
  const formTitle = document.getElementById('formTitle');
  const submitBtn = document.getElementById('submitBtn');
  const cancelEditBtn = document.getElementById('cancelEditBtn');
  const downloadCSV = document.getElementById('downloadCSV');
  const darkModeToggle = document.getElementById('darkModeToggle');

  let jobs = JSON.parse(localStorage.getItem('jobs')) || [];
  let editJobId = null;

  function getStatusBadge(status) {
    let colorClass = '';
    switch (status) {
      case 'Applied': colorClass = 'bg-primary'; break;
      case 'Interview Scheduled': colorClass = 'bg-warning text-dark'; break;
      case 'Rejected': colorClass = 'bg-danger'; break;
      case 'Offer': colorClass = 'bg-success'; break;
      default: colorClass = 'bg-secondary';
    }
    return `<span class="badge ${colorClass}">${status}</span>`;
  }

  function renderDashboard() {
    const total = jobs.length;
    const applied = jobs.filter(job => job.status === 'Applied').length;
    const interviews = jobs.filter(job => job.status === 'Interview Scheduled').length;
    const offers = jobs.filter(job => job.status === 'Offer').length;

    dashboardSummary.innerHTML = `
      <div class="col-md-3"><div class="card text-white bg-primary mb-3"><div class="card-body"><h5 class="card-title">Total Jobs</h5><p class="card-text fs-3">${total}</p></div></div></div>
      <div class="col-md-3"><div class="card text-white bg-info mb-3"><div class="card-body"><h5 class="card-title">Applied</h5><p class="card-text fs-3">${applied}</p></div></div></div>
      <div class="col-md-3"><div class="card text-white bg-warning mb-3"><div class="card-body"><h5 class="card-title">Interviews</h5><p class="card-text fs-3">${interviews}</p></div></div></div>
      <div class="col-md-3"><div class="card text-white bg-success mb-3"><div class="card-body"><h5 class="card-title">Offers</h5><p class="card-text fs-3">${offers}</p></div></div></div>
    `;
  }

  function getFilteredJobs() {
    const filterStatus = statusFilter.value;
    const searchTerm = searchInput.value.trim().toLowerCase();

    return jobs.filter(job => {
      const matchesStatus = filterStatus === 'all' || job.status === filterStatus;
      const matchesSearch = job.company.toLowerCase().includes(searchTerm) || job.role.toLowerCase().includes(searchTerm);
      return matchesStatus && matchesSearch;
    });
  }

  function renderJobs() {
    jobList.innerHTML = '';
    const filteredJobs = getFilteredJobs();

    if (filteredJobs.length === 0) {
      jobList.innerHTML = `<tr><td colspan="5" class="text-center">No jobs found.</td></tr>`;
      return;
    }

    filteredJobs.forEach(job => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${job.company}</td>
        <td>${job.role}</td>
        <td>${getStatusBadge(job.status)}</td>
        <td>${job.date}</td>
        <td>
          <button class="btn btn-sm btn-warning me-2" onclick="editJob(${job.id})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteJob(${job.id})">Delete</button>
        </td>
      `;
      jobList.appendChild(row);
    });
  }

  function resetForm() {
    jobForm.reset();
    editJobId = null;
    formTitle.textContent = 'Add New Job Application';
    submitBtn.textContent = 'Add Job';
    cancelEditBtn.style.display = 'none';
  }

  jobForm.addEventListener('submit', e => {
    e.preventDefault();

    const company = document.getElementById('company').value.trim();
    const role = document.getElementById('role').value.trim();
    const status = document.getElementById('status').value;
    const date = document.getElementById('date').value;

    if (!company || !role || !status || !date) {
      alert('Please fill all fields');
      return;
    }

    if (editJobId) {
      const index = jobs.findIndex(job => job.id === editJobId);
      if (index !== -1) {
        jobs[index] = { id: editJobId, company, role, status, date };
      }
      alert('Job updated!');
    } else {
      const newJob = { id: Date.now(), company, role, status, date };
      jobs.push(newJob);
      alert('Job added!');
    }

    localStorage.setItem('jobs', JSON.stringify(jobs));
    renderJobs();
    renderDashboard();
    resetForm();
  });

  cancelEditBtn.addEventListener('click', resetForm);
  statusFilter.addEventListener('change', renderJobs);
  searchInput.addEventListener('input', renderJobs);

  window.deleteJob = function (id) {
    if (editJobId === id) resetForm();
    jobs = jobs.filter(job => job.id !== id);
    localStorage.setItem('jobs', JSON.stringify(jobs));
    renderJobs();
    renderDashboard();
  };

  window.editJob = function (id) {
    const job = jobs.find(job => job.id === id);
    if (!job) return;

    editJobId = id;
    document.getElementById('company').value = job.company;
    document.getElementById('role').value = job.role;
    document.getElementById('status').value = job.status;
    document.getElementById('date').value = job.date;

    formTitle.textContent = 'Edit Job Application';
    submitBtn.textContent = 'Update Job';
    cancelEditBtn.style.display = 'inline-block';
  };

  downloadCSV.addEventListener('click', () => {
    const filteredJobs = getFilteredJobs();
    if (filteredJobs.length === 0) {
      alert('No jobs to export!');
      return;
    }

    const csvRows = [
      ['Company', 'Role', 'Status', 'Date'],
      ...filteredJobs.map(job => [job.company, job.role, job.status, job.date])
    ];

    const csvContent = csvRows.map(row => row.map(value => `"${value}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'job_applications.csv';
    a.click();
    URL.revokeObjectURL(url);
  });

    if (darkModeToggle) {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme === 'enabled') {
      document.body.classList.add('dark-mode');
      darkModeToggle.checked = true;
    }

    darkModeToggle.addEventListener('change', () => {
      if (darkModeToggle.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'enabled');
      } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'disabled');
      }
    });
  }

  renderJobs();
  renderDashboard();
  resetForm();
});
