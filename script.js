const API_BASE_URL =
  "https://fedskillstest.coalitiontechnologies.workers.dev";

  
const username = "coalition";
const password = "skills-test";

const auth = btoa(`${username}:${password}`);

const patientList = document.querySelector(".patient-list");
const diagnosisList = document.querySelector(".diagnosis-list");
const labResultsList = document.querySelector(".lab-results-list");

const birthDateElement = document.getElementById("birth-date");
const genderElement = document.getElementById("gender");
const contactInfoElement = document.getElementById("contact-info");
const emergencyContactElement =
  document.getElementById("emergency-contact");
const insuranceElement = document.getElementById("insurance");

async function fetchPatientData() {
  try {
    const response = await fetch(API_BASE_URL, {
      method: "GET",
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch patient data");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.log("API Error:", error);
  }
}

function getJessicaTaylor(data) {
  return data.find(
    (patient) => patient.name === "Jessica Taylor"
  );
}

function renderPatientProfile(patient) {
  if (!patient) return;

  const profileImage = document.querySelector(
    ".profile-image img"
  );

  profileImage.src = patient.profile_picture;
  profileImage.alt = patient.name;

  document.querySelector(
    ".profile-section h2"
  ).textContent = patient.name;

  birthDateElement.textContent = formatDate(
    patient.date_of_birth
  );

  genderElement.textContent = patient.gender;

  contactInfoElement.textContent =
    patient.phone_number;

  emergencyContactElement.textContent =
    patient.emergency_contact;

  insuranceElement.textContent =
    patient.insurance_type;
}

function renderPatientList(patient) {
  patientList.innerHTML = "";

  const patientItem = document.createElement("div");

  patientItem.classList.add(
    "patient-item",
    "active"
  );

  patientItem.innerHTML = `
        <img src="${patient.profile_picture}" alt="${patient.name}">
        
        <div class="patient-details">
            <div class="patient-name">${patient.name}</div>

            <div class="patient-age">
                ${patient.gender}, ${patient.age}
            </div>
        </div>

        <img 
            src="img/more_horiz_FILL0_wght300_GRAD0_opsz24.svg" 
            alt="more"
        >
    `;

  patientList.appendChild(patientItem);
}

function renderDiagnosisList(diagnosisData) {
  diagnosisList.innerHTML = "";

  diagnosisData.forEach((item) => {
    const diagnosisItem =
      document.createElement("div");

    diagnosisItem.classList.add(
      "diagnosis-item"
    );

    diagnosisItem.innerHTML = `
            <div>${item.name}</div>
            <div>${item.description}</div>
            <div>${item.status}</div>
        `;

    diagnosisList.appendChild(
      diagnosisItem
    );
  });
}

function renderLabResults(labResults) {
  labResultsList.innerHTML = "";

  labResults.forEach((result) => {
    const labItem =
      document.createElement("div");

    labItem.classList.add(
      "appointment-item"
    );

    labItem.innerHTML = `
            <div class="appointment-date">
                ${result}
            </div>

            <img 
                src="img/download_FILL0_wght300_GRAD0_opsz24 (1).svg" 
                alt="Download"
            >
        `;

    labResultsList.appendChild(labItem);
  });
}

function renderVitalSigns(history) {
  if (!history || !history.length) return;

  const latestDiagnosis = history[0];

  const respiratoryRate =
    latestDiagnosis.respiratory_rate;

  const temperature =
    latestDiagnosis.temperature;

  const heartRate =
    latestDiagnosis.heart_rate;

  const vitalCards =
    document.querySelectorAll(".vital-card");

  vitalCards[0].querySelector(
    ".vital-value"
  ).textContent =
    respiratoryRate.value + " bpm";

  vitalCards[0].querySelector(
    ".vital-status"
  ).textContent =
    respiratoryRate.levels;

  vitalCards[1].querySelector(
    ".vital-value"
  ).textContent =
    temperature.value + "°F";

  vitalCards[1].querySelector(
    ".vital-status"
  ).textContent =
    temperature.levels;

  vitalCards[2].querySelector(
    ".vital-value"
  ).textContent =
    heartRate.value + " bpm";

  vitalCards[2].querySelector(
    ".vital-status"
  ).textContent =
    heartRate.levels;
}

function updateBloodPressureDetails(history) {
  if (!history || !history.length) return;

  const latestDiagnosis = history[0];

  const systolic =
    latestDiagnosis.blood_pressure.systolic;

  const diastolic =
    latestDiagnosis.blood_pressure.diastolic;

  const legendValues =
    document.querySelectorAll(".legend-value");

  const legendStatuses =
    document.querySelectorAll(
      ".legend-status span"
    );

  legendValues[0].textContent =
    systolic.value;

  legendStatuses[0].textContent =
    systolic.levels;

  legendValues[1].textContent =
    diastolic.value;

  legendStatuses[1].textContent =
    diastolic.levels;
}

function createBloodPressureChart(history) {
  const ctx = document
    .getElementById("bloodPressureChart")
    .getContext("2d");

  const labels = history.map((item) => {
    return `${item.month.substring(
      0,
      3
    )} ${item.year}`;
  });

  const systolicData = history.map((item) => {
    return item.blood_pressure.systolic.value;
  });

  const diastolicData = history.map((item) => {
    return item.blood_pressure.diastolic.value;
  });

  new Chart(ctx, {
    type: "line",

    data: {
      labels: labels,

      datasets: [
        {
          label: "Systolic",
          data: systolicData,
          borderColor: "#E66FD2",
          backgroundColor:
            "rgba(230,111,210,0.1)",
          tension: 0.4,
          fill: true,
        },

        {
          label: "Diastolic",
          data: diastolicData,
          borderColor: "#8C6FE6",
          backgroundColor:
            "rgba(140,111,230,0.1)",
          tension: 0.4,
          fill: true,
        },
      ],
    },

    options: {
      responsive: true,

      plugins: {
        legend: {
          display: false,
        },
      },

      scales: {
        y: {
          min: 60,
          max: 180,
        },
      },
    },
  });
}

function formatDate(dateString) {
  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  return new Date(dateString).toLocaleDateString(
    "en-US",
    options
  );
}

async function init() {
  const data = await fetchPatientData();

  if (!data || !data.length) {
    console.log("No patient data found");
    return;
  }

  const jessicaTaylor =
    getJessicaTaylor(data);

  if (!jessicaTaylor) {
    console.log(
      "Jessica Taylor not found"
    );
    return;
  }

  renderPatientList(jessicaTaylor);

  renderPatientProfile(
    jessicaTaylor
  );

  renderDiagnosisList(
    jessicaTaylor.diagnostic_list
  );

  renderLabResults(
    jessicaTaylor.lab_results
  );

  renderVitalSigns(
    jessicaTaylor.diagnosis_history
  );

  updateBloodPressureDetails(
    jessicaTaylor.diagnosis_history
  );

  createBloodPressureChart(
    jessicaTaylor.diagnosis_history
  );

  console.log(jessicaTaylor);
}

document.addEventListener(
  "DOMContentLoaded",
  init
);