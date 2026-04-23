// script.js
// Simple DCEA Visualizer – interactive Chart.js implementation
// Author: Dr. Phyonyeinchan (2026)

// Sample DCEA data structure – per‑intervention, per‑outcome, stratified by age groups
const dceaData = {
  ablation: {
    qalys: {
      '20-39': 0.03,
      '40-59': 0.08,
      '60-79': 0.15,
      '80+': 0.20,
    },
    cost: {
      '20-39': 12000,
      '40-59': 11500,
      '60-79': 11000,
      '80+': 10500,
    },
  },
  medical: {
    qalys: {
      '20-39': 0.01,
      '40-59': 0.04,
      '60-79': 0.09,
      '80+': 0.12,
    },
    cost: {
      '20-39': 8000,
      '40-59': 7500,
      '60-79': 7000,
      '80+': 6500,
    },
  },
};

const ageLabels = ['20-39', '40-59', '60-79', '80+'];

let chartInstance = null;

function initChart() {
  const ctx = document.getElementById('dceaChart').getContext('2d');
  chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ageLabels,
      datasets: [],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' },
        tooltip: { mode: 'index', intersect: false },
        title: {
          display: true,
          text: 'Distributional Cost‑Effectiveness',
          font: { size: 18 },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { color: getComputedStyle(document.body).getPropertyValue('--text-primary') },
          grid: { color: 'rgba(255,255,255,0.05)' },
        },
        x: {
          ticks: { color: getComputedStyle(document.body).getPropertyValue('--text-primary') },
          grid: { display: false },
        },
      },
    },
  });
}

function updateChart() {
  const intervention = document.getElementById('interventionSelect').value;
  const outcome = document.getElementById('outcomeSelect').value;

  const dataSet = {
    label: `${intervention.charAt(0).toUpperCase() + intervention.slice(1)} – ${outcome.toUpperCase()}`,
    data: ageLabels.map((age) => dceaData[intervention][outcome][age]),
    backgroundColor: 'rgba(33,150,243,0.6)',
    borderColor: 'rgba(33,150,243,1)',
    borderWidth: 1,
  };

  // Remove previous datasets and add new one
  chartInstance.data.datasets = [dataSet];
  chartInstance.update();

  // Update the summary box
  const summaryEl = document.getElementById('summaryBox');
  const total = dataSet.data.reduce((a, b) => a + b, 0);
  const avg = (total / dataSet.data.length).toFixed(3);
  summaryEl.innerHTML = `<strong>Summary:</strong> For <em>${intervention}</em> the average ${outcome} across age groups is <strong>${avg}</strong> ${outcome === 'cost' ? '$' : ''}.`;
}

// Initialise UI listeners
function initControls() {
  document.getElementById('interventionSelect').addEventListener('change', updateChart);
  document.getElementById('outcomeSelect').addEventListener('change', updateChart);
}

// Entry point
window.addEventListener('DOMContentLoaded', () => {
  initChart();
  initControls();
  updateChart(); // render default view
});
