"use strict";
/* Pure BMI logic — works in the browser (window.BmiLogic) and Node (module.exports). */

function toKg(weight, unit) {
  if (!Number.isFinite(weight) || weight <= 0) throw new RangeError("Weight must be a positive number.");
  if (unit === "kg") return weight;
  if (unit === "lb") return weight * 0.45359237;
  throw new RangeError("Unknown weight unit: " + unit);
}

function toMetres(height, unit) {
  if (!Number.isFinite(height) || height <= 0) throw new RangeError("Height must be a positive number.");
  if (unit === "cm") return height / 100;
  if (unit === "m") return height;
  if (unit === "in") return height * 0.0254;
  throw new RangeError("Unknown height unit: " + unit);
}

function feetInchesToMetres(feet, inches) {
  if (!Number.isFinite(feet) || !Number.isFinite(inches) || feet < 0 || inches < 0 || feet + inches <= 0) {
    throw new RangeError("Height must be a positive number.");
  }
  return toMetres(feet * 12 + inches, "in");
}

function calculateBmi(weightKg, heightM) {
  if (!Number.isFinite(weightKg) || weightKg <= 0) throw new RangeError("Weight must be a positive number.");
  if (!Number.isFinite(heightM) || heightM <= 0) throw new RangeError("Height must be a positive number.");
  if (heightM < 0.5 || heightM > 2.72) throw new RangeError("Height looks unrealistic — check the unit.");
  if (weightKg < 2 || weightKg > 635) throw new RangeError("Weight looks unrealistic — check the unit.");
  return weightKg / (heightM * heightM);
}

/* WHO adult categories. */
function categoryFor(bmi) {
  if (!Number.isFinite(bmi) || bmi <= 0) throw new RangeError("BMI must be a positive number.");
  if (bmi < 18.5) return { label: "Underweight", tone: "low" };
  if (bmi < 25) return { label: "Healthy weight", tone: "good" };
  if (bmi < 30) return { label: "Overweight", tone: "warn" };
  if (bmi < 35) return { label: "Obese (class I)", tone: "high" };
  if (bmi < 40) return { label: "Obese (class II)", tone: "high" };
  return { label: "Obese (class III)", tone: "high" };
}

/* Weight range that keeps BMI inside 18.5–24.9 for a given height. */
function healthyWeightRangeKg(heightM) {
  if (!Number.isFinite(heightM) || heightM <= 0) throw new RangeError("Height must be a positive number.");
  const h2 = heightM * heightM;
  return { minKg: 18.5 * h2, maxKg: 24.9 * h2 };
}

/* Kilograms to gain (+) or lose (−) to reach the nearest edge of the healthy range. 0 if already inside. */
function kgToHealthyRange(weightKg, heightM) {
  const { minKg, maxKg } = healthyWeightRangeKg(heightM);
  if (weightKg < minKg) return minKg - weightKg;
  if (weightKg > maxKg) return maxKg - weightKg;
  return 0;
}

/* Position 0–100 on a gauge spanning BMI 14–40. */
function gaugePercent(bmi) {
  const pct = ((bmi - 14) / (40 - 14)) * 100;
  return Math.min(100, Math.max(0, pct));
}

function round1(n) { return Math.round(n * 10) / 10; }

const api = { toKg, toMetres, feetInchesToMetres, calculateBmi, categoryFor, healthyWeightRangeKg, kgToHealthyRange, gaugePercent, round1 };
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof window !== "undefined") window.BmiLogic = api;
