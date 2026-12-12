
/* =========================================
   AL-QURAN — 114 SURAH ENCYCLOPEDIA
   Urdu + English information panels
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const cards = document.querySelectorAll(".card");

  if (!cards.length) {
    console.error("Surah cards were not found.");
    return;
  }

  let language = "en";

  // Information will be added Surah by Surah.
  const surahData = {
    "001": {
      name: "Al-Fatihah",
      sections: [
        {
          en: "Why this name?",
          ur: "وجہ تسمیہ",
          textEn: "It is called Al-Fatihah (The Opening) because it opens the Quran.",
          textUr: "اسے الفاتحہ (آغاز کرنے والی) کہا جاتا ہے کیونکہ یہ قرآن مجید کی ابتدا میں ہے۔"
        },
        {
          en: "Name-giving word and Ayah",
          ur: "نام والا لفظ اور آیت",
          textEn: "The name Al-Fatihah is derived from the Arabic root F-T-H. The title is not stated as a proper name within a particular verse.",
          textUr: "الفاتحہ کا نام عربی مادہ ف ت ح سے ہے۔ یہ نام کسی مخصوص آیت میں بطور عنوان موجود نہیں۔"
        },
        {
          en: "Central theme",
          ur: "مرکزی موضوع",
          textEn: "Praise of Allah, His mercy, worship, and asking Him for guidance to the straight path.",
          textUr: "اللہ کی حمد، اس کی رحمت، عبادت اور سیدھے راستے کی ہدایت طلب کرنا۔"
        },
        {
          en: "Summary",
          ur: "خلاصہ",
          textEn: "The Surah teaches believers to praise Allah, acknowledge His authority, worship Him alone, and seek His guidance.",
          textUr: "یہ سورت اللہ کی حمد، اس کی حاکمیت کے اعتراف، صرف اسی کی عبادت اور اس سے ہدایت مانگنے کی تعلیم دیتی ہے۔"
        }
      ]
    }
  };

  // Create the information window.
  const modal = document.createElement("div");
  modal.id = "surah-info-modal";

  modal.innerHTML = `
    <div class="surah-info-window" role="dialog"
         aria-modal="true" aria-labelledby="surah-info-title">

      <div class="surah-info-top">
        <div>
          <span class="surah-info-label">QURAN ENCYCLOPEDIA</span>
          <h2 id="surah-info-title">Surah Information</h2>
        </div>
        <button class="surah-info-close" aria-label="Close">×</button>
      </div>

      <div class="surah-info-controls">
        <button id="surah-info-language">اردو میں پڑھیں</button>
      </div>

      <div id="surah-info-content"></div>

      <div class="surah-info-footer">
        AL-QURAN · KNOWLEDGE & UNDERSTANDING
      </div>
    </div>
  `;

  const style = document.createElement("style");

  style.textContent = `
    .surah-info-button {
      display: block;
      width: 100%;
      margin-top: 13px;
      padding: 12px 15px;
      border: 1px solid rgba(0,210,160,.35);
      border-radius: 10px;
      color: #00dca5;
      background: rgba(0,210,160,.07);
      font-weight: 700;
      cursor: pointer;
      transition: .25s ease;
    }

    .surah-info-button:hover {
      background: rgba(0,210,160,.16);
      border-color: #00dca5;
    }

    #surah-info-modal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 999999;
      background: rgba(0,0,0,.82);
      backdrop-filter: blur(12px);
      padding: 20px;
      overflow-y: auto;
      align-items: center;
      justify-content: center;
    }

    #surah-info-modal.active {
      display: flex;
    }

    .surah-info-window {
      width: 100%;
      max-width: 760px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 28px;
      border-radius: 20px;
      color: #f1f5f2;
      background: #101a17;
      border: 1px solid rgba(0,220,165,.25);
      box-shadow: 0 25px 90px rgba(0,0,0,.6);
    }

    .surah-info-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 15px;
    }

    .surah-info-label {
      color: #00dca5;
      font-size: 10px;
      letter-spacing: 2px;
      font-weight: 800;
    }

    .surah-info-top h2 {
      margin: 10px 0;
      font-size: 26px;
    }

    .surah-info-close {
      border: 0;
      color: white;
      background: rgba(255,255,255,.08);
      border-radius: 9px;
      font-size: 27px;
      width: 40px;
      height: 40px;
      cursor: pointer;
    }

    .surah-info-controls {
      display: flex;
      justify-content: flex-end;
      margin: 18px 0;
    }

    #surah-info-language {
      padding: 10px 16px;
      border: 0;
      border-radius: 9px;
      background: #087c60;
      color: white;
      cursor: pointer;
      font-weight: 700;
    }

    .surah-info-section {
      padding: 19px;
      margin: 13px 0;
      border: 1px solid rgba(255,255,255,.09);
      border-radius: 13px;
      background: rgba(255,255,255,.035);
    }

    .surah-info-section h3 {
      margin: 0 0 12px;
      color: #00dca5;
      font-size: 17px;
    }

    .surah-info-section p {
      margin: 0;
      line-height: 1.9;
      color: #d0dbd5;
      white-space: pre-wrap;
    }

    .surah-info-footer {
      text-align: center;
      color: #71877e;
      font-size: 10px;
      letter-spacing: 2px;
      margin-top: 25px;
    }

    @media(max-width:600px) {
      .surah-info-window {
        padding: 19px;
      }

      #surah-info-modal {
        padding: 10px;
      }
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(modal);

  const content = modal.querySelector("#surah-info-content");
  const title = modal.querySelector("#surah-info-title");

  function showInformation(number, name) {
    const data = surahData[number];

    title.textContent = name;

    content.innerHTML = "";

    if (!data) {
      const message = document.createElement("p");
      message.textContent = language === "en"
        ? "Detailed information for this Surah is being prepared. It will be added with verified references."
        : "اس سورت کی تفصیلی معلومات مستند حوالوں کے ساتھ تیار کی جا رہی ہیں۔";

      message.style.lineHeight = "2";
      content.appendChild(message);
    } else {
      data.sections.forEach(section => {
        const box = document.createElement("article");
        box.className = "surah-info-section";

        const heading = document.createElement("h3");
        heading.textContent =
          language === "en" ? section.en : section.ur;

        const paragraph = document.createElement("p");
        paragraph.textContent =
          language === "en" ? section.textEn : section.textUr;

        box.append(heading, paragraph);
        content.appendChild(box);
      });
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  // Add a button to every Surah card.
  cards.forEach((card, index) => {
    const number = String(index + 1).padStart(3, "0");

    const heading = card.querySelector("h2, h3, h4");
    const name = heading
      ? heading.textContent.trim()
      : "Surah " + number;

    const button = document.createElement("button");
    button.className = "surah-info-button";
    button.textContent =
      language === "en"
        ? "Learn About This Surah →"
        : "اس سورت کے بارے میں جانیں ←";

    button.addEventListener("click", () => {
      showInformation(number, name);
    });

    card.appendChild(button);
  });

  // Urdu / English switch.
  document.getElementById("surah-info-language")
    .addEventListener("click", () => {

      language = language === "en" ? "ur" : "en";

      document.getElementById("surah-info-language")
        .textContent =
          language === "en" ? "اردو میں پڑھیں" : "Read in English";

      cards.forEach((card, index) => {
        const button = card.querySelector(".surah-info-button");

        if (button) {
          button.textContent =
            language === "en"
              ? "Learn About This Surah →"
              : "اس سورت کے بارے میں جانیں ←";
        }
      });

      const currentTitle = title.textContent;
      const currentNumber = modal.dataset.number;

      if (currentNumber) {
        showInformation(currentNumber, currentTitle);
      }
    });

  // Close the information window.
  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  modal.querySelector(".surah-info-close")
    .addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  // Remember which Surah is currently open.
  const originalShow = showInformation;

  // Store the current Surah number whenever a card is clicked.
  cards.forEach((card, index) => {
    const button = card.querySelector(".surah-info-button");
    button.addEventListener("click", () => {
      modal.dataset.number = String(index + 1).padStart(3, "0");
    });
  });

  console.log("Surah Encyclopedia system loaded:", cards.length, "cards");
});
