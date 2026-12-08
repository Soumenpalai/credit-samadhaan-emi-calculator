
"use strict";

// Credit Samadhaan EMI Calculator

// Input fields
const fields = {
  amount: {
    input: document.getElementById("amount"),
    range: document.getElementById("amountRange"),
    min: 10000,
    max: 10000000,
    step: 10000
  },

  rate: {
    input: document.getElementById("rate"),
    range: document.getElementById("rateRange"),
    min: 0,
    max: 36,
    step: 0.1
  },

  tenure: {
    input: document.getElementById("tenure"),
    range: document.getElementById("tenureRange"),
    min: 1,
    max: 360,
    step: 1
  }
};

// Indian currency formatting
function formatMoney(value) {
  return "₹" + Math.round(value).toLocaleString("en-IN");
}

// Keep values within allowed limits
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

// Calculate EMI
function calculateEMI(changedField = null) {

  // Validate and synchronize inputs
  Object.entries(fields).forEach(([key, field]) => {

    let value = Number(field.input.value);

    if (!Number.isFinite(value) || field.input.value.trim() === "") {
      value = field.min;
    }

    value = clamp(value, field.min, field.max);

    if (key === "tenure") {
      value = Math.round(value);
    }

    // Update number input
    field.input.value = value;

    // Update range slider
    field.range.value = value;

  });

  // Get loan details
  const principal = Number(fields.amount.input.value);
  const annualRate = Number(fields.rate.input.value);
  const months = Number(fields.tenure.input.value);

  // Monthly interest rate
  const monthlyRate = annualRate / 1200;

  let emi;

  // Zero interest calculation
  if (monthlyRate === 0) {

    emi = principal / months;

  } else {

    const factor = Math.pow(1 + monthlyRate, months);

    emi =
      principal *
      monthlyRate *
      factor /
      (factor - 1);

  }

  // Repayment calculation
  const totalPayment = emi * months;

  const totalInterest = Math.max(
    0,
    totalPayment - principal
  );

  // Percentage calculation
  const principalPercent =
    principal / totalPayment * 100;

  const interestPercent =
    totalInterest / totalPayment * 100;

  // Display EMI
  document.getElementById("emi").textContent =
    formatMoney(emi);

  // Display principal
  document.getElementById("principal").textContent =
    formatMoney(principal);

  // Display interest
  document.getElementById("interest").textContent =
    formatMoney(totalInterest);

  // Display total repayment
  document.getElementById("total").textContent =
    formatMoney(totalPayment);

  // Update breakdown bars
  document.getElementById("principalBar").style.width =
    principalPercent + "%";

  document.getElementById("interestBar").style.width =
    interestPercent + "%";

  // Update percentage labels
  document.getElementById("principalPct").textContent =
    principalPercent.toFixed(1) + "%";

  document.getElementById("interestPct").textContent =
    interestPercent.toFixed(1) + "%";

}

// Connect inputs and sliders
Object.entries(fields).forEach(([key, field]) => {

  // Number input changes
  field.input.addEventListener("input", () => {

    calculateEMI(key);

  });

  // Range slider changes
  field.range.addEventListener("input", () => {

    field.input.value = field.range.value;

    calculateEMI(key);

  });

});

// Initial calculation
calculateEMI();
