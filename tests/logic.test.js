"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const L = require("../src/logic.js");

test("BMI for 70 kg at 1.75 m is about 22.9", () => {
  assert.equal(L.round1(L.calculateBmi(70, 1.75)), 22.9);
});

test("unit conversions: lb to kg, cm/in to metres, feet+inches", () => {
  assert.ok(Math.abs(L.toKg(154, "lb") - 69.85) < 0.01);
  assert.equal(L.toMetres(175, "cm"), 1.75);
  assert.ok(Math.abs(L.feetInchesToMetres(5, 9) - 1.7526) < 0.001);
});

test("WHO category boundaries", () => {
  assert.equal(L.categoryFor(18.4).label, "Underweight");
  assert.equal(L.categoryFor(18.5).label, "Healthy weight");
  assert.equal(L.categoryFor(24.9).label, "Healthy weight");
  assert.equal(L.categoryFor(25).label, "Overweight");
  assert.equal(L.categoryFor(30).label, "Obese (class I)");
  assert.equal(L.categoryFor(41).label, "Obese (class III)");
});

test("healthy weight range for 1.75 m", () => {
  const r = L.healthyWeightRangeKg(1.75);
  assert.equal(L.round1(r.minKg), 56.7);
  assert.equal(L.round1(r.maxKg), 76.3);
});

test("kg to healthy range: gain, lose, and already inside", () => {
  assert.ok(L.kgToHealthyRange(50, 1.75) > 0);
  assert.ok(L.kgToHealthyRange(90, 1.75) < 0);
  assert.equal(L.kgToHealthyRange(70, 1.75), 0);
});

test("gauge percent clamps to 0-100", () => {
  assert.equal(L.gaugePercent(10), 0);
  assert.equal(L.gaugePercent(50), 100);
  assert.ok(L.gaugePercent(22) > 25 && L.gaugePercent(22) < 35);
});

test("invalid input throws instead of returning NaN", () => {
  assert.throws(() => L.calculateBmi(0, 1.75), RangeError);
  assert.throws(() => L.calculateBmi(70, 0), RangeError);
  assert.throws(() => L.calculateBmi(70, 175), RangeError); // cm passed as metres
  assert.throws(() => L.toKg(-5, "kg"), RangeError);
  assert.throws(() => L.toMetres(175, "ft"), RangeError);
});
