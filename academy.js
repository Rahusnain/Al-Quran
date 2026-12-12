
/* ==========================================
   AL-QURAN | LEARNING ACADEMY
   Urdu + English | Interactive Learning
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const academy = document.createElement("section");
  academy.id = "quran-academy";

  academy.innerHTML = `
    <div class="academy-container">

      <div class="academy-heading">
        <span class="academy-label">THE PATH TO KNOWLEDGE</span>
        <h2>Quran Learning Academy</h2>
        <p>قرآن سیکھنے کی ایک جامع درس گاہ</p>
        <div class="academy-line"></div>
      </div>

      <div class="academy-toolbar">
        <span id="academy-language-label">Learning in English</span>
        <button id="academy-language">اردو میں پڑھیں</button>
      </div>

      <div class="academy-welcome">
        <div class="academy-icon">۞</div>
        <h3 id="academy-welcome-title">
          Begin Your Quran Learning Journey
        </h3>
        <p id="academy-welcome-text">
          Learn Quranic Arabic, pronunciation, Tajweed and grammar
          step by step.
        </p>
      </div>

      <h3 class="academy-section-title" id="academy-modules-title">
        Explore Learning Modules
      </h3>

      <div class="academy-grid" id="academy-grid"></div>

      <div class="academy-quiz">
        <span class="academy-label">TEST YOUR KNOWLEDGE</span>
        <h3 id="academy-quiz-title">Quick Knowledge Quiz</h3>
        <p id="academy-question"></p>
        <div id="academy-answers"></div>
        <p id="academy-feedback" aria-live="polite"></p>
        <button id="academy-next" disabled>Next Question →</button>
      </div>

      <p class="academy-note" id="academy-note">
        Learning material is introductory. Tajweed pronunciation
        should also be practised with a qualified Quran teacher.
      </p>

    </div>
  `;

  const css = document.createElement("style");

  css.textContent = `
    #quran-academy {
      padding: 90px 20px;
      margin: 50px auto;
      color: #f1f5f2;
      font-family: inherit;
    }

    .academy-container {
      max-width: 1150px;
      margin: auto;
    }

    .academy-heading {
      text-align: center;
      margin-bottom: 35px;
    }

    .academy-label {
      color: #00dca5;
      font-size: 11px;
      letter-spacing: 3px;
      font-weight: 800;
    }

    .academy-heading h2 {
      font-size: clamp(30px, 5vw, 48px);
      margin: 14px 0;
      background: linear-gradient(90deg,#fff,#00dca5);
      background-clip: text;
      -webkit-background-clip: text;
      color: transparent;
    }

    .academy-heading p {
      color: #aebbb5;
    }

    .academy-line {
      height: 2px;
      width: 85px;
      margin: 25px auto;
      background: linear-gradient(90deg,transparent,#00dca5,transparent);
    }

    .academy-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
      flex-wrap: wrap;
      margin: 30px 0;
      color: #b6c8c0;
      font-size: 14px;
    }

    #academy-language,
    #academy-next {
      background: linear-gradient(120deg,#00a77c,#006b55);
      color: white;
      border: 0;
      padding: 12px 20px;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 700;
    }

    .academy-welcome {
      text-align: center;
      padding: 35px 20px;
      border: 1px solid rgba(0,220,165,.2);
      border-radius: 22px;
      background: linear-gradient(135deg,rgba(0,220,165,.09),rgba(255,255,255,.02));
      margin-bottom: 50px;
    }

    .academy-icon {
      font-size: 45px;
      color: #00dca5;
    }

    .academy-welcome h3 {
      font-size: 25px;
      margin: 15px 0;
    }

    .academy-welcome p {
      color: #aebbb5;
      line-height: 1.8;
    }

    .academy-section-title {
      font-size: 25px;
      margin-bottom: 25px;
    }

    .academy-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit,minmax(230px,1fr));
      gap: 18px;
    }

    .academy-card {
      padding: 23px;
      border-radius: 17px;
      border: 1px solid rgba(255,255,255,.09);
      background: rgba(255,255,255,.035);
      transition: .3s ease;
    }

    .academy-card:hover {
      transform: translateY(-5px);
      border-color: rgba(0,220,165,.45);
      box-shadow: 0 15px 35px rgba(0,220,165,.08);
    }

    .academy-card .number {
      color: #00dca5;
      font-size: 13px;
      font-weight: bold;
    }

    .academy-card h3 {
      font-size: 19px;
      margin: 12px 0;
    }

    .academy-card p {
      color: #aebbb5;
      font-size: 14px;
      line-height: 1.8;
    }

    .academy-card details {
      margin-top: 17px;
      border-top: 1px solid rgba(255,255,255,.1);
      padding-top: 13px;
    }

    .academy-card summary {
      cursor: pointer;
      color: #00dca5;
      font-weight: bold;
    }

    .academy-card details p {
      margin-top: 14px;
    }

    .academy-quiz {
      margin-top: 65px;
      padding: 30px;
      border-radius: 20px;
      background: rgba(0,220,165,.055);
      border: 1px solid rgba(0,220,165,.2);
    }

    .academy-quiz h3 {
      font-size: 25px;
    }

    #academy-question {
      line-height: 1.8;
      margin: 25px 0;
    }

    #academy-answers {
      display: grid;
      gap: 12px;
    }

    .academy-answer {
      text-align: left;
      padding: 14px;
      border-radius: 10px;
      color: white;
      background: rgba(255,255,255,.06);
      border: 1px solid rgba(255,255,255,.12);
      cursor: pointer;
    }

    .academy-answer:disabled {
      cursor: default;
      opacity: .8;
    }

    #academy-feedback {
      min-height: 25px;
      margin: 18px 0;
      font-weight: bold;
    }

    #academy-next:disabled {
      opacity: .4;
      cursor: not-allowed;
    }

    .academy-note {
      text-align: center;
      color: #879991;
      font-size: 13px;
      line-height: 1.8;
      margin-top: 35px;
    }

    @media(max-width:600px) {
      #quran-academy {
        padding: 55px 14px;
      }

      .academy-quiz {
        padding: 22px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      .academy-card {
        transition: none;
      }
    }
  `;

  document.head.appendChild(css);

  const main = document.querySelector("main");

  if (main) {
    main.after(academy);
  } else {
    document.body.appendChild(academy);
  }

  let language = "en";

  const modules = [
    {
      icon: "ا",
      title: ["Arabic Alphabet", "عربی حروفِ تہجی"],
      description: [
        "Discover Arabic letters and learn their basic forms.",
        "عربی حروف اور ان کی بنیادی شکلیں سیکھیں۔"
      ],
      lesson: [
        "Start by learning the 28 Arabic letters, their names and shapes. Practise recognising each letter.",
        "سب سے پہلے عربی کے 28 حروف، ان کے نام اور شکلیں سیکھیں۔ ہر حرف کو پہچاننے کی مشق کریں۔"
      ]
    },
    {
      icon: "َ",
      title: ["Harakat & Pronunciation", "حرکات اور تلفظ"],
      description: [
        "Learn Fatha, Kasra, Damma, Sukoon and Shaddah.",
        "زبر، زیر، پیش، سکون اور تشدید سیکھیں۔"
      ],
      lesson: [
        "Learn how vowel marks change the sound of Arabic letters. Listen to a qualified teacher and practise.",
        "حرکات کی مدد سے عربی حروف کی آوازیں سیکھیں۔ مستند استاد سے سن کر مشق کریں۔"
      ]
    },
    {
      icon: "۞",
      title: ["Tajweed", "تجوید"],
      description: [
        "Explore the rules of Quranic recitation.",
        "قرآن مجید کی درست تلاوت کے قواعد سیکھیں۔"
      ],
      lesson: [
        "Study Makharij, Sifaat, Madd, Noon Sakinah, Tanween and Meem Sakinah rules with a teacher.",
        "مخارج، صفات، مد، نون ساکن، تنوین اور میم ساکن کے قواعد استاد سے سیکھیں۔"
      ]
    },
    {
      icon: "م",
      title: ["Quranic Vocabulary", "قرآنی الفاظ"],
      description: [
        "Build your understanding of frequently used Quranic words.",
        "قرآن میں بار بار آنے والے الفاظ کے معنی سیکھیں۔"
      ],
      lesson: [
        "Study Arabic words in their Quranic context. A word may have different meanings depending on its usage.",
        "عربی الفاظ کو قرآنی سیاق و سباق میں سمجھیں۔ ایک لفظ کے معنی استعمال کے مطابق بدل سکتے ہیں۔"
      ]
    },
    {
      icon: "ن",
      title: ["Arabic Grammar", "عربی قواعد"],
      description: [
        "Understand nouns, verbs and sentence structure.",
        "اسم، فعل اور جملوں کی ساخت سمجھیں۔"
      ],
      lesson: [
        "Begin with Ism, Fi'l and Harf. Then study basic sentence structures and grammatical relationships.",
        "اسم، فعل اور حرف سے آغاز کریں۔ پھر جملوں کی بنیادی ساخت اور قواعد سیکھیں۔"
      ]
    },
    {
      icon: "ع",
      title: ["Makharij & Sifaat", "مخارج اور صفات"],
      description: [
        "Learn where Arabic letters originate and their characteristics.",
        "حروف کی ادائیگی کے مقامات اور خصوصیات سیکھیں۔"
      ],
      lesson: [
        "Study the articulation points and characteristics of Arabic letters. Practical listening and correction are essential.",
        "عربی حروف کے مخارج اور صفات کا مطالعہ کریں۔ سننا اور استاد سے اصلاح کروانا ضروری ہے۔"
      ]
    }
  ];

  const questions = [
    {
      q: ["How many Arabic letters are commonly taught in the Arabic alphabet?",
          "عربی حروفِ تہجی میں عام طور پر کتنے حروف سکھائے جاتے ہیں؟"],
      options: [["26","28","30"],["26","28","30"]],
      correct: 1
    },
    {
      q: ["What is Fatha?",
          "زبر کو کیا کہتے ہیں؟"],
      options: [["A short 'a' vowel","A short 'i' vowel","A short 'u' vowel"],
                ["مختصر 'اَ' کی آواز","مختصر 'اِ' کی آواز","مختصر 'اُ' کی آواز"]],
      correct: 0
    },
    {
      q: ["What does Tajweed concern?",
          "تجوید کا تعلق کس چیز سے ہے؟"],
      options: [["Correct Quranic recitation","Arabic handwriting","Translation only"],
                ["قرآن کی درست تلاوت","عربی خوش خطی","صرف ترجمہ"]],
      correct: 0
    }
  ];

  let questionIndex = 0;
  let answered = false;

  function renderModules() {
    document.getElementById("academy-grid").innerHTML =
      modules.map((module, index) => `
        <article class="academy-card">
          <div class="number">MODULE 0${index + 1}</div>
          <div style="font-size:32px;color:#00dca5;margin-top:12px">
            ${module.icon}
          </div>
          <h3>${module.title[language === "en" ? 0 : 1]}</h3>
          <p>${module.description[language === "en" ? 0 : 1]}</p>
          <details>
            <summary>${language === "en" ? "Explore lesson" : "سبق دیکھیں"}</summary>
            <p>${module.lesson[language === "en" ? 0 : 1]}</p>
          </details>
        </article>
      `).join("");
  }

  function renderQuestion() {
    const q = questions[questionIndex];
    const lang = language === "en" ? 0 : 1;

    answered = false;

    document.getElementById("academy-question").textContent = q.q[lang];

    document.getElementById("academy-answers").innerHTML =
      q.options[lang].map((option, index) => `
        <button class="academy-answer" data-answer="${index}">
          ${option}
        </button>
      `).join("");

    document.getElementById("academy-feedback").textContent = "";
    document.getElementById("academy-next").disabled = true;

    document.querySelectorAll(".academy-answer").forEach(button => {
      button.addEventListener("click", () => {
        if (answered) return;

        answered = true;

        const selected = Number(button.dataset.answer);
        const correct = selected === q.correct;

        document.getElementById("academy-feedback").textContent =
          correct
            ? (language === "en" ? "Correct! Well done." : "درست جواب! بہت خوب۔")
            : (language === "en" ? "Not quite. Try the next question." : "جواب درست نہیں۔ اگلے سوال کی کوشش کریں۔");

        document.querySelectorAll(".academy-answer").forEach(answer => {
          answer.disabled = true;
        });

        document.getElementById("academy-next").disabled = false;
      });
    });
  }

  function updateLanguage() {
    const urdu = language === "ur";

    document.getElementById("academy-language-label").textContent =
      urdu ? "اردو میں سیکھیں" : "Learning in English";

    document.getElementById("academy-language").textContent =
      urdu ? "Read in English" : "اردو میں پڑھیں";

    document.getElementById("academy-welcome-title").textContent =
      urdu ? "اپنے قرآنی علم کا سفر شروع کریں" : "Begin Your Quran Learning Journey";

    document.getElementById("academy-welcome-text").textContent =
      urdu
        ? "قرآنی عربی، تلفظ، تجوید اور قواعد مرحلہ وار سیکھیں۔"
        : "Learn Quranic Arabic, pronunciation, Tajweed and grammar step by step.";

    document.getElementById("academy-modules-title").textContent =
      urdu ? "سیکھنے کے مختلف شعبے" : "Explore Learning Modules";

    document.getElementById("academy-quiz-title").textContent =
      urdu ? "اپنے علم کا امتحان لیں" : "Quick Knowledge Quiz";

    document.getElementById("academy-next").textContent =
      urdu ? "اگلا سوال ←" : "Next Question →";

    document.getElementById("academy-note").textContent =
      urdu
        ? "یہ ابتدائی تعلیمی مواد ہے۔ تجوید کے صحیح تلفظ کی مشق مستند قرآن کے استاد سے بھی کریں۔"
        : "Learning material is introductory. Tajweed pronunciation should also be practised with a qualified Quran teacher.";

    renderModules();
    renderQuestion();
  }

  document.getElementById("academy-language").addEventListener("click", () => {
    language = language === "en" ? "ur" : "en";
    updateLanguage();
  });

  document.getElementById("academy-next").addEventListener("click", () => {
    questionIndex = (questionIndex + 1) % questions.length;
    renderQuestion();
  });

  updateLanguage();

  console.log("Quran Learning Academy loaded!");
});
