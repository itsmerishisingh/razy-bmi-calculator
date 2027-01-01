"use strict";
(function () {
  var L = window.BmiLogic;
  var $ = function (id) { return document.getElementById(id); };
  var lastText = "";

  function fmt(n) { return L.round1(n).toFixed(1); }

  function render() {
    var err = $("error");
    try {
      var heightM = L.toMetres(parseFloat($("height").value), $("heightUnit").value);
      var weightKg = L.toKg(parseFloat($("weight").value), $("weightUnit").value);
      var bmi = L.calculateBmi(weightKg, heightM);
      var cat = L.categoryFor(bmi);
      var range = L.healthyWeightRangeKg(heightM);
      var delta = L.kgToHealthyRange(weightKg, heightM);

      $("bmiValue").textContent = fmt(bmi);
      var catEl = $("bmiCategory");
      catEl.textContent = cat.label;
      catEl.className = "cat " + cat.tone;
      $("marker").style.left = L.gaugePercent(bmi) + "%";
      $("healthyRange").textContent = fmt(range.minKg) + " – " + fmt(range.maxKg) + " kg";
      $("toHealthy").textContent = delta === 0 ? "Already inside ✓"
        : delta > 0 ? "Gain " + fmt(delta) + " kg" : "Lose " + fmt(-delta) + " kg";
      err.style.display = "none";
      lastText = "My BMI is " + fmt(bmi) + " (" + cat.label + "). Healthy weight range for my height: "
        + fmt(range.minKg) + "–" + fmt(range.maxKg) + " kg.";
      try { localStorage.setItem("razy-bmi", JSON.stringify({
        h: $("height").value, hu: $("heightUnit").value, w: $("weight").value, wu: $("weightUnit").value })); } catch (e) {}
    } catch (e) {
      err.textContent = e.message;
      err.style.display = "block";
    }
  }

  ["height", "heightUnit", "weight", "weightUnit"].forEach(function (id) {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });

  $("copyBtn").addEventListener("click", function () {
    if (!lastText) return;
    var btn = $("copyBtn");
    function done() { btn.textContent = "Copied ✓"; setTimeout(function () { btn.textContent = "Copy result"; }, 1600); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(lastText).then(done, done);
    else done();
  });

  $("resetBtn").addEventListener("click", function () {
    $("height").value = 170; $("heightUnit").value = "cm";
    $("weight").value = 65; $("weightUnit").value = "kg";
    render();
  });

  try {
    var saved = JSON.parse(localStorage.getItem("razy-bmi") || "null");
    if (saved) { $("height").value = saved.h; $("heightUnit").value = saved.hu; $("weight").value = saved.w; $("weightUnit").value = saved.wu; }
  } catch (e) {}
  render();
})();
