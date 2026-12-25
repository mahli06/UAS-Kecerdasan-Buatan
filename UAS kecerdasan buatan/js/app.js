(function () {
  "use strict";

  const HISTORY_KEY = "chilicare-diagnosis-history-v1";
  const symptomList = document.getElementById("symptomList");
  const form = document.getElementById("diagnosisForm");
  const alertBox = document.getElementById("diagnosisAlert");
  const resultSection = document.getElementById("resultSection");
  const resultContent = document.getElementById("resultContent");
  const historyList = document.getElementById("historyList");
  const clearHistoryButton = document.getElementById("clearHistoryButton");

  function formatDecimal(value, digits) {
    return Number(value).toFixed(digits).replace(".", ",");
  }

  function renderSymptoms() {
    symptomList.innerHTML = CHILICARE_DATA.symptoms.map((symptom) => {
      const options = CHILICARE_DATA.confidenceOptions.map((option) =>
        `<option value="${option.value}">${option.label}</option>`
      ).join("");
      return `<div class="col-12 col-md-6"><div class="symptom-card">
        <div class="symptom-copy"><span class="symptom-code">${symptom.id} · CF pakar ${formatDecimal(symptom.expert, 1)}</span><span class="symptom-label">${symptom.text}</span></div>
        <label class="visually-hidden" for="symptom-${symptom.id}">Tingkat keyakinan gejala ${symptom.id}</label>
        <select id="symptom-${symptom.id}" name="${symptom.id}" aria-label="Tingkat keyakinan: ${symptom.text}">${options}</select>
      </div></div>`;
    }).join("");
    updateSelectedSymptomCount();
  }

  function updateSelectedSymptomCount() {
    const count = CHILICARE_DATA.symptoms.filter((symptom) => {
      const input = form.elements[symptom.id];
      return input && Number(input.value) > 0;
    }).length;
    document.getElementById("selectedSymptomCount").textContent =
      `${count} gejala dipilih`;
  }

  function diseaseSymptoms(disease) {
    return disease.symptoms.map((id) => CHILICARE_DATA.symptoms.find((symptom) => symptom.id === id)).filter(Boolean);
  }

  function renderDiseases() {
    document.getElementById("diseaseCards").innerHTML = CHILICARE_DATA.diseases.map((disease) => {
      const symptoms = diseaseSymptoms(disease).map((symptom) => symptom.text).join("; ");
      const symptomCodes = disease.symptoms.map((id) => `<span class="disease-symptom-code">${id}</span>`).join("");
      return `<div class="col-md-6 col-xl-4"><article class="disease-card">
        <img src="${disease.image}" alt="${disease.imageAlt}" loading="lazy">
        <div class="disease-card-body"><div class="disease-top"><span class="disease-code">${disease.id}</span><span class="text-muted small">Basis pengetahuan</span></div>
          <h3>${disease.name}</h3>
          <p class="image-credit">Foto: <a href="${disease.creditUrl}" target="_blank" rel="noopener noreferrer">${disease.credit}</a></p>
          <div class="disease-symptom-codes" aria-label="Kode gejala terkait">${symptomCodes}</div>
          <details class="disease-details"><summary>Lihat detail penyakit</summary>
            <p class="disease-detail"><strong>Gejala terkait:</strong> ${symptoms}</p>
            <p class="disease-detail"><strong>Penyebab:</strong> Data penyebab belum tersedia dalam basis pengetahuan project dan perlu diverifikasi dari sumber pertanian tepercaya.</p>
            <p class="disease-detail"><strong>Penanganan:</strong> Rekomendasi spesifik belum tersedia dalam basis pengetahuan. Konsultasikan pemeriksaan tanaman kepada penyuluh atau ahli pertanian sebelum mengambil tindakan.</p>
          </details>
        </div></article></div>`;
    }).join("");
  }

  function readSelections() {
    const selected = {};
    CHILICARE_DATA.symptoms.forEach((symptom) => {
      selected[symptom.id] = Number(form.elements[symptom.id].value);
    });
    return selected;
  }

  function selectedSymptoms(selections) {
    return CHILICARE_DATA.symptoms
      .filter((symptom) => selections[symptom.id] > 0)
      .map((symptom) => ({ ...symptom, user: selections[symptom.id] }));
  }

  function showAlert(message, type) {
    alertBox.className = `alert diagnosis-alert alert-${type}`;
    alertBox.textContent = message;
    alertBox.classList.remove("d-none");
  }

  function hideAlert() {
    alertBox.classList.add("d-none");
    alertBox.textContent = "";
  }

  function renderCalculation(result) {
    const rows = result.evidence.map((item) => `<tr>
      <td><strong>${item.id}</strong> · ${item.text}</td>
      <td>${formatDecimal(item.expert, 2)}</td><td>${formatDecimal(item.user, 2)}</td>
      <td>${formatDecimal(item.expert, 2)} × ${formatDecimal(item.user, 2)} = <strong>${formatDecimal(item.evidence, 6)}</strong></td>
    </tr>`).join("");
    const steps = result.steps.length
      ? `<ol class="calculation-steps">${result.steps.map((step) => `<li>${formatDecimal(step.left, 6)} + ${formatDecimal(step.right, 6)} × (1 − ${formatDecimal(step.left, 6)}) = <strong>${formatDecimal(step.result, 6)}</strong></li>`).join("")}</ol>`
      : `<p class="calculation-steps">Satu gejala terkait: CF Gabungan sama dengan CF Evidence (${formatDecimal(result.confidence, 6)}).</p>`;
    return `<div class="result-block"><h3>Rincian CF Evidence · ${result.diseaseId}</h3><div class="calc-table-wrap"><table class="table calc-table"><thead><tr><th>Gejala</th><th>CF pakar</th><th>CF user</th><th>CF Evidence</th></tr></thead><tbody>${rows}</tbody></table></div><h4 class="mt-3 mb-2 fs-6 fw-bold">Tahapan CF Gabungan</h4>${steps}</div>`;
  }

  function renderResult(results, selections, storedDate) {
    const chosen = selectedSymptoms(selections);
    const top = results[0];
    const winner = CHILICARE_DATA.diseases.find((disease) => disease.id === top.diseaseId);
    const tags = chosen.map((symptom) => `<span class="selected-tag"><b>${symptom.id}</b>${symptom.text} · user ${formatDecimal(symptom.user, 1)}</span>`).join("");
    const alternatives = results.map((item, index) => {
      const disease = CHILICARE_DATA.diseases.find((entry) => entry.id === item.diseaseId);
      return `<details class="alt-result" ${index === 0 ? "open" : ""}><summary class="alt-result-head"><strong>${index === 0 ? "Kemungkinan tertinggi · " : `Alternatif ${index} · `}${disease.name}</strong><span>${formatDecimal(item.percentage, 2)}%</span></summary>${renderCalculation(item)}</details>`;
    }).join("");

    resultContent.innerHTML = `<div class="top-result">
      <div><span class="disease-code">${winner.id}</span><h3>${winner.name}</h3><p>Hasil tertinggi berdasarkan gejala yang Anda pilih. Nilai ini bukan kepastian diagnosis.</p></div>
      <div class="result-score"><strong>${formatDecimal(top.percentage, 2)}%</strong><span>tingkat keyakinan CF</span></div>
    </div>
    <div class="result-block"><h3>Gejala yang dipilih (${chosen.length})</h3><div class="selected-tags">${tags}</div></div>
    <div class="result-block"><h3>Informasi penyakit</h3><p class="result-warning"><strong>Penyebab:</strong> Belum dilengkapi dan perlu diverifikasi dari sumber tepercaya.<br><strong>Penanganan awal:</strong> Basis pengetahuan belum memuat rekomendasi terverifikasi. Konsultasikan hasil dan kondisi tanaman kepada penyuluh atau ahli pertanian sebelum mengambil tindakan.</p></div>
    <div class="result-block"><h3>Urutan kemungkinan penyakit &amp; transparansi perhitungan</h3>${alternatives}</div>
    <p class="result-warning mt-3 mb-0">Analisis ini menggunakan aturan dan bobot CF pakar yang disediakan sebagai data awal project. Hasil bersifat informatif dan tidak menggantikan pemeriksaan ahli.</p>`;
    resultSection.classList.remove("d-none");
    document.getElementById("resultTitle").textContent = "Hasil diagnosis";
    resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
    saveHistory({
      date: storedDate || new Date().toISOString(),
      symptoms: chosen,
      selections,
      diseaseId: top.diseaseId,
      percentage: top.percentage,
      results
    });
  }

  function readHistory() {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Riwayat diagnosis tidak dapat dibaca dari LocalStorage.", error);
      return [];
    }
  }

  function saveHistory(entry) {
    try {
      const history = readHistory();
      history.unshift(entry);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50)));
      renderHistory();
    } catch (error) {
      console.error("Riwayat diagnosis tidak dapat disimpan ke LocalStorage.", error);
      showAlert("Hasil diagnosis ditampilkan, tetapi riwayat tidak dapat disimpan di browser ini.", "warning");
    }
  }

  function renderHistory() {
    const history = readHistory();
    clearHistoryButton.classList.toggle("d-none", history.length === 0);
    if (history.length === 0) {
      historyList.innerHTML = `<div class="history-empty"><i class="bi bi-journal-medical"></i>Belum ada riwayat diagnosis di perangkat ini.</div>`;
      return;
    }
    historyList.innerHTML = history.map((entry, index) => {
      const disease = CHILICARE_DATA.diseases.find((item) => item.id === entry.diseaseId);
      const date = new Date(entry.date);
      const dateText = Number.isNaN(date.getTime()) ? "Tanggal tidak tersedia" : date.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
      const symptomText = Array.isArray(entry.symptoms) ? entry.symptoms.map((item) => item.id).join(", ") : "";
      const detailRows = Array.isArray(entry.results)
        ? entry.results.map((result) => `<tr><td>${result.diseaseId} · ${result.diseaseName || ""}</td><td>${formatDecimal(result.percentage, 2)}%</td></tr>`).join("")
        : "";
      return `<article class="history-item">
        <div><h3>${disease ? disease.name : "Diagnosis tidak ditemukan"}</h3><p>${dateText} · Gejala: ${symptomText || "Tidak tersedia"}</p>
          <details class="history-detail"><summary>Detail diagnosis</summary>
            ${detailRows ? `<div class="calc-table-wrap"><table class="table calc-table history-detail-table"><thead><tr><th>Penyakit</th><th>CF</th></tr></thead><tbody>${detailRows}</tbody></table></div>` : "<p>Rincian perhitungan lama tidak tersedia.</p>"}
          </details>
          <div class="history-actions">
            <button class="btn history-repeat" data-history-index="${index}" type="button">Diagnosis ulang <i class="bi bi-arrow-right ms-2"></i></button>
            <button class="btn history-delete" data-history-index="${index}" type="button"><i class="bi bi-trash3 me-1"></i>Hapus</button>
          </div>
        </div>
        <div class="history-score">${formatDecimal(entry.percentage, 2)}%<small>CF</small></div>
      </article>`;
    }).join("");
  }

  function repeatHistory(index) {
    const entry = readHistory()[index];
    if (!entry) return;
    form.reset();
    CHILICARE_DATA.symptoms.forEach((symptom) => {
      const input = form.elements[symptom.id];
      if (!input) return;
      if (entry.selections && Object.prototype.hasOwnProperty.call(entry.selections, symptom.id)) {
        input.value = String(entry.selections[symptom.id]);
      } else {
        const savedSymptom = Array.isArray(entry.symptoms)
          ? entry.symptoms.find((item) => item.id === symptom.id)
          : null;
        input.value = savedSymptom ? String(savedSymptom.user) : "0";
      }
    });
    updateSelectedSymptomCount();
    resultSection.classList.add("d-none");
    hideAlert();
    document.getElementById("diagnosis").scrollIntoView({ behavior: "smooth" });
  }

  function deleteHistory(index) {
    if (!window.confirm("Hapus satu riwayat diagnosis ini?")) return;
    const history = readHistory();
    history.splice(index, 1);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
      renderHistory();
    } catch (error) {
      console.error("Satu riwayat diagnosis tidak dapat dihapus dari LocalStorage.", error);
      showAlert("Riwayat tidak dapat dihapus dari browser ini.", "danger");
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    hideAlert();
    const selections = readSelections();
    const chosen = selectedSymptoms(selections);
    if (chosen.length === 0) {
      resultSection.classList.add("d-none");
      showAlert("Pilih setidaknya satu gejala dengan tingkat keyakinan lebih dari 0,0 untuk memproses diagnosis.", "warning");
      return;
    }

    const results = calculateAllDiseases(CHILICARE_DATA.diseases, selections, CHILICARE_DATA.symptoms);
    if (results.length === 0) {
      resultSection.classList.add("d-none");
      showAlert("Diagnosis tidak ditemukan. Tidak ada aturan penyakit yang cocok dengan gejala yang dipilih.", "info");
      return;
    }
    renderResult(results, selections);
  });

  document.getElementById("resetButton").addEventListener("click", () => {
    form.reset();
    updateSelectedSymptomCount();
    resultSection.classList.add("d-none");
    hideAlert();
  });

  document.getElementById("repeatButton").addEventListener("click", () => {
    resultSection.classList.add("d-none");
    hideAlert();
    document.getElementById("diagnosis").scrollIntoView({ behavior: "smooth" });
  });

  clearHistoryButton.addEventListener("click", () => {
    if (!window.confirm("Hapus semua riwayat diagnosis yang tersimpan di browser ini?")) return;
    try {
      localStorage.removeItem(HISTORY_KEY);
      renderHistory();
    } catch (error) {
      console.error("Riwayat diagnosis tidak dapat dihapus dari LocalStorage.", error);
      showAlert("Riwayat tidak dapat dihapus dari browser ini.", "danger");
    }
  });

  historyList.addEventListener("click", (event) => {
    const repeatButton = event.target.closest(".history-repeat");
    if (repeatButton) repeatHistory(Number(repeatButton.dataset.historyIndex));
    const deleteButton = event.target.closest(".history-delete");
    if (deleteButton) deleteHistory(Number(deleteButton.dataset.historyIndex));
  });

  symptomList.addEventListener("change", updateSelectedSymptomCount);

  const navToggle = document.querySelector(".navbar-toggler");
  const navMenu = document.getElementById("mainNav");
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navMenu.classList.toggle("show", !expanded);
  });
  navMenu.addEventListener("click", (event) => {
    if (event.target.closest(".nav-link, .btn")) {
      navMenu.classList.remove("show");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  renderSymptoms();
  renderDiseases();
  renderHistory();
  document.getElementById("currentYear").textContent = String(new Date().getFullYear());
}());
