/* =========================================================
   YÜKSEL'S GARAGE — KART OLUŞTURMA & AŞAĞI AÇILIR AÇIKLAMA
   Saf JavaScript (Vanilla JS) — harici kütüphane içermez.
   ========================================================= */

(function () {
  "use strict";

  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const carGrid = document.getElementById("carGrid");

  /* ---------- Tema (Koyu / Açık) ---------- */
  try {
    const saved = localStorage.getItem("yg_theme");
    if (saved === "light" || saved === "dark") {
      htmlEl.setAttribute("data-theme", saved);
    }
  } catch (e) {
    // localStorage kapalıysa varsayılan koyu temada kal
  }

  themeToggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    try {
      localStorage.setItem("yg_theme", next);
    } catch (e) {
      // yoksay
    }
  });

  /* ---------- Araç Kartlarını Oluştur ---------- */
  carGrid.innerHTML = CARS.map((car) => {
    const panelId = `panel-${car.id}`;
    return `
      <article class="car-card" data-car-id="${car.id}">
        <button
          type="button"
          class="car-trigger"
          aria-expanded="false"
          aria-controls="${panelId}"
        >
          <div class="car-media">
            <img
              src="${car.image}"
              alt="${car.name}"
              loading="lazy"
              style="object-position: ${car.imagePos || "center center"};"
            />
            <div class="card-badges">
              <span class="badge">${car.category}</span>
              <span class="badge badge-year">${car.years}</span>
            </div>
          </div>

          <div class="car-summary">
            <div class="car-title-row">
              <span class="accent-bar" aria-hidden="true"></span>
              <h3>${car.name}</h3>
            </div>
            <p class="car-engine">${car.engine} &bull; ${car.drivetrain}</p>

            <div class="car-specs">
              <div>
                <span class="val">${car.power}</span>
                <span class="key">Güç</span>
              </div>
              <div>
                <span class="val">${car.torque}</span>
                <span class="key">Tork</span>
              </div>
              <div>
                <span class="val">${car.zeroToHundred}</span>
                <span class="key">0–100</span>
              </div>
            </div>

            <div class="expand-hint">
              <span class="hint-text">Karakter &amp; Açıklama</span>
              <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6"></path>
              </svg>
            </div>
          </div>
        </button>

        <div class="car-panel" id="${panelId}" aria-hidden="true">
          <div class="car-panel-inner">
            <div class="car-panel-content">
              <div class="panel-divider"></div>
              <span class="character-tag">${car.character}</span>
              <p class="car-desc">${car.description}</p>

              <div class="extra-specs">
                <div class="extra-spec">
                  <span>Azami Hız</span>
                  <strong>${car.topSpeed}</strong>
                </div>
                <div class="extra-spec">
                  <span>Şanzıman</span>
                  <strong>${car.transmission}</strong>
                </div>
                <div class="extra-spec">
                  <span>Besleme</span>
                  <strong>${car.aspiration}</strong>
                </div>
                <div class="extra-spec">
                  <span>Ağırlık</span>
                  <strong>${car.weight}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  /* ---------- Tıklanınca Aşağı Doğru Aç / Kapat ---------- */
  carGrid.addEventListener("click", (event) => {
    const trigger = event.target.closest(".car-trigger");
    if (!trigger) return;

    const card = trigger.closest(".car-card");
    const panel = card.querySelector(".car-panel");
    const hintText = trigger.querySelector(".hint-text");
    const isOpen = card.classList.toggle("is-open");

    trigger.setAttribute("aria-expanded", String(isOpen));
    panel.setAttribute("aria-hidden", String(!isOpen));
    hintText.textContent = isOpen ? "Açıklamayı Kapat" : "Karakter & Açıklama";
  });
})();
