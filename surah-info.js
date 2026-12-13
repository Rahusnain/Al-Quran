/* =========================================================
   AL-QURAN — 114 SURAH ENCYCLOPEDIA (BILINGUAL: EN / UR)
   All 114 Surahs Complete (001: 38-Point Bilingual Entry + 002–114: 12-Point Encyclopedia Entries)
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  if (!cards.length) {
    console.error("Surah cards were not found.");
    return;
  }

  let language = "en";
  let currentNumber = "";
  let currentName = "";

  const surahData = {
    "001": {
      sections: [
        {
          en: "1. Arabic Name",
          ur: "1. عربی نام",
          textEn: "سُورَةُ الْفَاتِحَة (Al-Fātiḥah) — also famously known in authentic Sunnah as Umm al-Qur'ān (أُمُّ الْقُرْآن), Umm al-Kitāb (أُمُّ الْكِتَاب), and As-Sab' al-Mathānī (السَّبْعُ الْمَثَانِي).",
          textUr: "سُورَةُ الْفَاتِحَة — مستند احادیث میں اسے اُمُّ القرآن، اُمُّ الکتاب اور السَّبعُ المثانی بھی کہا گیا ہے۔"
        },
        {
          en: "2. Urdu Name",
          ur: "2. اردو نام",
          textEn: "سورۃ الفاتحہ (Surah Al-Fatihah) — commonly called 'Fatihah-tul-Kitab' or 'Surah Al-Hamd' in Urdu Islamic literature.",
          textUr: "سورۃ الفاتحہ — اردو دینی ادب میں اسے 'فاتحۃ الکتاب' اور 'سورۃ الحمد' کے نام سے بھی جانا جاتا ہے۔"
        },
        {
          en: "3. English Name",
          ur: "3. انگریزی نام",
          textEn: "The Opening (also translated as The Opener or The Opening of the Book).",
          textUr: "The Opening (آغاز کرنے والی / کتاب کا افتتاح)۔"
        },
        {
          en: "4. Transliteration",
          ur: "4. تلفظ (Transliteration)",
          textEn: "Surah Al-Fatihah (Sūrat al-Fātiḥah).",
          textUr: "سورۃ الفاتحہ (Surah Al-Fatihah)۔"
        },
        {
          en: "5. Meaning of the Name",
          ur: "5. نام کا معنی",
          textEn: "Derived from the Arabic root F-T-Ḥ (ف-ت-ح), meaning 'to open'. 'Al-Fatihah' means 'The Opening'—that which opens the Noble Quran and every unit (rak'ah) of Salah.",
          textUr: "عربی مادہ 'ف ت ح' سے مشتق ہے جس کے معنی 'کھولنا' ہیں۔ 'الفاتحہ' کا معنی ہے 'کھولنے والی' یا 'آغاز کرنے والی'۔"
        },
        {
          en: "6. Reason for Naming (Wajh Tasmiya)",
          ur: "6. وجہ تسمیہ",
          textEn: "It is named Al-Fatihah (The Opening) because the written compilation (Mushaf) of the Quran begins with it, recitation in Salah opens with it, and it was the first complete Surah revealed to the Prophet Muhammad ﷺ.",
          textUr: "اسے الفاتحہ اس لیے کہا جاتا ہے کیونکہ مصحفِ قرآن کی ابتدا اسی سورت سے ہوتی ہے، نماز میں تلاوت کا آغاز اسی سے ہوتا ہے، اور یہ مکمل صورت میں نازل ہونے والی پہلی سورت ہے۔"
        },
        {
          en: "7. Does the Exact Surah Name Appear in the Quran?",
          ur: "7. کیا سورت کا عین نام قرآن میں موجود ہے؟",
          textEn: "The exact title 'Al-Fatihah' does not appear as a proper name inside a Quranic verse. However, its Qur'anic title 'As-Sab' al-Mathānī' (The Seven Oft-Repeated Verses) is explicitly mentioned in Surah Al-Hijr (15:87).",
          textUr: "لفظ 'الفاتحہ' بطورِ نام قرآن کی کسی آیت میں موجود نہیں، البتہ اس کا قرآنی لقب 'السبع المثانی' (بار بار دہرائی جانے والی سات آیات) سورۃ الحجر (15:87) میں صراحت سے آیا ہے۔"
        },
        {
          en: "8. Exact Ayah References Where the Relevant Title/Root Occurs",
          ur: "8. متعلقہ لقب اور مادہ کے قرآنی حوالے",
          textEn: "Title 'As-Sab' al-Mathānī': Surah Al-Hijr (15:87). Words from the root F-T-Ḥ (ف ت ح) meaning opening/victory occur in verses such as Surah Al-An'am (6:44), Surah Al-A'raf (7:96), Surah Al-Fath (48:1), and Surah An-Nasr (110:1).",
          textUr: "لقب 'السبع المثانی': سورۃ الحجر (15:87)۔ مادہ 'ف ت ح' کے الفاظ (کھولنا/فتح) سورۃ الانعام (6:44)، سورۃ الاعراف (7:96)، سورۃ الفتح (48:1) اور سورۃ النصر (110:1) میں آئے ہیں۔"
        },
        {
          en: "9. Full Arabic Text (Surah Al-Fatihah 1:1–7)",
          ur: "9. مکمل عربی متن (سورۃ الفاتحہ 1:1–7)",
          textEn: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾\nالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾\nالرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾\nمَالِكِ يَوْمِ الدِّينِ ﴿٤﴾\nإِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾\nصِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾",
          textUr: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾\nالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾\nالرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾\nمَالِكِ يَوْمِ الدِّينِ ﴿٤﴾\nإِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾\nصِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾"
        },
        {
          en: "10. Urdu Translation",
          ur: "10. اردو ترجمہ",
          textEn: "1. شروع اللہ کے نام سے جو بڑا مہربان، نہایت رحم والا ہے۔\n2. سب تعریفیں اللہ ہی کے لیے ہیں جو تمام جہانوں کا رب ہے۔\n3. بڑا مہربان، نہایت رحم والا ہے۔\n4. بدلے کے دن (قیامت) کا مالک ہے۔\n5. ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔\n6. ہمیں سیدھا راستہ دکھا۔\n7. ان لوگوں کا راستہ جن پر تو نے انعام فرمایا، نہ ان کا جن پر غضب کیا گیا اور نہ گمراہوں کا۔",
          textUr: "1. شروع اللہ کے نام سے جو بڑا مہربان، نہایت رحم والا ہے۔\n2. سب تعریفیں اللہ ہی کے لیے ہیں جو تمام جہانوں کا رب ہے۔\n3. بڑا مہربان، نہایت رحم والا ہے۔\n4. بدلے کے دن (قیامت) کا مالک ہے۔\n5. ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔\n6. ہمیں سیدھا راستہ دکھا۔\n7. ان لوگوں کا راستہ جن پر تو نے انعام فرمایا، نہ ان کا جن پر غضب کیا گیا اور نہ گمراہوں کا۔"
        },
        {
          en: "11. English Translation (Sahih International)",
          ur: "11. انگریزی ترجمہ (صحیح انٹرنیشنل)",
          textEn: "1. In the name of Allah, the Entirely Merciful, the Especially Merciful.\n2. [All] praise is [due] to Allah, Lord of the worlds –\n3. The Entirely Merciful, the Especially Merciful,\n4. Sovereign of the Day of Recompense.\n5. It is You we worship and You we ask for help.\n6. Guide us to the straight path –\n7. The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.",
          textUr: "1. In the name of Allah, the Entirely Merciful, the Especially Merciful.\n2. [All] praise is [due] to Allah, Lord of the worlds –\n3. The Entirely Merciful, the Especially Merciful,\n4. Sovereign of the Day of Recompense.\n5. It is You we worship and You we ask for help.\n6. Guide us to the straight path –\n7. The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray."
        },
        {
          en: "12. Surah Number",
          ur: "12. سورت نمبر",
          textEn: "Surah 1 (the very first Surah in the Mushaf).",
          textUr: "سورت نمبر 1 (مصحفِ قرآن کی پہلی سورت)۔"
        },
        {
          en: "13. Number of Ayahs",
          ur: "13. آیات کی تعداد",
          textEn: "7 Ayahs by scholarly consensus (25–29 words depending on whether Bismillah is counted as Ayah 1; Kufi/Hafs counts Bismillah as Ayah 1, while Madani/Makki counts divide Ayah 7 into two to keep the total at 7).",
          textUr: "متفقہ طور پر 7 آیات (کوفی/حفص شمار میں بسم اللہ پہلی آیت ہے، جبکہ مدنی و مکی شمار میں آخری آیت کو دو حصوں میں شمار کر کے کل تعداد 7 ہی رکھی جاتی ہے)۔"
        },
        {
          en: "14. Number of Ruku",
          ur: "14. رکوع کی تعداد",
          textEn: "1 Ruku.",
          textUr: "1 رکوع۔"
        },
        {
          en: "15. Juz / Para",
          ur: "15. جز / پارہ",
          textEn: "Juz 1 (Para 1 — Alif Lam Meem).",
          textUr: "پہلا پارہ (الم)۔"
        },
        {
          en: "16. Makki or Madani Classification",
          ur: "16. مکی یا مدنی حیثیت",
          textEn: "Makki (revealed in Makkah before the Hijrah), according to Ibn Abbas (may Allah be pleased with him) and the majority of scholars. A minor scholarly view holds it was revealed twice (once in Makkah and once in Madinah) to honor its status, though the dominant view is Makki.",
          textUr: "جمہور مفسرین اور حضرت ابن عباس رضی اللہ عنہما کے نزدیک یہ مکی سورت ہے۔ بعض روایات میں دو مرتبہ (مکہ اور مدینہ میں) نزول کا ذکر ملتا ہے، تاہم راجح قول مکی ہونے کا ہے۔"
        },
        {
          en: "17. Order of Revelation (with Scholarly Qualification)",
          ur: "17. ترتیبِ نزول (علمی وضاحت کے ساتھ)",
          textEn: "Often listed as the 5th revelation in classical chronological lists (after initial verses of Al-Alaq, Al-Qalam, Al-Muzzammil, and Al-Muddaththir), and it was the very first Surah revealed in complete form all at once. Note: Classical chronological lists reflect historical reports from scholars like Jabir ibn Zayd and Al-Suyuti rather than a direct statement from the Prophet ﷺ.",
          textUr: "تاریخی ترتیبِ نزول میں اسے عموماً 5ویں وحی شمار کیا جاتا ہے (سورۃ العلق، القلم، المزمل اور المدثر کی ابتدائی آیات کے بعد)، اور یہ مکمل صورت میں نازل ہونے والی پہلی سورت ہے۔ علمی نوٹ: ترتیبِ نزول کی یہ فہرستیں جابر بن زید اور علامہ سیوطی رحمہما اللہ جیسے علما کی تاریخی روایات پر مبنی ہیں۔"
        },
        {
          en: "18. Historical Background",
          ur: "18. تاریخی پس منظر",
          textEn: "Revealed in the earliest Makkan period when the Prophet Muhammad ﷺ had just begun calling people to Tawhid (Oneness of Allah) and when Salah (daily prayer) was established as the core act of worship.",
          textUr: "یہ مکہ مکرمہ کے ابتدائی دور میں نازل ہوئی جب نبی اکرم ﷺ نے توحید کی دعوت کا آغاز فرمایا تھا اور نماز کو ایمان کی بنیادی عبادت کے طور پر مقرر کیا گیا۔"
        },
        {
          en: "19. Revelation Period",
          ur: "19. زمانہ نزول",
          textEn: "Early Makkan period (approximately years 1–3 of Prophethood, before the migration to Madinah).",
          textUr: "ابتدائی مکی دور (ہجرتِ مدینہ سے قبل، تقریباً نبوت کے ابتدائی تین سالوں میں)۔"
        },
        {
          en: "20. Asbab al-Nuzul (Reasons for Revelation)",
          ur: "20. اسبابِ نزول",
          textEn: "There is no specific incident-based Sabab al-Nuzul reported in authentic books for Surah Al-Fatihah; rather, it was revealed as the foundational prayer and opening summary of the Quranic message.",
          textUr: "مستند کتبِ حدیث میں سورۃ الفاتحہ کے لیے کوئی مخصوص واقعہ بطور سببِ نزول ثابت نہیں، بلکہ یہ قرآن کے بنیادی خلاصے اور نماز کی لازمی دعا کے طور پر نازل ہوئی۔"
        },
        {
          en: "21. Authentic Narrations Related to Its Revelation & Status",
          ur: "21. نزول اور شان سے متعلق مستند روایات",
          textEn: "1) Ibn Abbas reported that an angel descended from a gate in heaven never opened before and gave the Prophet ﷺ glad tidings of two lights: Surah Al-Fatihah and the last verses of Surah Al-Baqarah (Sahih Muslim 806).\n2) Abu Hurairah narrated the Hadith Qudsi where Allah says: 'I have divided the prayer (Al-Fatihah) between Myself and My servant into two halves...' (Sahih Muslim 395).",
          textUr: "1) حضرت ابن عباس رضی اللہ عنہما سے روایت ہے کہ آسمان کا ایک دروازہ پہلی بار کھلا اور فرشتے نے نبی ﷺ کو دو نوروں کی خوشخبری دی: سورۃ الفاتحہ اور سورۃ البقرہ کی آخری آیات (صحیح مسلم 806)۔\n2) حضرت ابوہریرہ رضی اللہ عنہ کی حدیثِ قدسی میں ہے کہ اللہ فرماتا ہے: 'میں نے نماز (فاتحہ) کو اپنے اور اپنے بندے کے درمیان دو حصوں میں تقسیم کیا ہے...' (صحیح مسلم 395)۔"
        },
        {
          en: "22. Central Theme",
          ur: "22. مرکزی مضمون",
          textEn: "A direct dialogue between the servant and Allah: recognizing Allah's Lordship, Mercy, and Sovereignty; pledging exclusive worship and reliance; and earnestly praying for guidance to the Straight Path.",
          textUr: "بندے اور اللہ کے درمیان براہِ راست مناجات: اللہ کی ربوبیت، رحمت اور حاکمیت کا اعتراف، خالص عبادت و استعانت کا عہد، اور صراطِ مستقیم کی دعا۔"
        },
        {
          en: "23. Detailed Explanation of the Surah",
          ur: "23. سورت کی مفصل تشریح",
          textEn: "Al-Fatihah summarizes the entire Quran in seven verses. Verses 1–4 establish Tawhid al-Rububiyyah (Allah as Creator and Sustainer), Tawhid al-Asma was-Sifat (His Mercy: Ar-Rahman, Ar-Rahim), and belief in the Day of Judgment. Verse 5 establishes Tawhid al-Uluhiyyah (worshipping and seeking help from Allah alone). Verses 6–7 express the believer's ultimate need: steady guidance upon the path of the prophets and righteous, avoiding both knowing disobedience and ignorant misguidance.",
          textUr: "سورۃ الفاتحہ سات آیات میں پورے قرآن کا خلاصہ پیش کرتی ہے۔ ابتدائی آیات میں اللہ کی ربوبیت، اس کی عام و خاص رحمت (الرحمٰن الرحیم) اور آخرت کے حساب پر ایمان کا بیان ہے۔ پانچویں آیت توحیدِ عبادت اور توکل کا اعلان ہے۔ آخری دو آیات میں صراطِ مستقیم—انبیا و صالحین کے راستے—کی دعا اور گمراہی و غضب سے پناہ مانگنے کی تعلیم ہے۔"
        },
        {
          en: "24. Topic-by-Topic Summary",
          ur: "24. موضوعاتی خلاصہ",
          textEn: "• Ayah 1: Beginning with Allah's blessed name and mercy.\n• Ayahs 2–4: Praise of Allah, His universal Lordship, Mercy, and Ownership of Judgment Day.\n• Ayah 5: The covenant of exclusive worship and seeking divine help.\n• Ayahs 6–7: Supplication for the Straight Path and protection from deviation.",
          textUr: "• آیت 1: اللہ کے بابرکت نام اور رحمت سے آغاز۔\n• آیات 2–4: اللہ کی حمد، ربوبیت، رحمت اور یومِ جزا کی بادشاہت کا بیان۔\n• آیت 5: خالص عبادت اور صرف اللہ سے مدد مانگنے کا عہد۔\n• آیات 6–7: سیدھے راستے کی دعا اور گمراہی سے بچاؤ کی التجا۔"
        },
        {
          en: "25. Important Ayahs with Arabic & Translations",
          ur: "25. اہم آیات (عربی اور ترجمہ)",
          textEn: "Core turning-point Ayah (1:5):\nإِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ\nEnglish: 'It is You we worship and You we ask for help.'\nUrdu: 'ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔'\n\nCore supplication (1:6):\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ\nEnglish: 'Guide us to the straight path.'\nUrdu: 'ہمیں سیدھا راستہ دکھا۔'",
          textUr: "مرکزی آیتِ عہد (1:5):\nإِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ\nاردو: 'ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔'\nانگریزی: 'It is You we worship and You we ask for help.'\n\nمرکزی دعا (1:6):\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ\nاردو: 'ہمیں سیدھا راستہ دکھا۔'"
        },
        {
          en: "26. Tafsir & Classical Explanations",
          ur: "26. تفسیر اور اہم نکات",
          textEn: "Classical commentators explain:\n• Al-Hamd (الحمد) combines praise with love and reverence, belonging uniquely to Allah.\n• Ar-Rahman (الرحمٰن) denotes Allah's vast mercy encompassing all creation, while Ar-Rahim (الرحيم) highlights His special, enduring mercy for believers.\n• Placing 'Iyyāka' ('You alone') before the verbs 'na'budu' and 'nasta'īn' creates exclusivity in Arabic grammar—meaning we worship none besides You.",
          textUr: "مفسرینِ کرام بیان فرماتے ہیں:\n• 'الحمد' میں محبت اور تعظیم کے ساتھ تعریف شامل ہے جو صرف اللہ کے لائق ہے۔\n• 'الرحمٰن' تمام مخلوقات پر عام رحمت اور 'الرحیم' ایمان والوں پر خاص رحمت کو ظاہر کرتا ہے۔\n• عربی قواعد کے مطابق 'إِيَّاكَ' کو فعل سے پہلے لانے کا مطلب حصر (تخصیص) ہے یعنی صرف تیری ہی عبادت اور صرف تجھ ہی سے مدد۔"
        },
        {
          en: "27. Prophets & Historical Personalities Mentioned",
          ur: "27. انبیا اور تاریخی شخصیات کا ذکر",
          textEn: "No prophet or individual is named directly in Surah Al-Fatihah. However, 'those upon whom You have bestowed favor' (1:7) is explained by Surah An-Nisa (4:69) as the prophets, the truthful, the martyrs, and the righteous.",
          textUr: "اس سورت میں کسی نبی یا شخصیت کا نام صراحتاً نہیں آیا، البتہ 'أَنْعَمْتَ عَلَيْهِمْ' (انعام یافتہ لوگ) کی تفسیر سورۃ النساء (4:69) میں انبیا، صدیقین، شہدا اور صالحین سے کی گئی ہے۔"
        },
        {
          en: "28. Historical Events & Nations",
          ur: "28. تاریخی واقعات اور اقوام",
          textEn: "No specific historical event is narrated. In Ayah 7, classical Tafsir (Ibn Kathir, Al-Tabari) notes that 'those who earned anger' refers generally to people who knew the truth yet rejected it out of arrogance, and 'those astray' refers to those who lost the path due to ignorance or distortion—serving as a universal warning for all nations.",
          textUr: "اس سورت میں کسی مخصوص تاریخی واقعے کا بیان نہیں۔ آیت 7 میں 'مغضوب علیہم' سے مراد وہ لوگ ہیں جنہوں نے حق جان کر تکبر سے رد کیا اور 'ضالین' سے مراد وہ ہیں جو جہالت یا تحریف کے باعث بھٹک گئے—یہ تمام امتوں کے لیے عبرت ہے۔"
        },
        {
          en: "29. Geographic Locations",
          ur: "29. جغرافیائی مقامات",
          textEn: "No geographic location is named in the text; it addresses 'Al-Ālamīn' (all worlds and all creation). Its revelation took place in Makkah.",
          textUr: "متن میں کسی جغرافیائی مقام کا نام نہیں آیا بلکہ تمام جہانوں (العالمین) کا ذکر ہے۔ اس کا نزول مکہ مکرمہ میں ہوا۔"
        },
        {
          en: "30. Authentic Virtues of the Surah",
          ur: "30. سورت کے مستند فضائل",
          textEn: "• Called the Greatest Surah in the Quran (Sahih al-Bukhari 4474, 5006).\n• Essential for every prayer: 'There is no prayer for one who does not recite the Opening of the Book' (Sahih al-Bukhari 756, Sahih Muslim 394).\n• Recognized as a valid Ruqyah (spiritual cure) by the Prophet ﷺ (Sahih al-Bukhari 2276, 5736).\n• Allah responds directly to each verse recited in prayer (Sahih Muslim 395).",
          textUr: "• اسے قرآن کی سب سے عظیم سورت قرار دیا گیا ہے (صحیح بخاری 4474، 5006)۔\n• نماز کی صحت اس پر موقوف ہے: 'جو شخص سورۃ الفاتحہ نہ پڑھے اس کی نماز نہیں ہوتی' (صحیح بخاری 756، صحیح مسلم 394)۔\n• نبی ﷺ نے اسے رقیہ (دم اور شفا) کے طور پر برقرار رکھا (صحیح بخاری 2276، 5736)۔\n• اللہ تعالیٰ نماز میں ہر آیت پر بندے کو جواب عطا فرماتا ہے (صحیح مسلم 395)۔"
        },
        {
          en: "31. Sahih & Hasan Hadith References",
          ur: "31. صحیح اور حسن احادیث کے حوالے",
          textEn: "• Sahih al-Bukhari 756 & Sahih Muslim 394: Necessity of Al-Fatihah in Salah.\n• Sahih al-Bukhari 4474 & 5006: 'Greatest Surah in the Quran' / As-Sab' al-Mathani.\n• Sahih al-Bukhari 2276 & 5736: Abu Sa'id al-Khudri performing Ruqyah with Al-Fatihah.\n• Sahih Muslim 395: Hadith Qudsi — 'I have divided the prayer between Myself and My servant.'\n• Sahih Muslim 806: Glad tidings of two lights (Al-Fatihah and end of Al-Baqarah).\n• Sunan Abi Dawud 1457 (graded Sahih): Naming it Umm al-Quran and Umm al-Kitab.",
          textUr: "• صحیح بخاری 756 و صحیح مسلم 394: نماز میں فاتحہ کی فرضیت۔\n• صحیح بخاری 4474 و 5006: قرآن کی سب سے عظیم سورت اور السبع المثانی۔\n• صحیح بخاری 2276 و 5736: سورۃ الفاتحہ سے دم (رقیہ) کا جواز۔\n• صحیح مسلم 395: حدیثِ قدسی (نماز کی بندے اور رب کے درمیان تقسیم)۔\n• صحیح مسلم 806: دو نوروں کی بشارت۔\n• سنن ابی داؤد 1457 (صحیح): اُمُّ القرآن اور اُمُّ الکتاب کا لقب۔"
        },
        {
          en: "32. Weak or Unverified Narrations (Scholarly Caution)",
          ur: "32. ضعیف یا غیر مستند روایات (علمی احتیاط)",
          textEn: "• Narrations claiming Al-Fatihah equals a fixed number of full Quran recitations (such as 2/3 of the Quran) or promises specific unverified worldly rewards for reciting it a set number of times at specific hours are graded weak (Da'if) or unestablished by Hadith scholars.\n• Always rely on the authentic virtues established in Sahih al-Bukhari and Sahih Muslim rather than unverified viral claims.",
          textUr: "• ایسی روایات جن میں سورۃ الفاتحہ کو دو تہائی قرآن کے برابر قرار دیا گیا ہو یا مخصوص اوقات میں متعین تعداد میں پڑھنے کے غیر ثابت شدہ دنیوی فوائد بیان کیے جائیں، محدثین کے نزدیک ضعیف یا غیر مستند ہیں۔\n• فضائل کے لیے صرف صحیح بخاری و صحیح مسلم کی مستند روایات پر اعتماد کریں۔"
        },
        {
          en: "33. Important Arabic Vocabulary & Root Words",
          ur: "33. اہم عربی الفاظ اور مادے",
          textEn: "• ح م د (Ḥ-M-D): Praise joined with love and gratitude (Al-Ḥamd).\n• ر ب ب (R-B-B): Creator, Owner, Sustainer, and Nurturer (Rabb).\n• ر ح م (R-Ḥ-M): Mercy and compassion (Ar-Raḥmān, Ar-Raḥīm).\n• م ل ك (M-L-K): Sovereignty and ownership (Mālik / Malik).\n• ع ب د (ʿ-B-D): Humble worship and servitude (Naʿbudu).\n• ع و ن (ʿ-W-N): Seeking aid and support (Nastaʿīn).\n• هـ د ي (H-D-Y): Guidance and showing the way (Ihdinā).",
          textUr: "• ح م د: محبت و تعظیم کے ساتھ تعریف (الحمد)۔\n• ر ب ب: پالنے والا، مالک اور مربی (رب)۔\n• ر ح م: رحمت و شفقت (الرحمٰن، الرحیم)۔\n• م ل ك: بادشاہت اور اختیار (مالک)۔\n• ع ب د: عاجزی اور بندگی (نعبد)۔\n• ع و ن: مدد مانگنا (نستعین)۔\n• هـ د ي: رہنمائی فرمانا (اھدنا)۔"
        },
        {
          en: "34. Practical Lessons",
          ur: "34. عملی اسباق",
          textEn: "1. Begin every good deed with Bismillah and awareness of Allah's mercy.\n2. Cultivate gratitude before making requests—praise Allah first, then ask.\n3. Recite Al-Fatihah slowly and thoughtfully in Salah, pausing at each verse knowing Allah responds.\n4. Ask Allah daily for steadfast guidance, not just once.",
          textUr: "1. ہر نیک کام کا آغاز بسم اللہ اور اللہ کی رحمت کے استحضار سے کریں۔\n2. مانگنے سے پہلے اللہ کی حمد و ثنا کی عادت اپنائیں۔\n3. نماز میں سورۃ الفاتحہ ٹھہر ٹھہر کر اور معنی سمجھ کر پڑھیں کیونکہ اللہ ہر آیت کا جواب دیتا ہے۔\n4. ہدایت صرف ایک بار نہیں بلکہ روزانہ بار بار مانگنے کی چیز ہے۔"
        },
        {
          en: "35. Spiritual & Social Guidance",
          ur: "35. روحانی اور سماجی رہنمائی",
          textEn: "Notice the plural pronouns: 'We worship' (Na'budu), 'We seek help' (Nasta'īn), 'Guide us' (Ihdinā). Even when praying alone, a believer prays as part of a global Ummah, building humility, unity, and concern for others' guidance.",
          textUr: "سورت میں جمع کے صیغے ('نَعْبُدُ'، 'نَسْتَعِينُ'، 'اهْدِنَا') استعمال ہوئے ہیں، جو سکھاتے ہیں کہ مومن تنہا نماز میں بھی پوری امت کے لیے ہدایت مانگتا ہے—اس سے عاجزی، اخوت اور اجتماعی خیرخواہی پیدا ہوتی ہے۔"
        },
        {
          en: "36. Connections with Other Surahs",
          ur: "36. دیگر سورتوں سے ربط",
          textEn: "• Surah Al-Fatihah ends with the prayer: 'Guide us to the straight path' (1:6), and Surah Al-Baqarah immediately answers: 'This is the Book about which there is no doubt, a guidance for the God-conscious' (2:2).\n• Surah An-Nisa (4:69) explains who 'those favored by Allah' (1:7) are.\n• Surah Al-Hijr (15:87) refers directly to Al-Fatihah as As-Sab' al-Mathānī.",
          textUr: "• سورۃ الفاتحہ کی آخری دعا 'ہمیں سیدھا راستہ دکھا' (1:6) ہے اور سورۃ البقرہ کے آغاز ہی میں اس کا جواب آتا ہے: 'یہ وہ کتاب ہے جس میں کوئی شک نہیں، متقیوں کے لیے ہدایت ہے' (2:2)۔\n• سورۃ النساء (4:69) 'انعام یافتہ لوگوں' کی وضاحت کرتی ہے۔\n• سورۃ الحجر (15:87) اسے 'السبع المثانی' کہتی ہے۔"
        },
        {
          en: "37. Scholarly Differences & Research Notes",
          ur: "37. علمی اختلافات اور تحقیقی نکات",
          textEn: "• Bismillah Status: Scholars agree Bismillah is Quranic (e.g., 27:30), but differ on whether it is Ayah 1 of Al-Fatihah (Shafi'i / Kufi count) or an opening divider (Hanafi / Maliki / Madani count).\n• Aloud vs. Silent Bismillah in Salah: Hanafi and Hanbali scholars recite it silently in loud prayers; Shafi'i scholars recite it aloud—both have classical scholarly backing.\n• Reciting behind the Imam: Scholars differ on whether the follower recites Al-Fatihah silently behind an Imam during loud prayers (Shafi'i: obligatory; Hanafi: Imam's recitation suffices; Maliki/Hanbali: silent prayers only).",
          textUr: "• بسم اللہ کی حیثیت: اس بات پر اتفاق ہے کہ بسم اللہ قرآن کا حصہ ہے (جیسے 27:30)، البتہ آیا یہ الفاتحہ کی پہلی آیت ہے (شافعی/کوفی شمار) یا سورت کے آغاز کی مستقل آیت (حنفی/مالکی/مدنی شمار)—اس میں فقہی اختلاف ہے۔\n• جہری نماز میں بسم اللہ: حنفی و حنبلی فقہا آہستہ پڑھتے ہیں جبکہ شافعی فقہا بلند آواز سے؛ دونوں کے پاس علمی دلائل موجود ہیں۔\n• مقتدی کی قراءت: امام کے پیچھے فاتحہ پڑھنے میں بھی فقہا کے معروف مسلکی دلائل اور آراء موجود ہیں۔"
        },
        {
          en: "38. References to Reliable Tafsir Books",
          ur: "38. مستند کتبِ تفسیر کے حوالے",
          textEn: "• Tafsir al-Tabari (Jami' al-Bayan) — Imam Muhammad ibn Jarir al-Tabari (Vol. 1).\n• Tafsir Ibn Kathir (Tafsir al-Qur'an al-'Azim) — Imam Isma'il ibn Kathir (Vol. 1).\n• Tafsir al-Qurtubi (Al-Jami' li-Ahkam al-Qur'an) — Imam Muhammad ibn Ahmad al-Qurtubi (Vol. 1).\n• Ma'ariful Quran — Mufti Muhammad Shafi Usmani (Vol. 1).",
          textUr: "• تفسیر الطبری (جامع البیان) — امام محمد بن جریر الطبری رحمہ اللہ (جلد 1)۔\n• تفسیر ابن کثیر (تفسیر القرآن العظیم) — امام اسماعیل بن کثیر رحمہ اللہ (جلد 1)۔\n• تفسیر القرطبی (الجامع لاحکام القرآن) — امام محمد بن احمد القرطبی رحمہ اللہ (جلد 1)۔\n• معارف القرآن — مفتی محمد شفیع عثمانی رحمہ اللہ (جلد 1)۔"
        }
      ]
    },
    "002": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: البقرہ، اردو: گائے، انگریزی: Al-Baqarah (The Cow)۔",
          "textEn": "Arabic: Al-Baqarah, Urdu: The Cow (Gaye), English: Al-Baqarah (The Cow)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس میں بنی اسرائیل کو گائے ذبح کرنے کا حکم دیے جانے کا واقعہ بیان ہوا ہے، اسی نسبت سے اس کا نام \"البقرہ\" رکھا گیا۔",
          "textEn": "It narrates the incident in which the Children of Israel (Bani Israel) were commanded to slaughter a cow; for this reason, it was named \"Al-Baqarah\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِ إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تَذْبَحُوا بَقَرَةً (اور جب موسیٰ نے اپنی قوم سے کہا کہ بے شک اللہ تمہیں حکم دیتا ہے کہ ایک گائے ذبح کرو) — سورة البقرہ، آیت 67۔",
          "textEn": "وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِ إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تَذْبَحُوا بَقَرَةً (\"And when Musa said to his people: Indeed, Allah commands you to slaughter a cow\") — Surah Al-Baqarah, Verse 67."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "286 آیات۔",
          "textEn": "286 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "40 رکوع۔",
          "textEn": "40 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "ہجرتِ مدینہ کے بعد سنہ 1 ہجری سے لے کر 10 ہجری تک مختلف اوقات میں نازل ہوئی (سود کی ممانعت والی آیات آخری دور کی ہیں)۔",
          "textEn": "Revealed at various times after the migration to Madinah from 1 AH to 10 AH (the verses prohibiting usury/riba belong to the final period)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مدینہ منورہ میں اسلامی ریاست کے قیام کے بعد مسلمانوں کو عقائد، عبادات، معاشرت، معیشت اور جہاد کے جامع احکامات دینے اور یہود و منافقین کے اعتراضات کا جواب دینے کے لیے نازل ہوئی۔",
          "textEn": "Revealed after the establishment of the Islamic state in Madinah Munawwarah to give Muslims comprehensive injunctions regarding beliefs, worship, social life, economy, and Jihad, and to respond to the objections of the Jews and the hypocrites."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "ہدایتِ انسانی، ایمانیات، شریعتِ اسلامی کے بنیادی احکام اور امتِ مسلمہ کی ذمہ داریاں۔",
          "textEn": "Human guidance, articles of faith, fundamental injunctions of Islamic Shariah, and the responsibilities of the Muslim Ummah."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "سورت کے آغاز میں متقین، کافروں اور منافقین کی صفات بیان ہوئیں، پھر قصۂ آدم و ابلیس، بنی اسرائیل کی تاریخ و سرکشی، تحویلِ قبلہ، اور روزہ، حج، نکاح، طلاق، سود اور جہاد جیسے تفصیلی شرعی احکام بیان کیے گئے ہیں۔",
          "textEn": "At the beginning of the Surah, the qualities of the righteous (Muttaqin), disbelievers, and hypocrites are described; then the story of Adam and Iblis, the history and rebellion of Bani Israel, the change of the Qiblah, and detailed Shariah rulings such as fasting, Hajj, marriage, divorce, usury (riba), and Jihad are presented."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مکہ (بیت اللہ)، صفا و مروہ، عرفات، مشعر الحرام (مزدلفہ)، مصر (بنی اسرائیل کا خروج)، بابل (ہاروت و ماروت کا واقعہ) اور فلسطین (طالوت و جالوت کی جنگ) کا ذکر ہے۔",
          "textEn": "It mentions Makkah (Baytullah), Safa and Marwah, Arafat, Mash'ar al-Haram (Muzdalifah), Egypt (the exodus of Bani Israel), Babylon (the incident of Harut and Marut), and Palestine (the battle of Talut and Jalut)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"اپنے گھروں کو قبرستان نہ بناؤ، بے شک شیطان اس گھر سے بھاگ جاتا ہے جس میں سورۃ البقرہ پڑھی جاتی ہے۔\" [صحیح مسلم: 780] نیز فرمایا: \"سورۃ البقرہ پڑھا کرو، کیونکہ اسے حاصل کرنا باعثِ برکت اور اسے چھوڑ دینا باعثِ حسرت ہے، اور جادوگر اس کی طاقت نہیں رکھتے۔\" [صحیح مسلم: 804]",
          "textEn": "Narrated by Abu Hurairah (may Allah be pleased with him) that the Messenger of Allah ﷺ said: \"Do not make your houses into graveyards; indeed, Satan flees from the house in which Surah Al-Baqarah is recited.\" [Sahih Muslim: 780] He ﷺ also said: \"Recite Surah Al-Baqarah, for taking hold of it is a blessing and leaving it is a cause of regret, and the magicians cannot withstand it.\" [Sahih Muslim: 804]"
        }
      ]
    },
    "003": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: آل عمران، اردو: عمران کا خاندان، انگریزی: Ali 'Imran (Family of Imran)۔",
          "textEn": "Arabic: Ali 'Imran, Urdu: Family of Imran (Imran ka Khandan), English: Ali 'Imran (Family of Imran)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں حضرت مریم علیہا السلام کے والد حضرت عمران اور ان کے خاندان کے فضائل اور واقعات تفصیل سے بیان ہوئے ہیں، اس لیے اسے \"آل عمران\" کہتے ہیں۔",
          "textEn": "This Surah describes in detail the virtues and events of Imran, the father of Maryam (peace be upon her), and his family; therefore, it is called \"Ali 'Imran\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "إِنَّ اللَّهَ اصْطَفَىٰ آدَمَ وَنُوحًا وَآلَ إِبْرَاهِيمَ وَآلَ عِمْرَانَ عَلَى الْعَالَمِينَ (بے شک اللہ نے آدم اور نوح اور ابراہیم کے خاندان اور عمران کے خاندان کو تمام جہان والوں پر برگزیدہ فرمایا) — سورة آل عمران، آیت 33۔",
          "textEn": "إِنَّ اللَّهَ اصْطَفَىٰ آدَمَ وَنُوحًا وَآلَ إِبْرَاهِيمَ وَآلَ عِمْرَانَ عَلَى الْعَالَمِينَ (\"Indeed, Allah chose Adam and Nuh and the family of Ibrahim and the family of Imran above all the worlds\") — Surah Ali 'Imran, Verse 33."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "200 آیات۔",
          "textEn": "200 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "20 رکوع۔",
          "textEn": "20 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 2 ہجری (غزوۂ بدر) سے لے کر سنہ 9 ہجری (وفدِ نجران کی آمد) کے درمیان نازل ہوئی۔",
          "textEn": "Revealed between 2 AH (Battle of Badr) and 9 AH (arrival of the delegation of Najran)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "ابتدائی آیات نجران کے عیسائی وفد کے ساتھ حضرت عیسیٰ علیہ السلام کی الوہیت کے مناظرے کے موقع پر، جبکہ آخری نصف حصہ غزوۂ احد (3 ہجری) کے حالات پر تبصرے کے طور پر نازل ہوا۔",
          "textEn": "The opening verses were revealed on the occasion of the debate with the Christian delegation of Najran regarding the divinity of Isa (peace be upon him), while the latter half was revealed as a commentary on the events of the Battle of Uhud (3 AH)."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "توحید، رسالت، اہلِ کتاب (بالخصوص عیسائیوں) کو دعوتِ حق اور مسلمانوں کی اخلاقی و عسکری تربیت۔",
          "textEn": "Monotheism (Tawhid), prophethood (Risalah), inviting the People of the Book (especially Christians) to the truth, and the moral and military training of the Muslims."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں قرآن کی محکم و متشابہ آیات، حضرت مریم و عیسیٰ علیہم السلام کی پیدائش، عیسائیوں سے مباہلہ کی دعوت، غزوۂ بدر کی فتح اور غزوۂ احد کی شکست کے اسباب و اسباق پر روشنی ڈالی گئی ہے۔",
          "textEn": "This Surah sheds light on the clear (Muhkam) and allegorical (Mutashabih) verses of the Qur'an, the birth of Maryam and Isa (peace be upon them), the invitation to Mubahalah with the Christians, the victory of the Battle of Badr, and the causes and lessons of the setback at the Battle of Uhud."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں بکہ (مکہ مکرمہ)، بدر اور احد کے مقامات کا تذکرہ موجود ہے۔",
          "textEn": "It mentions the places Bakkah (Makkah Mukarramah), Badr, and Uhud."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو امامہ باہلی رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"قرآن پڑھا کرو کیونکہ وہ قیامت کے دن اپنے پڑھنے والوں کا سفارشی بن کر آئے گا، اور دو روشن سورتیں البقرہ اور آل عمران پڑھا کرو، کیونکہ وہ قیامت کے دن دو بادلوں یا دو سائبانوں یا پرندوں کی دو صف بستہ ٹولیوں کی صورت میں آئیں گی اور اپنے پڑھنے والوں کی طرف سے جھگڑیں گی (شفاعت کریں گی)۔\" [صحیح مسلم: 804]",
          "textEn": "Narrated by Abu Umamah Al-Bahili (may Allah be pleased with him) that the Messenger of Allah ﷺ said: \"Recite the Qur'an, for on the Day of Resurrection it will come as an intercessor for its reciters. And recite the two bright ones, Al-Baqarah and Ali 'Imran, for on the Day of Resurrection they will come like two clouds or two shades, or like two flocks of birds in ranks, pleading (interceding) on behalf of their reciters.\" [Sahih Muslim: 804]"
        }
      ]
    },
    "004": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: النساء، اردو: عورتیں، انگریزی: An-Nisa (The Women)۔",
          "textEn": "Arabic: An-Nisa, Urdu: Women (Auratain), English: An-Nisa (The Women)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں خواتین کے حقوق، نکاح، مہر، وراثت اور عائلی زندگی سے متعلق احکام کثرت سے بیان ہوئے ہیں، اس لیے اس کا نام \"النساء\" رکھا گیا۔",
          "textEn": "This Surah extensively sets out rulings concerning women's rights, marriage, dower (Mahr), inheritance, and family life; therefore, it was named \"An-Nisa\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَيَسْتَفْتُونَكَ فِي النِّسَاءِ ۖ قُلِ اللَّهُ يُفْتِيكُمْ فِيهِنَّ (اور آپ سے عورتوں کے بارے میں فتویٰ پوچھتے ہیں، کہہ دیجیے اللہ تمہیں ان کے بارے میں فتویٰ دیتا ہے) — سورة النساء، آیت 127۔",
          "textEn": "وَيَسْتَفْتُونَكَ فِي النِّسَاءِ ۖ قُلِ اللَّهُ يُفْتِيكُمْ فِيهِنَّ (\"And they request from you a ruling concerning women. Say: Allah gives you a ruling concerning them\") — Surah An-Nisa, Verse 127."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "176 آیات۔",
          "textEn": "176 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "24 رکوع۔",
          "textEn": "24 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 3 ہجری (غزوۂ احد کے بعد) سے لے کر سنہ 5 ہجری کے درمیان نازل ہوئی۔",
          "textEn": "Revealed between 3 AH (after the Battle of Uhud) and 5 AH."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "غزوۂ احد میں ستر صحابہ کی شہادت کے بعد مدینہ میں بیواؤں اور یتیموں کی کفالت اور وراثت کی تقسیم کے مسائل پیدا ہوئے، جن کے حل کے لیے یہ سورت نازل ہوئی۔",
          "textEn": "After the martyrdom of seventy Companions in the Battle of Uhud, issues arose in Madinah regarding the care of widows and orphans and the distribution of inheritance; this Surah was revealed to resolve those issues."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "خاندانی نظام کی اصلاح، یتیموں و خواتین کے حقوق، وراثت کے قوانین اور معاشرتی عدل۔",
          "textEn": "Reform of the family system, rights of orphans and women, laws of inheritance, and social justice."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "سورت میں تقویٰ، یتیموں کے مال کی حفاظت، تعددِ ازدواج، وراثت کے مقررہ حصے، محرم رشتے، میاں بیوی کے حقوق، منافقین کی سازشوں سے ہوشیار رہنے اور جہاد کی ترغیب کے احکام بیان کیے گئے ہیں۔",
          "textEn": "The Surah states rulings on Taqwa (God-consciousness), safeguarding the wealth of orphans, polygyny, fixed shares of inheritance, prohibited (Mahram) relationships, mutual rights of spouses, vigilance against the plots of hypocrites, and encouragement for Jihad."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مکہ کا ذکر موجود ہے جہاں مسلمانوں کو ابتداءً ہاتھ روکے رکھنے کا حکم تھا (آیت 77)۔",
          "textEn": "It mentions Makkah, where Muslims were initially commanded to restrain their hands (Verse 77)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن مسعود رضی اللہ عنہ بیان کرتے ہیں کہ رسول اللہ ﷺ نے مجھ سے فرمایا: \"مجھے قرآن پڑھ کر سناؤ۔\" چنانچہ میں نے سورۃ النساء پڑھنا شروع کی، یہاں تک کہ جب میں آیت 41 (فَكَيْفَ إِذَا جِئْنَا مِن كُلِّ أُمَّةٍ بِشَهِيدٍ وَجِئْنَا بِكَ عَلَىٰ هَٰؤُلَاءِ شَهِيدًا) پر پہنچا تو آپ ﷺ نے فرمایا: \"بس کرو!\" میں نے دیکھا تو آپ ﷺ کی دونوں آنکھوں سے آنسو بہہ رہے تھے۔ [صحیح بخاری: 4582، 5050 | صحیح مسلم: 800]",
          "textEn": "Narrated by Abdullah ibn Mas'ud (may Allah be pleased with him) that the Messenger of Allah ﷺ said to me: \"Recite the Qur'an to me.\" So I began reciting Surah An-Nisa until when I reached Verse 41 (فَكَيْفَ إِذَا جِئْنَا مِن كُلِّ أُمَّةٍ بِشَهِيدٍ وَجِئْنَا بِكَ عَلَىٰ هَٰؤُلَاءِ شَهِيدًا), he ﷺ said: \"Enough!\" I looked and saw tears flowing from both of his ﷺ eyes. [Sahih al-Bukhari: 4582, 5050 | Sahih Muslim: 800]"
        }
      ]
    },
    "005": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: المائدہ، اردو: دسترخوان، انگریزی: Al-Ma'idah (The Table Spread)۔",
          "textEn": "Arabic: Al-Ma'idah, Urdu: Table Spread (Dastarkhwan), English: Al-Ma'idah (The Table Spread)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس میں حضرت عیسیٰ علیہ السلام کے حواریوں کی درخواست پر آسمان سے نازل ہونے والے دسترخوان (مائدہ) کا واقعہ بیان ہوا ہے، اسی نسبت سے یہ نام رکھا گیا۔",
          "textEn": "It narrates the incident of the table spread with food (Ma'idah) sent down from heaven at the request of the disciples of Isa (peace be upon him); it was named after this."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "قَالَ عِيسَى ابْنُ مَرْيَمَ اللَّهُمَّ رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ (عیسیٰ ابن مریم نے کہا: اے اللہ! اے ہمارے رب! ہم پر آسمان سے ایک دسترخوان نازل فرما) — سورة المائدہ، آیت 114۔",
          "textEn": "قَالَ عِيسَى ابْنُ مَرْيَمَ اللَّهُمَّ رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ (\"Isa, son of Maryam, said: O Allah, our Lord, send down to us a table spread from heaven\") — Surah Al-Ma'idah, Verse 114."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "120 آیات۔",
          "textEn": "120 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "16 رکوع۔",
          "textEn": "16 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 6 ہجری (صلح حدیبیہ) سے لے کر 10 ہجری (حجۃ الوداع) تک کے آخری دور میں نازل ہوئی۔",
          "textEn": "Revealed in the final period from 6 AH (Treaty of Hudaybiyyah) to 10 AH (Farewell Pilgrimage)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "اسلامی ریاست کے استحکام کے بعد حلال و حرام کے حتمی قوانین، اہلِ کتاب سے تعلقات کی حدود اور تکمیلِ دین کا اعلان کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed after the consolidation of the Islamic state to establish final laws of Halal and Haram, define boundaries of relations with the People of the Book, and proclaim the perfection of the religion."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "عہد و پیمان کی پابندی، حلال و حرام کے احکام اور اہلِ کتاب کے عقائد کی اصلاح۔",
          "textEn": "Fulfilling covenants and pledges, rulings of Halal and Haram, and correcting the beliefs of the People of the Book."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس میں ذبیحہ، شکار، وضو، تیمم، چوری و ڈکیتی کی سزاؤں، شراب و جوئے کی قطعی حرمت، یہود و نصاریٰ کی عہد شکنی، قصۂ ہابیل و قابیل اور حضرت عیسیٰ علیہ السلام کے معجزات کا بیان ہے۔",
          "textEn": "It covers rulings on lawful slaughter, hunting, Wudu, Tayammum, punishments for theft and highway robbery, the categorical prohibition of intoxicants and gambling, the covenant-breaking of the Jews and Christians, the story of Habil and Qabil, and the miracles of Isa (peace be upon him)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں بیت الحرام (کعبہ) اور ارضِ مقدسہ (فلسطین/شام) کا ذکر ہے جہاں بنی اسرائیل کو داخل ہونے کا حکم دیا گیا تھا۔",
          "textEn": "It mentions Bayt al-Haram (the Ka'bah) and the Sacred Land (Palestine/Syria) which Bani Israel were commanded to enter."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عائشہ رضی اللہ عنہا فرماتی ہیں کہ سورۃ المائدہ قرآن کی آخری نازل ہونے والی سورتوں میں سے ہے، پس اس میں جو حلال ہے اسے حلال جانو اور جو حرام ہے اسے حرام جانو۔ [مسند احمد: 25588 | مستدرک حاکم: 3112 (صحیح علی شرط الشیخین)] نیز اسی سورت میں تکمیلِ دین کی آیت (الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ – آیت 3) عرفات کے میدان میں جمعہ کے دن نازل ہوئی۔ [صحیح بخاری: 45 | صحیح مسلم: 3017]",
          "textEn": "Aishah (may Allah be pleased with her) stated that Surah Al-Ma'idah is among the last Surahs of the Qur'an to be revealed; so whatever is declared Halal in it, regard it as Halal, and whatever is declared Haram in it, regard it as Haram. [Musnad Ahmad: 25588 | Mustadrak al-Hakim: 3112 (Sahih 'ala Shart al-Shaykhayn)] Furthermore, the verse of the perfection of religion in this Surah (الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ – Verse 3) was revealed on the plain of Arafat on a Friday. [Sahih al-Bukhari: 45 | Sahih Muslim: 3017]"
        }
      ]
    },
    "006": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الانعام، اردو: مویشی (چوپائے)، انگریزی: Al-An'am (The Cattle)۔",
          "textEn": "Arabic: Al-An'am, Urdu: Cattle (Maweshi / Chaupaye), English: Al-An'am (The Cattle)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں مشرکینِ مکہ کے مویشیوں (اونٹ، گائے، بھیڑ، بکری) سے متعلق جاہلانہ توہمات اور حلال و حرام کے خود ساختہ قوانین کی تردید کی گئی ہے، اس لیے اسے \"الانعام\" کہتے ہیں۔",
          "textEn": "This Surah refutes the pagan superstitions of the polytheists of Makkah regarding cattle (camels, cows, sheep, goats) and their self-invented laws of lawful and unlawful; hence it is called \"Al-An'am\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَقَالُوا هَٰذِهِ أَنْعَامٌ وَحَرْثٌ حِجْرٌ لَّا يَطْعَمُهَا إِلَّا مَن نَّشَاءُ بِزَعْمِهِمْ (اور انہوں نے کہا کہ یہ مویشی اور کھیتی ممنوع ہیں، انہیں صرف وہی کھا سکتا ہے جسے ہم چاہیں، ان کے گمان کے مطابق) — سورة الانعام، آیت 138۔",
          "textEn": "وَقَالُوا هَٰذِهِ أَنْعَامٌ وَحَرْثٌ حِجْرٌ لَّا يَطْعَمُهَا إِلَّا مَن نَّشَاءُ بِزَعْمِهِمْ (\"And they said: These cattle and crops are forbidden; none may eat them except whom we wish, according to their claim\") — Surah Al-An'am, Verse 138."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "165 آیات۔",
          "textEn": "165 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "20 رکوع۔",
          "textEn": "20 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے آخری سال (ہجرت سے کچھ عرصہ قبل) میں نازل ہوئی۔",
          "textEn": "Revealed in the final year of the Makkan period (shortly before the Hijrah)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفارِ مکہ کی جانب سے نبی کریم ﷺ کی نبوت کے انکار، معجزات کے مطالبات اور شرکیہ رسومات کے رد میں یہ پوری سورت ایک ہی رات میں بیک وقت نازل ہوئی۔",
          "textEn": "In response to the Makkan disbelievers' denial of the prophethood of the Noble Prophet ﷺ, their demands for miracles, and to refute polytheistic rituals, this entire Surah was revealed all at once in a single night."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "توحیدِ خالص، شرک کی تردید، رسالت کا اثبات اور آخرت پر ایمان۔",
          "textEn": "Pure monotheism (Tawhid), refutation of polytheism (Shirk), affirmation of prophethood, and belief in the Hereafter."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں کائنات کے دلائل سے اللہ کی وحدانیت ثابت کی گئی، حضرت ابراہیم علیہ السلام کا ستاروں، چاند اور سورج کے ذریعے قوم پر حجت قائم کرنا بیان ہوا، مشرکین کی توہم پرستی کا رد کیا گیا اور دس بنیادی اخلاقی وصیتیں بیان ہوئیں۔",
          "textEn": "This Surah establishes the Oneness of Allah through cosmic signs, narrates how Ibrahim (peace be upon him) established proof against his people using the stars, moon, and sun, refutes the superstitions of the polytheists, and presents ten fundamental moral commandments."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں ام القریٰ (مکہ مکرمہ) اور اس کے ارد گرد کے علاقوں کا ذکر ہے۔",
          "textEn": "It mentions Umm al-Qura (Makkah Mukarramah) and the regions around it."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت واثلہ بن اسقع رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"مجھے تورات کے بدلے السبع الطوال عطا کی گئیں۔\" (سات طویل سورتیں، جن میں سورۃ الانعام شامل ہے) [مسند احمد: 16982 | السلسلة الصحيحة للألباني: 1480]",
          "textEn": "Narrated by Wathilah ibn al-Asqa' (may Allah be pleased with him) that the Messenger of Allah ﷺ said: \"In place of the Torah, I was given As-Sab'ut-Tiwal (the seven long Surahs, which include Surah Al-An'am).\" [Musnad Ahmad: 16982 | Al-Silsilah al-Sahihah by Al-Albani: 1480]"
        }
      ]
    },
    "007": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الاعراف، اردو: بلند جگہیں (جنت اور جہنم کے درمیان کی دیوار)، انگریزی: Al-A'raf (The Heights)۔",
          "textEn": "Arabic: Al-A'raf, Urdu: The Heights (the barrier wall between Paradise and Hell), English: Al-A'raf (The Heights)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں جنت اور جہنم کے درمیان واقع ایک بلند مقام \"اعراف\" اور وہاں ٹھہرنے والے لوگوں کا تذکرہ ہے، اسی وجہ سے اس کا نام \"الاعراف\" رکھا گیا۔",
          "textEn": "This Surah mentions \"Al-A'raf\", an elevated place situated between Paradise and Hell, and the people stationed there; for this reason, it was named \"Al-A'raf\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَبَيْنَهُمَا حِجَابٌ ۚ وَعَلَى الْأَعْرَافِ رِجَالٌ يَعْرِفُونَ كُلًّا بِسِيمَاهُمْ (اور ان دونوں کے درمیان ایک پردہ ہوگا، اور اعراف (بلندیوں) پر کچھ لوگ ہوں گے جو ہر ایک کو ان کی علامتوں سے پہچانیں گے) — سورة الاعراف، آیت 46۔",
          "textEn": "وَبَيْنَهُمَا حِجَابٌ ۚ وَعَلَى الْأَعْرَافِ رِجَالٌ يَعْرِفُونَ كُلًّا بِسِيمَاهُمْ (\"And between them will be a partition, and on the Heights (Al-A'raf) will be men who recognize each by their marks\") — Surah Al-A'raf, Verse 46."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "206 آیات۔",
          "textEn": "206 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "24 رکوع۔",
          "textEn": "24 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے آخری حصے میں، سورۃ الانعام کے متصل بعد نازل ہوئی۔",
          "textEn": "Revealed in the final part of the Makkan period, immediately after Surah Al-An'am."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "جب قریشِ مکہ کی مخالفت انتہا کو پہنچ گئی تو انہیں پچھلی سرکش قوموں کے عبرتناک انجام سے خبردار کرنے اور پیغمبر ﷺ کو تسلی دینے کے لیے نازل کی گئی۔",
          "textEn": "Revealed when the opposition of the Quraysh of Makkah reached its peak, to warn them of the cautionary fate of earlier rebellious nations and to console the Prophet ﷺ."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "دعوتِ حق، انبیاء کی تاریخ اور حق کو جھٹلانے والی قوموں کا انجام۔",
          "textEn": "The call to truth, the history of the Prophets, and the fate of nations that rejected the truth."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس میں تخلیقِ آدم و ابلیس، جنت و دوزخ کے مکالمات، اصحابِ اعراف کا حال، اور حضرت نوح، ہود، صالح، لوط، شعیب اور موسیٰ علیہم السلام کے واقعات اور بنی اسرائیل کی نافرمانیوں کا تفصیلی بیان ہے۔",
          "textEn": "It contains a detailed account of the creation of Adam and Iblis, the dialogues of Paradise and Hell, the condition of the Companions of Al-A'raf, the stories of Nuh, Hud, Salih, Lut, Shu'ayb, and Musa (peace be upon them), and the acts of disobedience of Bani Israel."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں احقاف (قومِ عاد کا علاقہ)، حجر (قومِ ثمود کا علاقہ)، سدوم (قومِ لوط کا علاقہ)، مدین (قومِ شعیب کا شہر)، مصر اور کوہِ طور (سینا) کا تذکرہ ہے۔",
          "textEn": "It mentions Al-Ahqaf (region of the people of 'Ad), Al-Hijr (region of the people of Thamud), Sodom (region of the people of Lut), Madyan (city of the people of Shu'ayb), Egypt, and Mount Tur (Sinai)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت زید بن ثابت رضی اللہ عنہ بیان کرتے ہیں کہ رسول اللہ ﷺ نے نمازِ مغرب میں قرآن کی دو طویل ترین سورتوں میں سے ایک طویل سورت (یعنی سورۃ الاعراف) تلاوت فرمائی۔ [صحیح بخاری: 764]",
          "textEn": "Narrated by Zayd ibn Thabit (may Allah be pleased with him) that the Messenger of Allah ﷺ recited the longer of the two longest Surahs of the Qur'an (meaning Surah Al-A'raf) in the Maghrib prayer. [Sahih al-Bukhari: 764]"
        }
      ]
    },
    "008": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الانفال، اردو: اموالِ غنیمت (جنگ میں دشمن سے حاصل ہونے والا مال)، انگریزی: Al-Anfal (The Spoils of War)۔",
          "textEn": "Arabic: Al-Anfal, Urdu: Spoils of War (Amwal-e-Ghanimat), English: Al-Anfal (The Spoils of War)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں مالِ غنیمت (انفال) کے بارے میں سوال اور اس کے حکم کا بیان ہے، اس لیے اس کا نام \"الانفال\" رکھا گیا۔",
          "textEn": "The very first verse of the Surah addresses the question and ruling regarding the spoils of war (Anfal); therefore, it was named \"Al-Anfal\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "يَسْأَلُونَكَ عَنِ الْأَنفَالِ ۖ قُلِ الْأَنفَالُ لِلَّهِ وَالرَّسُولِ (آپ سے اموالِ غنیمت کے بارے میں پوچھتے ہیں، کہہ دیجیے کہ اموالِ غنیمت اللہ اور رسول کے ہیں) — سورة الانفال، آیت 1۔",
          "textEn": "يَسْأَلُونَكَ عَنِ الْأَنفَالِ ۖ قُلِ الْأَنفَالُ لِلَّهِ وَالرَّسُولِ (\"They ask you about the spoils of war; say: The spoils of war belong to Allah and the Messenger\") — Surah Al-Anfal, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "75 آیات۔",
          "textEn": "75 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "10 رکوع۔",
          "textEn": "10 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 2 ہجری میں غزوۂ بدر کے فوراً بعد نازل ہوئی۔",
          "textEn": "Revealed in 2 AH immediately after the Battle of Badr."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "غزوۂ بدر کی تاریخی فتح کے بعد مالِ غنیمت کی تقسیم کے حوالے سے مجاہدین کے درمیان پیدا ہونے والے اختلاف کو دور کرنے اور جنگِ بدر پر تبصرہ کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed after the historic victory at the Battle of Badr to resolve the disagreement that arose among the fighters regarding the distribution of the spoils of war and to comment on the Battle of Badr."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "غزوۂ بدر پر تبصرہ، اسلامی جنگی اخلاقیات اور مومنین کی ایمانی تربیت۔",
          "textEn": "Commentary on the Battle of Badr, Islamic ethics of warfare, and the spiritual training of the believers."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "سورت میں مالِ غنیمت کی تقسیم کا قانون (خمس)، میدانِ بدر میں فرشتوں کی مدد، سچے مومنوں کی صفات، میدانِ جنگ سے پیٹھ نہ پھیرنے کا حکم، جنگی تیاری، اور دارالاسلام سے باہر رہنے والے مسلمانوں سے تعلقات کے اصول بیان ہوئے ہیں۔",
          "textEn": "The Surah sets out the law of distributing spoils of war (Khums), the assistance of angels on the battlefield of Badr, the qualities of true believers, the command not to turn one's back in battle, military preparedness, and principles of relations with Muslims residing outside Dar al-Islam."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں وادیِ بدر (عدوۃ الدنیا اور عدوۃ القصویٰ یعنی وادی کے قریب اور دور کے کناروں) کا جغرافیائی نقشہ بیان کیا گیا ہے۔",
          "textEn": "It describes the geographical layout of the Valley of Badr (al-'Udwa al-Dunya and al-'Udwa al-Quswa, i.e., the near and far sides of the valley)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت سعید بن جبیر رضی اللہ عنہ بیان کرتے ہیں کہ میں نے حضرت عبداللہ بن عباس رضی اللہ عنہما سے سورۃ الانفال کے بارے میں پوچھا تو انہوں نے فرمایا: \"یہ غزوۂ بدر کے بارے میں نازل ہوئی تھی۔\" [صحیح بخاری: 4645]",
          "textEn": "Narrated by Sa'id ibn Jubayr (may Allah be pleased with him) that I asked Abdullah ibn Abbas (may Allah be pleased with them both) about Surah Al-Anfal, and he replied: \"It was revealed concerning the Battle of Badr.\" [Sahih al-Bukhari: 4645]"
        }
      ]
    },
    "009": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: التوبہ (اسے \"براءت\" بھی کہا جاتا ہے)، اردو: توبہ (رجوع کرنا)، انگریزی: At-Tawbah (The Repentance).",
          "textEn": "Arabic: At-Tawbah (also called \"Bara'ah\"), Urdu: Repentance (Tawbah / Ruju' karna), English: At-Tawbah (The Repentance)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں مسلمانوں کی توبہ کی قبولیت اور بالخصوص غزوۂ تبوک سے پیچھے رہ جانے والے تین مخلص صحابہ کی توبہ کا تفصیلی ذکر ہے، اس لیے اسے \"التوبہ\" کہتے ہیں۔",
          "textEn": "This Surah mentions the acceptance of the Muslims' repentance, and specifically the detailed repentance of the three sincere Companions who stayed behind from the Expedition of Tabuk; therefore, it is called \"At-Tawbah\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "لَّقَد تَّابَ اللَّهُ عَلَى النَّبِيِّ وَالْمُهَاجِرِينَ وَالْأَنصَارِ (یقیناً اللہ نے نبی پر اور مہاجرین و انصار پر رحمت کے ساتھ توجہ فرمائی / توبہ قبول کی) – سورۃ التوبہ، آیت 117۔",
          "textEn": "لَّقَد تَّابَ اللَّهُ عَلَى النَّبِيِّ وَالْمُهَاجِرِينَ وَالْأَنصَارِ (\"Certainly Allah has turned in mercy to the Prophet and the Muhajirun and the Ansar / accepted their repentance\") — Surah At-Tawbah, Verse 117."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "129 آیات۔",
          "textEn": "129 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "16 رکوع۔",
          "textEn": "16 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 9 ہجری میں غزوۂ تبوک اور حج کے موقع پر نازل ہوئی۔",
          "textEn": "Revealed in 9 AH on the occasion of the Expedition of Tabuk and Hajj."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "عرب میں اسلام کے غلبے کے بعد مشرکین سے معاہدات ختم کرنے، رومی سلطنت کے خلاف غزوۂ تبوک کی تیاری اور مدینہ کے منافقین کا پردہ چاک کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed after the ascendancy of Islam in Arabia to terminate treaties with the polytheists, prepare for the Expedition of Tabuk against the Byzantine Empire, and expose the hypocrites of Madinah."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "مشرکین سے براءت، جہاد فی سبیل اللہ، منافقین کی بے نقابی اور سچی توبہ۔",
          "textEn": "Disavowal (Bara'ah) from the polytheists, Jihad in the path of Allah, exposure of the hypocrites, and sincere repentance."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "سورت کے آغاز میں مشرکین سے معاہدوں کے خاتمے کا اعلان ہے، پھر بیت اللہ کی آبادکاری کے اصول، غزوۂ حنین کا تذکرہ، اہلِ کتاب سے جزیہ لینے کا حکم، غزوۂ تبوک میں سستی برتنے والوں پر عتاب اور سچے توبہ کرنے والوں کی معافی کا بیان ہے۔",
          "textEn": "At the beginning of the Surah is the proclamation of terminating treaties with the polytheists; then follow the principles of maintaining Baytullah, mention of the Battle of Hunayn, the command to collect Jizyah from the People of the Book, rebuke of those who lagged behind in the Expedition of Tabuk, and the pardon of those who sincerely repented."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مسجد الحرام، حنین اور تبوک کے مقامات کا ذکر موجود ہے۔",
          "textEn": "It mentions Masjid al-Haram, Hunayn, and Tabuk."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت براء بن عازب رضی اللہ عنہ سے روایت ہے کہ قرآن مجید کی سب سے آخر میں نازل ہونے والی مکمل سورت سورۃ براءۃ (التوبہ) ہے، اور سب سے آخر میں نازل ہونے والی آیت کلالہ (سورۃ النساء: 176) ہے۔ [صحیح بخاری: 4364، 4605 | صحیح مسلم: 1618]",
          "textEn": "Narrated by Al-Bara' ibn 'Azib (may Allah be pleased with him) that the last complete Surah of the Noble Qur'an to be revealed is Surah Bara'ah (At-Tawbah), and the last verse to be revealed is the verse of Kalalah (Surah An-Nisa: 176). [Sahih al-Bukhari: 4364, 4605 | Sahih Muslim: 1618]"
        }
      ]
    },
    "010": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: یونس، اردو: حضرت یونس علیہ السلام، انگریزی: Yunus (Jonah).",
          "textEn": "Arabic: Yunus, Urdu: Prophet Yunus (peace be upon him), English: Yunus (Jonah)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں حضرت یونس علیہ السلام اور ان کی قوم کا عبرت آموز واقعہ بیان ہوا ہے کہ کس طرح عذاب دیکھنے سے پہلے ایمان لانے پر ان سے عذاب ٹال دیا گیا، اسی نسبت سے اس کا نام \"یونس\" رکھا گیا۔",
          "textEn": "This Surah narrates the instructive story of Prophet Yunus (peace be upon him) and his people, showing how the punishment was averted from them when they believed before seeing the torment; for this reason, it was named \"Yunus\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "فَلَوْلَا كَانَتْ قَرْيَةٌ آمَنَتْ فَنَفَعَهَا إِيمَانُهَا إِلَّا قَوْمَ يُونُسَ (پس کیوں نہ کوئی بستی ایسی ہوئی جو ایمان لاتی تو اس کا ایمان اسے فائدہ دیتا، سوائے یونس کی قوم کے) – سورۃ یونس، آیت 98۔",
          "textEn": "فَلَوْلَا كَانَتْ قَرْيَةٌ آمَنَتْ فَنَفَعَهَا إِيمَانُهَا إِلَّا قَوْمَ يُونُسَ (\"Then why was there not a single town that believed so its faith would have benefited it, except the people of Yunus\") — Surah Yunus, Verse 98."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "109 آیات۔",
          "textEn": "109 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "11 رکوع۔",
          "textEn": "11 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے آخری حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the final part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفارِ مکہ کے اس اعتراض کے جواب میں نازل ہوئی کہ ایک انسان کو رسول کیوں بنایا گیا، اور انہیں تنبیہ کرنے کے لیے کہ عذاب آنے کے بعد ایمان لانا فائدہ نہیں دیتا۔",
          "textEn": "Revealed in response to the objection of the Makkan disbelievers as to why a human being was made a Messenger, and to warn them that believing after the punishment arrives is of no benefit."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "توحید، رسالتِ محمدی ﷺ کی حقانیت، وحیِ الٰہی اور قانونِ جزا و سزا۔",
          "textEn": "Monotheism (Tawhid), the truth of the prophethood of Muhammad ﷺ, Divine revelation, and the law of reward and punishment."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "سورت میں قرآن کی عظمت، کائنات میں اللہ کی نشانیوں، انسان کی ناشکری، شرک کے بے بنیاد ہونے، حضرت نوح و موسیٰ علیہم السلام کے واقعات اور قومِ یونس کی توبہ قبول ہونے کا بیان ہے۔",
          "textEn": "The Surah discusses the greatness of the Qur'an, Allah's signs in the universe, human ingratitude, the baselessness of polytheism (Shirk), the stories of Nuh and Musa (peace be upon them), and the acceptance of the repentance of the people of Yunus."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مصر (فرعون اور بنی اسرائیل کے تناظر میں) اور نینوا (قومِ یونس کا شہر، جس کا اشارہ آیت 98 میں ہے) کا پس منظر ملتا ہے۔",
          "textEn": "It contains the backdrop of Egypt (in the context of Pharaoh and Bani Israel) and Nineveh (the city of the people of Yunus, alluded to in Verse 98)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت واثلہ بن اسقع رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"مجھے تورات کے بدلے السبع الطوال عطا کی گئیں، زبور کے بدلے المئین (سو یا اس کے قریب آیات والی سورتیں، جن میں سورۃ یونس شامل ہے) عطا کی گئیں، اور انجیل کے بدلے المثانی عطا کی گئیں، اور المفصل کے ذریعے مجھے فضیلت دی گئی۔\" [مسند احمد: 16982 | المعجم الکبیر للطبرانی: 8003 | السلسلة الصحيحة للألباني: 1480]",
          "textEn": "Narrated by Wathilah ibn al-Asqa' (may Allah be pleased with him) that the Messenger of Allah ﷺ said: \"In place of the Torah, I was given As-Sab'ut-Tiwal; in place of the Zabur, I was given Al-Mi'in (Surahs with around a hundred verses, which include Surah Yunus); in place of the Injil, I was given Al-Mathani; and I was favored with Al-Mufassal.\" [Musnad Ahmad: 16982 | Al-Mu'jam al-Kabir lil-Tabarani: 8003 | Al-Silsilah al-Sahihah by Al-Albani: 1480]"
        }
      ]
    },
    "011": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: ہود، اردو: حضرت ہود علیہ السلام، انگریزی: Hud (Prophet Hud).",
          "textEn": "Arabic: Hud, Urdu: Prophet Hud (peace be upon him), English: Hud (Prophet Hud)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں حضرت ہود علیہ السلام اور ان کی قوم عاد کا واقعہ تفصیل سے بیان ہوا ہے، اسی نسبت سے اس کا نام \"ہود\" رکھا گیا۔",
          "textEn": "This Surah narrates in detail the story of Prophet Hud (peace be upon him) and his people 'Ad; for this reason, it was named \"Hud\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَإِلَىٰ عَادٍ أَخَاهُمْ هُودًا ۚ قَالَ يَا قَوْمِ اعْبُدُوا اللَّهَ مَا لَكُم مِّنْ إِلَٰهٍ غَيْرُهُ (اور قومِ عاد کی طرف ان کے بھائی ہود کو بھیجا، انہوں نے کہا اے میری قوم! اللہ کی عبادت کرو، اس کے سوا تمہارا کوئی معبود نہیں) – سورۃ ہود، آیت 50۔",
          "textEn": "وَإِلَىٰ عَادٍ أَخَاهُمْ هُودًا ۚ قَالَ يَا قَوْمِ اعْبُدُوا اللَّهَ مَا لَكُم مِّنْ إِلَٰهٍ غَيْرُهُ (\"And to 'Ad [We sent] their brother Hud; he said: O my people, worship Allah; you have no deity other than Him\") — Surah Hud, Verse 50."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "123 آیات۔",
          "textEn": "123 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "10 رکوع۔",
          "textEn": "10 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے آخری حصے میں، سورۃ یونس کے متصل بعد نازل ہوئی۔",
          "textEn": "Revealed in the final part of the Makkan period, immediately after Surah Yunus."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مکہ میں قریش کی شدید مخالفت اور بائیکاٹ کے دور میں نبی کریم ﷺ اور صحابہ کرام کو ثابت قدمی کی تلقین کرنے اور منکرین کو پچھلی قوموں کے انجام سے ڈرانے کے لیے نازل ہوئی۔",
          "textEn": "Revealed during the period of intense opposition and boycott by the Quraysh in Makkah to urge steadfastness upon the Noble Prophet ﷺ and the Companions, and to warn the deniers with the fate of earlier nations."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "توحید، رسالت، انبیاء کی دعوت پر استقامت اور جھٹلانے والی قوموں کی تباہی۔",
          "textEn": "Monotheism (Tawhid), prophethood (Risalah), steadfastness in the Prophets' call, and the destruction of nations that denied the truth."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں حضرت نوح، ہود، صالح، ابراہیم، لوط، شعیب اور موسیٰ علیہم السلام کے واقعات اور ان کی قوموں کی ہلاکت کا عبرتناک بیان ہے، نیز نبی ﷺ کو استقامت کا حکم دیا گیا ہے۔",
          "textEn": "This Surah presents the cautionary accounts of Nuh, Hud, Salih, Ibrahim, Lut, Shu'ayb, and Musa (peace be upon them) and the destruction of their nations, and also commands the Prophet ﷺ to remain steadfast."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کوہِ جودی (جہاں حضرت نوح کی کشتی ٹھہری)، احقاف (قومِ عاد)، حجر (قومِ ثمود)، سدوم (قومِ لوط)، مدین (قومِ شعیب) اور مصر کا پس منظر موجود ہے۔",
          "textEn": "It contains the backdrop of Mount Judi (where Nuh's ark came to rest), Al-Ahqaf (people of 'Ad), Al-Hijr (people of Thamud), Sodom (people of Lut), Madyan (people of Shu'ayb), and Egypt."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما سے روایت ہے کہ حضرت ابوبکر رضی اللہ عنہ نے عرض کیا: یا رسول اللہ! آپ بوڑھے ہو گئے ہیں۔ آپ ﷺ نے فرمایا: \"مجھے سورۃ ہود، الواقعہ، المرسلات، عم یتساءلون اور اذا الشمس کورت نے بوڑھا کر دیا ہے۔\" [سنن ترمذی: 3297 | السلسلة الصحيحة للألباني: 955]",
          "textEn": "Narrated by Abdullah ibn Abbas (may Allah be pleased with them both) that Abu Bakr (may Allah be pleased with him) said: \"O Messenger of Allah, you have grown grey/old.\" He ﷺ said: \"Surah Hud, Al-Waqi'ah, Al-Mursalat, 'Amma Yatasa'alun, and Idha al-Shamsu Kuwwirat have made me grey.\" [Sunan al-Tirmidhi: 3297 | Al-Silsilah al-Sahihah by Al-Albani: 955]"
        }
      ]
    },
    "012": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: یوسف، اردو: حضرت یوسف علیہ السلام، انگریزی: Yusuf (Joseph).",
          "textEn": "Arabic: Yusuf, Urdu: Prophet Yusuf (peace be upon him), English: Yusuf (Joseph)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "یہ پوری سورت حضرت یوسف علیہ السلام کی سیرت و حیات کے جامع اور سبق آموز واقعے پر مشتمل ہے، اس لیے اس کا نام \"یوسف\" رکھا گیا۔",
          "textEn": "This entire Surah consists of the comprehensive and instructive life story of Prophet Yusuf (peace be upon him); therefore, it was named \"Yusuf\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "إِذْ قَالَ يُوسُفُ لِأَبِيهِ يَا أَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ رَأَيْتُهُمْ لِي سَاجِدِينَ (جب یوسف نے اپنے والد سے کہا: اے میرے ابا جان! میں نے خواب میں گیارہ ستاروں اور سورج اور چاند کو دیکھا ہے کہ وہ مجھے سجدہ کر رہے ہیں) – سورۃ یوسف، آیت 4۔",
          "textEn": "إِذْ قَالَ يُوسُفُ لِأَبِيهِ يَا أَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ رَأَيْتُهُمْ لِي سَاجِدِينَ (\"When Yusuf said to his father: O my father, indeed I saw eleven stars and the sun and the moon; I saw them prostrating to me\") — Surah Yusuf, Verse 4."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "111 آیات۔",
          "textEn": "111 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "12 رکوع۔",
          "textEn": "12 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے آخری حصے میں (عام الحزن یعنی سنہ 10 نبوی کے آس پاس) نازل ہوئی۔",
          "textEn": "Revealed in the final part of the Makkan period (around 'Am al-Huzn, i.e., 10th year of Prophethood)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "قریش اور یہود کے اس امتحان کے جواب میں نازل ہوئی کہ بنی اسرائیل مصر کیسے پہنچے، نیز مکہ میں ستائے جانے والے مسلمانوں کو یہ تسلی دینے کے لیے کہ صبر و تقویٰ کا انجام ہمیشہ غلبہ ہوتا ہے۔",
          "textEn": "Revealed in response to the test posed by the Quraysh and the Jews as to how Bani Israel reached Egypt, and to console the persecuted Muslims in Makkah that the outcome of patience and Taqwa is always triumph."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "اللہ کی تدبیر کا غلبہ، صبر و عفت کی برکت اور حسد کا انجام۔",
          "textEn": "The triumph of Allah's plan, the blessing of patience and chastity, and the consequence of envy."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس میں حضرت یوسف علیہ السلام کے بچپن کے خواب، بھائیوں کے حسد اور کنویں میں ڈالے جانے، مصر میں فروخت ہونے، زلیخا کی آزمائش و قید خانے، خواب کی تعبیر پر مصر کی وزارت ملنے اور آخرکار خاندان کے دوبارہ ملنے کا مکمل قصہ بیان ہوا ہے۔",
          "textEn": "It narrates the complete story of Prophet Yusuf (peace be upon him): his childhood dream, his brothers' envy and throwing him into the well, his sale in Egypt, the trial with Zulaykha and imprisonment, receiving the ministry of Egypt upon interpreting the dream, and finally the reunion of his family."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں سرزمینِ کنعان (فلسطین) اور مصر کے جغرافیائی ماحول کا تذکرہ ملتا ہے۔",
          "textEn": "It mentions the geographical settings of the land of Canaan (Palestine) and Egypt."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ سے پوچھا گیا کہ لوگوں میں سب سے زیادہ معزز کون ہے؟ آپ ﷺ نے فرمایا: \"جو سب سے زیادہ متقی ہو۔\" لوگوں نے کہا ہم اس کے بارے میں نہیں پوچھتے، تو آپ ﷺ نے فرمایا: \"پھر اللہ کے نبی یوسف (علیہ السلام) جو اللہ کے نبی (یعقوب) کے بیٹے، جو اللہ کے نبی (اسحاق) کے بیٹے، جو اللہ کے خلیل (ابراہیم) کے بیٹے ہیں۔\" [صحیح بخاری: 3353، 3383 | صحیح مسلم: 2378]",
          "textEn": "Narrated by Abu Hurairah (may Allah be pleased with him) that the Messenger of Allah ﷺ was asked: \"Who is the most honorable among people?\" He ﷺ replied: \"The one who is most God-fearing (Muttaqi).\" They said: \"That is not what we are asking about.\" So he ﷺ said: \"Then the Prophet of Allah Yusuf (peace be upon him), son of the Prophet of Allah (Ya'qub), son of the Prophet of Allah (Ishaq), son of the Khalil (intimate friend) of Allah (Ibrahim).\" [Sahih al-Bukhari: 3353, 3383 | Sahih Muslim: 2378]"
        }
      ]
    },
    "013": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الرعد، اردو: بادل کی گرج، انگریزی: Ar-Ra'd (The Thunder).",
          "textEn": "Arabic: Ar-Ra'd, Urdu: Thunder of the clouds (Badal ki garaj), English: Ar-Ra'd (The Thunder)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں کائناتی نشانیوں کے بیان میں بادل کی گرج (رعد) کا ذکر ہے کہ وہ بھی اللہ کی تسبیح و حمد بیان کرتی ہے، اسی مناسبت سے اس کا نام \"الرعد\" رکھا گیا۔",
          "textEn": "In describing cosmic signs, this Surah mentions the thunder of the clouds (Ra'd), stating that it too glorifies and praises Allah; for this reason, it was named \"Ar-Ra'd\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَيُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ (اور بادل کی گرج اس کی حمد کے ساتھ اس کی تسبیح کرتی ہے اور فرشتے بھی اس کے خوف سے تسبیح کرتے ہیں) – سورۃ الرعد، آیت 13۔",
          "textEn": "وَيُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ (\"And the thunder glorifies Him with His praise, and the angels [as well] out of fear of Him\") — Surah Ar-Ra'd, Verse 13."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "43 آیات۔",
          "textEn": "43 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "6 رکوع۔",
          "textEn": "6 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی (بعض مفسرین کے نزدیک مکی، تاہم جمہور محققین کے نزدیک مدنی ہے)۔",
          "textEn": "Madani (considered Makki by some commentators, though Madani according to the majority of scholars)."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "ہجرتِ مدینہ کے ابتدائی دور میں نازل ہوئی۔",
          "textEn": "Revealed in the early period after the migration to Madinah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "منکرین کے اس اعتراض کے جواب میں نازل ہوئی کہ نبی ﷺ کوئی حسی معجزہ کیوں نہیں دکھاتے، اور یہ واضح کرنے کے لیے کہ قرآن اور کائنات کی نشانیاں حق کو پہچاننے کے لیے کافی ہیں۔",
          "textEn": "Revealed in response to the deniers' objection as to why the Prophet ﷺ did not show a sensory miracle, and to clarify that the Qur'an and the signs in the universe are sufficient to recognize the truth."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "توحید، قیامت کا برحق ہونا، وحی کی صداقت اور حق و باطل کا موازنہ۔",
          "textEn": "Monotheism (Tawhid), the reality of the Day of Resurrection, the truth of revelation, and the comparison between truth and falsehood."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں آسمان و زمین کی تخلیق، بارش و گرج کی حکمت، اللہ کے علم کی وسعت، حق کے باقی رہنے اور باطل کے جھاگ کی طرح مٹ جانے کی مثال اور اولوالالباب (عقل مندوں) کی صفات بیان کی گئی ہیں۔",
          "textEn": "This Surah describes the creation of the heavens and the earth, the wisdom behind rain and thunder, the vastness of Allah's knowledge, the parable of truth enduring while falsehood vanishes like foam, and the qualities of Ulul-Albab (people of understanding)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کسی مخصوص شہر یا بستی کا نام نہیں لیا گیا، بلکہ عمومی زمینی مظاہر (پہاڑ، نہریں، باغات) کا ذکر ہے۔",
          "textEn": "No specific city or town is named in it; rather, general earthly phenomena (mountains, rivers, gardens) are mentioned."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما سے روایت ہے کہ جب یہود کا ایک وفد نبی کریم ﷺ کے پاس آیا اور پوچھا کہ یہ \"رعد\" (گرج) کیا چیز ہے؟ تو آپ ﷺ نے فرمایا: \"یہ اللہ کے فرشتوں میں سے ایک فرشتہ ہے جو بادلوں پر مقرر ہے، اس کے پاس آگ کے کوڑے ہیں جن سے وہ بادلوں کو ہانکتا ہے جہاں اللہ چاہتا ہے۔\" [سنن ترمذی: 3117 | السلسلة الصحيحة للألباني: 1872]",
          "textEn": "Narrated by Abdullah ibn Abbas (may Allah be pleased with them both) that a delegation of Jews came to the Noble Prophet ﷺ and asked: \"What is this 'Ra'd' (thunder)?\" He ﷺ replied: \"It is one of the angels of Allah appointed over the clouds; he has whips of fire with which he drives the clouds wherever Allah wills.\" [Sunan al-Tirmidhi: 3117 | Al-Silsilah al-Sahihah by Al-Albani: 1872]"
        }
      ]
    },
    "014": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: ابراہیم، اردو: حضرت ابراہیم علیہ السلام، انگریزی: Ibrahim (Abraham).",
          "textEn": "Arabic: Ibrahim, Urdu: Prophet Ibrahim (peace be upon him), English: Ibrahim (Abraham)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں حضرت ابراہیم علیہ السلام کی مکہ میں اپنی اولاد کو بسانے اور بیت اللہ کی آبادکاری کے لیے مانگی گئی جامع دعاؤں کا ذکر ہے، اس لیے اس کا نام \"ابراہیم\" رکھا گیا۔",
          "textEn": "This Surah mentions the comprehensive supplications of Prophet Ibrahim (peace be upon him) for settling his progeny in Makkah and the flourishing of Baytullah; therefore, it was named \"Ibrahim\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَإِذْ قَالَ إِبْرَاهِيمُ رَبِّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا وَاجْنُبْنِي وَبَنِيَّ أَن نَّعْبُدَ الْأَصْنَامَ (اور جب ابراہیم نے دعا کی: اے میرے رب! اس شہر (مکہ) کو امن والا بنا دے اور مجھے اور میری اولاد کو بتوں کی پوجا سے بچا لے) – سورۃ ابراہیم، آیت 35۔",
          "textEn": "وَإِذْ قَالَ إِبْرَاهِيمُ رَبِّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا وَاجْنُبْنِي وَبَنِيَّ أَن نَّعْبُدَ الْأَصْنَامَ (\"And when Ibrahim prayed: My Lord, make this city [Makkah] secure and keep me and my sons away from worshipping idols\") — Surah Ibrahim, Verse 35."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "52 آیات۔",
          "textEn": "52 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "7 رکوع۔",
          "textEn": "7 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے آخری سال (ہجرت سے کچھ عرصہ قبل) میں نازل ہوئی۔",
          "textEn": "Revealed in the final year of the Makkan period (shortly before the Hijrah)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "جب قریشِ مکہ نے نبی ﷺ کو مکہ سے نکالنے کی سازشیں تیز کر دیں تو انہیں یاد دلانے کے لیے نازل ہوئی کہ وہ حضرت ابراہیم کی اولاد ہیں جنہوں نے اس شہر کے امن اور توحید کی دعا مانگی تھی۔",
          "textEn": "Revealed when the Quraysh of Makkah intensified their plots to expel the Prophet ﷺ from Makkah, to remind them that they are the descendants of Prophet Ibrahim, who had prayed for the peace and monotheism of this city."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "توحید، شکر و ناشکری کا انجام، کلمۂ طیبہ و خبیثہ کی مثال اور قیامت کی ہولناکی۔",
          "textEn": "Monotheism (Tawhid), the outcome of gratitude and ingratitude, the parable of the good word (Kalimah Tayyibah) and the evil word (Kalimah Khabithah), and the terror of the Day of Resurrection."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں قرآن کا مقصد (اندھیروں سے روشنی کی طرف لانا)، حضرت موسیٰ اور پچھلے انبیاء کی قوموں کا حال، کلمۂ طیبہ کی مضبوط درخت سے تشبیہ، حضرت ابراہیم کی دعائیں اور ظالموں کے انجام کا بیان ہے۔",
          "textEn": "This Surah explains the purpose of the Qur'an (to bring people out of darkness into light), the condition of Musa and the nations of earlier Prophets, the parable of the good word as a firm tree, the supplications of Ibrahim, and the fate of the wrongdoers."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مکہ مکرمہ (وادیِ غیر ذی زرع اور بیت المحرم) اور پچھلی بستیوں کے آثار کا ذکر موجود ہے۔",
          "textEn": "It mentions Makkah Mukarramah (an uncultivated valley and Bayt al-Muharram) and the ruins of earlier settlements."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت براء بن عازب رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے آیت **يُثَبِّتُ اللَّهُ الَّذِينَ آمَنُوا بِالْقَوْلِ الثَّابِتِ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ** (سورۃ ابراہیم: 27) کے بارے میں فرمایا: \"یہ قبر کے عذاب (اور فرشتوں کے سوال کے وقت مومن کی ثابت قدمی) کے بارے میں نازل ہوئی ہے۔\" [صحیح بخاری: 1369، 4699 | صحیح مسلم: 2871]",
          "textEn": "Narrated by Al-Bara' ibn 'Azib (may Allah be pleased with him) that the Messenger of Allah ﷺ said regarding the verse **يُثَبِّتُ اللَّهُ الَّذِينَ آمَنُوا بِالْقَوْلِ الثَّابِتِ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ** (Surah Ibrahim: 27): \"It was revealed concerning the punishment of the grave (and the steadfastness of the believer when questioned by the angels).\" [Sahih al-Bukhari: 1369, 4699 | Sahih Muslim: 2871]"
        }
      ]
    },
    "015": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الحجر، اردو: پتھریلی وادی (قومِ ثمود کا علاقہ)، انگریزی: Al-Hijr (The Rocky Tract).",
          "textEn": "Arabic: Al-Hijr, Urdu: Rocky Valley (region of the people of Thamud), English: Al-Hijr (The Rocky Tract)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں قومِ ثمود کا ذکر ہے جو \"حجر\" نامی وادی میں پہاڑ تراش کر گھر بناتی تھی، اسی نسبت سے اس کا نام \"الحجر\" رکھا گیا۔",
          "textEn": "This Surah mentions the people of Thamud, who carved houses out of the mountains in a valley named \"Al-Hijr\"; for this reason, it was named \"Al-Hijr\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَلَقَدْ كَذَّبَ أَصْحَابُ الْحِجْرِ الْمُرْسَلِينَ (اور یقیناً حجر (وادی) والوں نے بھی رسولوں کو جھٹلایا) – سورۃ الحجر، آیت 80۔",
          "textEn": "وَلَقَدْ كَذَّبَ أَصْحَابُ الْحِجْرِ الْمُرْسَلِينَ (\"And certainly the companions of Al-Hijr [the valley] also denied the messengers\") — Surah Al-Hijr, Verse 80."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "99 آیات۔",
          "textEn": "99 verses (Ayat)."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "6 رکوع۔",
          "textEn": "6 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی سے آخری حصے کے درمیان نازل ہوئی۔",
          "textEn": "Revealed between the middle and final parts of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مشرکینِ مکہ کے استہزا اور قرآن کو جھٹلانے کے جواب میں نازل ہوئی تاکہ انہیں باور کرایا جائے کہ قرآن کی حفاظت کا ذمہ خود اللہ نے لیا ہے اور سرکش قوموں کا انجام تباہی ہے۔",
          "textEn": "Revealed in response to the mockery of the Makkan polytheists and their denial of the Qur'an, to make them realize that Allah Himself has undertaken the protection of the Qur'an and that the end of rebellious nations is destruction."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قرآن کی حفاظت کا الٰہی وعدہ، توحید اور سرکش قوموں کی عبرتناک سزا۔",
          "textEn": "The Divine promise to preserve the Qur'an, monotheism (Tawhid), and the cautionary punishment of rebellious nations."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں قرآن کے محفوظ ہونے کی ضمانت، کائنات میں اللہ کی قدرت کی نشانیاں، تخلیقِ آدم و تکبرِ ابلیس، حضرت ابراہیم و لوط علیہم السلام کے مہمان فرشتوں کا واقعہ، اصحابِ ایکہ و اصحابِ حجر کی ہلاکت اور نبی ﷺ کو تسلی کا بیان ہے۔",
          "textEn": "This Surah presents the guarantee of the Qur'an's preservation, signs of Allah's power in the universe, the creation of Adam and the arrogance of Iblis, the story of the guest angels of Ibrahim and Lut (peace be upon them), the destruction of the Companions of Al-Aykah and the Companions of Al-Hijr, and consolation for the Prophet ﷺ."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں حجر (مدائنِ صالح، شمالی حجاز)، ایکہ (مدین کے قریب جنگل والا علاقہ) اور قومِ لوط کی الٹی ہوئی بستیوں کا جغرافیائی ذکر ہے۔",
          "textEn": "It geographically mentions Al-Hijr (Mada'in Salih, northern Hijaz), Al-Aykah (the wooded region near Madyan), and the overturned settlements of the people of Lut."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے آیت **وَلَقَدْ آتَيْنَاكَ سَبْعًا مِّنَ الْمَثَانِي وَالْقُرْآنَ الْعَظِيمَ** (سورۃ الحجر: 87) کے بارے میں فرمایا: \"یہ ام القرآن (سورۃ الفاتحہ) ہے، یہی السبع المثانی اور قرآنِ عظیم ہے۔\" [صحیح بخاری: 4704]",
          "textEn": "Narrated by Abu Hurairah (may Allah be pleased with him) that the Messenger of Allah ﷺ said regarding the verse **وَلَقَدْ آتَيْنَاكَ سَبْعًا مِّنَ الْمَثَانِي وَالْقُرْآنَ الْعَظِيمَ** (Surah Al-Hijr: 87): \"It is Umm al-Qur'an (Surah Al-Fatihah); it is As-Sab' al-Mathani (the Seven Oft-Repeated Verses) and the Great Qur'an.\" [Sahih al-Bukhari: 4704]"
        }
      ]
    },
    "016": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: النحل، اردو: شہد کی مکھی، انگریزی: Al-Nahl (The Bee).",
          "textEn": "Arabic: An-Nahl, Urdu: Shehad ki Makkhi (Honeybee), English: Al-Nahl (The Bee)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں شہد کی مکھی کی حیرت انگیز فطرت، وحی فطری کے تحت چھتے بنانے اور شہد میں شفا ہونے کا ذکر ہے، اس لیے اس کا نام \"النحل\" رکھا گیا۔",
          "textEn": "This Surah mentions the remarkable nature of the honeybee, its building of hives through natural inspiration (wahi fitri), and the healing properties of honey; therefore, it was named \"An-Nahl\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَأَوْحَىٰ رَبُّكَ إِلَى النَّحْلِ أَنِ اتَّخِذِي مِنَ الْجِبَالِ بُيُوتًا وَمِنَ الشَّجَرِ وَمِمَّا يَعْرِشُونَ (اور آپ کے رب نے شہد کی مکھی کے دل میں یہ بات ڈالی کہ پہاڑوں میں، درختوں میں اور لوگوں کی بنائی ہوئی چھتریوں میں اپنے گھر بنا) – سورة النحل، آیت 68.",
          "textEn": "وَأَوْحَىٰ رَبُّكَ إِلَى النَّحْلِ أَنِ اتَّخِذِي مِنَ الْجِبَالِ بُيُوتًا وَمِنَ الشَّجَرِ وَمِمَّا يَعْرِشُونَ (And your Lord inspired the bee: \"Make your homes in the mountains, in the trees, and in the trellises people build\") – Surah Al-Nahl, Verse 68."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "128 آیات۔",
          "textEn": "128 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "16 رکوع۔",
          "textEn": "16 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی (سوائے آخری چند آیات کے جو بعض روایات کے مطابق مدنی ہیں)۔",
          "textEn": "Makki (except the last few verses, which according to some narrations are Madani)."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے آخری حصے میں، ہجرتِ حبشہ کے بعد اور ہجرتِ مدینہ سے قبل نازل ہوئی۔",
          "textEn": "Revealed in the final phase of the Makkan period, after the migration to Abyssinia and before the migration to Madinah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مشرکینِ مکہ کی ناشکری اور جلد بازی (عذاب کا مطالبہ کرنے) کے رد میں اور اللہ کی بے شمار نعمتوں کو یاد دلا کر توحید کی دعوت دینے کے لیے نازل ہوئی۔",
          "textEn": "Revealed in refutation of the ingratitude and impatience of the polytheists of Makkah (demanding punishment), and to invite them to Tawhid by reminding them of Allah's countless blessings."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "نعمتوں کے ذریعے توحید کا اثبات، شکر گزاری، عدل و احسان اور حکمت کے ساتھ دعوتِ دین۔",
          "textEn": "Establishing Tawhid through blessings, gratitude, justice and excellence (adl wa ihsan), and inviting to the religion with wisdom."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں آسمان و زمین، بارش، نباتات، چوپایوں، دودھ اور شہد کی نعمتوں کا بیان ہے، شرک کی تردید کی گئی، عدل و احسان کا جامع حکم دیا گیا اور دعوتِ دین کے سنہری اصول بیان ہوئے۔",
          "textEn": "This Surah describes the blessings of the heavens and earth, rain, vegetation, cattle, milk, and honey; refutes polytheism; gives the comprehensive command of justice and benevolence; and states the golden principles of inviting to the faith."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں سرزمینِ عرب کی ناشکری بستی (مکہ مکرمہ، آیت 112) اور سمندری سفر کے ذرائع کا اشارہ ملتا ہے۔",
          "textEn": "It contains a reference to the ungrateful town in the land of Arabia (Makkah al-Mukarramah, Verse 112) and the means of sea travel."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو سعید خدری رضی اللہ عنہ بیان کرتے ہیں کہ ایک شخص نبی کریم ﷺ کے پاس آیا اور عرض کیا: میرے بھائی کو دست آ رہے ہیں۔ آپ ﷺ نے فرمایا: \"اسے شہد پلاؤ\" (جو سورۃ النحل آیت 69 میں شفا قرار دیا گیا ہے)۔ اس نے دو تین بار پلایا تو وہ شفا یاب ہو گیا، آپ ﷺ نے فرمایا: \"اللہ نے سچ فرمایا اور تیرے بھائی کا پیٹ جھوٹا نکلا۔\" [صحیح بخاری: 5684 | صحیح مسلم: 2217]",
          "textEn": "Hazrat Abu Sa'id al-Khudri (may Allah be pleased with him) narrated that a man came to the Prophet ﷺ and said: \"My brother has diarrhea.\" The Prophet ﷺ said: \"Give him honey to drink\" (which is declared a cure in Surah An-Nahl, Verse 69). He gave it to him two or three times and he was cured. The Prophet ﷺ said: \"Allah spoke the truth, and your brother's stomach lied.\" [Sahih al-Bukhari: 5684 | Sahih Muslim: 2217]"
        }
      ]
    },
    "017": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الاسراء (اسے \"بنی اسرائیل\" بھی کہا جاتا ہے)، اردو: رات کا سفر (معراج)، انگریزی: Al-Isra (The Night Journey).",
          "textEn": "Arabic: Al-Isra (also called \"Bani Isra'il\"), Urdu: Raat ka Safar (Mi'raj), English: Al-Isra (The Night Journey)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں نبی کریم ﷺ کے رات کے وقت مسجد حرام سے مسجد اقصیٰ تک کے معجزانہ سفر (اسراء) کا بیان ہے، اس لیے اسے \"الاسراء\" کہتے ہیں۔",
          "textEn": "The very first verse of the Surah mentions the miraculous night journey (Isra) of the Prophet ﷺ from Masjid al-Haram to Masjid al-Aqsa; therefore, it is called \"Al-Isra\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى (پاک ہے وہ ذات جو اپنے بندے کو رات کے ایک حصے میں مسجد حرام سے مسجد اقصیٰ تک لے گئی) – سورة الاسراء، آیت 1.",
          "textEn": "سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى (Glory be to Him who took His servant by night from Masjid al-Haram to Masjid al-Aqsa) – Surah Al-Isra, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "111 آیات۔",
          "textEn": "111 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "12 رکوع۔",
          "textEn": "12 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "ہجرتِ مدینہ سے تقریباً ایک سال قبل واقعۂ معراج کے موقع پر نازل ہوئی۔",
          "textEn": "Revealed about a year before the migration to Madinah on the occasion of the event of Mi'raj."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "واقعۂ معراج کے بعد کفارِ مکہ کے تکذیب و استہزا کا جواب دینے اور اسلامی معاشرے کی تشکیل کے لیے اخلاقی و تمدنی اصول بیان کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed after the event of Mi'raj to respond to the denial and mockery of the disbelievers of Makkah and to set forth moral and civic principles for building an Islamic society."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "توحید، رسالت، بنی اسرائیل کی تاریخ سے عبرت اور اسلامی اخلاقیات کے بنیادی اصول۔",
          "textEn": "Tawhid, Prophethood, lessons from the history of Bani Isra'il, and fundamental principles of Islamic ethics."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں واقعۂ اسراء، بنی اسرائیل کے دو مرتبہ فساد برپا کرنے اور سزا پانے، والدین سے حسنِ سلوک، فضول خرچی، قتلِ اولاد اور زنا سے بچنے کے احکام اور نمازِ تہجد کی تلقین بیان ہوئی ہے۔",
          "textEn": "This Surah mentions the event of Isra, the two occasions of corruption by Bani Isra'il and their punishment, kindness to parents, injunctions against extravagance, killing of children, and adultery, as well as encouragement for the Tahajjud prayer."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مسجد الحرام (مکہ) اور مسجد الاقصیٰ (بیت المقدس، فلسطین) اور اس کے بابرکت ماحول کا تذکرہ موجود ہے۔",
          "textEn": "It mentions Masjid al-Haram (Makkah), Masjid al-Aqsa (Jerusalem, Palestine), and its blessed surroundings."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عائشہ رضی اللہ عنہا سے روایت ہے کہ نبی کریم ﷺ ہر رات سونے سے پہلے سورۃ بنی اسرائیل (الاسراء) اور سورۃ الزمر کی تلاوت فرماتے تھے۔ [سنن ترمذی: 2920، 3405 | مسند احمد: 24756 (صحیح)]",
          "textEn": "It is narrated from Hazrat Aishah (may Allah be pleased with her) that the Prophet ﷺ used to recite Surah Bani Isra'il (Al-Isra) and Surah Az-Zumar every night before sleeping. [Sunan al-Tirmidhi: 2920, 3405 | Musnad Ahmad: 24756 (Sahih)]"
        }
      ]
    },
    "018": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الکہف، اردو: غار، انگریزی: Al-Kahf (The Cave).",
          "textEn": "Arabic: Al-Kahf, Urdu: Ghaar (Cave), English: Al-Kahf (The Cave)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں ان ایمان دار نوجوانوں (اصحابِ کہف) کا ایمان افروز واقعہ بیان ہوا ہے جنہوں نے اپنے ایمان کی حفاظت کے لیے ایک غار میں پناہ لی تھی، اسی نسبت سے اس کا نام \"الکہف\" رکھا گیا۔",
          "textEn": "This Surah narrates the faith-inspiring story of the believing youths (Ashab al-Kahf) who took refuge in a cave to protect their faith; for this reason, it was named \"Al-Kahf\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "أَمْ حَسِبْتَ أَنَّ أَصْحَابَ الْكَهْفِ وَالرَّقِيمِ كَانُوا مِنْ آيَاتِنَا عَجَبًا (کیا آپ نے گمان کیا کہ غار اور کتبے والے ہماری نشانیوں میں سے کوئی عجیب نشانی تھے؟) – سورة الكهف، آیت 9.",
          "textEn": "أَمْ حَسِبْتَ أَنَّ أَصْحَابَ الْكَهْفِ وَالرَّقِيمِ كَانُوا مِنْ آيَاتِنَا عَجَبًا (Or do you think that the Companions of the Cave and the Inscription were, among Our signs, a wonder?) – Surah Al-Kahf, Verse 9."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "110 آیات۔",
          "textEn": "110 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "12 رکوع۔",
          "textEn": "12 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں (ہجرتِ حبشہ سے کچھ قبل) نازل ہوئی۔",
          "textEn": "Revealed in the middle part of the Makkan period (shortly before the migration to Abyssinia)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "قریشِ مکہ نے یہودِ مدینہ کے مشورے پر نبی ﷺ کی نبوت کو پرکھنے کے لیے تین سوالات (اصحابِ کہف، ذوالقرنین اور روح) پوچھے تھے، جن کے جواب میں یہ سورت نازل ہوئی۔",
          "textEn": "Upon the advice of the Jews of Madinah, the Quraysh of Makkah asked three questions (about Ashab al-Kahf, Dhul-Qarnayn, and the Spirit) to test the Prophethood of the Prophet ﷺ, in response to which this Surah was revealed."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "ایمان، مال، علم اور اقتدار کے فتنوں سے بچاؤ کی رہنمائی۔",
          "textEn": "Guidance on protection from the trials of faith, wealth, knowledge, and power."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں چار اہم واقعات کے ذریعے چار فتنوں کا علاج بیان ہوا ہے: اصحابِ کہف (فتنۂ دین)، دو باغوں والے شخص کا قصہ (فتنۂ مال)، حضرت موسیٰ و خضر علیہم السلام کا واقعہ (فتنۂ علم) اور ذوالقرنین کا قصہ (فتنۂ اقتدار)۔",
          "textEn": "This Surah presents the remedy for four trials through four major stories: Ashab al-Kahf (trial of religion), the story of the man with two gardens (trial of wealth), the story of Hazrat Musa and Khidr (peace be upon them) (trial of knowledge), and the story of Dhul-Qarnayn (trial of power)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں غارِ کہف، مجمع البحرین (دو سمندروں کے ملنے کی جگہ) اور یاجوج ماجوج کے سد (دیوار) کے علاقے کا تذکرہ ملتا ہے۔",
          "textEn": "It mentions the Cave of Kahf, Majma' al-Bahrayn (the junction of the two seas), and the region of the barrier (wall) of Gog and Magog."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو درداء رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"جس شخص نے سورۃ الکہف کی ابتدائی دس آیات یاد کر لیں، وہ دجال کے فتنے سے محفوظ کر دیا گیا۔\" [صحیح مسلم: 809] نیز صحیح حدیث میں ہے کہ جو شخص جمعہ کے دن سورۃ الکہف پڑھتا ہے اس کے لیے دو جمعوں کے درمیان نور روشن ہو جاتا ہے۔ [مستدرک حاکم: 3392 | صحیح الجامع للألبانی: 6470]",
          "textEn": "It is narrated from Hazrat Abu al-Darda (may Allah be pleased with him) that the Messenger of Allah ﷺ said: \"Whoever memorizes the first ten verses of Surah Al-Kahf will be protected from the trial of the Dajjal.\" [Sahih Muslim: 809] It is also stated in an authentic Hadith that whoever recites Surah Al-Kahf on Friday, a light will shine for him between the two Fridays. [Mustadrak al-Hakim: 3392 | Sahih al-Jami' by al-Albani: 6470]"
        }
      ]
    },
    "019": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: مریم، اردو: حضرت مریم علیہا السلام، انگریزی: Maryam (Mary).",
          "textEn": "Arabic: Maryam, Urdu: Hazrat Maryam (peace be upon her), English: Maryam (Mary)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں حضرت مریم علیہا السلام کی پاکدامنی، عبادت گزاری اور بغیر باپ کے حضرت عیسیٰ علیہ السلام کی معجزانہ ولادت کا واقعہ تفصیل سے بیان ہوا ہے، اس لیے اس کا نام \"مریم\" رکھا گیا۔",
          "textEn": "This Surah narrates in detail the chastity and devotion of Hazrat Maryam (peace be upon her) and the miraculous birth of Hazrat Isa (peace be upon him) without a father; therefore, it was named \"Maryam\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَاذْكُرْ فِي الْكِتَابِ مَرْيَمَ إِذِ انتَبَذَتْ مِنْ أَهْلِهَا مَكَانًا شَرْقِيًّا (اور اس کتاب میں مریم کا ذکر کیجیے جب وہ اپنے گھر والوں سے الگ ہو کر مشرقی جانب ایک جگہ چلی گئیں) – سورة مریم، آیت 16.",
          "textEn": "وَاذْكُرْ فِي الْكِتَابِ مَرْيَمَ إِذِ انتَبَذَتْ مِنْ أَهْلِهَا مَكَانًا شَرْقِيًّا (And mention in the Book, Maryam, when she withdrew from her family to an eastern place) – Surah Maryam, Verse 16."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "98 آیات۔",
          "textEn": "98 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "6 رکوع۔",
          "textEn": "6 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں، ہجرتِ حبشہ (5 نبوی) سے قبل نازل ہوئی۔",
          "textEn": "Revealed in the middle part of the Makkan period, before the migration to Abyssinia (5th year of Prophethood)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مکہ میں مظلوم مسلمانوں کی ہجرتِ حبشہ کے موقع پر نازل ہوئی، جہاں حضرت جعفر بن ابی طالب رضی اللہ عنہ نے شاہِ حبشہ نجاشی کے دربار میں یہی سورت تلاوت کر کے سنائی تھی۔",
          "textEn": "Revealed on the occasion of the migration of the oppressed Muslims from Makkah to Abyssinia, where Hazrat Ja'far ibn Abi Talib (may Allah be pleased with him) recited this very Surah in the court of Negus, the king of Abyssinia."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "توحیدِ خالص، اللہ کی رحمت، انبیاء کی سیرت اور شرک (بالخصوص اللہ کے لیے اولاد منسوب کرنے) کی سخت تردید۔",
          "textEn": "Pure Tawhid, Allah's mercy, the lives of the Prophets, and a strong refutation of shirk (especially attributing offspring to Allah)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں حضرت زکریا و یحییٰ علیہم السلام، حضرت مریم و عیسیٰ علیہم السلام، حضرت ابراہیم، اسحاق، یعقوب، موسیٰ، ہارون، اسماعیل اور ادریس علیہم السلام کا ذکر اور رحمان کے بندوں پر انعامات کا بیان ہے۔",
          "textEn": "This Surah mentions Hazrat Zakariyya and Yahya, Hazrat Maryam and Isa, Hazrat Ibrahim, Ishaq, Ya'qub, Musa, Harun, Isma'il, and Idris (peace be upon them), along with the favors bestowed upon the servants of the Most Merciful."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں بیت المقدس (مشرقی جانب کی محراب) اور وادیٔ طور (کوہِ طور کی دائیں جانب) کا ذکر موجود ہے۔",
          "textEn": "It mentions Bayt al-Maqdis (the eastern chamber) and the Valley of Tur (the right side of Mount Tur)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ام سلمہ رضی اللہ عنہا کی روایت کے مطابق جب قریش کے وفد کے سامنے شاہِ حبشہ نجاشی نے حضرت جعفر بن ابی طالبؓ سے کلامِ الٰہی سننے کی خواہش کی تو انہوں نے سورۃ مریم کی ابتدائی آیات تلاوت کیں، جسے سن کر نجاشی اس قدر رویا کہ اس کی داڑھی تر ہو گئی اور اس نے کہا: \"بے شک یہ کلام اور جو حضرت عیسیٰ لے کر آئے تھے، ایک ہی مشکوٰۃ (چراغ دان) سے نکلے ہیں۔\" [مسند احمد: 1740، 22498 (اسنادہ حسن)]",
          "textEn": "According to the narration of Hazrat Umm Salamah (may Allah be pleased with her), when King Negus of Abyssinia asked Hazrat Ja'far ibn Abi Talib (may Allah be pleased with him) to recite the divine revelation in front of the Quraysh delegation, he recited the opening verses of Surah Maryam. Hearing it, Negus wept so much that his beard became wet and he said: \"Indeed, this revelation and what Jesus brought come from the same niche (lamp).\" [Musnad Ahmad: 1740, 22498 (Isnaduhu Hasan)]"
        }
      ]
    },
    "020": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: طٰہٰ، اردو: حروفِ مقطعات (طٰہٰ)، انگریزی: Ta-Ha.",
          "textEn": "Arabic: Ta-Ha, Urdu: Huruf-e-Muqatta'at (Ta-Ha), English: Ta-Ha."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت کا آغاز حروفِ مقطعات \"طٰہٰ\" سے ہوتا ہے، اسی نسبت سے اس کا نام \"طٰہٰ\" رکھا گیا۔",
          "textEn": "This Surah begins with the disjointed letters (Huruf-e-Muqatta'at) \"Ta-Ha\"; for this reason, it was named \"Ta-Ha\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "طه ﴿١﴾ مَا أَنزَلْنَا عَلَيْكَ الْقُرْآنَ لِتَشْقَىٰ (طٰہٰ۔ ہم نے آپ پر یہ قرآن اس لیے نازل نہیں کیا کہ آپ مشقت میں پڑ جائیں) – سورة طٰہٰ، آیت 1-2.",
          "textEn": "طه ﴿١﴾ مَا أَنزَلْنَا عَلَيْكَ الْقُرْآنَ لِتَشْقَىٰ (Ta-Ha. We have not sent down the Qur'an to you so that you be distressed) – Surah Ta-Ha, Verses 1–2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "135 آیات۔",
          "textEn": "135 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "8 رکوع۔",
          "textEn": "8 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں (حضرت عمر فاروق رضی اللہ عنہ کے قبولِ اسلام سے قبل) نازل ہوئی۔",
          "textEn": "Revealed in the middle part of the Makkan period (before Hazrat Umar Farooq, may Allah be pleased with him, accepted Islam)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفارِ مکہ کے اس طعنے کے جواب میں نازل ہوئی کہ یہ قرآن آپ کو مصیبت میں ڈالنے کے لیے اترا ہے، اور نبی ﷺ کو تسلی دینے کے لیے کہ آپ کا کام صرف پیغام پہنچانا ہے۔",
          "textEn": "Revealed in response to the taunt of the disbelievers of Makkah that the Qur'an was sent down to put the Prophet ﷺ into hardship, and to console the Prophet ﷺ that his duty is only to convey the message."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قرآن کا باعثِ رحمت ہونا، توحید اور حضرت موسیٰ علیہ السلام کی جدوجہد۔",
          "textEn": "The Qur'an being a source of mercy, Tawhid, and the struggle of Hazrat Musa (peace be upon him)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں حضرت موسیٰ علیہ السلام کو نبوت ملنے، فرعون کے دربار میں دعوت و جادوگروں کے ایمان لانے، بنی اسرائیل کے بچھڑے کی پوجا کرنے، سامری کی سزا اور قصۂ آدم و ابلیس کا بیان ہے۔",
          "textEn": "This Surah narrates the bestowal of Prophethood upon Hazrat Musa (peace be upon him), his invitation in Pharaoh's court and the magicians' acceptance of faith, the calf-worship of Bani Isra'il, the punishment of Samiri, and the story of Adam and Iblis."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں وادیٔ مقدس طویٰ (کوہِ طور کا دامن) اور مصر کا جغرافیائی پس منظر ملتا ہے۔",
          "textEn": "It contains the geographical setting of the sacred valley of Tuwa (foot of Mount Tur) and Egypt."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو امامہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"اللہ تعالیٰ کا اسمِ اعظم تین سورتوں میں ہے: سورۃ البقرہ، سورۃ آل عمران اور سورۃ طٰہٰ\" (جو اس سورت کی آیت 111: وَعَنَتِ الْوُجُوهُ لِلْحَيِّ الْقَيُّومِ میں ہے)۔ [سنن ابن ماجہ: 3856 | السلسلة الصحيحة للألبانی: 746]",
          "textEn": "It is narrated from Hazrat Abu Umamah (may Allah be pleased with him) that the Messenger of Allah ﷺ said: \"The Greatest Name of Allah (Ism al-A'zam) is in three Surahs: Surah Al-Baqarah, Surah Al 'Imran, and Surah Ta-Ha\" (which is in Verse 111 of this Surah: وَعَنَتِ الْوُجُوهُ لِلْحَيِّ الْقَيُّومِ). [Sunan Ibn Majah: 3856 | Al-Silsilah al-Sahihah by al-Albani: 746]"
        }
      ]
    },
    "021": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الانبیاء، اردو: پیغمبر (انبیاء کرام)، انگریزی: Al-Anbiya (The Prophets).",
          "textEn": "Arabic: Al-Anbiya, Urdu: Payghambar (The Prophets), English: Al-Anbiya (The Prophets)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں سولہ جلیل القدر انبیاء کرام علیہم السلام کے تذکرے، ان کی دعاؤں اور اللہ کی نصرت کا بیان ایک تسلسل سے آیا ہے، اس لیے اس کا نام \"الانبیاء\" رکھا گیا۔",
          "textEn": "This Surah continuously mentions sixteen noble Prophets (peace be upon them), their supplications, and Allah's help to them; therefore, it was named \"Al-Anbiya\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "نُوحِي إِلَيْهِمْ (اور ہم نے آپ سے پہلے بھی مردوں ہی کو رسول بنا کر بھیجا جن کی طرف ہم وحی کرتے تھے) – سورة الانبیاء، آیت 7. (اس سورت میں لفظ \"نبیین\" آیت 81 میں بھی آیا ہے: وَلِسُلَيْمَانَ الرِّيحَ... اور انبیاء کا عمومی ذکر پوری سورت میں ہے)۔",
          "textEn": "نُوحِي إِلَيْهِمْ (And We sent not before you except men to whom We revealed) – Surah Al-Anbiya, Verse 7. (The word \"Nabiyyin\" also appears in Verse 81: وَلِسُلَيْمَانَ الرِّيحَ... and the Prophets are mentioned generally throughout the Surah)."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "112 آیات۔",
          "textEn": "112 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "7 رکوع۔",
          "textEn": "7 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی سے آخری حصے کے درمیان نازل ہوئی۔",
          "textEn": "Revealed between the middle and final parts of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفارِ مکہ کی آخرت سے غفلت اور نبی ﷺ کے بشر ہونے پر اعتراضات کے جواب میں نازل ہوئی تاکہ واضح کیا جائے کہ تمام پچھلے انبیاء بھی بشر تھے اور سب کا دین ایک ہی تھا۔",
          "textEn": "Revealed in response to the Makkans' heedlessness of the Hereafter and their objections to the Prophet ﷺ being human, to clarify that all previous Prophets were also human and all shared the same religion."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "آخرت کی جواب دہی، توحید کا عقیدہ، رسالت کی وحدت اور انبیاء کی دعائیں۔",
          "textEn": "Accountability in the Hereafter, the creed of Tawhid, the unity of Prophethood, and the supplications of the Prophets."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں حساب کے قریب آ جانے پر غافل لوگوں کو تنبیہ، آسمان و زمین کی تخلیق میں وحدانیت کے دلائل، حضرت ابراہیم کے بت توڑنے کا واقعہ، اور حضرت لوط، نوح، داؤد، سلیمان، ایوب، اسماعیل، ادریس، ذوالکفل، یونس، زکریا اور عیسیٰ علیہم السلام کا بیان ہے۔",
          "textEn": "This Surah warns heedless people that their reckoning is near, presents proofs of Oneness in the creation of the heavens and earth, narrates Hazrat Ibrahim's breaking of the idols, and mentions Hazrat Lut, Nuh, Dawud, Sulayman, Ayyub, Isma'il, Idris, Dhul-Kifl, Yunus, Zakariyya, and Isa (peace be upon them)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں سرزمینِ شام و فلسطین (جسے آیت 71 اور 81 میں بابرکت سرزمین کہا گیا) اور بابل (عراق) کا پس منظر ملتا ہے۔",
          "textEn": "It contains the background of the land of Sham and Palestine (called the blessed land in Verses 71 and 81) and Babylon (Iraq)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن مسعود رضی اللہ عنہ نے قرآن کی چند سورتوں کا ذکر کرتے ہوئے فرمایا: \"بنی اسرائیل (الاسراء)، الکہف، مریم، طٰہٰ اور الانبیاء؛ یہ پہلی (قدیم مکی) عمدہ سورتوں میں سے ہیں اور یہ میرا پرانا سرمایہ ہیں۔\" [صحیح بخاری: 4708، 4994]",
          "textEn": "Hazrat Abdullah ibn Mas'ud (may Allah be pleased with him) mentioned several Surahs of the Qur'an and said: \"Bani Isra'il (Al-Isra), Al-Kahf, Maryam, Ta-Ha, and Al-Anbiya; these are among the earliest (ancient Makkan) finest Surahs and they are my old treasure.\" [Sahih al-Bukhari: 4708, 4994]"
        }
      ]
    },
    "022": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الحج، اردو: حج (بیت اللہ کا قصد کرنا)، انگریزی: Al-Hajj (The Pilgrimage).",
          "textEn": "Arabic: Al-Hajj, Urdu: Hajj (intending to visit the House of Allah), English: Al-Hajj (The Pilgrimage)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں حضرت ابراہیم علیہ السلام کو حج کا اعلان کرنے کا حکم دیے جانے اور مناسکِ حج و قربانی کے احکام بیان ہونے کی وجہ سے اس کا نام \"الحج\" رکھا گیا۔",
          "textEn": "Because this Surah mentions the command to Hazrat Ibrahim (peace be upon him) to proclaim the Hajj and sets out the rites of Hajj and sacrifice, it was named \"Al-Hajj\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَأَذِّن فِي النَّاسِ بِالْحَجِّ يَأْتُوكَ رِجَالًا وَعَلَىٰ كُلِّ ضَامِرٍ يَأْتِينَ مِن كُلِّ فَجٍّ عَمِيقٍ (اور لوگوں میں حج کا اعلان کر دیجیے، وہ آپ کے پاس پیدل اور ہر دبلے اونٹ پر سوار ہو کر دور دراز کے راستوں سے آئیں گے) – سورة الحج، آیت 27.",
          "textEn": "وَأَذِّن فِي النَّاسِ بِالْحَجِّ يَأْتُوكَ رِجَالًا وَعَلَىٰ كُلِّ ضَامِرٍ يَأْتِينَ مِن كُلِّ فَجٍّ عَمِيقٍ (And proclaim to the people the Hajj; they will come to you on foot and on every lean camel, coming from every distant pass) – Surah Al-Hajj, Verse 27."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "78 آیات۔",
          "textEn": "78 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "10 رکوع۔",
          "textEn": "10 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی (اس کی بعض آیات مکی اور بعض مدنی دور کی ہیں، تاہم مجموعی طور پر مدنی شمار ہوتی ہے)۔",
          "textEn": "Madani (some of its verses are from the Makkan period and some from the Madani period, though overall it is classified as Madani)."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "ہجرتِ مدینہ کے ابتدائی سالوں میں نازل ہوئی۔",
          "textEn": "Revealed in the early years after the migration to Madinah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مسلمانوں کو مسجدِ حرام سے روکے جانے پر مشرکین کو تنبیہ کرنے اور مظلوم مسلمانوں کو پہلی مرتبہ اپنے دفاع میں قتال (جہاد) کی اجازت دینے کے لیے نازل ہوئی۔",
          "textEn": "Revealed to warn the polytheists for barring Muslims from Masjid al-Haram and to grant the oppressed Muslims permission for the first time to fight (jihad) in self-defense."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قیامت کا زلزلہ، مناسکِ حج و شعائرِ اللہ کی تعظیم اور مظلوموں کو جہاد کی اجازت۔",
          "textEn": "The earthquake of the Day of Judgment, veneration of the rites of Hajj and symbols of Allah, and permission for the oppressed to wage jihad."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں قیامت کی ہولناکی، انسان کی پیدائش کے مراحل سے بعث بعد الموت کا ثبوت، بیت اللہ کی تعمیر و حج کی فرضیت، قربانی کی حقیقت، جہاد کی اجازت اور اللہ کے راستے میں جدوجہد کا بیان ہے۔",
          "textEn": "This Surah describes the terror of the Last Hour, proof of resurrection after death from the stages of human creation, the building of the House of Allah and obligation of Hajj, the reality of sacrifice, permission for jihad, and striving in the path of Allah."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مسجد الحرام (بیت العتیق، مکہ مکرمہ) اور صفا و مروہ کا ذکر موجود ہے۔",
          "textEn": "It mentions Masjid al-Haram (Bayt al-'Atiq, Makkah al-Mukarramah) and Safa and Marwah."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عقبہ بن عامر رضی اللہ عنہ سے روایت ہے کہ میں نے عرض کیا: یا رسول اللہ! کیا سورۃ الحج کو یہ فضیلت حاصل ہے کہ اس میں دو سجدے (سجدۂ تلاوت) ہیں؟ آپ ﷺ نے فرمایا: \"ہاں، اور جو شخص ان دونوں سجدوں کو نہ کرے وہ انہیں نہ پڑھے۔\" [سنن ابی داؤد: 1402 | سنن ترمذی: 578 (حسن)]",
          "textEn": "It is narrated from Hazrat Uqbah ibn Amir (may Allah be pleased with him) that he asked: \"O Messenger of Allah! Does Surah Al-Hajj have the distinction of having two prostrations (Sajdah Tilawah)?\" The Prophet ﷺ said: \"Yes, and whoever does not perform both prostrations should not recite them.\" [Sunan Abi Dawud: 1402 | Sunan al-Tirmidhi: 578 (Hasan)]"
        }
      ]
    },
    "023": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: المؤمنون، اردو: ایمان والے، انگریزی: Al-Mu'minun (The Believers).",
          "textEn": "Arabic: Al-Mu'minun, Urdu: Iman wale (The Believers), English: Al-Mu'minun (The Believers)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں کامیاب ہونے والے ایمان والوں (المؤمنون) کا ذکر ہے اور آگے ان کی سات بنیادی صفات بیان کی گئی ہیں، اسی نسبت سے اس کا نام \"المؤمنون\" رکھا گیا۔",
          "textEn": "The very first verse of the Surah mentions the successful believers (Al-Mu'minun) and goes on to list their seven fundamental qualities; for this reason, it was named \"Al-Mu'minun\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "قَدْ أَفْلَحَ الْمُؤْمِنُونَ (یقیناً ایمان والے کامیاب ہو گئے) – سورة المؤمنون، آیت 1.",
          "textEn": "قَدْ أَفْلَحَ الْمُؤْمِنُونَ (Certainly the believers have succeeded) – Surah Al-Mu'minun, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "118 آیات۔",
          "textEn": "118 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "6 رکوع۔",
          "textEn": "6 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے آخری حصے میں، ہجرتِ مدینہ سے کچھ عرصہ قبل نازل ہوئی۔",
          "textEn": "Revealed in the final part of the Makkan period, shortly before the migration to Madinah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "قریش کے سرداروں کے تکبر اور خود کو کامیاب سمجھنے کے رد میں نازل ہوئی تاکہ اصل کامیابی کا معیار بیان کیا جائے کہ دنیا و آخرت کی فلاح صرف مومنوں کے لیے ہے۔",
          "textEn": "Revealed in refutation of the arrogance of the Quraysh leaders who considered themselves successful, to state the true standard of success: that triumph in this world and the Hereafter belongs only to the believers."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "کامیاب مومنوں کی صفات، توحید و رسالت کے دلائل اور آخرت کی جواب دہی۔",
          "textEn": "Qualities of successful believers, proofs of Tawhid and Prophethood, and accountability in the Hereafter."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں مومنوں کی صفات (خشوع والی نماز، لغویات سے اجتناب، زکوٰۃ، شرمگاہوں کی حفاظت، امانت و عہد کی پاسداری)، انسانی تخلیق کے مراحل، انبیاء کی دعوت اور موت کے وقت کافروں کی حسرت کا بیان ہے۔",
          "textEn": "This Surah describes the qualities of believers (humility in prayer, avoiding vain talk, zakat, guarding chastity, keeping trusts and covenants), the stages of human creation, the call of the Prophets, and the regret of the disbelievers at the time of death."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں طورِ سینا (جہاں زیتون اگتا ہے) اور سرزمینِ فلسطین/شام (جہاں حضرت عیسیٰ و مریم کو پناہ دی گئی) کا اشارہ ملتا ہے۔",
          "textEn": "It contains references to Mount Sinai (where olives grow) and the land of Palestine/Sham (where Hazrat Isa and Maryam were given shelter)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عمر بن خطاب رضی اللہ عنہ سے روایت ہے کہ جب رسول اللہ ﷺ پر وحی نازل ہوتی تھی تو آپ کے چہرے کے قریب شہد کی مکھیوں کی بھنبھناہٹ جیسی آواز سنائی دیتی تھی۔ ایک روز وحی نازل ہوئی تو آپ ﷺ نے قبلہ رخ ہو کر دعا فرمائی: \"اے اللہ! ہمیں زیادہ عطا فرما، کم نہ کر...\" پھر فرمایا: \"مجھ پر ابھی دس آیات نازل ہوئی ہیں، جس نے انہیں قائم کیا (ان پر عمل کیا) وہ جنت میں داخل ہو گا\"، پھر آپ ﷺ نے سورۃ المؤمنون کی ابتدائی دس آیات پڑھ کر سنائیں۔ [سنن ترمذی: 3173 | مسند احمد: 223]",
          "textEn": "It is narrated from Hazrat Umar ibn al-Khattab (may Allah be pleased with him) that when revelation came down upon the Messenger of Allah ﷺ, a sound like the humming of bees could be heard near his face. One day revelation came down, and the Prophet ﷺ faced the Qiblah and supplicated: \"O Allah! Grant us more, do not decrease us...\" Then he said: \"Ten verses have just been revealed to me; whoever upholds them (acts upon them) will enter Paradise.\" Then he recited the first ten verses of Surah Al-Mu'minun. [Sunan al-Tirmidhi: 3173 | Musnad Ahmad: 223]"
        }
      ]
    },
    "024": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: النور، اردو: روشنی، انگریزی: An-Nur (The Light).",
          "textEn": "Arabic: An-Nur, Urdu: Roshni (Light), English: An-Nur (The Light)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت کی آیت 35 میں اللہ تعالیٰ کو آسمانوں اور زمین کا نور قرار دیا گیا ہے اور اس کی روشنی کی مثال بیان کی گئی ہے، اسی نسبت سے اس کا نام \"النور\" رکھا گیا۔",
          "textEn": "In Verse 35 of this Surah, Allah Almighty is described as the Light of the heavens and the earth, and a parable of His light is given; for this reason, it was named \"An-Nur\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ۚ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ (اللہ آسمانوں اور زمین کا نور ہے، اس کے نور کی مثال ایسی ہے جیسے ایک طاق ہو جس میں چراغ رکھا ہو) – سورة النور، آیت 35.",
          "textEn": "اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ۚ مَثَلُ نُورِهِ كَمِشْكَاةٍ فِيهَا مِصْبَاحٌ (Allah is the Light of the heavens and the earth. The example of His light is like a niche within which is a lamp) – Surah An-Nur, Verse 35."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "64 آیات۔",
          "textEn": "64 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "9 رکوع۔",
          "textEn": "9 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 5 یا 6 ہجری میں غزوۂ بنی المصطلق (واقعۂ افک) کے بعد نازل ہوئی۔",
          "textEn": "Revealed in 5 or 6 AH after the Expedition of Banu al-Mustaliq (the incident of Ifk)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "منافقین کی جانب سے ام المومنین حضرت عائشہ رضی اللہ عنہا پر لگائی گئی جھوٹی تہمت (واقعۂ افک) سے ان کی براءت کے اعلان اور اسلامی معاشرے کو پاکیزہ رکھنے کے قوانین نافذ کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed to declare the innocence of the Mother of the Believers, Hazrat Aishah (may Allah be pleased with her), from the false slander (incident of Ifk) fabricated by the hypocrites, and to establish laws for keeping Islamic society pure."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "معاشرتی طہارت و پاکیزگی، عفت و عصمت کا تحفظ اور خاندانی آداب۔",
          "textEn": "Social purity and cleanliness, protection of chastity and modesty, and family etiquette."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں زنا اور تہمت (قذف) کی شرعی سزائیں، لعان کا حکم، واقعۂ افک میں حضرت عائشہؓ کی پاکدامنی کی گواہی، گھروں میں اجازت لے کر داخل ہونے، نگاہیں نیچی رکھنے، پردے کے احکام اور آیتِ نور کا بیان ہے۔",
          "textEn": "This Surah outlines the prescribed punishments for adultery and slander (qadhf), the ruling on li'an, the testimony to Hazrat Aishah's chastity in the incident of Ifk, seeking permission before entering homes, lowering the gaze, rules of hijab, and the Verse of Light."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کسی خاص شہر کا نام نہیں آیا، البتہ مدینہ کے گھروں اور مساجد کے آداب بیان ہوئے ہیں۔",
          "textEn": "No specific city is named in it, though the etiquette of the homes and mosques of Madinah is described."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عائشہ رضی اللہ عنہا واقعۂ افک کی حدیث میں فرماتی ہیں کہ اللہ تعالیٰ نے میری براءت میں سورۃ النور کی دس آیات (آیت 11 تا 20) نازل فرمائیں، جنہیں سن کر نبی کریم ﷺ مسکراتے ہوئے تشریف لائے اور فرمایا: \"اے عائشہ! اللہ کی حمد بیان کرو، بے شک اللہ نے تمہاری براءت نازل فرما دی ہے۔\" [صحیح بخاری: 2661، 4141 | صحیح مسلم: 2770]",
          "textEn": "Hazrat Aishah (may Allah be pleased with her) narrates in the Hadith of the incident of Ifk that Allah Almighty revealed ten verses of Surah An-Nur (Verses 11 to 20) declaring her innocence. Upon hearing them, the Prophet ﷺ came smiling and said: \"O Aishah! Praise Allah, for indeed Allah has revealed your innocence.\" [Sahih al-Bukhari: 2661, 4141 | Sahih Muslim: 2770]"
        }
      ]
    },
    "025": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الفرقان، اردو: حق و باطل میں فرق کرنے والی کسوٹی (قرآن)، انگریزی: Al-Furqan (The Criterion).",
          "textEn": "Arabic: Al-Furqan, Urdu: Haq o Batil mein farq karne wali kasauti (Qur'an), English: Al-Furqan (The Criterion)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں قرآن مجید کے لیے \"الفرقان\" کا لقب استعمال ہوا ہے، اسی نسبت سے اس کا نام \"الفرقان\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, the title \"Al-Furqan\" is used for the Noble Qur'an; for this reason, it was named \"Al-Furqan\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "تَبَارَكَ الَّذِي نَزَّلَ الْفُرْقَانَ عَلَىٰ عَبْدِهِ لِيَكُونَ لِلْعَالَمِينَ نَذِيرًا (بڑی بابرکت ہے وہ ذات جس نے اپنے بندے پر فرقان نازل فرمایا تاکہ وہ تمام جہان والوں کے لیے ڈرانے والا ہو) – سورة الفرقان، آیت 1.",
          "textEn": "تَبَارَكَ الَّذِي نَزَّلَ الْفُرْقَانَ عَلَىٰ عَبْدِهِ لِيَكُونَ لِلْعَالَمِينَ نَذِيرًا (Blessed is He who sent down the Criterion upon His Servant that he may be to the worlds a warner) – Surah Al-Furqan, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "77 آیات۔",
          "textEn": "77 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "6 رکوع۔",
          "textEn": "6 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the middle part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفار مکہ کے اس اعتراض کے جواب میں نازل ہوئی کہ یہ رسول بازاروں میں کیوں چلتا پھرتا ہے اور ان کے ساتھ کوئی فرشتہ کیوں نہیں اتارا گیا، نیز عبادالرحمان کی صفات بیان کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed in response to the objection of the disbelievers of Makkah as to why this Messenger walks in the markets and why no angel was sent down with him, as well as to describe the qualities of Ibad al-Rahman."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "رسالت کی صداقت، منکرین کے شبہات کا ازالہ اور عبادالرحمان (رحمان کے خاص بندوں) کی صفات۔",
          "textEn": "Truthfulness of Prophethood, removal of the skeptics' doubts, and the qualities of Ibad al-Rahman (the special servants of the Most Merciful)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں کفار کے اعتراضات کے جوابات، قیامت کے دن ظالموں کے پچھتاوے، قرآن کے تدریجاً نازل ہونے کی حکمت، پچھلی قوموں کی تباہی اور آخر میں عبادالرحمان کی بارہ بہترین اخلاقی و ایمانی صفات بیان ہوئی ہیں۔",
          "textEn": "This Surah answers the disbelievers' objections, describes the regret of the wrongdoers on the Day of Judgment, the wisdom behind the gradual revelation of the Qur'an, the destruction of past nations, and concludes with twelve finest moral and spiritual qualities of Ibad al-Rahman."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں اصحابِ رس (کنویں والے)، قومِ عاد، قومِ ثمود اور قومِ لوط کی اجڑی ہوئی بستیوں کا تذکرہ موجود ہے۔",
          "textEn": "It mentions the Companions of the Rass (people of the well), the people of 'Ad, the people of Thamud, and the ruined settlements of the people of Lut."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عمر بن خطاب رضی اللہ عنہ سے روایت ہے کہ میں نے ہشام بن حکیم رضی اللہ عنہ کو نماز میں سورۃ الفرقان ان حروف (قراءت) کے خلاف پڑھتے سنا جو مجھے رسول اللہ ﷺ نے سکھائے تھے، تو میں انہیں پکڑ کر نبی ﷺ کے پاس لے گیا۔ آپ ﷺ نے دونوں کی قراءت سن کر فرمایا: \"اسی طرح نازل ہوئی ہے، بے شک یہ قرآن سات حروف (قراءتوں) پر نازل کیا گیا ہے، پس اس میں سے جو تمہیں آسان لگے پڑھو۔\" [صحیح بخاری: 2419، 4992 | صحیح مسلم: 818]",
          "textEn": "It is narrated from Hazrat Umar ibn al-Khattab (may Allah be pleased with him) that he heard Hisham ibn Hakim (may Allah be pleased with him) reciting Surah Al-Furqan in prayer differently from the way the Messenger of Allah ﷺ had taught him, so he took him to the Prophet ﷺ. After listening to both recitations, the Prophet ﷺ said: \"Thus was it revealed. Indeed, this Qur'an has been revealed in seven modes (ahruf), so recite of it whatever is easy for you.\" [Sahih al-Bukhari: 2419, 4992 | Sahih Muslim: 818]"
        }
      ]
    },
    "026": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الشعراء، اردو: شاعر حضرات، انگریزی: Ash-Shu'ara (The Poets).",
          "textEn": "Arabic: Ash-Shu'ara, Urdu: Sha'ir hazrat (The Poets), English: Ash-Shu'ara (The Poets)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت کے آخر میں ان گمراہ شعراء کا ذکر ہے جو بے مقصد اور جھوٹی شاعری کرتے ہیں، اور ایمان دار شعراء کو ان سے مستثنیٰ قرار دیا گیا ہے، اسی نسبت سے اس کا نام \"الشعراء\" رکھا گیا۔",
          "textEn": "At the end of this Surah, misguided poets who engage in aimless and false poetry are mentioned, while believing poets are exempted from them; for this reason, it was named \"Ash-Shu'ara\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَالشُّعَرَاءُ يَتَّبِعُهُمُ الْغَاوُونَ (اور شاعروں کی پیروی گمراہ لوگ کیا کرتے ہیں) – سورة الشعراء، آیت 224.",
          "textEn": "وَالشُّعَرَاءُ يَتَّبِعُهُمُ الْغَاوُونَ (And the poets – [only] the deviators follow them) – Surah Ash-Shu'ara, Verse 224."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "227 آیات۔",
          "textEn": "227 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "11 رکوع۔",
          "textEn": "11 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the middle part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفار مکہ کی جانب سے نبی کریم ﷺ کو شاعر کہنے اور قرآن کو شاعری قرار دینے کے رد میں اور آپ ﷺ کے غم کو ہلکا کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed in refutation of the disbelievers of Makkah calling the Prophet ﷺ a poet and the Qur'an poetry, and to ease the grief of the Prophet ﷺ."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "رسالت کی صداقت، قرآن کا کلامِ الٰہی ہونا، انبیاء کی دعوت اور جھٹلانے والوں کا انجام۔",
          "textEn": "Truthfulness of Prophethood, the Qur'an being the word of Allah, the call of the Prophets, and the end of those who reject it."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں حضرت موسیٰ، ابراہیم، نوح، ہود، صالح، لوط اور شعیب علیہم السلام کے واقعات اور ان کی قوموں کی تباہی کا بیان ہے، اور آخر میں ثابت کیا گیا ہے کہ قرآن شیاطین یا شاعروں کا کلام نہیں بلکہ رب العالمین کا نازل کردہ ہے۔",
          "textEn": "This Surah narrates the stories of Hazrat Musa, Ibrahim, Nuh, Hud, Salih, Lut, and Shu'ayb (peace be upon them) and the destruction of their nations, and concludes by proving that the Qur'an is not the word of devils or poets, but revealed by the Lord of the worlds."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مصر (فرعون کی سلطنت)، احقاف (قومِ عاد)، حجر (قومِ ثمود)، سدوم (قومِ لوط) اور ایکہ (قومِ شعیب) کا پس منظر ملتا ہے۔",
          "textEn": "It includes the setting of Egypt (Pharaoh's kingdom), Al-Ahqaf (people of 'Ad), Al-Hijr (people of Thamud), Sodom (people of Lut), and Al-Aykah (people of Shu'ayb)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ جب آیت **وَأَنذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ** (اور اپنے قریبی رشتہ داروں کو ڈرائیے – سورة الشعراء: 214) نازل ہوئی تو رسول اللہ ﷺ نے قریش کے تمام خاندانوں کو پکارا اور فرمایا: \"اے بنی کعب بن لؤی! اپنے آپ کو آگ سے بچاؤ... اے فاطمہ بنت محمد! اپنے آپ کو آگ سے بچاؤ، کیونکہ میں اللہ کے ہاں تمہارے کچھ کام نہیں آ سکتا۔\" [صحیح بخاری: 2753، 4771 | صحیح مسلم: 204، 206]",
          "textEn": "It is narrated from Hazrat Abu Hurairah (may Allah be pleased with him) that when the verse **وَأَنذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ** (And warn your closest kindred – Surah Ash-Shu'ara: 214) was revealed, the Messenger of Allah ﷺ called all the clans of Quraysh and said: \"O Banu Ka'b ibn Lu'ayy! Save yourselves from the Fire... O Fatimah, daughter of Muhammad! Save yourself from the Fire, for I cannot avail you anything before Allah.\" [Sahih al-Bukhari: 2753, 4771 | Sahih Muslim: 204, 206]"
        }
      ]
    },
    "027": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: النمل، اردو: چیونٹی، انگریزی: An-Naml (The Ant).",
          "textEn": "Arabic: An-Naml, Urdu: Chiyunti (The Ant), English: An-Naml (The Ant)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں حضرت سلیمان علیہ السلام کے لشکر کے گزرنے کے وقت ایک چیونٹی کی اپنی ساتھی چیونٹیوں سے گفتگو کا دلچسپ واقعہ بیان ہوا ہے، اس لیے اس کا نام \"النمل\" رکھا گیا۔",
          "textEn": "This Surah narrates the remarkable incident of an ant speaking to its fellow ants as the army of Hazrat Sulayman (peace be upon him) passed by; therefore, it was named \"An-Naml\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "حَتَّىٰ إِذَا أَتَوْا عَلَىٰ وَادِ النَّمْلِ قَالَتْ نَمْلَةٌ يَا أَيُّهَا النَّمْلُ ادْخُلُوا مَسَاكِنَكُمْ (یہاں تک کہ جب وہ چیونٹیوں کی وادی پر پہنچے تو ایک چیونٹی نے کہا: اے چیونٹیو! اپنے بلوں میں داخل ہو جاؤ) – سورة النمل، آیت 18.",
          "textEn": "حَتَّىٰ إِذَا أَتَوْا عَلَىٰ وَادِ النَّمْلِ قَالَتْ نَمْلَةٌ يَا أَيُّهَا النَّمْلُ ادْخُلُوا مَسَاكِنَكُمْ (Until, when they came upon the valley of the ants, an ant said: \"O ants, enter your dwellings\") – Surah An-Naml, Verse 18."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "93 آیات۔",
          "textEn": "93 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "7 رکوع۔",
          "textEn": "7 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں، سورۃ الشعراء کے متصل بعد نازل ہوئی۔",
          "textEn": "Revealed in the middle part of the Makkan period, immediately after Surah Ash-Shu'ara."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مشرکینِ مکہ کی جانب سے قرآن اور آخرت کے انکار کے جواب میں نازل ہوئی تاکہ انہیں باور کرایا جائے کہ اللہ کے عطا کردہ علم و اقتدار کے باوجود انبیاء عاجزی اور شکر گزاری اختیار کرتے تھے۔",
          "textEn": "Revealed in response to the denial of the Qur'an and the Hereafter by the polytheists of Makkah, to make them realize that despite the knowledge and authority granted by Allah, the Prophets practiced humility and gratitude."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "علم و حکمت کی نعمت پر شکر گزاری، توحید اور قدرتِ الٰہی کے دلائل۔",
          "textEn": "Gratitude for the blessing of knowledge and wisdom, Tawhid, and proofs of Allah's power."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں حضرت موسیٰ علیہ السلام، حضرت داؤد و سلیمان علیہم السلام اور ملکۂ سبا (بلقیس) کے ایمان لانے کا واقعہ، حضرت صالح و لوط علیہم السلام کی قوموں کا انجام اور کائنات میں توحید کی نشانیوں کا بیان ہے۔",
          "textEn": "This Surah narrates the stories of Hazrat Musa, Hazrat Dawud and Sulayman (peace be upon them), the acceptance of faith by the Queen of Sheba (Bilqis), the end of the nations of Hazrat Salih and Lut (peace be upon them), and the signs of Tawhid in the universe."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں فلسطین و شام (سلطنتِ سلیمان)، وادیٔ نمل، سبا (یمن)، حجر (قومِ ثمود) اور سدوم (قومِ لوط) کا جغرافیائی تذکرہ موجود ہے۔",
          "textEn": "It contains geographical references to Palestine and Sham (Kingdom of Sulayman), the Valley of the Ants, Sheba (Yemen), Al-Hijr (people of Thamud), and Sodom (people of Lut)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن مسعود رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے سجدۂ تلاوت والی سورتوں کی تلاوت فرمائی اور ان میں سجدہ کیا، جن میں سورۃ النمل (آیت 26) بھی شامل ہے۔ [صحیح بخاری: 1070، 1071 | صحیح مسلم: 577]",
          "textEn": "It is narrated from Hazrat Abdullah ibn Mas'ud (may Allah be pleased with him) that the Messenger of Allah ﷺ recited the Surahs containing a prostration of recitation (Sajdah Tilawah) and prostrated in them, which includes Surah An-Naml (Verse 26). [Sahih al-Bukhari: 1070, 1071 | Sahih Muslim: 577]"
        }
      ]
    },
    "028": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: القصص، اردو: واقعات (قصے)، انگریزی: Al-Qasas (The Stories).",
          "textEn": "Arabic: Al-Qasas, Urdu: Waqi'at (Qisse / Stories), English: Al-Qasas (The Stories)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت کی آیت 25 میں حضرت موسیٰ علیہ السلام کے مدین پہنچ کر حضرت شعیب علیہ السلام کو اپنے تمام حالات و واقعات (القصص) سنانے کا ذکر ہے، اسی نسبت سے اس کا نام \"القصص\" رکھا گیا۔",
          "textEn": "Verse 25 of this Surah mentions Hazrat Musa (peace be upon him) arriving in Madyan and recounting all his circumstances and stories (Al-Qasas) to Hazrat Shu'ayb (peace be upon him); for this reason, it was named \"Al-Qasas\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "فَلَمَّا جَاءَهُ وَقَصَّ عَلَيْهِ الْقَصَصَ قَالَ لَا تَخَفْ ۖ نَجَوْتَ مِنَ الْقَوْمِ الظَّالِمِينَ (پھر جب موسیٰ ان کے پاس آئے اور انہیں سارا قصہ سنایا تو انہوں نے کہا: خوف نہ کرو، تم ظالم قوم سے نجات پا گئے ہو) – سورة القصص، آیت 25.",
          "textEn": "فَلَمَّا جَاءَهُ وَقَصَّ عَلَيْهِ الْقَصَصَ قَالَ لَا تَخَفْ ۖ نَجَوْتَ مِنَ الْقَوْمِ الظَّالِمِينَ (So when he came to him and related to him the story, he said, \"Fear not. You have escaped from the wrongdoing people\") – Surah Al-Qasas, Verse 25."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "88 آیات۔",
          "textEn": "88 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "9 رکوع۔",
          "textEn": "9 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے آخری حصے میں، ہجرتِ مدینہ سے کچھ عرصہ قبل نازل ہوئی۔",
          "textEn": "Revealed in the final part of the Makkan period, shortly before the migration to Madinah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "جب قریشِ مکہ نے مسلمانوں کو بے بس کر کے مکہ سے نکلنے پر مجبور کر دیا تو انہیں تسلی دینے کے لیے نازل ہوئی کہ جس طرح اللہ نے کمزور بنی اسرائیل کو فرعون پر غلبہ دیا، اسی طرح مسلمانوں کو بھی مکہ کی طرف واپس لوٹائے گا۔",
          "textEn": "Revealed to console the Muslims when the Quraysh of Makkah rendered them helpless and forced them to leave Makkah—assuring them that just as Allah granted the weak Bani Isra'il victory over Pharaoh, He would likewise return the Muslims to Makkah."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "مظلوموں کی نصرت، تکبر و دولت کے غرور (فرعون و قارون) کا انجام اور رسالت کی حقانیت۔",
          "textEn": "Support for the oppressed, the end of arrogance and pride in wealth (Pharaoh and Qarun), and the truth of Prophethood."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں حضرت موسیٰ علیہ السلام کی پیدائش، دریا میں ڈالے جانے، محلِ فرعون میں پرورش، مدین ہجرت و نکاح، نبوت ملنے، فرعون کی غرقابی اور قارون کے زمین میں دھنسائے جانے کا عبرتناک بیان ہے۔",
          "textEn": "This Surah narrates the birth of Hazrat Musa (peace be upon him), being cast into the river, his upbringing in Pharaoh's palace, his migration to Madyan and marriage, receiving Prophethood, the drowning of Pharaoh, and the cautionary tale of Qarun being swallowed by the earth."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مصر، دریائے نیل، مدین (شمال مغربی عرب)، کوہِ طور اور مکہ مکرمہ (آیت 85 میں \"معاد\" سے مراد مکہ ہے) کا ذکر ہے۔",
          "textEn": "It mentions Egypt, the Nile River, Madyan (northwestern Arabia), Mount Tur, and Makkah al-Mukarramah (where \"Ma'ad\" in Verse 85 refers to Makkah)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما نے آیت **إِنَّ الَّذِي فَرَضَ عَلَيْكَ الْقُرْآنَ لَرَادُّكَ إِلَىٰ مَعَادٍ** (سورة القصص: 85) کی تفسیر میں فرمایا: \"اس سے مراد مکہ مکرمہ ہے (یعنی اللہ آپ کو دوبارہ فاتح بنا کر مکہ واپس لوٹائے گا)۔\" [صحیح بخاری: 4773]",
          "textEn": "Hazrat Abdullah ibn Abbas (may Allah be pleased with them both), in the commentary on the verse **إِنَّ الَّذِي فَرَضَ عَلَيْكَ الْقُرْآنَ لَرَادُّكَ إِلَىٰ مَعَادٍ** (Surah Al-Qasas: 85), said: \"It means Makkah al-Mukarramah (i.e., Allah will return you to Makkah again as a conqueror).\" [Sahih al-Bukhari: 4773]"
        }
      ]
    },
    "029": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: العنکبوت، اردو: مکڑی، انگریزی: Al-'Ankabut (The Spider).",
          "textEn": "Arabic: Al-'Ankabut, Urdu: Makri (The Spider), English: Al-'Ankabut (The Spider)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت میں غیر اللہ کو سہارا بنانے والوں کی مثال مکڑی (عنکبوت) کے کمزور جالے سے دی گئی ہے، اسی مناسبت سے اس کا نام \"العنکبوت\" رکھا گیا۔",
          "textEn": "In this Surah, those who take protectors other than Allah are compared to the frail web of a spider ('Ankabut); for this reason, it was named \"Al-'Ankabut\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "مَثَلُ الَّذِينَ اتَّخَذُوا مِن دُونِ اللَّهِ أَوْلِيَاءَ كَمَثَلِ الْعَنكَبُوتِ اتَّخَذَتْ بَيْتًا ۖ وَإِنَّ أَوْهَنَ الْبُيُوتِ لَبَيْتُ الْعَنكَبُوتِ (جن لوگوں نے اللہ کے سوا دوسرے کارساز بنا رکھے ہیں ان کی مثال مکڑی جیسی ہے جو اپنا گھر بناتی ہے، اور بے شک سب گھروں سے زیادہ کمزور گھر مکڑی کا گھر ہے) – سورة العنکبوت، آیت 41.",
          "textEn": "مَثَلُ الَّذِينَ اتَّخَذُوا مِن دُونِ اللَّهِ أَوْلِيَاءَ كَمَثَلِ الْعَنكَبُوتِ اتَّخَذَتْ بَيْتًا ۖ وَإِنَّ أَوْهَنَ الْبُيُوتِ لَبَيْتُ الْعَنكَبُوتِ (The example of those who take allies other than Allah is like that of the spider who takes a home. And indeed, the weakest of homes is the home of the spider) – Surah Al-'Ankabut, Verse 41."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "69 آیات۔",
          "textEn": "69 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "7 رکوع۔",
          "textEn": "7 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی (ابتدائی چند آیات بعض روایات کے مطابق مدنی ہیں، مگر پوری سورت مکی ہے)۔",
          "textEn": "Makki (the first few verses are Madani according to some narrations, though the entire Surah is Makki)."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی سے آخری حصے کے درمیان (ہجرتِ حبشہ کے زمانے میں) نازل ہوئی۔",
          "textEn": "Revealed between the middle and final parts of the Makkan period (at the time of the migration to Abyssinia)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مکہ میں نو مسلموں پر ہونے والے شدید ظلم و ستم اور والدین کے دباؤ کے پیش نظر انہیں ثابت قدمی سکھانے کے لیے نازل ہوئی کہ ایمان کا دعویٰ آزمائشوں کے بغیر قبول نہیں ہوتا۔",
          "textEn": "Revealed in view of the severe persecution and parental pressure faced by new Muslims in Makkah, to teach them steadfastness and that a claim to faith is not accepted without trials."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "ایمان کی آزمائش، شرک کی بے حقیقتی اور اللہ کی راہ میں مجاہدہ و استقامت۔",
          "textEn": "The testing of faith, the futility of polytheism, and striving and steadfastness in the path of Allah."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں آزمائشِ ایمان کا قانون، والدین کی اطاعت کی حدود (کہ شرک میں ان کی بات نہ مانی جائے)، حضرت نوح، ابراہیم، لوط، شعیب اور موسیٰ علیہم السلام کے واقعات، مکڑی کے جالے کی مثال اور نماز کی برکات کا بیان ہے۔",
          "textEn": "This Surah presents the law of testing faith, the limits of obeying parents (that they must not be obeyed in shirk), the stories of Hazrat Nuh, Ibrahim, Lut, Shu'ayb, and Musa (peace be upon them), the parable of the spider's web, and the blessings of prayer."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں طوفانِ نوح کے علاقے، بابل، شام و فلسطین (ہجرتِ ابراہیم)، سدوم (قومِ لوط)، مدین اور مصر کا پس منظر ملتا ہے۔",
          "textEn": "It contains the background of the region of Nuh's flood, Babylon, Sham and Palestine (Ibrahim's migration), Sodom (people of Lut), Madyan, and Egypt."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت سعد بن ابی وقاص رضی اللہ عنہ بیان کرتے ہیں کہ جب میں اسلام لایا تو میری والدہ نے قسم کھائی کہ وہ نہ کھائے گی نہ پیے گی جب تک میں اسلام نہ چھوڑ دوں، اس موقع پر سورۃ العنکبوت کی آیت 8 (**وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ حُسْنًا ۖ وَإِن جَاهَدَاكَ لِتُشْرِكَ بِي...**) نازل ہوئی۔ [صحیح مسلم: 1748 | سنن ترمذی: 3189]",
          "textEn": "Hazrat Sa'd ibn Abi Waqqas (may Allah be pleased with him) narrated that when he accepted Islam, his mother swore that she would neither eat nor drink until he abandoned Islam; on this occasion, Verse 8 of Surah Al-'Ankabut (**وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ حُسْنًا ۖ وَإِن جَاهَدَاكَ لِتُشْرِكَ بِي...**) was revealed. [Sahih Muslim: 1748 | Sunan al-Tirmidhi: 3189]"
        }
      ]
    },
    "030": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الروم، اردو: رومی سلطنت (بازنطینی سلطنت)، انگریزی: Ar-Rum (The Romans).",
          "textEn": "Arabic: Ar-Rum, Urdu: Rumi Saltanat (Byzantine Empire), English: Ar-Rum (The Romans)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی ابتدائی آیات میں رومی سلطنت (اہلِ کتاب) کی ایرانی مجوسیوں کے ہاتھوں شکست اور چند سالوں میں ان کے دوبارہ غالب آنے کی پیش گوئی کی گئی ہے، اس لیے اس کا نام \"الروم\" رکھا گیا۔",
          "textEn": "The opening verses of the Surah prophesy the defeat of the Roman Empire (People of the Book) at the hands of the Persian Magians and their subsequent victory within a few years; therefore, it was named \"Ar-Rum\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "غُلِبَتِ الرُّومُ ﴿٢﴾ فِي أَدْنَى الْأَرْضِ وَهُم مِّن بَعْدِ غَلَبِهِمْ سَيَغْلِبُونَ (رومی مغلوب ہو گئے، قریب کی سرزمین میں، اور وہ اپنی مغلوبیت کے بعد عنقریب غالب آ جائیں گے) – سورة الروم، آیت 2-3.",
          "textEn": "غُلِبَتِ الرُّومُ ﴿٢﴾ فِي أَدْنَى الْأَرْضِ وَهُم مِّن بَعْدِ غَلَبِهِمْ سَيَغْلِبُونَ (The Romans have been defeated, in the nearest land. But they, after their defeat, will overcome) – Surah Ar-Rum, Verses 2–3."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "60 آیات۔",
          "textEn": "60 Verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "6 رکوع۔",
          "textEn": "6 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں، سنہ 615 عیسوی کے آس پاس نازل ہوئی۔",
          "textEn": "Revealed in the middle part of the Makkan period, around 615 CE."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "جب آتش پرست ایران نے اہلِ کتاب روم کو شکست دی تو مشرکینِ مکہ خوش ہوئے کہ وہ بھی مسلمانوں پر غالب آ جائیں گے، اس پر اللہ تعالیٰ نے رومیوں کی دوبارہ فتح اور مسلمانوں کی خوشی کی پیش گوئی نازل فرمائی۔",
          "textEn": "When fire-worshipping Persia defeated the People of the Book (Rome), the polytheists of Makkah rejoiced, thinking they too would overcome the Muslims; thereupon Allah Almighty revealed the prophecy of the Romans' renewed victory and the believers' joy."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قرآن کی غیبی پیش گوئی کی صداقت، کائنات میں توحید کی نشانیاں اور فطرتِ سلیمہ۔",
          "textEn": "The truthfulness of the Qur'an's prophecy of the unseen, signs of Tawhid in the universe, and sound human nature (fitrah)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں رومیوں کے غلبے کی پیش گوئی (جو نو سال کے اندر حرف بہ حرف پوری ہوئی)، کائنات اور انسانی تخلیق میں اللہ کی قدرت کی چھ بڑی نشانیاں، فطرتِ اسلام اور سود کی مذمت و زکوٰۃ کی فضیلت کا بیان ہے۔",
          "textEn": "This Surah presents the prophecy of the Romans' triumph (which was fulfilled literally within nine years), six great signs of Allah's power in the universe and human creation, the natural disposition (fitrah) of Islam, and the condemnation of usury alongside the virtue of zakat."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں بلادِ شام و فلسطین (أدنى الأرض یعنی بحیرۂ مردار کا نشیبی علاقہ جہاں روم و ایران کی جنگ ہوئی) کا جغرافیائی حوالہ موجود ہے۔",
          "textEn": "It contains a geographical reference to the lands of Sham and Palestine (Adna al-Ard, i.e., the low-lying basin of the Dead Sea where the Roman-Persian battle took place)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما بیان کرتے ہیں کہ مشرکین ایران کے غالب آنے کو پسند کرتے تھے اور مسلمان روم کے غالب آنے کو پسند کرتے تھے، چنانچہ قرآن نے پیش گوئی کی کہ رومی چند سالوں میں غالب آ جائیں گے؛ حضرت ابوبکر صدیقؓ نے مشرکین سے اس پر شرط لگائی اور مقررہ مدت کے اندر رومی غالب آ گئے اور مسلمان خوش ہوئے۔ [سنن ترمذی: 3192، 3194 (صحیح)]",
          "textEn": "Hazrat Abdullah ibn Abbas (may Allah be pleased with them both) narrated that the polytheists favored the victory of Persia while the Muslims favored the victory of Rome, so the Qur'an prophesied that the Romans would prevail within a few years. Hazrat Abu Bakr al-Siddiq (may Allah be pleased with him) made a wager with the polytheists on this, and within the stipulated period the Romans prevailed and the Muslims rejoiced. [Sunan al-Tirmidhi: 3192, 3194 (Sahih)]"
        }
      ]
    },
    "031": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Luqman, Urdu: Hazrat Luqman Hakeem (Luqman the Wise), English: Luqman.",
          "textUr": "عربی: لقمان، اردو: حضرت لقمان حکیم، انگریزی: Luqman."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "This Surah recounts the deeply valuable advice given by Hazrat Luqman—a wise servant blessed by Allah Almighty—to his son; for this reason, it is named \"Luqman\".",
          "textUr": "اس سورت میں اللہ تعالیٰ کے عطا کردہ دانا بندے حضرت لقمان کی اپنے بیٹے کو کی گئی نہایت قیمتی نصیحتوں کا بیان ہے، اسی نسبت سے اس کا نام \"لقمان\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَلَقَدْ آتَيْنَا لُقْمَانَ الْحِكْمَةَ أَنِ اشْكُرْ لِلَّهِ (\"And We had certainly given Luqman wisdom [and said], 'Be grateful to Allah'\") — Surah Luqman, Verse 12.",
          "textUr": "وَلَقَدْ آتَيْنَا لُقْمَانَ الْحِكْمَةَ أَنِ اشْكُرْ لِلَّهِ (اور یقیناً ہم نے لقمان کو حکمت عطا فرمائی کہ اللہ کا شکر ادا کر) — سورۃ لقمان، آیت 12۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "34 Verses.",
          "textUr": "34 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "4 Ruku.",
          "textUr": "4 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed between the middle and late Makkan period.",
          "textUr": "مکی دور کے درمیانی سے آخری حصے کے درمیان نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in response to certain people of Quraysh purchasing idle tales (Lahw al-Hadith) to divert attention from the Qur'an, and for the faith-based and moral upbringing of youth.",
          "textUr": "قریش کے بعض لوگوں کی جانب سے قرآن سے توجہ ہٹانے کے لیے قصے کہانیاں (لہو الحدیث) خرید کر لانے کے رد میں اور نوجوانوں کی ایمانی و اخلاقی تربیت کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Tawhid (monotheism), wisdom and sagacity, rights of parents, and moral upbringing.",
          "textUr": "توحید، حکمت و دانائی، والدین کے حقوق اور اخلاقی تربیت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes the qualities of the Muhsinin (doers of good), condemns those who mislead people with idle talk, presents Hazrat Luqman's counsel to his son (avoiding shirk, honoring parents, prayer, enjoining good, patience, and humility), and mentions the five keys of the unseen.",
          "textUr": "اس سورت میں محسنین (نیکوکاروں) کی صفات، لغو باتوں سے لوگوں کو گمراہ کرنے والوں کی مذمت، حضرت لقمان کی اپنے بیٹے کو نصیحتیں (شرک سے بچاؤ، والدین کا ادب، نماز، امر بالمعروف، صبر اور عاجزی) اور غیب کی پانچ چابیوں کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific place is named in it, though sea voyages and earthly signs are mentioned in general.",
          "textUr": "اس میں کسی مخصوص مقام کا نام نہیں لیا گیا، البتہ بحری سفروں اور زمینی نشانیوں کا عمومی تذکرہ ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Abdullah ibn Mas'ud (RA): When the verse **الَّذِينَ آمَنُوا وَلَمْ يَلْبِسُوا إِيمَانَهُم بِظُلْمٍ** (Surah Al-An'am: 82) was revealed, it weighed heavily on the Companions, and they asked: \"Who among us has not wronged himself?\" The Messenger of Allah ﷺ said: \"It does not mean that (ordinary sin); have you not heard Luqman's advice: **يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ ۖ إِنَّ الشِّرْكَ لَظُلْمٌ عَظِيمٌ** (Surah Luqman: 13)? Here, 'wrongdoing' (zulm) refers to shirk.\" [Sahih al-Bukhari: 3360, 4776 | Sahih Muslim: 124]",
          "textUr": "حضرت عبداللہ بن مسعود رضی اللہ عنہ سے روایت ہے کہ جب آیت **الَّذِينَ آمَنُوا وَلَمْ يَلْبِسُوا إِيمَانَهُم بِظُلْمٍ** (سورۃ الانعام: 82) نازل ہوئی تو صحابہ کرام پر یہ بات گراں گزری اور انہوں نے عرض کیا: ہم میں سے کون ہے جس نے اپنے اوپر ظلم نہ کیا ہو؟ تو رسول اللہ ﷺ نے فرمایا: \"اس سے مراد وہ (عام گناہ) نہیں ہے، کیا تم نے لقمان کی نصیحت نہیں سنی: **يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ ۖ إِنَّ الشِّرْكَ لَظُلْمٌ عَظِيمٌ** (سورۃ لقمان: 13)؟ یہاں ظلم سے مراد شرک ہے۔\" [صحیح بخاری: 3360، 4776 | صحیح مسلم: 124]"
        }
      ]
    },
    "032": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: As-Sajdah, Urdu: Sajdah (Prostration), English: As-Sajdah (The Prostration).",
          "textUr": "عربی: السجده، اردو: سجدہ، انگریزی: As-Sajdah (The Prostration)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "Verse 15 of this Surah describes a quality of true believers—that when Allah's verses are recited to them, they fall down in prostration; for this reason, it is named \"As-Sajdah\".",
          "textUr": "اس سورت کی آیت 15 میں سچے مومنوں کی یہ صفت بیان کی گئی ہے کہ جب انہیں اللہ کی آیات سنائی جاتی ہیں تو وہ سجدے میں گر پڑتے ہیں، اسی نسبت سے اس کا نام \"السجدہ\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "إِنَّمَا يُؤْمِنُ بِآيَاتِنَا الَّذِينَ إِذَا ذُكِّرُوا بِهَا خَرُّوا سُجَّدًا وَسَبَّحُوا بِحَمْدِ رَبِّهِمْ وَهُمْ لَا يَسْتَكْبِرُونَ (\"Only those believe in Our verses who, when they are reminded by them, fall down in prostration and exalt [Allah] with praise of their Lord, and they are not arrogant\") — Surah As-Sajdah, Verse 15.",
          "textUr": "إِنَّمَا يُؤْمِنُ بِآيَاتِنَا الَّذِينَ إِذَا ذُكِّرُوا بِهَا خَرُّوا سُجَّدًا وَسَبَّحُوا بِحَمْدِ رَبِّهِمْ وَهُمْ لَا يَسْتَكْبِرُونَ (ہماری آیتوں پر تو وہی لوگ ایمان لاتے ہیں کہ جب انہیں ان کے ذریعے نصیحت کی جاتی ہے تو وہ سجدے میں گر پڑتے ہیں اور اپنے رب کی حمد کے ساتھ تسبیح کرتے ہیں اور تکبر نہیں کرتے) — سورۃ السجدہ، آیت 15۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "30 Verses.",
          "textUr": "30 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "3 Ruku.",
          "textUr": "3 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the middle Makkan period.",
          "textUr": "مکی دور کے درمیانی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to dispel the Makkan polytheists' suspicion that the Prophet ﷺ had fabricated the Qur'an himself, and to establish the belief in resurrection after death with strong arguments.",
          "textUr": "مشرکینِ مکہ کے اس شبہے کو دور کرنے کے لیے نازل ہوئی کہ قرآن نبی ﷺ نے خود گھڑ لیا ہے، اور مرنے کے بعد دوبارہ جی اٹھنے کے عقیدے کو مضبوط دلائل سے ثابت کرنے کے لیے اتری۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The Qur'an being the Word of Allah, Tawhid, resurrection after death (Ba'th ba'd al-Mawt), and the end of the believer and the defiant.",
          "textUr": "قرآن کا کلامِ الٰہی ہونا، توحید، بعث بعد الموت اور مومن و فاسق کا انجام۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes the stages of the creation of the universe and humanity, the Angel of Death taking the soul, the shame of the criminals on the Day of Judgment, the rewards for believers who pray Tahajjud, and the guidance given to the Children of Israel.",
          "textUr": "اس سورت میں تخلیقِ کائنات و انسان کے مراحل، موت کے فرشتے کا روح قبض کرنا، مجرموں کی قیامت کے دن شرمندگی، تہجد گزار مومنوں کے انعامات اور بنی اسرائیل کی ہدایت کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It alludes to the ruins of previously destroyed settlements (along which the trade caravans of Quraysh used to pass, Verse 26).",
          "textUr": "اس میں پچھلی ہلاک شدہ بستیوں کے کھنڈرات (جن پر قریش کے تجارتی قافلے گزرتے تھے، آیت 26) کا اشارہ ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Abu Hurairah (RA): In the Fajr prayer on Friday, the Noble Prophet ﷺ used to recite **الم تَنزِيلُ (As-Sajdah)** in the first rak'ah and **هَلْ أَتَىٰ عَلَى الْإِنسَانِ (Ad-Dahr)** in the second rak'ah. [Sahih al-Bukhari: 891 | Sahih Muslim: 880] Furthermore, it is narrated from Hazrat Jabir (RA) that the Prophet ﷺ would not sleep at night until he had recited Surah As-Sajdah and Surah Al-Mulk. [Sunan al-Tirmidhi: 2892, 3404 (Sahih)]",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ نبی کریم ﷺ جمعہ کے دن نمازِ فجر میں پہلی رکعت میں **الم تَنزِيلُ (السجدہ)** اور دوسری رکعت میں **هَلْ أَتَىٰ عَلَى الْإِنسَانِ (الدہر)** پڑھا کرتے تھے۔ [صحیح بخاری: 891 | صحیح مسلم: 880] نیز حضرت جابرؓ سے روایت ہے کہ آپ ﷺ سونے سے پہلے سورۃ السجدہ اور سورۃ الملک پڑھے بغیر نہیں سوتے تھے۔ [سنن ترمذی: 2892، 3404 (صحیح)]"
        }
      ]
    },
    "033": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Ahzab, Urdu: Allied Armies (Confederates of Tribes), English: Al-Ahzab (The Combined Forces).",
          "textUr": "عربی: الاحزاب، اردو: اتحادی لشکر (قبائل کے جتھے)، انگریزی: Al-Ahzab (The Combined Forces)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "This Surah mentions the Battle of the Trench (Ghazwah al-Khandaq) in 5 AH, in which the confederate armies (Ahzab) of various Arab tribes and Jews attacked Madinah Munawwarah; therefore, it was named \"Al-Ahzab\".",
          "textUr": "اس سورت میں سنہ 5 ہجری کے غزوۂ خندق کا ذکر ہے جس میں عرب کے مختلف قبائل اور یہود کے متحدہ لشکروں (احزاب) نے مدینہ منورہ پر حملہ کیا تھا، اس لیے اس کا نام \"الاحزاب\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَلَمَّا رَأَى الْمُؤْمِنُونَ الْأَحْزَابَ قَالُوا هَٰذَا مَا وَعَدَنَا اللَّهُ وَرَسُولُهُ (\"And when the believers saw the confederates, they said, 'This is what Allah and His Messenger had promised us'\") — Surah Al-Ahzab, Verse 22.",
          "textUr": "وَلَمَّا رَأَى الْمُؤْمِنُونَ الْأَحْزَابَ قَالُوا هَٰذَا مَا وَعَدَنَا اللَّهُ وَرَسُولُهُ (اور جب ایمان والوں نے اتحادی لشکروں کو دیکھا تو کہا: یہ وہی ہے جس کا اللہ اور اس کے رسول نے ہم سے وعدہ فرمایا تھا) — سورۃ الاحزاب، آیت 22۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "73 Verses.",
          "textUr": "73 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "9 Ruku.",
          "textUr": "9 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Madani.",
          "textUr": "مدنی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in 5 AH after the Battle of the Trench (Ghazwah al-Khandaq) and the expedition against Banu Qurayzah.",
          "textUr": "سنہ 5 ہجری میں غزوۂ خندق اور غزوۂ بنی قریظہ کے بعد نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to comment on the severe conditions of the Battle of the Trench, expose the treachery of the hypocrites and the Jews, abolish the custom of adopted sons, and establish rules of hijab and etiquette for the Mothers of the Believers and Muslim women.",
          "textUr": "غزوۂ خندق کے کٹھن حالات پر تبصرہ کرنے، منافقین و یہود کی غداری بے نقاب کرنے اور منہ بولے بیٹے کی رسم ختم کرنے سمیت ازواجِ مطہرات و مسلمان خواتین کے پردے و آداب مقرر کرنے کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Obedience to the Messenger ﷺ, lessons from the Battle of the Confederates (Ghazwah al-Ahzab), and social and family reforms.",
          "textUr": "اطاعتِ رسول ﷺ، غزوۂ احزاب کے اسباق اور معاشرتی و عائلی اصلاحات۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah addresses ending the lineage attribution of adopted sons, Allah's unseen help in the Battle of the Confederates, the punishment of Banu Qurayzah, the virtues and rulings concerning the wives of the Noble Prophet ﷺ, the command of hijab, and sending blessings (Durood) upon the Prophet ﷺ.",
          "textUr": "اس سورت میں منہ بولے بیٹے کی نسبت ختم کرنے، غزوۂ احزاب میں اللہ کی غیبی مدد، بنی قریظہ کی سزا، نبی کریم ﷺ کی ازواجِ مطہرات کے فضائل و احکام، پردے کا حکم اور نبی ﷺ پر درود بھیجنے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It mentions Yathrib (Madinah Munawwarah) and the setting of the siege during the Battle of the Trench.",
          "textUr": "اس میں یثرب (مدینہ منورہ) اور غزوۂ خندق کے محاصرے کے ماحول کا تذکرہ موجود ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Abu Hurairah (RA): The Messenger of Allah ﷺ said: \"Every prophet has an accepted supplication which he has already made, and I have reserved my supplication as intercession for my Ummah on the Day of Resurrection.\" Moreover, in this Surah, the Prophet ﷺ was declared the Seal of all Prophets (**خَاتَمَ النَّبِيِّينَ** - Verse 40) and the great command to send blessings and peace upon him (Verse 56) was revealed. [Sahih al-Bukhari: 3358, 4797]",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"ہر نبی کے لیے ایک مقبول دعا ہوتی ہے جو اس نے مانگ لی، اور میں نے اپنی دعا قیامت کے دن اپنی امت کی شفاعت کے لیے محفوظ رکھی ہے۔\" نیز اس سورت میں نبی ﷺ کو تمام انبیاء کا خاتم (**خَاتَمَ النَّبِيِّينَ** - آیت 40) اور آپ ﷺ پر درود و سلام بھیجنے کا عظیم حکم (آیت 56) نازل ہوا۔ [صحیح بخاری: 3358، 4797]"
        }
      ]
    },
    "034": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Saba, Urdu: People of Saba (ancient nation of Yemen), English: Saba (Sheba).",
          "textUr": "عربی: سبا، اردو: قومِ سبا (یمن کی قدیم قوم)، انگریزی: Saba (Sheba)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "This Surah narrates the cautionary account of the ingratitude of the prosperous people of \"Saba\" in Yemen and the flood resulting from the collapse of their great dam (Sadd Ma'rib); for this reason, it is named \"Saba\".",
          "textUr": "اس سورت میں یمن کی خوشحال قوم \"سبا\" کی ناشکری اور ان کے عظیم بند (سدِ مآرب) کے ٹوٹنے سے آنے والے سیلاب کا عبرتناک واقعہ بیان ہوا ہے، اسی نسبت سے اس کا نام \"سبا\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "لَقَدْ كَانَ لِسَبَإٍ فِي مَسْكَنِهِمْ آيَةٌ ۖ جَنَّتَانِ عَن يَمِينٍ وَشِمَالٍ (\"There was for [the tribe of] Saba in their dwelling place a sign: two [fields of] gardens on the right and on the left\") — Surah Saba, Verse 15.",
          "textUr": "لَقَدْ كَانَ لِسَبَإٍ فِي مَسْكَنِهِمْ آيَةٌ ۖ جَنَّتَانِ عَن يَمِينٍ وَشِمَالٍ (یقیناً قومِ سبا کے لیے ان کے مسکن میں ایک نشانی تھی، دائیں اور بائیں دو باغ تھے) — سورۃ سبا، آیت 15۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "54 Verses.",
          "textUr": "54 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "6 Ruku.",
          "textUr": "6 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the middle Makkan period.",
          "textUr": "مکی دور کے درمیانی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in refutation of the Makkan disbelievers' denial of the Hour and their rejection of truth out of intoxication with wealth and power, to make clear that ingratitude for blessings destroys nations.",
          "textUr": "کفارِ مکہ کی جانب سے قیامت کے انکار اور دولت و اقتدار کے نشے میں حق کو ٹھکرانے کے رد میں نازل ہوئی تاکہ واضح کیا جائے کہ نعمتوں پر ناشکری قوموں کو تباہ کر دیتی ہے۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Affirmation of the Day of Judgment, the outcome of gratitude for blessings (Dawud and Sulayman AS), and the consequence of ingratitude (the people of Saba).",
          "textUr": "قیامت کا اثبات، نعمتوں پر شکر کا نتیجہ (داؤد و سلیمانؑ) اور ناشکری کا انجام (قومِ سبا)۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah discusses the truth of the Hour, Allah's favors upon Hazrat Dawud and Sulayman (AS) and the subjugation of the jinn, the prosperity and ruin of the people of Saba, and the dispute between misguided leaders and their followers on the Day of Judgment.",
          "textUr": "اس سورت میں قیامت کے برحق ہونے، حضرت داؤد و سلیمان علیہم السلام پر اللہ کے انعامات اور جنات کی تسخیر، قومِ سبا کی خوشحالی و تباہی، اور قیامت کے دن گمراہ سرداروں اور پیروکاروں کے جھگڑے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It contains geographical references to the land of Saba (Ma'rib, Yemen) and the blessed towns of Ash-Sham (Syria/Levant), between which the people of Saba used to travel for trade.",
          "textUr": "اس میں سرزمینِ سبا (مآرب، یمن) اور ملکِ شام کی بابرکت بستیوں (جن کے درمیان قومِ سبا کا تجارتی سفر ہوتا تھا) کا جغرافیائی ذکر ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Farwah ibn Musayk (RA): I came to the Noble Prophet ﷺ and asked: \"O Messenger of Allah! Should I not fight those among my people who reject [Islam]?\" On this occasion, a question was asked about the people of Saba, and the Prophet ﷺ said: \"Saba was the name of a man who had ten sons; six of them settled in Yemen and four went to Ash-Sham.\" [Sunan al-Tirmidhi: 3222 | Sunan Abi Dawud: 3988 (Sahih)]",
          "textUr": "حضرت فروہ بن مسیک رضی اللہ عنہ بیان کرتے ہیں کہ میں نبی کریم ﷺ کی خدمت میں حاضر ہوا اور عرض کیا: یا رسول اللہ! کیا میں اپنی قوم کے منکرین سے قتال نہ کروں؟ اس موقع پر قومِ سبا کے بارے میں سوال ہوا تو آپ ﷺ نے فرمایا: \"سبا ایک شخص کا نام تھا جس کے دس بیٹے تھے، چھ یمن میں آباد ہوئے اور چار شام میں چلے گئے۔\" [سنن ترمذی: 3222 | سنن ابی داؤد: 3988 (صحیح)]"
        }
      ]
    },
    "035": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Fatir (also called \"Al-Mala'ikah\"), Urdu: Originator (Creator without prior example), English: Fatir (Originator).",
          "textUr": "عربی: فاطر (اسے \"الملائکہ\" بھی کہا جاتا ہے)، اردو: پیدا کرنے والا (بغیر نمونے کے تخلیق کرنے والا)، انگریزی: Fatir (Originator)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty's attribute \"Fatir\" (Originator of the heavens and the earth) is mentioned; for this reason, it is named \"Fatir\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ کی صفت \"فاطر\" (آسمانوں اور زمین کا موجد) بیان ہوئی ہے، اسی نسبت سے اس کا نام \"فاطر\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "الْحَمْدُ لِلَّهِ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ جَاعِلِ الْمَلَائِكَةِ رُسُلًا أُولِي أَجْنِحَةٍ (\"[All] praise is [due] to Allah, Creator of the heavens and the earth, [who] made the angels messengers having wings\") — Surah Fatir, Verse 1.",
          "textUr": "الْحَمْدُ لِلَّهِ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ جَاعِلِ الْمَلَائِكَةِ رُسُلًا أُولِي أَجْنِحَةٍ (تمام تعریفیں اللہ کے لیے ہیں جو آسمانوں اور زمین کا پیدا کرنے والا ہے، فرشتوں کو پیغام رساں بنانے والا ہے جن کے دو دو، تین تین اور چار چار پر ہیں) — سورۃ فاطر، آیت 1۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "45 Verses.",
          "textUr": "45 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "5 Ruku.",
          "textUr": "5 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the middle Makkan period.",
          "textUr": "مکی دور کے درمیانی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in response to the Makkan polytheists' denial of the Prophet ﷺ and their persistence in shirk under the deception of Satan.",
          "textUr": "مشرکینِ مکہ کی جانب سے نبی ﷺ کو جھٹلانے اور شیطان کے دھوکے میں آ کر شرک پر اڑے رہنے کے رد میں نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Pure Tawhid, Allah's mercy and power, awareness of Satan's enmity, and the virtue of knowledge and reverence (khashyah).",
          "textUr": "توحیدِ خالص، اللہ کی رحمت و قدرت، شیطان کی دشمنی سے آگاہی اور علم و خشیت کی فضیلت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes the creation of angels, the impossibility of anyone withholding Allah's mercy, regarding Satan as an open enemy, the creation of rain, diverse fruits, and mountains, the fear of Allah among the knowledgeable (Ulama), and the gratitude of the people of Paradise.",
          "textUr": "اس سورت میں فرشتوں کی تخلیق، اللہ کی رحمت کو کسی کے نہ روک سکنے، شیطان کو کھلا دشمن سمجھنے، بارش و رنگا رنگ پھلوں اور پہاڑوں کی تخلیق، علماء کی خشیتِ الٰہی اور اہلِ جنت کے شکر کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It depicts natural scenery of mountains of varying colors (white, red, and deep black, Verse 27) and sweet and salty seas.",
          "textUr": "اس میں مختلف رنگوں کے پہاڑوں (سفید، سرخ اور گہرے سیاہ، آیت 27) اور میٹھے و کھارے سمندروں کا قدرتی منظر بیان ہوا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Abu ad-Darda (RA): The Messenger of Allah ﷺ recited the verse **ثُمَّ أَوْرَثْنَا الْكِتَابَ الَّذِينَ اصْطَفَيْنَا مِنْ عِبَادِنَا ۖ فَمِنْهُمْ ظَالِمٌ لِّنَفْسِهِ وَمِنْهُم مُّقْتَصِدٌ وَمِنْهُمْ سَابِقٌ بِالْخَيْرَاتِ بِإِذْنِ اللَّهِ** (Surah Fatir: 32) and said: \"All of them (these three categories of the Ummah of Muhammad ﷺ) will enter Paradise.\" [Musnad Ahmad: 21712 | Al-Mustadrak al-Hakim: 3580 (Sahih)]",
          "textUr": "حضرت ابو الدرداء رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے آیت **ثُمَّ أَوْرَثْنَا الْكِتَابَ الَّذِينَ اصْطَفَيْنَا مِنْ عِبَادِنَا ۖ فَمِنْهُمْ ظَالِمٌ لِّنَفْسِهِ وَمِنْهُم مُّقْتَصِدٌ وَمِنْهُمْ سَابِقٌ بِالْخَيْرَاتِ بِإِذْنِ اللَّهِ** (سورۃ فاطر: 32) کی تلاوت فرمائی اور فرمایا: \"یہ سب (امتِ محمدیہ کے تینوں طبقات) جنت میں داخل ہوں گے۔\" [مسند احمد: 21712 | مستدرک حاکم: 3580 (صحیح)]"
        }
      ]
    },
    "036": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Ya-Sin, Urdu: Huruf-e-Muqatta'at (Ya-Sin), English: Ya-Sin.",
          "textUr": "عربی: يٰس، اردو: حروفِ مقطعات (يٰس)، انگریزی: Ya-Sin."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "This Surah begins with the disjointed letters (Huruf-e-Muqatta'at) \"Ya-Sin\"; for this reason, it is named \"Ya-Sin\".",
          "textUr": "اس سورت کا آغاز حروفِ مقطعات \"يٰس\" سے ہوتا ہے، اسی نسبت سے اس کا نام \"يٰس\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "يس ﴿١﴾ وَالْقُرْآنِ الْحَكِيمِ ﴿٢﴾ إِنَّكَ لَمِنَ الْمُرْسَلِينَ (\"Ya-Sin. By the wise Qur'an, indeed you are from among the messengers\") — Surah Ya-Sin, Verses 1–3.",
          "textUr": "يس ﴿١﴾ وَالْقُرْآنِ الْحَكِيمِ ﴿٢﴾ إِنَّكَ لَمِنَ الْمُرْسَلِينَ (يٰس۔ حکمت والے قرآن کی قسم! بے شک آپ یقیناً رسولوں میں سے ہیں) — سورۃ يٰس، آیت 1-3۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "83 Verses.",
          "textUr": "83 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "5 Ruku.",
          "textUr": "5 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed between the middle and late Makkan period.",
          "textUr": "مکی دور کے درمیانی سے آخری حصے کے درمیان نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in response to the denial by Quraysh of Makkah that he was a Messenger of Allah and their claim that resurrection after death is impossible.",
          "textUr": "قریشِ مکہ کے اس انکار کے جواب میں نازل ہوئی کہ آپ اللہ کے رسول نہیں ہیں اور مرنے کے بعد دوبارہ زندہ ہونا ناممکن ہے۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Affirmation of the Messengership of Muhammad ﷺ, Tawhid, and rational and cosmic proofs of resurrection after death (the Hereafter).",
          "textUr": "رسالتِ محمدی ﷺ کا اثبات، توحید اور بعث بعد الموت (آخرت) کے عقلی و کائناتی دلائل۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah bears witness to the Prophethood of Muhammad ﷺ by swearing by the Qur'an, narrates the story of the three messengers to the people of the town (Antioch) and the martyrdom of Habib al-Najjar, highlights signs of Allah's power in the universe, and describes the blowing of the Trumpet and the states of the people of Paradise and Hellfire.",
          "textUr": "اس سورت میں قرآن کی قسم کھا کر نبوتِ محمدی ﷺ کی گواہی، اصحابِ قریہ (انطاکیہ) کے تین رسولوں اور حبیب نجار کی شہادت کا واقعہ، کائنات میں قدرتِ الٰہی کی نشانیاں، صور پھونکے جانے اور اہلِ جنت و جہنم کے احوال بیان ہوئے ہیں۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It mentions a town (identified by commentators as Antioch, Syria) to which three messengers were sent.",
          "textUr": "اس میں ایک بستی (مفسرین کے نزدیک انطاکیہ، شام) کا تذکرہ ہے جہاں تین رسول بھیجے گئے تھے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Ma'qil ibn Yasar (RA): The Messenger of Allah ﷺ said: \"Surah Ya-Sin is the heart of the Qur'an; whoever recites it seeking the pleasure of Allah and the abode of the Hereafter will be forgiven, and recite it over your dying ones (those near death).\" [Musnad Ahmad: 20300 | Sunan Abi Dawud: 3121 | Sunan al-Nasa'i al-Kubra: 10913]",
          "textUr": "حضرت معقل بن یسار رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"سورۃ يٰس قرآن کا دل ہے، جو شخص اسے اللہ کی رضا اور آخرت کے گھر کی طلب کے لیے پڑھتا ہے اس کی مغفرت کر دی جاتی ہے، اور اسے اپنے مرنے والوں (قریب المرگ لوگوں) کے پاس پڑھا کرو۔\" [مسند احمد: 20300 | سنن ابی داؤد: 3121 | سنن نسائی فی الکبریٰ: 10913]"
        }
      ]
    },
    "037": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: As-Saffat, Urdu: Those who stand in ranks (Angels), English: As-Saffat (Those who set the Ranks).",
          "textUr": "عربی: الصافات، اردو: صفیں باندھنے والے (فرشتے)، انگریزی: As-Saffat (Those who set the Ranks)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the angels who stand in ranks (As-Saffat) to worship and carry out His commands; for this reason, it is named \"As-Saffat\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے صف باندھ کر عبادت اور حکم بجا لانے والے فرشتوں (الصافات) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"الصافات\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَالصَّافَّاتِ صَفًّا (\"By those [angels] lined up in rows\") — Surah As-Saffat, Verse 1.",
          "textUr": "وَالصَّافَّاتِ صَفًّا (قسم ہے صف باندھنے والے فرشتوں کی) — سورۃ الصافات، آیت 1۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "182 Verses.",
          "textUr": "182 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "5 Ruku.",
          "textUr": "5 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the middle Makkan period.",
          "textUr": "مکی دور کے درمیانی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to refute the false beliefs of the Makkan polytheists who claimed angels were Allah's daughters, attributed kinship between Him and the jinn, and mocked the Hereafter.",
          "textUr": "مشرکینِ مکہ کے فرشتوں کو اللہ کی بیٹیاں قرار دینے، جنات سے رشتہ جوڑنے اور آخرت کا مذاق اڑانے کے عقائدِ باطلہ کی تردید کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Pure Tawhid, refutation of polytheistic beliefs, reward and punishment in the Hereafter, and Allah's support for the Prophets.",
          "textUr": "توحیدِ خالص، شرکیہ عقائد کی تردید، آخرت کی سزا و جزا اور انبیاء کی نصرت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes devils being struck by shooting stars, dialogues between the people of Paradise and Hell, and the accounts of Prophets Nuh, Ibrahim (including the great event of the sacrifice of Isma'il AS), Musa and Harun, Ilyas, Lut, and Yunus (AS).",
          "textUr": "اس سورت میں شیاطین کو شہابِ ثاقب مارے جانے، اہلِ جنت و جہنم کے مکالمات، اور حضرت نوح، ابراہیم (اور ذبحِ اسماعیلؑ کا عظیم واقعہ)، موسیٰ و ہارون، الیاس، لوط اور یونس علیہم السلام کے واقعات بیان ہوئے ہیں۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It features the background of Makkah Mukarramah (the place of sacrifice), Sodom (the people of Lut), Ba'labakk (the city of the people of Ilyas, Verse 125), and Nineveh (the town of Hazrat Yunus AS).",
          "textUr": "اس میں مکہ مکرمہ (قربانی کا مقام)، سدوم (قومِ لوط)، بعلبک (قومِ الیاس کا شہر، آیت 125) اور نینوا (حضرت یونسؑ کی بستی) کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Abdullah ibn Umar (RA): The Messenger of Allah ﷺ used to command us to keep the prayer brief, and he would recite Surah As-Saffat in prayer. [Sunan al-Nasa'i: 949 | Musnad Ahmad: 4653 (Sahih)]",
          "textUr": "حضرت عبداللہ بن عمر رضی اللہ عنہما بیان کرتے ہیں کہ رسول اللہ ﷺ ہمیں نماز میں تخفیف (اختصار) کا حکم دیتے تھے اور نماز میں سورۃ الصافات کی تلاوت فرمایا کرتے تھے۔ [سنن نسائی: 949 | مسند احمد: 4653 (صحیح)]"
        }
      ]
    },
    "038": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Sad, Urdu: Huruf-e-Muqatta'at (Sad), English: Sad.",
          "textUr": "عربی: ص، اردو: حرفِ مقطعات (ص)، انگریزی: Sad."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "This Surah begins with the disjointed letter (Huruf-e-Muqatta'at) \"Sad\"; for this reason, it is named \"Sad\".",
          "textUr": "اس سورت کا آغاز حرفِ مقطعات \"ص\" سے ہوتا ہے، اسی نسبت سے اس کا نام \"ص\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "ص ۚ وَالْقُرْآنِ ذِي الذِّكْرِ (\"Sad. By the Qur'an containing reminder\") — Surah Sad, Verse 1.",
          "textUr": "ص ۚ وَالْقُرْآنِ ذِي الذِّكْرِ (ص۔ نصیحت بھرے قرآن کی قسم!) — سورۃ ص، آیت 1۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "88 Verses.",
          "textUr": "88 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "5 Ruku.",
          "textUr": "5 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the middle Makkan period (around the time Hazrat Hamzah RA and Hazrat Umar RA accepted Islam).",
          "textUr": "مکی دور کے درمیانی حصے میں (حضرت حمزہؓ اور حضرت عمرؓ کے قبولِ اسلام کے آس پاس) نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in response to the arrogance of the Quraysh leaders when they went to Abu Talib to complain against the Prophet ﷺ and expressed astonishment at how all deities had been replaced by a single God.",
          "textUr": "قریش کے سرداروں کے ابو طالب کے پاس جا کر نبی ﷺ کی شکایت کرنے اور اس تعجب پر کہ تمام معبودوں کی جگہ ایک ہی معبود کیسے بنا دیا گیا، ان کے تکبر کے جواب میں نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Tawhid, the repentance and turning to Allah of the Prophets, and the end of arrogance (Iblis and the disbelievers).",
          "textUr": "توحید، انبیاء کی توبہ و انابت اور تکبر (ابلیس و کفار) کا انجام۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah discusses the arrogance of Quraysh, the destruction of previous rebellious nations, the repentance and justice of Hazrat Dawud (AS), the trial and supplication of Hazrat Sulayman (AS), the patience and healing of Hazrat Ayyub (AS), and the story of Adam and Iblis.",
          "textUr": "اس سورت میں قریش کے تکبر، پچھلی سرکش قوموں کی ہلاکت، حضرت داؤد علیہ السلام کی توبہ و عدل، حضرت سلیمان علیہ السلام کی آزمائش و دعا، حضرت ایوب علیہ السلام کے صبر و شفا اور قصۂ آدم و ابلیس کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It includes references to the land of Palestine and Ash-Sham (the kingdom of Hazrat Dawud and Sulayman AS).",
          "textUr": "اس میں سرزمینِ فلسطین و شام (حضرت داؤد و سلیمانؑ کی مملکت) کا تذکرہ موجود ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Abdullah ibn Abbas (RA): The prostration of recitation in Surah Sad (Verse 24) is not among the obligatory prostrations ('aza'im as-sujud), yet I saw the Noble Prophet ﷺ prostrate in it. [Sahih al-Bukhari: 1069, 3422]",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما بیان کرتے ہیں کہ سورۃ ص میں سجدۂ تلاوت (آیت 24) عزائمِ سجود (واجب سجدوں) میں سے نہیں ہے، تاہم میں نے نبی کریم ﷺ کو اس میں سجدہ کرتے ہوئے دیکھا ہے۔ [صحیح بخاری: 1069، 3422]"
        }
      ]
    },
    "039": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Az-Zumar, Urdu: Groups (Troops), English: Az-Zumar (The Troops / Groups).",
          "textUr": "عربی: الزمر، اردو: گروہ (جتھے)، انگریزی: Az-Zumar (The Troops / Groups)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "At the end of this Surah, the scene of the disbelievers being driven in groups to Hellfire and the believers being led in groups to Paradise on the Day of Judgment is depicted; for this reason, it is named \"Az-Zumar\".",
          "textUr": "اس سورت کے آخر میں قیامت کے دن کافروں کے گروہ در گروہ جہنم کی طرف اور مومنوں کے گروہ در گروہ جنت کی طرف لے جائے جانے کا منظر بیان ہوا ہے، اسی نسبت سے اس کا نام \"الزمر\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَسِيقَ الَّذِينَ اتَّقَوْا رَبَّهُمْ إِلَى الْجَنَّةِ زُمَرًا (\"But those who feared their Lord will be driven to Paradise in groups\") — Surah Az-Zumar, Verse 73.",
          "textUr": "وَسِيقَ الَّذِينَ اتَّقَوْا رَبَّهُمْ إِلَى الْجَنَّةِ زُمَرًا (اور جو لوگ اپنے رب سے ڈرتے رہے انہیں گروہ در گروہ جنت کی طرف لے جایا جائے گا) – سورۃ الزمر، آیت 73۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "75 Verses.",
          "textUr": "75 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "8 Ruku.",
          "textUr": "8 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed between the middle and late Makkan period (during the time of the migration to Abyssinia).",
          "textUr": "مکی دور کے درمیانی سے آخری حصے کے درمیان (ہجرتِ حبشہ کے زمانے میں) نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to refute the false excuse of the Makkan polytheists that they worshipped idols only to bring them closer to Allah, and to give sinners hope in Allah's mercy.",
          "textUr": "مشرکینِ مکہ کے اس عذرِ باطل کے رد میں نازل ہوئی کہ ہم بتوں کی پوجا صرف اس لیے کرتے ہیں تاکہ وہ ہمیں اللہ کے قریب کر دیں، نیز گناہگاروں کو اللہ کی رحمت کی امید دلانے کے لیے اتری۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Sincerity in worship (Ikhlas), pure Tawhid, and the glad tidings not to despair of Allah's mercy.",
          "textUr": "اخلاصِ عبادت، توحیدِ خالص اور اللہ کی رحمت سے مایوس نہ ہونے کی بشارت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah commands making religion purely for Allah, refutes the polytheists' false belief in intercession, affirms the Qur'an as the best speech, gives glad tidings of repentance and mercy to sinners (Verse 53), and describes the blowing of the Trumpet and the groups of Paradise and Hell.",
          "textUr": "اس سورت میں دین کو اللہ کے لیے خالص کرنے کا حکم، مشرکین کے سفارش کے جھوٹے عقیدے کی تردید، قرآن کے بہترین کلام ہونے، گناہگاروں کو توبہ و رحمت کی خوشخبری (آیت 53) اور نفخِ صور و جنت و جہنم کے گروہوں کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or town is named in it; rather, the vastness of Allah's earth for migrating in the path of Allah is mentioned (Verse 10).",
          "textUr": "اس میں کسی مخصوص شہر یا بستی کا نام نہیں لیا گیا، بلکہ ہجرت فی سبیل اللہ کے لیے اللہ کی زمین کی وسعت کا ذکر ہے (آیت 10)۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Aishah (RA): The Messenger of Allah ﷺ used to recite Surah Az-Zumar and Surah Bani Isra'il (Al-Isra) every night before sleeping. [Sunan al-Tirmidhi: 2920, 3405 (Sahih)] Furthermore, Hazrat Ibn Abbas (RA) states that the verse **قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ** (Surah Az-Zumar: 53) was revealed concerning those who had committed major sins before accepting Islam and were despairing of forgiveness. [Sahih al-Bukhari: 4810 | Sahih Muslim: 122]",
          "textUr": "حضرت عائشہ رضی اللہ عنہا سے روایت ہے کہ رسول اللہ ﷺ ہر رات سونے سے پہلے سورۃ الزمر اور سورۃ بنی اسرائیل (الاسراء) کی تلاوت فرمایا کرتے تھے۔ [سنن ترمذی: 2920، 3405 (صحیح)] نیز حضرت ابن عباسؓ فرماتے ہیں کہ آیت **قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ** (سورۃ الزمر: 53) ان لوگوں کے بارے میں نازل ہوئی جو اسلام لانے سے پہلے بڑے گناہوں میں ملوث تھے اور مغفرت سے مایوس ہو رہے تھے۔ [صحیح بخاری: 4810 | صحیح مسلم: 122]"
        }
      ]
    },
    "040": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Ghafir (also called \"Al-Mu'min\"), Urdu: The Forgiver, English: Ghafir (The Forgiver).",
          "textUr": "عربی: غافر (اسے \"المؤمن\" بھی کہا جاتا ہے)، اردو: بخشنے والا، انگریزی: Ghafir (The Forgiver)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "The third verse of the Surah mentions Allah Almighty's attribute \"Ghafir adh-Dhanb\" (Forgiver of sin); for this reason, it is named \"Ghafir\" (and due to the faith-inspiring story of a believing man from Pharaoh's family, it is also called \"Al-Mu'min\").",
          "textUr": "سورت کی تیسری آیت میں اللہ تعالیٰ کی صفت \"غافر الذنب\" (گناہ بخشنے والا) بیان ہوئی ہے، اسی نسبت سے اس کا نام \"غافر\" رکھا گیا (اور آلِ فرعون کے ایک مومن شخص کے ایمان افروز واقعے کی وجہ سے اسے \"المؤمن\" بھی کہتے ہیں)۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "غَافِرِ الذَّنبِ وَقَابِلِ التَّوْبِ شَدِيدِ الْعِقَابِ ذِي الطَّوْلِ (\"The forgiver of sin, acceptor of repentance, severe in punishment, owner of abundance\") — Surah Ghafir, Verse 3.",
          "textUr": "غَافِرِ الذَّنبِ وَقَابِلِ التَّوْبِ شَدِيدِ الْعِقَابِ ذِي الطَّوْلِ (گناہ بخشنے والا، توبہ قبول کرنے والا، سخت عذاب دینے والا اور بڑے فضل والا ہے) – سورۃ غافر، آیت 3۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "85 Verses.",
          "textUr": "85 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "9 Ruku.",
          "textUr": "9 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the late Makkan period.",
          "textUr": "مکی دور کے آخری حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed at a time when the leaders of Quraysh in Makkah were plotting to assassinate the Noble Prophet ﷺ, so as to present the example of a believing man from Pharaoh's family who defended Hazrat Musa (AS) in Pharaoh's court.",
          "textUr": "قریشِ مکہ کے سرداروں کی جانب سے نبی کریم ﷺ کے قتل کی سازشوں کے وقت نازل ہوئی تاکہ آلِ فرعون کے ایک مومن شخص کی مثال پیش کی جائے جس نے فرعون کے دربار میں حضرت موسیٰؑ کا دفاع کیا تھا۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The struggle between truth and falsehood, acceptance of supplication (du'a), the consequence of arrogance, and Allah's help.",
          "textUr": "حق و باطل کی کشمکش، دعا کی قبولیت، تکبر کا انجام اور اللہ کی نصرت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah mentions the prayer of the angels bearing the Throne for the believers, the powerful address of the believer from Pharaoh's family, Pharaoh's order to build a lofty tower (Sarh), the command to supplicate to Allah (Verse 60), and the promise of help for the Prophets.",
          "textUr": "اس سورت میں حاملینِ عرش فرشتوں کی مومنوں کے لیے دعا، آلِ فرعون کے مومن کا پرزور خطاب، فرعون کا صرح (اونچا محل) بنوانے کا حکم، اللہ سے دعا مانگنے کا حکم (آیت 60) اور انبیاء کی نصرت کا وعدہ بیان ہوا ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It contains the setting of Egypt (Pharaoh's kingdom and the construction of his lofty tower).",
          "textUr": "اس میں مصر (فرعون کی سلطنت اور اس کے اونچے محل کی تعمیر) کا پس منظر موجود ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Nu'man ibn Bashir (RA): The Messenger of Allah ﷺ recited the verse **وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ** (Surah Ghafir: 60) and said: \"Supplication (du'a) itself is worship.\" [Sunan Abi Dawud: 1479 | Sunan al-Tirmidhi: 2969, 3247 (Sahih)]",
          "textUr": "حضرت نعمان بن بشیر رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے آیت **وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ** (سورۃ غافر: 60) کی تلاوت فرمائی اور فرمایا: \"دعا ہی عین عبادت ہے۔\" [سنن ابی داؤد: 1479 | سنن ترمذی: 2969، 3247 (صحیح)]"
        }
      ]
    },
    "041": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Fussilat (also called \"Ha-Mim As-Sajdah\"), Urdu: Clearly and elaborately explained, English: Fussilat (Explained in Detail).",
          "textUr": "عربی: فصلت (اسے \"حٰم السجدہ\" بھی کہا جاتا ہے)، اردو: واضح اور مفصل بیان کی گئی، انگریزی: Fussilat (Explained in Detail)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "The third verse of the Surah states that the verses of the Noble Qur'an have been explained in detail and made clear (Fussilat ayatuhu); for this reason, it is named \"Fussilat\".",
          "textUr": "سورت کی تیسری آیت میں قرآن مجید کی یہ صفت بیان ہوئی ہے کہ اس کی آیات کو کھول کر واضح اور مفصل بیان کیا گیا ہے (فُصِّلَتْ آيَاتُهُ)، اسی نسبت سے اس کا نام \"فصلت\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "كِتَابٌ فُصِّلَتْ آيَاتُهُ قُرْآنًا عَرَبِيًّا لِّقَوْمٍ يَعْلَمُونَ (\"A Book whose verses have been detailed, an Arabic Qur'an for a people who know\") — Surah Fussilat, Verse 3.",
          "textUr": "كِتَابٌ فُصِّلَتْ آيَاتُهُ قُرْآنًا عَرَبِيًّا لِّقَوْمٍ يَعْلَمُونَ (یہ ایک ایسی کتاب ہے جس کی آیات کو کھول کر واضح بیان کر دیا گیا ہے، عربی قرآن کی صورت میں، ان لوگوں کے لیے جو علم رکھتے ہیں) – سورۃ فصلت، آیت 3۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "54 Verses.",
          "textUr": "54 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "6 Ruku.",
          "textUr": "6 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the middle Makkan period (around the time Hazrat Hamzah RA accepted Islam).",
          "textUr": "مکی دور کے درمیانی حصے میں (حضرت حمزہ رضی اللہ عنہ کے قبولِ اسلام کے آس پاس) نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "In response to the Quraysh leader Utbah ibn Rabi'ah's attempt to dissuade the Noble Prophet ﷺ from calling to Islam by offering him wealth and rulership, the Prophet ﷺ recited this very Surah to him.",
          "textUr": "قریش کے سردار عتبہ بن ربیعہ کی جانب سے نبی کریم ﷺ کو مال و حکومت کی پیشکش کر کے دعوتِ اسلام سے روکنے کی کوشش کے جواب میں نبی ﷺ نے یہی سورت تلاوت کر کے سنائی تھی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The truth of the Qur'an, steadfastness upon Tawhid, and the end of those who deny the truth in this world and the Hereafter.",
          "textUr": "قرآن کی حقانیت، توحید پر استقامت اور منکرینِ حق کا دنیا و آخرت میں انجام۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah warns those who turn away from the Qur'an, describes the creation of the heavens and the earth in six days, the destruction of the peoples of Ad and Thamud, the testimony of a person's own limbs (ears, eyes, and skin) on the Day of Judgment, and the glad tidings of angels descending upon those who remain steadfast.",
          "textUr": "اس سورت میں قرآن سے منہ موڑنے والوں کو تنبیہ، آسمان و زمین کی تخلیق کے چھ دنوں کا بیان، قومِ عاد و ثمود کی تباہی، قیامت کے دن انسان کے اپنے اعضاء (کان، آنکھ اور جلد) کی گواہی اور استقامت اختیار کرنے والوں پر فرشتوں کے اترنے کی خوشخبری بیان ہوئی ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It contains the geographical background of the regions of the people of Ad (Al-Ahqaf) and the people of Thamud (Al-Hijr).",
          "textUr": "اس میں قومِ عاد (احقاف) اور قومِ ثمود (حجر) کے علاقوں کا پس منظر موجود ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Jabir ibn Abdullah (RA): The leaders of Quraysh sent Utbah ibn Rabi'ah to the Messenger of Allah ﷺ with an offer of compromise, so in response the Prophet ﷺ began reciting from the opening verses of Surah Fussilat (Ha-Mim As-Sajdah) and prostrated upon reaching the verse of prostration (Verse 38), hearing which Utbah returned stunned. [Musnad Abi Ya'la: 1818 | Tafsir Ibn Kathir (Isnaduhu Hasan)] Also, it is narrated from Hazrat Abu Hurairah (RA) in Sahih Muslim that when the son of Adam prostrates in the Surahs containing a prostration of recitation (which includes Surah Fussilat), Satan withdraws weeping. [Sahih Muslim: 81]",
          "textUr": "حضرت جابر بن عبداللہ رضی اللہ عنہما بیان کرتے ہیں کہ قریش کے سرداروں نے عتبہ بن ربیعہ کو رسول اللہ ﷺ کے پاس مصالحت کی پیشکش لے کر بھیجا، تو آپ ﷺ نے اس کے جواب میں سورۃ فصلت (حٰم السجدہ) کی ابتدائی آیات سے تلاوت شروع کی اور سجدے کی آیت (آیت 38) پر پہنچ کر سجدہ کیا، جسے سن کر عتبہ مبہوت ہو کر واپس لوٹا۔ [مسند ابی یعلیٰ: 1818 | تفسیر ابن کثیر (اسنادہ حسن)] نیز صحیح مسلم میں حضرت ابوہریرہؓ سے مروی ہے کہ سجدۂ تلاوت والی سورتوں (جن میں سورۃ فصلت بھی ہے) میں جب ابنِ آدم سجدہ کرتا ہے تو شیطان روتا ہوا الگ ہٹ جاتا ہے۔ [صحیح مسلم: 81]"
        }
      ]
    },
    "042": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Ash-Shuraa, Urdu: Mutual consultation, English: Ash-Shuraa (The Consultation).",
          "textUr": "عربی: الشوریٰ، اردو: باہمی مشورہ، انگریزی: Ash-Shuraa (The Consultation)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "Verse 38 of this Surah states a fundamental collective quality of true believers—that their affairs are decided through mutual consultation (Shura); for this reason, it is named \"Ash-Shuraa\".",
          "textUr": "اس سورت کی آیت 38 میں سچے مومنوں کی ایک بنیادی اجتماعی صفت یہ بیان کی گئی ہے کہ ان کے معاملات باہمی مشورے (شوریٰ) سے طے پاتے ہیں، اسی نسبت سے اس کا نام \"الشوریٰ\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَالَّذِينَ اسْتَجَابُوا لِرَبِّهِمْ وَأَقَامُوا الصَّلَاةَ وَأَمْرُهُمْ شُورَىٰ بَيْنَهُمْ (\"And those who have responded to their Lord and established prayer and whose affair is [determined by] consultation among themselves\") — Surah Ash-Shuraa, Verse 38.",
          "textUr": "وَالَّذِينَ اسْتَجَابُوا لِرَبِّهِمْ وَأَقَامُوا الصَّلَاةَ وَأَمْرُهُمْ شُورَىٰ بَيْنَهُمْ (اور جنہوں نے اپنے رب کا حکم مانا اور نماز قائم کی اور ان کا معاملہ آپس کے مشورے سے چلتا ہے) – سورۃ الشوریٰ، آیت 38۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "53 Verses.",
          "textUr": "53 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "5 Ruku.",
          "textUr": "5 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the late Makkan period.",
          "textUr": "مکی دور کے آخری حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in response to the objection of the Makkan polytheists asking why the message of all prophets appears different, so as to clarify that the foundational religion of all Prophets (Tawhid) is one and the same.",
          "textUr": "مشرکینِ مکہ کے اس اعتراض کے جواب میں نازل ہوئی کہ تمام نبیوں کا پیغام الگ الگ کیوں نظر آتا ہے، تاکہ واضح کیا جائے کہ تمام انبیاء کا بنیادی دین (توحید) ایک ہی ہے۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Unity of the religion of all Prophets, Tawhid, mutual consultation (Shura), and the types of revelation (Wahy).",
          "textUr": "تمام انبیاء کے دین کی وحدت، توحید، باہمی مشاورت اور وحی کی اقسام۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah explains the single origin of the laws of all Prophets, avoiding sectarianism, the qualities of believers (prayer, consultation, spending in charity, and forgiving), Allah's decree and distribution of provision, and the three ways Allah speaks to human beings.",
          "textUr": "اس سورت میں تمام انبیاء کی شریعتوں کی اصل ایک ہونے، تفرقہ بازی سے بچنے، مومنوں کی صفات (نماز، شوریٰ، انفاق اور معاف کرنا)، اللہ کی تقدیر و رزق کی تقسیم اور اللہ کے انسان سے کلام کرنے کے تین طریقوں کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It mentions warning Umm al-Qura (Makkah Mukarramah) and the surrounding areas (Verse 7).",
          "textUr": "اس میں ام القریٰ (مکہ مکرمہ) اور اس کے ارد گرد کے علاقوں کو ڈرانے کا ذکر ہے (آیت 7)۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Abdullah ibn Abbas (RA): When the verse **قُل لَّا أَسْأَلُكُمْ عَلَيْهِ أَجْرًا إِلَّا الْمَوَدَّةَ فِي الْقُرْبَىٰ** (\"Say, 'I do not ask you for this message any payment [but] only good will through kinship'\" — Surah Ash-Shuraa: 23) was revealed, the Prophet ﷺ said: \"I have kinship ties with every clan of Quraysh, so observe the bond of kinship between me and yourselves.\" [Sahih al-Bukhari: 4818]",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما سے روایت ہے کہ جب آیت **قُل لَّا أَسْأَلُكُمْ عَلَيْهِ أَجْرًا إِلَّا الْمَوَدَّةَ فِي الْقُرْبَىٰ** (کہہ دیجیے میں اس تبلیغ پر تم سے کوئی اجرت نہیں مانگتا سوائے قرابت داری کی محبت کے – سورۃ الشوریٰ: 23) نازل ہوئی تو آپ ﷺ نے فرمایا: \"قریش کے ہر خاندان سے میری قرابت داری ہے، پس تم میرے اور اپنے درمیان اس رشتہ داری کا لحاظ رکھو۔\" [صحیح بخاری: 4818]"
        }
      ]
    },
    "043": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Az-Zukhruf, Urdu: Ornaments of gold (gold and silver), English: Az-Zukhruf (The Ornaments of Gold).",
          "textUr": "عربی: الزخرف، اردو: سونے کی آرائش (سونا چاندی)، انگریزی: Az-Zukhruf (The Ornaments of Gold)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "This Surah highlights the insignificance of worldly wealth and ornaments of gold and silver (Zukhruf)—stating that were it not for the fear of all people becoming disbelievers, Allah would have made the roofs and stairways of the disbelievers' houses out of silver and gold; for this reason, it is named \"Az-Zukhruf\".",
          "textUr": "اس سورت میں دنیاوی مال و دولت اور سونے چاندی کی آرائش (زخرف) کی بے حقیقتی بیان کی گئی ہے کہ اگر تمام لوگوں کے کافر ہو جانے کا اندیشہ نہ ہوتا تو اللہ کافروں کے گھروں کی چھتیں اور سیڑھیاں سونے چاندی کی بنا دیتا، اسی نسبت سے اس کا نام \"الزخرف\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَلِبُيُوتِهِمْ أَبْوَابًا وَسُرُرًا عَلَيْهَا يَتَّكِئُونَ ﴿٣٤﴾ وَزُخْرُفًا ۚ وَإِن كُلُّ ذَٰلِكَ لَمَّا مَتَاعُ الْحَيَاةِ الدُّنْيَا (\"And for their houses—doors and couches [of silver] upon which to recline, and gold ornament. But all that is not but the enjoyment of worldly life\") — Surah Az-Zukhruf, Verses 34–35.",
          "textUr": "وَلِبُيُوتِهِمْ أَبْوَابًا وَسُرُرًا عَلَيْهَا يَتَّكِئُونَ ﴿٣٤﴾ وَزُخْرُفًا ۚ وَإِن كُلُّ ذَٰلِكَ لَمَّا مَتَاعُ الْحَيَاةِ الدُّنْيَا (اور ان کے گھروں کے دروازے اور تخت جن پر وہ ٹیک لگاتے، اور سونے کی آرائش بنا دیتے، اور یہ سب کچھ محض دنیوی زندگی کا سامان ہے) – سورۃ الزخرف، آیت 34-35۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "89 Verses.",
          "textUr": "89 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "7 Ruku.",
          "textUr": "7 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the late Makkan period.",
          "textUr": "مکی دور کے آخری حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in response to the arrogance of the Quraysh leaders asking why Prophethood was not sent down to a prominent wealthy chief of Makkah or Ta'if, and in refutation of the polytheists' obstinate objections regarding Hazrat Isa (AS).",
          "textUr": "قریش کے سرداروں کے اس غرور کے جواب میں نازل ہوئی کہ نبوت مکہ یا طائف کے کسی بڑے مالدار سردار پر کیوں نازل نہ ہوئی، اور حضرت عیسیٰ علیہ السلام کے حوالے سے مشرکین کے کٹ حجتی پر مبنی اعتراضات کے رد میں اتری۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Worthlessness of worldly wealth and gold, pure Tawhid, and the biographies of the Prophets.",
          "textUr": "دنیاوی مال و زر کی بے وقعتی، توحیدِ خالص اور انبیاء کی سیرت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah mentions the Qur'an being in the Preserved Tablet (Lawh al-Mahfuz), refutes calling angels Allah's daughters, recounts the stories of Hazrat Ibrahim, Musa, and Isa (AS), the cry of the inhabitants of Hell to its keeper (Malik), and the blessings of the people of Paradise.",
          "textUr": "اس سورت میں قرآن کے لوحِ محفوظ میں ہونے، فرشتوں کو اللہ کی بیٹیاں کہنے کی تردید، حضرت ابراہیم، موسیٰ اور عیسیٰ علیہم السلام کے واقعات، دوزخیوں کی داروغۂ جہنم (مالک) سے فریاد اور اہلِ جنت کے انعامات کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It contains geographical references to Al-Qaryatayn (the two major cities, namely Makkah and Ta'if, Verse 31) and Egypt (Pharaoh's kingdom).",
          "textUr": "اس میں القریتین (دو بڑے شہر یعنی مکہ اور طائف، آیت 31) اور مصر (سلطنتِ فرعون) کا جغرافیائی حوالہ موجود ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Abu Hurairah (RA): Regarding the context of the verse **وَلَمَّا ضُرِبَ ابْنُ مَرْيَمَ مَثَلًا إِذَا قَوْمُكَ مِنْهُ يَصِدُّونَ** (Surah Az-Zukhruf: 57), the Messenger of Allah ﷺ said: \"The follower of every prophet follows him; and when Quraysh disputed by citing the example of Hazrat Isa (AS), Allah clarified that he was merely a chosen servant made an example for the Children of Israel.\" [Musnad Ahmad: 22216 | Sunan al-Tirmidhi: 3253 (Hasan Sahih)]",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے آیت **وَلَمَّا ضُرِبَ ابْنُ مَرْيَمَ مَثَلًا إِذَا قَوْمُكَ مِنْهُ يَصِدُّونَ** (سورۃ الزخرف: 57) کے پس منظر میں فرمایا: \"ہر نبی کا امتی اس کی پیروی کرتا ہے، اور جب قریش نے حضرت عیسیٰؑ کی مثال پیش کر کے جھگڑا کیا تو اللہ نے واضح کیا کہ وہ محض ایک برگزیدہ بندے تھے جنہیں بنی اسرائیل کے لیے نمونہ بنایا گیا۔\" [مسند احمد: 22216 | سنن ترمذی: 3253 (حسن صحیح)]"
        }
      ]
    },
    "044": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Ad-Dukhan, Urdu: Smoke, English: Ad-Dukhan (The Smoke).",
          "textUr": "عربی: الدخان، اردو: دھواں، انگریزی: Ad-Dukhan (The Smoke)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "Verse 10 of this Surah mentions a visible smoke (Dukhan) appearing from the sky upon the rebellion of Quraysh of Makkah as a sign of punishment; for this reason, it is named \"Ad-Dukhan\".",
          "textUr": "اس سورت کی آیت 10 میں قریشِ مکہ کی سرکشی پر آسمان سے ظاہر ہونے والے ایک واضح دھوئیں (دخان) کا ذکر ہے جو عذاب کی علامت تھا، اسی نسبت سے اس کا نام \"الدخان\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "فَارْتَقِبْ يَوْمَ تَأْتِي السَّمَاءُ بِدُخَانٍ مُّبِينٍ (\"Then watch for the Day when the sky will bring a visible smoke\") — Surah Ad-Dukhan, Verse 10.",
          "textUr": "فَارْتَقِبْ يَوْمَ تَأْتِي السَّمَاءُ بِدُخَانٍ مُّبِينٍ (پس آپ اس دن کا انتظار کیجیے جب آسمان ایک کھلا دھواں لے کر آئے گا) – سورۃ الدخان، آیت 10۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "59 Verses.",
          "textUr": "59 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "3 Ruku.",
          "textUr": "3 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed between the middle and late Makkan period (during the time of the famine of Makkah).",
          "textUr": "مکی دور کے درمیانی سے آخری حصے کے درمیان (قحطِ مکہ کے زمانے میں) نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "When Quraysh exceeded all bounds in opposing the Noble Prophet ﷺ, he prayed for a famine to befall them, resulting in a severe drought in Makkah where, due to intense hunger, they saw something like smoke between the sky and the earth; on that occasion, this Surah was revealed.",
          "textUr": "جب قریش نے نبی کریم ﷺ کی مخالفت میں حد کر دی تو آپ ﷺ نے ان پر قحط سالی کی بددعا فرمائی، جس سے مکہ میں شدید قحط پڑا اور بھوک کی شدت سے انہیں آسمان اور زمین کے درمیان دھواں سا دکھائی دینے لگا، اس موقع پر یہ سورت نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Revelation of the Qur'an on a blessed night, warning to the rebellious, and reward and punishment in the Hereafter.",
          "textUr": "قرآن کا بابرکت رات میں نزول، سرکشوں کی تنبیہ اور آخرت کی جزا و سزا۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes the revelation of the Qur'an on Laylat al-Qadr, the warning of the punishment of smoke to Quraysh, the drowning of Pharaoh and his people and their deprivation of gardens and palaces, the tree of Zaqqum, and the blessings of the people of Paradise.",
          "textUr": "اس سورت میں لیلۃ القدر میں قرآن کے نزول، قریش پر عذابِ دخان کی تنبیہ، فرعون اور اس کی قوم کی غرقابی اور ان کے باغات و محلات سے محرومی، اور زقوم کے درخت و اہلِ جنت کی نعمتوں کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It features the setting of Egypt (Pharaoh's crops, springs, and grand palaces).",
          "textUr": "اس میں مصر (فرعون کی کھیتیوں، چشموں اور پرشکوہ محلات) کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Abdullah ibn Mas'ud (RA): When Quraysh stubbornly refused to accept Islam, the Prophet ﷺ prayed for a seven-year famine upon them like that of the time of Hazrat Yusuf (AS); thus such a famine struck them that they began eating bones and carrion, and when they looked toward the sky out of hunger, they saw smoke—upon which the verse **فَارْتَقِبْ يَوْمَ تَأْتِي السَّمَاءُ بِدُخَانٍ مُّبِينٍ** (Surah Ad-Dukhan: 10) was revealed. [Sahih al-Bukhari: 4820, 4821 | Sahih Muslim: 2798]",
          "textUr": "حضرت عبداللہ بن مسعود رضی اللہ عنہ سے روایت ہے کہ جب قریش نے اسلام قبول کرنے میں سرکشی کی تو نبی ﷺ نے ان پر حضرت یوسفؑ کے زمانے جیسے سات سالہ قحط کی دعا فرمائی، چنانچہ انہیں ایسا قحط لاحق ہوا کہ ہڈیاں اور مردار کھانے لگے اور بھوک کی وجہ سے آسمان کی طرف دیکھتے تو انہیں دھواں نظر آتا، اسی پر آیت **فَارْتَقِبْ يَوْمَ تَأْتِي السَّمَاءُ بِدُخَانٍ مُّبِينٍ** (سورۃ الدخان: 10) نازل ہوئی۔ [صحیح بخاری: 4820، 4821 | صحیح مسلم: 2798]"
        }
      ]
    },
    "045": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Jathiyah, Urdu: Fallen on the knees (crouching), English: Al-Jathiyah (The Crouching).",
          "textUr": "عربی: الجاثیہ، اردو: گھٹنوں کے بل گری ہوئی، انگریزی: Al-Jathiyah (The Crouching)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "Verse 28 of this Surah depicts the terror of the Day of Judgment, when every nation will be seen fallen on its knees (Jathiyah) out of fear of the reckoning; for this reason, it is named \"Al-Jathiyah\".",
          "textUr": "اس سورت کی آیت 28 میں قیامت کے دن کی دہشت کا منظر بیان ہوا ہے کہ اس دن ہر امت حساب کے خوف سے گھٹنوں کے بل گری ہوئی (جاثیہ) نظر آئے گی، اسی نسبت سے اس کا نام \"الجاثیہ\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَتَرَىٰ كُلَّ أُمَّةٍ جَاثِيَةً ۚ كُلُّ أُمَّةٍ تُدْعَىٰ إِلَىٰ كِتَابِهَا (\"And you will see every nation kneeling [from fear]. Every nation will be called to its record\") — Surah Al-Jathiyah, Verse 28.",
          "textUr": "وَتَرَىٰ كُلَّ أُمَّةٍ جَاثِيَةً ۚ كُلُّ أُمَّةٍ تُدْعَىٰ إِلَىٰ كِتَابِهَا (اور آپ ہر امت کو گھٹنوں کے بل گرا ہوا دیکھیں گے، ہر امت اپنے نامۂ اعمال کی طرف بلائی جائے گی) – سورۃ الجاثیہ، آیت 28۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "37 Verses.",
          "textUr": "37 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "4 Ruku.",
          "textUr": "4 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the late Makkan period.",
          "textUr": "مکی دور کے آخری حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in refutation of the ideology of the Dahriyyah (materialist disbelievers) who claimed that life is only this worldly life and that only time (the passage of time) destroys us, with no Resurrection or reckoning.",
          "textUr": "دہریوں (مادہ پرست کفار) کے اس نظریے کے رد میں نازل ہوئی جو کہتے تھے کہ زندگی صرف دنیا ہی کی ہے اور ہمیں صرف زمانہ (وقت کی گردش) ہلاک کرتا ہے، کوئی قیامت یا حساب نہیں ہے۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Cosmic proofs of Tawhid, refutation of materialism, and the reckoning on the Day of Judgment.",
          "textUr": "توحید کے کائناتی دلائل، مادہ پرستی کی تردید اور قیامت کے دن کا حساب۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah presents signs for people of reason in the creation of the heavens and the earth, humans and animals, the alternation of night and day, and ships sailing in the sea; mentions the favor bestowed upon the Children of Israel, condemns taking one's own desires as a deity, and describes the presentation of the record of deeds on the Day of Judgment.",
          "textUr": "اس سورت میں آسمان و زمین، انسان و حیوان کی پیدائش، دن رات کی گردش اور سمندر میں کشتیوں کے چلنے میں عقل مندوں کے لیے نشانیوں، بنی اسرائیل کو دی گئی فضیلت، نفسانی خواہشات کو معبود بنانے کی مذمت اور قیامت کے دن نامۂ اعمال پیش ہونے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It alludes to sea routes (Verse 12) and the land of the Children of Israel.",
          "textUr": "اس میں سمندری راستوں (آیت 12) اور بنی اسرائیل کی سرزمین کا اشارہ ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Narrated by Hazrat Abu Hurairah (RA): Regarding the context of the verse **وَمَا يُهْلِكُنَا إِلَّا الدَّهْرُ** (Surah Al-Jathiyah: 24), the Messenger of Allah ﷺ said: \"Allah Almighty says: 'The son of Adam hurts Me; he curses time, whereas I am Time (its Creator and Controller); in My hand is all authority, and I alternate the night and the day.'\" [Sahih al-Bukhari: 4826, 6181 | Sahih Muslim: 2246]",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے آیت **وَمَا يُهْلِكُنَا إِلَّا الدَّهْرُ** (سورۃ الجاثیہ: 24) کے تناظر میں فرمایا: \"اللہ تعالیٰ فرماتا ہے: ابنِ آدم مجھے تکلیف دیتا ہے، وہ زمانے کو برا بھلا کہتا ہے حالانکہ میں ہی زمانہ (کا خالق و متصرف) ہوں، میرے ہی ہاتھ میں سارا اختیار ہے، میں ہی رات اور دن کو بدلتا ہوں۔\" [صحیح بخاری: 4826، 6181 | صحیح مسلم: 2246]"
        }
      ]
    },
    "046": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الاحقاف، اردو: ریت کے اونچے ٹیلے (قومِ عاد کا علاقہ)، انگریزی: Al-Ahqaf (The Wind-Curved Sandhills).",
          "textEn": "Arabic: Al-Ahqaf; Urdu: High sandhills (the region of the people of 'Ad); English: Al-Ahqaf (The Wind-Curved Sandhills)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت کی آیت 21 میں حضرت ہود علیہ السلام کا ذکر ہے جنہوں نے اپنی قوم عاد کو \"احقاف\" (جنوبی عرب کے ریگستانی ٹیلوں والے علاقے) میں اللہ کے عذاب سے ڈرایا تھا، اسی نسبت سے اس کا نام \"الاحقاف\" رکھا گیا۔",
          "textEn": "Verse 21 of this Surah mentions Prophet Hud (peace be upon him), who warned his people 'Ad in \"Ahqaf\" (the desert sandhills region of southern Arabia) about Allah's punishment; hence, it was named \"Al-Ahqaf\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَاذْكُرْ أَخَا عَادٍ إِذْ أَنذَرَ قَوْمَهُ بِالْأَحْقَافِ (اور قومِ عاد کے بھائی (ہود) کو یاد کیجیے جب انہوں نے احقاف (ریت کے ٹیلوں) میں اپنی قوم کو ڈرایا) – سورۃ الاحقاف، آیت 21۔",
          "textEn": "وَاذْكُرْ أَخَا عَادٍ إِذْ أَنذَرَ قَوْمَهُ بِالْأَحْقَافِ (And remember the brother of 'Ad [Hud], when he warned his people in Al-Ahqaf [the sandhills]) – Surah Al-Ahqaf, Verse 21."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "35 آیات۔",
          "textEn": "35 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "4 رکوع۔",
          "textEn": "4 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے آخری سال (طائف سے واپسی کے بعد، سنہ 10 نبوی) میں نازل ہوئی۔",
          "textEn": "Revealed in the final phase of the Makkan period (after returning from Ta'if, 10th year of Prophethood)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "جب اہلِ مکہ اور اہلِ طائف نے نبی کریم ﷺ کی دعوت کو ٹھکرا دیا تو اللہ تعالیٰ نے جنات کی ایک جماعت کو آپ کی تلاوت سننے کے لیے بھیجا جو ایمان لے آئے، اس واقعے اور قومِ عاد کے انجام کو بیان کرنے کے لیے یہ سورت نازل ہوئی۔",
          "textEn": "When the people of Makkah and Ta'if rejected the call of the Prophet (peace and blessings be upon him), Allah Almighty sent a group of jinn to listen to his recitation and they believed; this Surah was revealed to recount that incident and the fate of the people of 'Ad."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "توحید، والدین کے ساتھ حسنِ سلوک، جنات کا قرآن سن کر ایمان لانا اور سرکش قوموں کی ہلاکت۔",
          "textEn": "Monotheism (Tawhid), kindness to parents, the jinn accepting faith upon hearing the Qur'an, and the destruction of rebellious nations."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں آسمان و زمین کی حق کے ساتھ تخلیق، مشرکین کے معبودوں کی بے بسی، والدین (بالخصوص ماں کی تکالیف) کے ساتھ حسنِ سلوک کی تاکید، قومِ عاد پر آندھی کے عذاب اور وادیِ نخلہ میں جنات کے قرآن سننے کا بیان ہے۔",
          "textEn": "This Surah describes the creation of the heavens and the earth in truth, the helplessness of the polytheists' deities, the emphasis on treating parents kindly (especially the hardships borne by the mother), the punishment of the windstorm upon the people of 'Ad, and the jinn listening to the Qur'an in the valley of Nakhlah."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں احقاف (جنوبی عرب، عمان اور حضرموت کے درمیان ریت کے ٹیلوں والا علاقہ) کا جغرافیائی ذکر موجود ہے۔",
          "textEn": "It contains a geographical mention of Al-Ahqaf (the sandhills region in southern Arabia between Oman and Hadhramaut)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن مسعود رضی اللہ عنہ بیان کرتے ہیں کہ نبی کریم ﷺ نے جنات کو قرآن سنانے کے واقعے کا ذکر فرمایا (جو سورۃ الاحقاف آیت 29 تا 32 میں بیان ہوا ہے) اور ہمیں اس جگہ کے نشانات دکھائے جہاں جنات جمع ہوئے تھے اور ان کے کھانے (ہڈیوں اور لید) کے احکام بیان فرمائے۔ [صحیح مسلم: 450 | سنن ترمذی: 3258]",
          "textEn": "Abdullah ibn Mas'ud (may Allah be pleased with him) narrated that the Prophet (peace and blessings be upon him) mentioned the incident of reciting the Qur'an to the jinn (narrated in Surah Al-Ahqaf, verses 29–32), showed us the traces of the place where the jinn had gathered, and explained the rulings regarding their food (bones and dung). [Sahih Muslim: 450 | Sunan al-Tirmidhi: 3258]"
        }
      ]
    },
    "047": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: محمد (اسے \"القتال\" بھی کہا جاتا ہے)، اردو: حضرت محمد ﷺ، انگریزی: Muhammad.",
          "textEn": "Arabic: Muhammad (also called \"Al-Qital\"); Urdu: Prophet Muhammad (peace and blessings be upon him); English: Muhammad."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی دوسری آیت میں نبی کریم ﷺ کا اسمِ گرامی \"محمد\" صراحت کے ساتھ آیا ہے، اسی نسبت سے اس کا نام \"محمد\" رکھا گیا۔",
          "textEn": "In the second verse of the Surah, the noble name of the Prophet (peace and blessings be upon him), \"Muhammad,\" appears explicitly; hence, it was named \"Muhammad.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَالَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَآمَنُوا بِمَا نُزِّلَ عَلَىٰ مُحَمَّدٍ وَهُوَ الْحَقُّ مِن رَّبِّهِمْ (اور جو لوگ ایمان لائے اور نیک عمل کیے اور اس (قرآن) پر ایمان لائے جو محمد ﷺ پر نازل کیا گیا ہے اور وہی ان کے رب کی طرف سے حق ہے) – سورۃ محمد، آیت 2۔",
          "textEn": "وَالَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَآمَنُوا بِمَا نُزِّلَ عَلَىٰ مُحَمَّدٍ وَهُوَ الْحَقُّ مِن رَّبِّهِمْ (And those who believe and do righteous deeds and believe in what has been revealed to Muhammad—and it is the truth from their Lord) – Surah Muhammad, Verse 2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "38 آیات۔",
          "textEn": "38 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "4 رکوع۔",
          "textEn": "4 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "ہجرتِ مدینہ کے ابتدائی دور میں (غزوۂ بدر سے کچھ قبل) نازل ہوئی۔",
          "textEn": "Revealed in the early Madinan period (shortly before the Battle of Badr)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "ہجرت کے بعد جب قریشِ مکہ نے مدینہ کی نومولود اسلامی ریاست کو ختم کرنے کی تیاریاں شروع کیں تو مسلمانوں کو دفاعی جنگ (قتال) کے احکام دینے اور منافقین کی بزدلی بے نقاب کرنے کے لیے نازل ہوئی۔",
          "textEn": "After the migration, when the Quraysh of Makkah began preparations to destroy the nascent Islamic state in Madinah, this Surah was revealed to give Muslims the rulings of defensive warfare (Qital) and expose the cowardice of the hypocrites."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "جہاد و قتال کے احکام، نصرتِ الٰہی کی شرط اور منافقین کی پہچان۔",
          "textEn": "Rulings of Jihad and fighting (Qital), the condition for Allah's help, and the identification of the hypocrites."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں کافروں اور مومنوں کے اعمال کا فرق، میدانِ جنگ میں قیدیوں کے احکام، اللہ کے دین کی مدد کرنے پر اللہ کی نصرت کا وعدہ، جنت کی چار نہروں (پانی، دودھ، شرابِ طہور اور شہد) کا بیان، منافقین کی بزدلی اور قرآن میں تدبر کی دعوت دی گئی ہے۔",
          "textEn": "This Surah explains the difference between the deeds of disbelievers and believers, rulings regarding prisoners of war on the battlefield, the promise of Allah's help for those who support His religion, a description of the four rivers of Paradise (water, milk, pure wine, and honey), the cowardice of the hypocrites, and an invitation to reflect upon the Qur'an."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مکہ مکرمہ (جہاں سے نبی ﷺ کو نکالا گیا تھا، آیت 13) کا پس منظر ملتا ہے۔",
          "textEn": "It reflects the background of Makkah al-Mukarramah (from where the Prophet, peace and blessings be upon him, was expelled, verse 13)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے جنت کی نہروں (جن کا ذکر سورۃ محمد آیت 15 میں ہے) کے بارے میں فرمایا: \"جنت میں پانی کا سمندر، شہد کا سمندر، دودھ کا سمندر اور شراب کا سمندر ہے، پھر ان سے آگے نہریں پھوٹتی ہیں۔\" [سنن ترمذی: 2571 (حسن صحیح)]",
          "textEn": "Abu Hurayrah (may Allah be pleased with him) narrated that the Messenger of Allah (peace and blessings be upon him) said regarding the rivers of Paradise (mentioned in Surah Muhammad, verse 15): \"In Paradise there is a sea of water, a sea of honey, a sea of milk, and a sea of wine, and then rivers branch out from them.\" [Sunan al-Tirmidhi: 2571 (Hasan Sahih)]"
        }
      ]
    },
    "048": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الفتح، اردو: کھلی فتح (صلحِ حدیبیہ)، انگریزی: Al-Fath (The Victory).",
          "textEn": "Arabic: Al-Fath; Urdu: Clear Victory (Treaty of Hudaybiyyah); English: Al-Fath (The Victory)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں صلحِ حدیبیہ کو ایک عظیم اور کھلی فتح (فتحِ مبین) قرار دیا گیا ہے، اسی نسبت سے اس کا نام \"الفتح\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, the Treaty of Hudaybiyyah is declared a great and clear victory (Fath Mubin); hence, it was named \"Al-Fath.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا (بے شک ہم نے آپ کو ایک کھلی فتح عطا فرما دی) – سورۃ الفتح، آیت 1۔",
          "textEn": "إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا (Indeed, We have granted you a clear victory) – Surah Al-Fath, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "29 آیات۔",
          "textEn": "29 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "4 رکوع۔",
          "textEn": "4 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 6 ہجری (ذی القعدہ) میں صلحِ حدیبیہ سے مدینہ واپسی کے راستے میں نازل ہوئی۔",
          "textEn": "Revealed in 6 AH (Dhu al-Qa'dah) on the return journey to Madinah from the Treaty of Hudaybiyyah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "صلحِ حدیبیہ کے بظاہر سخت معاہدے پر بعض صحابہ کرام رنجیدہ تھے، اس موقع پر اللہ تعالیٰ نے اس صلح کو \"فتحِ مبین\" قرار دیتے ہوئے آئندہ فتوحات کی بشارت دینے کے لیے یہ پوری سورت نازل فرمائی۔",
          "textEn": "Some Companions were distressed by the seemingly harsh terms of the Treaty of Hudaybiyyah; on this occasion, Allah Almighty revealed this entire Surah declaring this treaty a \"clear victory\" (Fath Mubin) and giving glad tidings of future conquests."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "صلحِ حدیبیہ کی عظمت، بیعتِ رضوان کی فضیلت اور دینِ اسلام کے غلبے کی پیش گوئی۔",
          "textEn": "The greatness of the Treaty of Hudaybiyyah, the virtue of Bay'at al-Ridwan, and the prophecy of the triumph of Islam."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں فتحِ مبین کی بشارت، مومنوں کے دلوں میں سکینت کا نزول، منافقین و مشرکین کی بدگمانیوں کا رد، درخت کے نیچے بیعتِ رضوان کرنے والے صحابہ سے اللہ کی رضا مندی، خواب کی سچائی (عمرہ کی ادائیگی) اور تورات و انجیل میں صحابہ کرام کی صفات کا بیان ہے۔",
          "textEn": "This Surah contains glad tidings of a clear victory, the descent of tranquility into the hearts of believers, refutation of the evil assumptions of hypocrites and polytheists, Allah's pleasure with the Companions who pledged allegiance under the tree (Bay'at al-Ridwan), the truthfulness of the Prophet's dream (performing 'Umrah), and the description of the Companions in the Torah and the Gospel."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں حدیبیہ (مکہ کے قریب واقع مقام) اور وادیِ مکہ (بطنِ مکہ، آیت 24) کا تذکرہ موجود ہے۔",
          "textEn": "It mentions Hudaybiyyah (a place near Makkah) and the valley of Makkah (Batn Makkah, verse 24)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عمر بن خطاب رضی اللہ عنہ بیان کرتے ہیں کہ صلحِ حدیبیہ سے واپسی پر رسول اللہ ﷺ نے فرمایا: \"آج رات مجھ پر ایک ایسی سورت نازل ہوئی ہے جو مجھے ان تمام چیزوں سے زیادہ محبوب ہے جن پر سورج طلوع ہوتا ہے\"، پھر آپ ﷺ نے **إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا** (سورۃ الفتح) تلاوت فرمائی۔ [صحیح بخاری: 4177، 4833، 5012]",
          "textEn": "Umar ibn al-Khattab (may Allah be pleased with him) narrated that on returning from Hudaybiyyah, the Messenger of Allah (peace and blessings be upon him) said: \"Tonight a Surah has been revealed to me that is dearer to me than everything upon which the sun rises,\" and then he recited **إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا** (Surah Al-Fath). [Sahih al-Bukhari: 4177, 4833, 5012]"
        }
      ]
    },
    "049": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الحجرات، اردو: حجرے (ازواجِ مطہرات کے گھر)، انگریزی: Al-Hujurat (The Rooms / Apartments).",
          "textEn": "Arabic: Al-Hujurat; Urdu: Chambers / Rooms (the dwellings of the Pure Wives); English: Al-Hujurat (The Rooms / Apartments)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت کی آیت 4 میں نبی کریم ﷺ کی ازواجِ مطہرات کے حجروں (الحجرات) کے باہر سے آپ کو بلند آواز سے پکارنے سے منع کیا گیا ہے، اسی نسبت سے اس کا نام \"الحجرات\" رکھا گیا۔",
          "textEn": "Verse 4 of this Surah forbids calling out loudly to the Prophet (peace and blessings be upon him) from outside the chambers (Al-Hujurat) of his pure wives; hence, it was named \"Al-Hujurat.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "إِنَّ الَّذِينَ يُنَادُونَكَ مِن وَرَاءِ الْحُجُرَاتِ أَكْثَرُهُمْ لَا يَعْقِلُونَ (بے شک جو لوگ آپ کو حجروں کے باہر سے پکارتے ہیں ان میں سے اکثر بے عقل ہیں) – سورۃ الحجرات، آیت 4۔",
          "textEn": "إِنَّ الَّذِينَ يُنَادُونَكَ مِن وَرَاءِ الْحُجُرَاتِ أَكْثَرُهُمْ لَا يَعْقِلُونَ (Indeed, those who call out to you from behind the chambers—most of them do not use reason) – Surah Al-Hujurat, Verse 4."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "18 آیات۔",
          "textEn": "18 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "2 رکوع۔",
          "textEn": "2 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 9 ہجری (عام الوفود یعنی وفود کی آمد کے سال) میں نازل ہوئی۔",
          "textEn": "Revealed in 9 AH (the Year of Delegations, 'Am al-Wufud)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "عرب کے مختلف قبائل (بالخصوص بنو تمیم) کے وفود کی مدینہ آمد کے موقع پر نبی ﷺ کے ادب و احترام اور اسلامی معاشرے کے اخلاقی و تمدنی آداب سکھانے کے لیے نازل ہوئی۔",
          "textEn": "Revealed on the occasion of delegations from various Arab tribes (especially Banu Tamim) arriving in Madinah, to teach proper etiquette and respect toward the Prophet (peace and blessings be upon him) as well as the moral and social manners of Islamic society."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "ادبِ رسول ﷺ، خبر کی تحقیق اور اسلامی معاشرت کے سنہری اخلاقی اصول۔",
          "textEn": "Respect and etiquette toward the Messenger (peace and blessings be upon him), verification of news, and the golden moral principles of Islamic society."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں نبی ﷺ کی مجلس میں آواز پست رکھنے، کسی فاسق کی خبر کی تحقیق کرنے، مسلمانوں کے دو گروہوں میں صلح کرانے، تمسخر، طعنہ زنی، برے القاب، بدگمانی، تجسس اور غیبت سے بچنے اور تقویٰ کو ہی عزت کا معیار بنانے کا بیان ہے۔",
          "textEn": "This Surah teaches lowering one's voice in the gathering of the Prophet (peace and blessings be upon him), verifying reports brought by a wicked person, reconciling between two conflicting groups of Muslims, avoiding mockery, defamation, offensive nicknames, suspicion, spying, and backbiting, and establishing piety (Taqwa) as the sole criterion of honor."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مسجدِ نبوی سے متصل ازواجِ مطہرات کے حجرات (مدینہ منورہ) کا ماحول بیان ہوا ہے۔",
          "textEn": "It depicts the setting of the chambers of the Prophet's pure wives adjacent to Masjid an-Nabawi (Madinah al-Munawwarah)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت انس بن مالک رضی اللہ عنہ بیان کرتے ہیں کہ جب آیت **يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَرْفَعُوا أَصْوَاتَكُمْ فَوْقَ صَوْتِ النَّبِيِّ** (سورۃ الحجرات: 2) نازل ہوئی تو حضرت ثابت بن قیسؓ (جن کی آواز فطری طور پر بلند تھی) اپنے گھر میں بیٹھ گئے اور رونے لگے کہ میرے اعمال ضائع ہو گئے، تو نبی ﷺ نے انہیں خوشخبری دی: \"تم جنتیوں میں سے ہو۔\" [صحیح بخاری: 3613، 4846 | صحیح مسلم: 119]",
          "textEn": "Anas ibn Malik (may Allah be pleased with him) narrated that when the verse **يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَرْفَعُوا أَصْوَاتَكُمْ فَوْقَ صَوْتِ النَّبِيِّ** (Surah Al-Hujurat: 2) was revealed, Thabit ibn Qays (may Allah be pleased with him), whose voice was naturally loud, sat at home weeping that his deeds had been ruined; thereupon the Prophet (peace and blessings be upon him) gave him the glad tidings: \"You are among the people of Paradise.\" [Sahih al-Bukhari: 3613, 4846 | Sahih Muslim: 119]"
        }
      ]
    },
    "050": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: ق، اردو: حرفِ مقطعات (ق)، انگریزی: Qaf.",
          "textEn": "Arabic: Qaf; Urdu: Disjoined letter (Qaf); English: Qaf."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت کا آغاز حرفِ مقطعات \"ق\" سے ہوتا ہے، اسی نسبت سے اس کا نام \"ق\" رکھا گیا۔",
          "textEn": "This Surah begins with the disjoined letter (Huruf Muqatta'at) \"Qaf\"; hence, it was named \"Qaf.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "ق ۚ وَالْقُرْآنِ الْمَجِيدِ (ق۔ بڑی شان والے قرآن کی قسم!) – سورۃ ق، آیت 1۔",
          "textEn": "ق ۚ وَالْقُرْآنِ الْمَجِيدِ (Qaf. By the glorious Qur'an!) – Surah Qaf, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "45 آیات۔",
          "textEn": "45 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "3 رکوع۔",
          "textEn": "3 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی سے درمیانی حصے کے درمیان نازل ہوئی۔",
          "textEn": "Revealed between the early and middle Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفارِ مکہ کے اس تعجب اور انکار کے جواب میں نازل ہوئی کہ کیا جب ہم مر کر مٹی ہو جائیں گے تو دوبارہ زندہ کیے جائیں گے؟ یہ واپسی عقل سے بعید ہے۔",
          "textEn": "Revealed in response to the astonishment and denial of the disbelievers of Makkah who asked whether they would be resurrected after dying and turning to dust, claiming such a return was far-fetched."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "بعث بعد الموت (قیامت کا برحق ہونا)، موت کی سختی اور انسان کے ہر لفظ کا ریکارڈ۔",
          "textEn": "Resurrection after death (the certainty of the Day of Judgment), the agony of death, and the recording of every word spoken by a human being."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں مرنے کے بعد دوبارہ جی اٹھنے کے کائناتی دلائل، پچھلی ہلاک شدہ قوموں کی تاریخ، انسان کی شہ رگ سے بھی زیادہ اللہ کے قریب ہونے، کراماً کاتبین فرشتوں کے ہر بات لکھنے، سکراتِ موت اور جنت و جہنم کے احوال کا بیان ہے۔",
          "textEn": "This Surah presents cosmic proofs of resurrection after death, the history of previously destroyed nations, Allah's nearness to man closer than his jugular vein, the recording of every utterance by the noble scribe angels (Kiraman Katibin), the throes of death, and the states of Paradise and Hell."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں اصحابِ رس، قومِ ثمود، عاد، فرعون، قومِ لوط، اصحابِ ایکہ اور قومِ تبع (یمن) کا تذکرہ موجود ہے۔",
          "textEn": "It mentions the Companions of the Rass, the people of Thamud, 'Ad, Pharaoh, the people of Lut, the Companions of the Wood (Aykah), and the people of Tubba' (Yemen)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ام ہشام بنت حارثہ رضی اللہ عنہا فرماتی ہیں: \"میں نے **ق ۚ وَالْقُرْآنِ الْمَجِيدِ** (سورۃ ق) رسول اللہ ﷺ کی زبانِ مبارک سے سن کر یاد کی تھی، کیونکہ آپ ﷺ ہر جمعہ کے دن منبر پر خطبہ دیتے ہوئے لوگوں کے سامنے اس کی تلاوت فرمایا کرتے تھے۔\" [صحیح مسلم: 873 | سنن ابی داؤد: 1100]",
          "textEn": "Umm Hisham bint Harithah (may Allah be pleased with her) said: \"I memorized **ق ۚ وَالْقُرْآنِ الْمَجِيدِ** (Surah Qaf) directly from the blessed tongue of the Messenger of Allah (peace and blessings be upon him), because he used to recite it to the people every Friday while delivering the sermon on the pulpit.\" [Sahih Muslim: 873 | Sunan Abi Dawud: 1100]"
        }
      ]
    },
    "051": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الذاریات، اردو: گرد اڑانے والی ہوائیں، انگریزی: Adh-Dhariyat (The Winnowing Winds).",
          "textEn": "Arabic: Adh-Dhariyat; Urdu: Dust-scattering winds; English: Adh-Dhariyat (The Winnowing Winds)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے مٹی اور گرد اڑانے والی تیز ہواؤں (الذاریات) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"الذاریات\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the strong winds that scatter dust (Adh-Dhariyat); hence, it was named \"Adh-Dhariyat.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَالذَّارِيَاتِ ذَرْوًا (قسم ہے گرد اڑانے والی ہواؤں کی) – سورۃ الذاریات، آیت 1۔",
          "textEn": "وَالذَّارِيَاتِ ذَرْوًا (By the winds that scatter [dust] far and wide) – Surah Adh-Dhariyat, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "60 آیات۔",
          "textEn": "60 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "3 رکوع۔",
          "textEn": "3 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی سے درمیانی حصے کے درمیان نازل ہوئی۔",
          "textEn": "Revealed between the early and middle Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مشرکینِ مکہ کی جانب سے قیامت اور جزا و سزا کے دن کو جھٹلانے اور نبی ﷺ کو ساحر یا مجنون کہنے کے رد میں نازل ہوئی۔",
          "textEn": "Revealed in refutation of the polytheists of Makkah who denied the Day of Judgment and recompense and called the Prophet (peace and blessings be upon him) a magician or madman."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قیامت اور جزا و سزا کا یقینی ہونا، متقین کی صفات اور مقصدِ تخلیق (عبادتِ الٰہی)۔",
          "textEn": "The certainty of the Day of Judgment and recompense, the qualities of the righteous (Muttaqin), and the purpose of creation (worship of Allah)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں چار قسمیں کھا کر قیامت کے برحق ہونے کا اعلان، تہجد گزار و سخی متقین کے انعامات، حضرت ابراہیم کے مہمان فرشتوں اور حضرت اسحاق کی بشارت کا واقعہ، قومِ لوط، فرعون، عاد و ثمود کی تباہی اور جن و انس کی تخلیق کے مقصد (عبادت) کا بیان ہے۔",
          "textEn": "This Surah swears four oaths affirming the truth of the Day of Judgment, describes the rewards of the righteous who pray at night and give generously, narrates the story of Prophet Ibrahim's angelic guests and the glad tidings of Ishaq, recounts the destruction of the people of Lut, Pharaoh, 'Ad, and Thamud, and states the purpose of creating jinn and mankind (worship)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں قومِ لوط کی بستیوں (سدوم)، مصر (فرعون)، احقاف (عاد) اور حجر (ثمود) کا پس منظر ملتا ہے۔",
          "textEn": "It reflects the background of the towns of the people of Lut (Sodom), Egypt (Pharaoh), Al-Ahqaf ('Ad), and Al-Hijr (Thamud)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن مسعود رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے (اس سورت کی آیت 58 کے مفہوم کو بیان کرتے ہوئے) فرمایا: \"بے شک اللہ ہی رزق دینے والا، بڑی قوت والا اور مضبوط ہے (**إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ** – سورۃ الذاریات: 58)۔\" [سنن ترمذی: 3640 | مسند احمد: 4180 (صحیح)]",
          "textEn": "Abdullah ibn Mas'ud (may Allah be pleased with him) narrated that the Messenger of Allah (peace and blessings be upon him) said (expressing the meaning of verse 58 of this Surah): \"Indeed, Allah is the Provider, the Possessor of great strength and firmness (**إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ** – Surah Adh-Dhariyat: 58).\" [Sunan al-Tirmidhi: 3640 | Musnad Ahmad: 4180 (Sahih)]"
        }
      ]
    },
    "052": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الطور، اردو: کوہِ طور (پہاڑ)، انگریزی: At-Tur (The Mount).",
          "textEn": "Arabic: At-Tur; Urdu: Mount Tur (the mountain); English: At-Tur (The Mount)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے کوہِ طور (جہاں حضرت موسیٰ علیہ السلام کو شرفِ ہم کلامی حاصل ہوا) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"الطور\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by Mount Tur (where Prophet Musa, peace be upon him, was honored with speaking to Allah); hence, it was named \"At-Tur.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَالطُّورِ ﴿١﴾ وَكِتَابٍ مَّسْطُورٍ (قسم ہے کوہِ طور کی، اور لکھی ہوئی کتاب کی) – سورۃ الطور، آیت 1-2۔",
          "textEn": "وَالطُّورِ ﴿١﴾ وَكِتَابٍ مَّسْطُورٍ (By the Mount, and by a Book inscribed) – Surah At-Tur, Verses 1–2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "49 آیات۔",
          "textEn": "49 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "2 رکوع۔",
          "textEn": "2 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the middle Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "قریش کے سرداروں کی دارالندوہ میں نبی ﷺ کے خلاف سازشوں اور آپ کو شاعر یا کاہن کہنے کے رد میں اور عذابِ الٰہی کے اٹل ہونے کا یقین دلانے کے لیے نازل ہوئی۔",
          "textEn": "Revealed in refutation of the Quraysh chieftains' conspiracies against the Prophet (peace and blessings be upon him) in Dar an-Nadwah and their calling him a poet or soothsayer, and to affirm the inevitability of Allah's punishment."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "عذابِ آخرت کا اٹل ہونا، اہلِ جنت کی نعمتیں اور کافروں کے تمام شبہات کا عقلی رد۔",
          "textEn": "The inevitability of the punishment of the Hereafter, the blessings of the people of Paradise, and the rational refutation of all doubts raised by the disbelievers."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں پانچ قسمیں کھا کر عذابِ الٰہی کے واقع ہونے کا بیان، مجرموں کی سزا، اہلِ جنت اور ان کی اولاد کے درجات ملانے کی خوشخبری، کفار کے پندرہ اعتراضات کے الزامی جوابات اور تسبیح و تہجد کی تلقین بیان ہوئی ہے۔",
          "textEn": "This Surah swears five oaths affirming the occurrence of Allah's punishment, describes the punishment of criminals, gives glad tidings of uniting the people of Paradise with their offspring in rank, delivers compelling replies to fifteen objections of the disbelievers, and exhorts to glorification of Allah and night prayer (Tahajjud)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کوہِ طور (صحرائے سینا) اور بیت المعمور (آسمان میں کعبے کے اوپر فرشتوں کا قبلہ) کا تذکرہ موجود ہے۔",
          "textEn": "It mentions Mount Tur (Sinai Desert) and Al-Bayt al-Ma'mur (the angels' house of worship in the heavens directly above the Ka'bah)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت جبیر بن مطعم رضی اللہ عنہ (جو اس وقت مشرک تھے اور بدر کے قیدیوں کے فدیے کے لیے مدینہ آئے تھے) بیان کرتے ہیں کہ میں نے نبی کریم ﷺ کو نمازِ مغرب میں سورۃ الطور پڑھتے سنا؛ جب آپ ﷺ اس آیت پر پہنچے: **أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ** (سورۃ الطور: 35 تا 37) تو یوں لگا جیسے میرا دل (ایمان کی شدت سے) اڑنے لگا ہو (اور یہی آیت ان کے قبولِ اسلام کا سبب بنی)۔ [صحیح بخاری: 765، 3050، 4854]",
          "textEn": "Jubayr ibn Mut'im (may Allah be pleased with him), who was then a polytheist and had come to Madinah for the ransom of the prisoners of Badr, narrated that he heard the Prophet (peace and blessings be upon him) reciting Surah At-Tur in the Maghrib prayer; when he reached the verse **أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ** (Surah At-Tur: 35–37), it felt as if my heart was about to fly away (from the intensity of faith), and this verse became the cause of his accepting Islam. [Sahih al-Bukhari: 765, 3050, 4854]"
        }
      ]
    },
    "053": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: النجم، اردو: ستارہ، انگریزی: An-Najm (The Star).",
          "textEn": "Arabic: An-Najm; Urdu: The Star; English: An-Najm (The Star)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے ڈوبتے ہوئے ستارے (النجم) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"النجم\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the setting star (An-Najm); hence, it was named \"An-Najm.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَالنَّجْمِ إِذَا هَوَىٰ (قسم ہے ستارے کی جب وہ گرنے (ڈوبنے) لگے) – سورۃ النجم، آیت 1۔",
          "textEn": "وَالنَّجْمِ إِذَا هَوَىٰ (By the star when it descends/sets) – Surah An-Najm, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "62 آیات۔",
          "textEn": "62 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "3 رکوع۔",
          "textEn": "3 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی سے درمیانی حصے کے درمیان (سنہ 5 نبوی، ہجرتِ حبشہ کے زمانے میں) نازل ہوئی۔",
          "textEn": "Revealed between the early and middle Makkan period (5th year of Prophethood, around the time of the migration to Abyssinia)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مشرکینِ مکہ کے اس پروپیگنڈے کے رد میں نازل ہوئی کہ نبی ﷺ راہ بھٹک گئے ہیں اور اپنی خواہش سے کلام کرتے ہیں، نیز مشرکین کے بتوں (لات، عزّیٰ اور منات) کی حقیقت واضح کرنے کے لیے اتری۔",
          "textEn": "Revealed to refute the propaganda of the polytheists of Makkah claiming that the Prophet (peace and blessings be upon him) had gone astray and spoke out of his own desire, and also to expose the reality of the polytheists' idols (Al-Lat, Al-'Uzza, and Manat)."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "وحی کی صداقت، معراج کے مشاہدات، بت پرستی کی تردید اور انفرادی اعمال کی ذمہ داری۔",
          "textEn": "The truth of revelation, the observations of the Night Journey and Ascension (Mi'raj), the refutation of idol worship, and individual accountability for deeds."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں نبی ﷺ کے کلام کے وحی ہونے کی گواہی، حضرت جبرائیلؑ کو اصل صورت میں دیکھنے اور سدرۃ المنتہیٰ کے مشاہدات، بتوں کی بے بسی، کبیرہ گناہوں سے بچنے اور حضرت ابراہیم و موسیٰؑ کے صحیفوں کے بنیادی اصولوں کا بیان ہے۔",
          "textEn": "This Surah testifies that the Prophet's speech is revelation, describes seeing Angel Jibril (peace be upon him) in his true form and the sights at Sidrat al-Muntaha, highlights the helplessness of idols, urges avoiding major sins, and outlines the foundational principles from the scriptures of Ibrahim and Musa (peace be upon them)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں طائف و نخلہ اور قدید (جہاں لات، عزّیٰ اور منات کے بت خانے تھے) اور قومِ لوط کی الٹی ہوئی بستی (مؤتفکہ) کا اشارہ ملتا ہے۔",
          "textEn": "It alludes to Ta'if, Nakhlah, and Qudayd (where the shrines of Al-Lat, Al-'Uzza, and Manat stood) as well as the overturned town of the people of Lut (Al-Mu'tafikah)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن مسعود رضی اللہ عنہ سے روایت ہے کہ قرآن مجید کی سب سے پہلی سورت جس میں سجدۂ تلاوت نازل ہوا وہ **سورۃ النجم** ہے۔ رسول اللہ ﷺ نے (حرمِ مکہ میں) اس کی تلاوت فرمائی اور سجدہ کیا تو آپ ﷺ کے پیچھے موجود تمام مسلمانوں، مشرکین، جن و انس سب نے سجدہ کیا، سوائے ایک بوڑھے شخص (امیہ بن خلف) کے جس نے مٹی اٹھا کر ماتھے سے لگا لی۔ [صحیح بخاری: 1071، 4862، 4863 | صحیح مسلم: 576]",
          "textEn": "Abdullah ibn Mas'ud (may Allah be pleased with him) narrated that the very first Surah of the Noble Qur'an in which a prostration of recitation (Sajdah Tilawah) was revealed is **Surah An-Najm**. The Messenger of Allah (peace and blessings be upon him) recited it (in the Sanctuary of Makkah) and prostrated, and all the Muslims, polytheists, jinn, and humans behind him prostrated—except an old man (Umayyah ibn Khalaf) who picked up a handful of dust and touched it to his forehead. [Sahih al-Bukhari: 1071, 4862, 4863 | Sahih Muslim: 576]"
        }
      ]
    },
    "054": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: القمر، اردو: چاند، انگریزی: Al-Qamar (The Moon).",
          "textEn": "Arabic: Al-Qamar; Urdu: The Moon; English: Al-Qamar (The Moon)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں قیامت کے قریب آ جانے اور نبی کریم ﷺ کے معجزے کے طور پر چاند کے دو ٹکڑے (شق القمر) ہو جانے کا ذکر ہے، اسی نسبت سے اس کا نام \"القمر\" رکھا گیا۔",
          "textEn": "The very first verse of the Surah mentions the drawing near of the Hour and the splitting of the moon into two halves (Shaqq al-Qamar) as a miracle of the Prophet (peace and blessings be upon him); hence, it was named \"Al-Qamar.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ (قیامت قریب آ گئی اور چاند پھٹ گیا (دو ٹکڑے ہو گیا)) – سورۃ القمر، آیت 1۔",
          "textEn": "اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ (The Hour has drawn near, and the moon has split [in two]) – Surah Al-Qamar, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "55 آیات۔",
          "textEn": "55 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "3 رکوع۔",
          "textEn": "3 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں واقعۂ شق القمر کے موقع پر نازل ہوئی۔",
          "textEn": "Revealed in the middle Makkan period on the occasion of the splitting of the moon."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "جب قریش مکہ نے نبی کریم ﷺ سے نبوت کی نشانی کا مطالبہ کیا تو اللہ کے حکم سے چاند دو ٹکڑے ہو گیا، مگر کفار نے اسے جادو کہہ کر جھٹلا دیا، اس پر تنبیہ کے طور پر یہ سورت نازل ہوئی۔",
          "textEn": "When the Quraysh of Makkah demanded a sign of prophethood from the Prophet (peace and blessings be upon him), the moon split in two by Allah's command, yet the disbelievers rejected it as magic; this Surah was revealed as a warning regarding that."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "معجزۂ شق القمر، قرآن کا نصیحت کے لیے آسان ہونا اور جھٹلانے والی قوموں کا عبرتناک انجام۔",
          "textEn": "The miracle of the splitting of the moon, the ease of the Qur'an for admonition, and the exemplary doom of nations that denied the truth."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں معجزۂ شق القمر، قیامت کی ہولناکی، اور چھ سرکش قوموں (قومِ نوح، عاد، ثمود، قومِ لوط، آلِ فرعون اور کفارِ مکہ) کے عبرتناک انجام کے ساتھ بار بار فرمایا گیا کہ ہم نے قرآن کو نصیحت کے لیے آسان کر دیا ہے، پس کیا کوئی نصیحت حاصل کرنے والا ہے؟",
          "textEn": "This Surah describes the miracle of the splitting of the moon, the terror of the Hour, and the exemplary fate of six rebellious nations (the people of Nuh, 'Ad, Thamud, the people of Lut, the people of Pharaoh, and the disbelievers of Makkah), repeatedly stating that We have made the Qur'an easy for remembrance—so is there anyone who will take heed?"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں طوفانِ نوح کے علاقے، احقاف (عاد)، حجر (ثمود)، سدوم (قومِ لوط) اور مصر (آلِ فرعون) کا پس منظر ملتا ہے۔",
          "textEn": "It reflects the background of the region of Nuh's flood, Al-Ahqaf ('Ad), Al-Hijr (Thamud), Sodom (the people of Lut), and Egypt (the people of Pharaoh)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت انس بن مالک رضی اللہ عنہ سے روایت ہے کہ اہلِ مکہ نے رسول اللہ ﷺ سے کوئی نشانی (معجزہ) دکھانے کا مطالبہ کیا، تو آپ ﷺ نے انہیں چاند کے دو ٹکڑے کر کے دکھائے (جن کے درمیان کوہِ حرا نظر آ رہا تھا)، اسی پر آیت **اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ** (سورۃ القمر: 1) نازل ہوئی۔ [صحیح بخاری: 3637، 3868، 4865 | صحیح مسلم: 2802]",
          "textEn": "Anas ibn Malik (may Allah be pleased with him) narrated that the people of Makkah asked the Messenger of Allah (peace and blessings be upon him) to show them a sign (miracle), so he showed them the moon split into two halves (with Mount Hira visible between them), upon which the verse **اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ** (Surah Al-Qamar: 1) was revealed. [Sahih al-Bukhari: 3637, 3868, 4865 | Sahih Muslim: 2802]"
        }
      ]
    },
    "055": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الرحمٰن، اردو: نہایت مہربان (اللہ تعالیٰ کا صفاتی نام)، انگریزی: Ar-Rahman (The Most Merciful).",
          "textEn": "Arabic: Ar-Rahman; Urdu: The Most Merciful (an attributive name of Allah Almighty); English: Ar-Rahman (The Most Merciful)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت اللہ تعالیٰ کے صفاتی نام \"الرحمٰن\" سے شروع ہوتی ہے اور پوری سورت میں اسی کی رحمت و نعمتوں کا بیان ہے، اس لیے اس کا نام \"الرحمٰن\" رکھا گیا۔",
          "textEn": "The very first verse of the Surah begins with Allah Almighty's attributive name \"Ar-Rahman,\" and the entire Surah describes His mercy and blessings; therefore, it was named \"Ar-Rahman.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "الرَّحْمَٰنُ ﴿١﴾ عَلَّمَ الْقُرْآنَ (نہایت مہربان (اللہ) نے قرآن سکھایا) – سورۃ الرحمٰن، آیت 1-2۔",
          "textEn": "الرَّحْمَٰنُ ﴿١﴾ عَلَّمَ الْقُرْآنَ (The Most Merciful taught the Qur'an) – Surah Ar-Rahman, Verses 1–2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "78 آیات۔",
          "textEn": "78 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "3 رکوع۔",
          "textEn": "3 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی (بعض مفسرین کے نزدیک مکی، تاہم متعدد روایات کے مطابق مدنی ہے)۔",
          "textEn": "Madani (Makki according to some exegetes, though Madani according to multiple narrations)."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "ہجرتِ مدینہ کے ابتدائی سے درمیانی دور میں نازل ہوئی۔",
          "textEn": "Revealed between the early and middle period after the migration to Madinah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مشرکینِ مکہ کے اس قول کے جواب میں نازل ہوئی کہ ہم نہیں جانتے \"رحمٰن\" کیا چیز ہے، اور جن و انس دونوں کو اللہ کی بے شمار نعمتیں یاد دلا کر شکر گزاری کی دعوت دینے کے لیے اتری۔",
          "textEn": "Revealed in response to the statement of the Makkan polytheists that they did not know what \"Ar-Rahman\" was, and to remind both jinn and mankind of Allah's countless blessings and invite them to gratitude."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "اللہ کی بے پایاں رحمت و نعمتوں کا تذکرہ، جن و انس سے خطاب اور جنت کی لازوال نعمتیں۔",
          "textEn": "Mention of Allah's boundless mercy and blessings, an address to jinn and mankind, and the eternal delights of Paradise."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں تعلیمِ قرآن کی عظیم ترین نعمت، سورج و چاند کے حساب، زمین و آسمان کے توازن، پھلوں و اناج، دو سمندروں کے سنگم، ہر چیز کے فنا ہونے اور اللہ کی ذات کے باقی رہنے، مجرموں کی سزا اور متقین کے لیے دو دو باغات (جنتوں) کا نہایت دلکش بیان ہے۔",
          "textEn": "This Surah presents the supreme blessing of teaching the Qur'an, the reckoning of the sun and moon, the balance of the earth and sky, fruits and grain, the meeting of two seas, the perishing of everything while Allah's Countenance remains, the punishment of criminals, and a captivating description of two pairs of gardens (Paradises) for the righteous."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں دو سمندروں کے ملنے کی جگہ (مرج البحرین، آیت 19) کا قدرتی جغرافیائی حوالہ موجود ہے۔",
          "textEn": "It contains a natural geographical reference to the meeting place of two seas (Maraj al-Bahrayn, verse 19)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت جابر بن عبداللہ رضی اللہ عنہما بیان کرتے ہیں کہ رسول اللہ ﷺ صحابہ کرام کے پاس تشریف لائے اور پوری سورۃ الرحمٰن پڑھ کر سنائی، صحابہ خاموش رہے تو آپ ﷺ نے فرمایا: \"میں نے یہ سورت لیلۃ الجن میں جنات کو پڑھ کر سنائی تھی تو وہ تم سے زیادہ اچھا جواب دے رہے تھے؛ جب بھی میں آیت **فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ** پڑھتا تو وہ کہتے: اے ہمارے رب! ہم تیری کسی نعمت کو نہیں جھٹلاتے، تمام تعریفیں تیرے ہی لیے ہیں۔\" [سنن ترمذی: 3291 | السلسلة الصحيحة للألباني: 2150]",
          "textEn": "Jabir ibn 'Abdullah (may Allah be pleased with them both) narrated that the Messenger of Allah (peace and blessings be upon him) came to his Companions and recited the entire Surah Ar-Rahman, and they remained silent; so he (peace and blessings be upon him) said: \"I recited this Surah to the jinn on the Night of the Jinn, and they responded better than you: whenever I recited the verse **فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ**, they would say: 'O our Lord! We do not deny any of Your favors; all praise belongs to You.'\" [Sunan al-Tirmidhi: 3291 | Al-Silsilah al-Sahihah by al-Albani: 2150]"
        }
      ]
    },
    "056": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الواقعہ، اردو: واقع ہونے والی (قیامت)، انگریزی: Al-Waqi'ah (The Inevitable).",
          "textEn": "Arabic: Al-Waqi'ah; Urdu: That which is bound to occur (the Hour); English: Al-Waqi'ah (The Inevitable)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں قیامت کو \"الواقعہ\" (یقینی طور پر پیش آنے والا واقعہ) کہا گیا ہے، اسی نسبت سے اس کا نام \"الواقعہ\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, the Day of Judgment is called \"Al-Waqi'ah\" (the inevitable event); hence, it was named \"Al-Waqi'ah.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "إِذَا وَقَعَتِ الْوَاقِعَةُ (جب وہ واقع ہونے والی (قیامت) واقع ہو جائے گی) – سورۃ الواقعہ، آیت 1۔",
          "textEn": "إِذَا وَقَعَتِ الْوَاقِعَةُ (When the Inevitable [Hour] occurs) – Surah Al-Waqi'ah, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "96 آیات۔",
          "textEn": "96 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "3 رکوع۔",
          "textEn": "3 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the middle Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفارِ مکہ کے قیامت اور دوبارہ جی اٹھنے سے انکار کے جواب میں اور قیامت کے دن انسانوں کے تین طبقات اور ان کے انجام کو واضح کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed in response to the denial of the Day of Judgment and resurrection by the disbelievers of Makkah, and to clarify the three classes of humanity on the Day of Judgment and their ultimate fate."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قیامت کا برحق ہونا، انسانوں کی تین قسمیں (سابقون، اصحاب الیمین، اصحاب الشمال) اور قرآن کی عظمت۔",
          "textEn": "The truth of the Day of Judgment, the three categories of people (As-Sabiqun, Ashab al-Yamin, Ashab ash-Shimal), and the greatness of the Qur'an."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں قیامت کے زلزلے، تین گروہوں کے انجام، سابقون (مقربین) اور اصحابِ یمین (دائیں ہاتھ والوں) کی جنتوں، اصحابِ شمال (بائیں ہاتھ والوں) کے عذاب، تخلیقِ انسان، کھیتی، پانی اور آگ کے ذریعے قدرتِ الٰہی کے دلائل اور قرآن کی عظمت کا بیان ہے۔",
          "textEn": "This Surah describes the convulsions of the Hour, the fate of the three groups, the gardens of the foremost (As-Sabiqun / Muqarrabun) and the Companions of the Right (Ashab al-Yamin), the torment of the Companions of the Left (Ashab ash-Shimal), proofs of Allah's power through human creation, cultivation, water, and fire, and the majesty of the Qur'an."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کسی خاص شہر یا ملک کا نام نہیں لیا گیا، البتہ زمین کے پہاڑوں کے ریزہ ریزہ ہونے اور نباتات و بارش کے نظام کا ذکر ہے۔",
          "textEn": "No specific city or country is named in it, though the crumbling of the earth's mountains and the system of vegetation and rain are mentioned."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما سے روایت ہے کہ حضرت ابوبکر رضی اللہ عنہ نے عرض کیا: یا رسول اللہ! آپ بوڑھے ہو گئے ہیں۔ آپ ﷺ نے فرمایا: \"مجھے سورۃ ہود، الواقعہ، المرسلات، عم یتساءلون اور اذا الشمس کورت نے بوڑھا کر دیا ہے۔\" [سنن ترمذی: 3297 | السلسلة الصحيحة للألباني: 955]",
          "textEn": "Abdullah ibn 'Abbas (may Allah be pleased with them both) narrated that Abu Bakr (may Allah be pleased with him) said: \"O Messenger of Allah, you have grown grey/old.\" He (peace and blessings be upon him) replied: \"Surah Hud, Al-Waqi'ah, Al-Mursalat, 'Amma Yatasa'alun (An-Naba'), and Idha ash-Shamsu Kuwwirat (At-Takwir) have made me grey.\" [Sunan al-Tirmidhi: 3297 | Al-Silsilah al-Sahihah by al-Albani: 955]"
        }
      ]
    },
    "057": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الحدید، اردو: لوہا، انگریزی: Al-Hadid (The Iron).",
          "textEn": "Arabic: Al-Hadid; Urdu: Iron; English: Al-Hadid (The Iron)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت کی آیت 25 میں لوہے (الحدید) کے اتارے جانے اور اس میں شدید جنگی قوت اور لوگوں کے لیے بے شمار فوائد ہونے کا ذکر ہے، اسی نسبت سے اس کا نام \"الحدید\" رکھا گیا۔",
          "textEn": "Verse 25 of this Surah mentions the sending down of iron (Al-Hadid), which possesses great military strength and numerous benefits for mankind; hence, it was named \"Al-Hadid.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ (اور ہم نے لوہا اتارا جس میں سخت جنگ کا سامان اور لوگوں کے لیے بہت سے فائدے ہیں) – سورۃ الحدید، آیت 25۔",
          "textEn": "وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ (And We sent down iron, wherein is great military might and benefits for the people) – Surah Al-Hadid, Verse 25."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "29 آیات۔",
          "textEn": "29 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "4 رکوع۔",
          "textEn": "4 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "ہجرتِ مدینہ کے درمیانی سے آخری دور میں (فتحِ مکہ سے قبل) نازل ہوئی۔",
          "textEn": "Revealed between the middle and late Madinan period (before the Conquest of Makkah)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "اسلامی ریاست کی دفاعی ضروریات کے پیشِ نظر صحابہ کرام کو اللہ کی راہ میں مال خرچ کرنے (انفاق فی سبیل اللہ) اور دلوں میں خشیتِ الٰہی پیدا کرنے کی ترغیب دینے کے لیے نازل ہوئی۔",
          "textEn": "Revealed in view of the defensive needs of the Islamic state to encourage the Companions to spend their wealth in the way of Allah (Infaq fi Sabilillah) and cultivate awe of Allah in their hearts."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "تسبیحِ الٰہی، اللہ کی راہ میں خرچ کرنے کی ترغیب، منافقین کا انجام اور دنیا کی حقیقت۔",
          "textEn": "Glorification of Allah, encouragement to spend in the way of Allah, the fate of the hypocrites, and the reality of worldly life."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں اللہ کی صفاتِ کمال، فتحِ مکہ سے پہلے اور بعد میں خرچ کرنے والوں کے درجات، قیامت کے دن مومنوں کا نور اور منافقین کا اندھیرے میں بھٹکنا، دلوں کے نرم ہونے کی نصیحت، دنیا کی کھیل تماشے جیسی حقیقت اور لوہے کی نعمت کا بیان ہے۔",
          "textEn": "This Surah describes Allah's attributes of perfection, the ranks of those who spent before and after the Conquest of Makkah, the light of the believers on the Day of Judgment versus the hypocrites wandering in darkness, an admonition for hearts to soften, the reality of the world as mere play and amusement, and the blessing of iron."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں فتحِ مکہ (الفتح، آیت 10) کا اشارہ موجود ہے۔",
          "textEn": "It contains an allusion to the Conquest of Makkah (Al-Fath, verse 10)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عرباض بن ساریہ رضی اللہ عنہ سے روایت ہے کہ نبی کریم ﷺ سونے سے پہلے **مُسبّحات** (وہ سورتیں جن کے آغاز میں اللہ کی تسبیح ہے، جن میں سورۃ الحدید سرفہرست ہے) کی تلاوت فرمایا کرتے تھے اور فرماتے تھے: \"ان سورتوں میں ایک ایسی آیت ہے جو ہزار آیتوں سے بہتر ہے\" (مفسرین کے مطابق وہ سورۃ الحدید کی آیت 3: هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ ہے)۔ [سنن ابی داؤد: 5057 | سنن ترمذی: 2921، 3406 (حسن)]",
          "textEn": "Al-'Irbad ibn Sariyah (may Allah be pleased with him) narrated that before sleeping, the Prophet (peace and blessings be upon him) used to recite the **Musabbihat** (the Surahs that begin with glorification of Allah, foremost among which is Surah Al-Hadid) and say: \"In these Surahs there is a verse that is better than a thousand verses\" (according to exegetes, it is Surah Al-Hadid, verse 3: هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ). [Sunan Abi Dawud: 5057 | Sunan al-Tirmidhi: 2921, 3406 (Hasan)]"
        }
      ]
    },
    "058": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: المجادلہ، اردو: بحث و تکرار کرنے والی خاتون (فریاد کرنے والی)، انگریزی: Al-Mujadila (The Pleading Woman).",
          "textEn": "Arabic: Al-Mujadila; Urdu: The woman who disputes/pleads (the pleading woman); English: Al-Mujadila (The Pleading Woman)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی ابتدائی آیات میں ایک صحابیہ حضرت خولہ بنت ثعلبہ رضی اللہ عنہا کے اپنے شوہر کے \"ظہار\" کے معاملے میں نبی کریم ﷺ سے فریاد اور گفتگو (مجادلہ) کرنے کا واقعہ بیان ہوا ہے، اسی نسبت سے اس کا نام \"المجادلہ\" رکھا گیا۔",
          "textEn": "The opening verses of the Surah narrate the incident of a female Companion, Khawlah bint Tha'labah (may Allah be pleased with her), pleading and disputing (Mujadalah) with the Prophet (peace and blessings be upon him) regarding her husband's pronouncement of \"Zihar\"; hence, it was named \"Al-Mujadila.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا وَتَشْتَكِي إِلَى اللَّهِ (یقیناً اللہ نے اس عورت کی بات سن لی جو آپ سے اپنے شوہر کے بارے میں تکرار کر رہی تھی اور اللہ کے حضور فریاد کر رہی تھی) – سورۃ المجادلہ، آیت 1۔",
          "textEn": "قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا وَتَشْتَكِي إِلَى اللَّهِ (Certainly has Allah heard the speech of the one who disputes with you concerning her husband and directs her complaint to Allah) – Surah Al-Mujadila, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "22 آیات۔",
          "textEn": "22 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "3 رکوع۔",
          "textEn": "3 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 5 یا 6 ہجری میں مدینہ منورہ میں نازل ہوئی۔",
          "textEn": "Revealed in 5 or 6 AH in Madinah al-Munawwarah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "حضرت اوس بن صامت رضی اللہ عنہ نے جاہلیت کے دستور کے مطابق اپنی بیوی حضرت خولہ بنت ثعلبہؓ سے \"ظہار\" (بیوی کو ماں کی پیٹھ جیسا قرار دینا) کر لیا تھا، جس پر حضرت خولہؓ نے نبی ﷺ کی خدمت میں حاضر ہو کر فریاد کی اور یہ احکام نازل ہوئے۔",
          "textEn": "Aws ibn as-Samit (may Allah be pleased with him), following the pre-Islamic custom, pronounced \"Zihar\" (likening his wife to his mother's back) upon his wife Khawlah bint Tha'labah (may Allah be pleased with her), whereupon Khawlah came to the Prophet (peace and blessings be upon him) to plead her case, and these rulings were revealed."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "ظہار کا شرعی کفارہ، مجلس کے آداب، خفیہ سرگوشیوں کی ممانعت اور حزب اللہ کی کامیابی۔",
          "textEn": "The Islamic expiation (Kaffarah) for Zihar, etiquette of gatherings, prohibition of secret conspiratorial whispers, and the success of the party of Allah (Hizbullah)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں ظہار کی جاہلانہ رسم کا خاتمہ اور اس کا کفارہ (غلام آزاد کرنا، دو ماہ کے مسلسل روزے یا ساٹھ مسکینوں کو کھانا کھلانا)، اللہ کے ہر جگہ علم رکھنے، مجالس میں جگہ کشادہ کرنے، سرگوشیوں سے بچنے اور اللہ کے دشمنوں سے دوستی نہ رکھنے کا بیان ہے۔",
          "textEn": "This Surah abolishes the pre-Islamic custom of Zihar and prescribes its expiation (freeing a slave, fasting two consecutive months, or feeding sixty needy people), affirms Allah's knowledge everywhere, instructs making room in gatherings, warns against secret whispers, and forbids taking the enemies of Allah as allies."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مدینہ منورہ کی مجالسِ نبوی کا معاشرتی ماحول بیان ہوا ہے۔",
          "textEn": "It reflects the social environment of the Prophet's gatherings in Madinah al-Munawwarah."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عائشہ رضی اللہ عنہا فرماتی ہیں: \"بابرکت ہے وہ ذات جس کی سماعت ہر آواز کو محیط ہے؛ مجادلہ کرنے والی خاتون (خولہ بنت ثعلبہؓ) آئیں اور گھر کے ایک کونے میں رسول اللہ ﷺ سے اپنے شوہر کی شکایت کر رہی تھیں، ان کی بعض باتیں مجھے بھی سنائی نہیں دے رہی تھیں، مگر اللہ تعالیٰ نے سات آسمانوں کے اوپر سے یہ آیات نازل فرمائیں: **قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا** (سورۃ المجادلہ: 1)۔\" [صحیح بخاری: کتاب التوحید (تعلیقاً) | سنن نسائی: 3460 | سنن ابن ماجہ: 188، 2063 (صحیح)]",
          "textEn": "Aishah (may Allah be pleased with her) said: \"Blessed is the One whose hearing encompasses every voice; the pleading woman (Khawlah bint Tha'labah) came and was complaining to the Messenger of Allah (peace and blessings be upon him) about her husband in a corner of the house, and some of her words were not even audible to me, yet Allah Almighty revealed from above the seven heavens: **قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا** (Surah Al-Mujadila: 1).\" [Sahih al-Bukhari: Kitab at-Tawhid (Ta'liqan) | Sunan an-Nasa'i: 3460 | Sunan Ibn Majah: 188, 2063 (Sahih)]"
        }
      ]
    },
    "059": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الحشر، اردو: اکٹھا کرنا (جلاوطنی)، انگریزی: Al-Hashr (The Exile).",
          "textEn": "Arabic: Al-Hashr; Urdu: Gathering / Expulsion (Exile); English: Al-Hashr (The Exile)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت کی دوسری آیت میں مدینہ کے یہودی قبیلے بنو نضیر کی بدعہدی پر ان کے پہلے اجتماعی اخراج و جلاوطنی (الحشر) کا ذکر ہے، اسی نسبت سے اس کا نام \"الحشر\" رکھا گیا۔",
          "textEn": "The second verse of this Surah mentions the first collective expulsion and exile (Al-Hashr) of the Jewish tribe of Banu Nadir in Madinah due to their treachery; hence, it was named \"Al-Hashr.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "هُوَ الَّذِي أَخْرَجَ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ مِن دِيَارِهِمْ لِأَوَّلِ الْحَشْرِ (وہی ہے جس نے اہلِ کتاب میں سے کفر کرنے والوں کو ان کے گھروں سے پہلے حشر (اجتماعی اخراج) کے لیے نکال باہر کیا) – سورۃ الحشر، آیت 2۔",
          "textEn": "هُوَ الَّذِي أَخْرَجَ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ مِن دِيَارِهِمْ لِأَوَّلِ الْحَشْرِ (It is He who expelled the ones who disbelieved among the People of the Scripture from their homes at the first gathering/exile) – Surah Al-Hashr, Verse 2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "24 آیات۔",
          "textEn": "24 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "3 رکوع۔",
          "textEn": "3 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 4 ہجری (ربیع الاول) میں غزوۂ بنی نضیر کے موقع پر نازل ہوئی۔",
          "textEn": "Revealed in 4 AH (Rabi' al-Awwal) on the occasion of the Campaign of Banu Nadir."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مدینہ کے یہودی قبیلے بنو نضیر کی جانب سے معاہدہ توڑنے اور نبی کریم ﷺ کو شہید کرنے کی سازش کے نتیجے میں ان کے محاصرے اور مدینہ سے جلاوطنی کے واقعے پر تبصرے کے طور پر نازل ہوئی۔",
          "textEn": "Revealed as a commentary on the siege and exile from Madinah of the Jewish tribe of Banu Nadir after they broke their treaty and conspired to assassinate the Prophet (peace and blessings be upon him)."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "غزوۂ بنی نضیر، مالِ فے کی تقسیم، مہاجرین و انصار کے فضائل اور اللہ کے اسمائے حسنیٰ۔",
          "textEn": "The Campaign of Banu Nadir, distribution of Fay' (spoils acquired without combat), the virtues of the Muhajirun and Ansar, and the Most Beautiful Names of Allah (Asma' al-Husna)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں بنو نضیر کی جلاوطنی، بغیر جنگ کے حاصل ہونے والے مال (فے) کے مصارف، مہاجرین و انصار کے ایثار و اخوت، منافقین کے جھوٹے وعدوں، قرآن کی عظمت اور آخر میں اللہ تعالیٰ کے صفاتی ناموں کا بیان ہے۔",
          "textEn": "This Surah recounts the exile of Banu Nadir, the beneficiaries of wealth acquired without fighting (Fay'), the selflessness and brotherhood of the Muhajirun and Ansar, the false promises of the hypocrites, the greatness of the Qur'an, and concludes with the attributive names of Allah Almighty."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مدینہ منورہ کے مضافات میں آباد بنو نضیر کے قلعوں اور کھجوروں کے باغات (لینہ، آیت 5) کا تذکرہ موجود ہے۔",
          "textEn": "It mentions the fortresses and date-palm groves (Linah, verse 5) of Banu Nadir located on the outskirts of Madinah al-Munawwarah."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت سعید بن جبیر رضی اللہ عنہ بیان کرتے ہیں کہ میں نے حضرت عبداللہ بن عباس رضی اللہ عنہما سے سورۃ الحشر کے بارے میں پوچھا تو انہوں نے فرمایا: \"کہو یہ سورت بنو نضیر کے بارے میں نازل ہوئی تھی۔\" [صحیح بخاری: 4882 | صحیح مسلم: 3031] نیز صحیح بخاری میں ہے کہ بنو نضیر کے کھجوروں کے درخت کاٹنے پر آیت 5 (**مَا قَطَعْتُم مِّن لِّينَةٍ...**) نازل ہوئی۔ [صحیح بخاری: 4884]",
          "textEn": "Sa'id ibn Jubayr (may Allah be pleased with him) narrated that he asked Abdullah ibn 'Abbas (may Allah be pleased with them both) about Surah Al-Hashr, and he replied: \"Say that this Surah was revealed concerning Banu Nadir.\" [Sahih al-Bukhari: 4882 | Sahih Muslim: 3031] Furthermore, it is reported in Sahih al-Bukhari that verse 5 (**مَا قَطَعْتُم مِّن لِّينَةٍ...**) was revealed regarding cutting down the date-palm trees of Banu Nadir. [Sahih al-Bukhari: 4884]"
        }
      ]
    },
    "060": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الممتحنہ، اردو: امتحان لی جانے والی خاتون، انگریزی: Al-Mumtahanah (She that is to be examined).",
          "textEn": "Arabic: Al-Mumtahanah; Urdu: The woman who is examined; English: Al-Mumtahanah (She that is to be examined)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "اس سورت کی آیت 10 میں مکہ سے ہجرت کر کے مدینہ آنے والی مسلمان خواتین کے ایمان کا امتحان (امتحان) لینے کا حکم دیا گیا ہے، اسی نسبت سے اس کا نام \"الممتحنہ\" رکھا گیا۔",
          "textEn": "Verse 10 of this Surah commands examining the faith of Muslim women who migrated from Makkah to Madinah; hence, it was named \"Al-Mumtahanah.\""
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا جَاءَكُمُ الْمُؤْمِنَاتُ مُهَاجِرَاتٍ فَامْتَحِنُوهُنَّ (اے ایمان والو! جب تمہارے پاس مومن عورتیں ہجرت کر کے آئیں تو ان کا امتحان لو) – سورۃ الممتحنہ، آیت 10۔",
          "textEn": "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا جَاءَكُمُ الْمُؤْمِنَاتُ مُهَاجِرَاتٍ فَامْتَحِنُوهُنَّ (O you who have believed, when the believing women come to you as emigrants, examine them) – Surah Al-Mumtahanah, Verse 10."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "13 آیات۔",
          "textEn": "13 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "2 رکوع۔",
          "textEn": "2 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی۔",
          "textEn": "Madani."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "سنہ 8 ہجری میں فتحِ مکہ سے کچھ پہلے نازل ہوئی۔",
          "textEn": "Revealed in 8 AH shortly before the Conquest of Makkah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "بدری صحابی حضرت حاطب بن ابی بلتعہ رضی اللہ عنہ کی جانب سے مکہ میں اپنے اہل و عیال کی حفاظت کے خیال سے قریش کو خفیہ خط لکھنے کے واقعے پر مسلمانوں کو خبردار کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed to warn the Muslims following the incident in which the Badri Companion Hatib ibn Abi Balta'ah (may Allah be pleased with him) wrote a secret letter to the Quraysh out of concern for the safety of his family in Makkah."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "ولاء و براء (دوستی و دشمنی کا معیار)، غیر مسلموں سے حسنِ سلوک کے اصول اور خواتین کی بیعت۔",
          "textEn": "Loyalty and disavowal (the criterion for friendship and enmity), principles of kind treatment toward non-Muslims, and the pledge of allegiance of women."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں اللہ اور مسلمانوں کے دشمنوں کو رازدار دوست نہ بنانے کی تنبیہ، حضرت ابراہیم علیہ السلام کے اسوۂ حسنہ، ان غیر مسلموں سے حسنِ سلوک کی اجازت جو مسلمانوں سے نہیں لڑتے، مہاجر خواتین کے امتحان اور ان کی بیعت کی شرائط کا بیان ہے۔",
          "textEn": "This Surah warns against taking the enemies of Allah and the Muslims as intimate allies, presents the exemplary model of Prophet Ibrahim (peace be upon him), permits kind and just treatment toward non-Muslims who do not fight the Muslims, and details the examination of emigrant women and the conditions of their pledge of allegiance."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مکہ مکرمہ (جہاں سے مسلمانوں کو نکالا گیا تھا) اور مدینہ منورہ کے تعلقات کا پس منظر ملتا ہے۔",
          "textEn": "It reflects the background of relations between Makkah al-Mukarramah (from where the Muslims had been expelled) and Madinah al-Munawwarah."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت علی بن ابی طالب رضی اللہ عنہ بیان کرتے ہیں کہ رسول اللہ ﷺ نے مجھے، زبیرؓ اور مقدادؓ کو روضۂ خاخ کی طرف بھیجا جہاں ایک عورت کے پاس حاطب بن ابی بلتعہؓ کا اہلِ مکہ کے نام خط تھا؛ آپ ﷺ نے حاطبؓ کا عذر قبول کرتے ہوئے حضرت عمرؓ سے فرمایا: \"یہ اہلِ بدر میں سے ہیں، اور اللہ نے اہلِ بدر سے فرمایا ہے: تم جو چاہو کرو میں نے تمہیں بخش دیا ہے\"، اسی واقعے پر سورۃ الممتحنہ کی ابتدائی آیات نازل ہوئیں۔ [صحیح بخاری: 3007، 4274، 4890 | صحیح مسلم: 2494]",
          "textEn": "Ali ibn Abi Talib (may Allah be pleased with him) narrated that the Messenger of Allah (peace and blessings be upon him) sent me, az-Zubayr, and al-Miqdad to Rawdat Khakh, where a woman had a letter from Hatib ibn Abi Balta'ah addressed to the people of Makkah; accepting Hatib's excuse, he (peace and blessings be upon him) said to 'Umar: \"He is among the people of Badr, and Allah has said to the people of Badr: 'Do whatever you wish, for I have forgiven you.'\" Upon this incident, the opening verses of Surah Al-Mumtahanah were revealed. [Sahih al-Bukhari: 3007, 4274, 4890 | Sahih Muslim: 2494]"
        }
      ]
    },
    "061": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Saf, Urdu: Saf (Battle Rank / Row), English: Al-Saf (The Ranks).",
          "textUr": "عربی: الصف، اردو: صف (فوجی قطار)، انگریزی: Al-Saf (The Ranks)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In verse 4 of this Surah, Allah's love is mentioned for those who fight in His cause lined up in ranks like a solid, lead-cemented wall; hence it was named \"Al-Saf\".",
          "textUr": "اس سورت کی آیت 4 میں اللہ کی راہ میں سیسہ پلائی ہوئی دیوار کی طرح صف باندھ کر جہاد کرنے والوں سے اللہ کی محبت کا ذکر ہے، اسی نسبت سے اس کا نام \"الصف\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "إِنَّ اللَّهَ يُحِبُّ الَّذِينَ يُقَاتِلُونَ فِي سَبِيلِهِ صَفًّا كَأَنَّهُم بُنْيَانٌ مَّرْصُوصٌ (Indeed, Allah loves those who fight in His cause in a row as though they are a [single] structure joined firmly) — Surah Al-Saf, Verse 4.",
          "textUr": "إِنَّ اللَّهَ يُحِبُّ الَّذِينَ يُقَاتِلُونَ فِي سَبِيلِهِ صَفًّا كَأَنَّهُم بُنْيَانٌ مَّرْصُوصٌ (بے شک اللہ ان لوگوں سے محبت کرتا ہے جو اس کی راہ میں صف باندھ کر اس طرح لڑتے ہیں گویا وہ سیسہ پلائی ہوئی دیوار ہیں) — سورة الصف، آیت 4."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "14 verses.",
          "textUr": "14 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Madani.",
          "textUr": "مدنی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early to middle period after the migration to Madinah (around the Battle of Uhud).",
          "textUr": "ہجرتِ مدینہ کے ابتدائی سے درمیانی دور میں (غزوۂ احد کے آس پاس) نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "It was revealed to correct the contradiction between words and deeds by some Muslims who made grand claims before Jihad was made obligatory, and then held back when the time came.",
          "textUr": "بعض مسلمانوں کی جانب سے جہاد فرض ہونے سے پہلے بڑے بڑے دعوے کرنے اور پھر وقت آنے پر پیچھے ہٹ جانے (قول و فعل کے تضاد) کی اصلاح کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Consistency between words and deeds, unity and Jihad in the cause of Allah, and the glad tidings of the global dominance of the religion of Islam.",
          "textUr": "قول و فعل کی یکسانیت، اللہ کی راہ میں اتحاد و جہاد اور دینِ اسلام کے عالمی غلبے کی بشارت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah mentions the glorification of Allah, a warning against contradiction between speech and action, steadfastness in Jihad, the counsel of Prophets Musa and Isa (peace be upon them) to their nations, the glad tidings of the arrival of the Prophet ﷺ (by the name Ahmad), and an invitation to become helpers of Allah like the disciples (Hawariyyun).",
          "textUr": "اس سورت میں تسبیحِ الٰہی، بات اور عمل میں تضاد پر تنبیہ، جہاد میں استقامت، حضرت موسیٰ و عیسیٰ علیہم السلام کی اپنی قوموں کو نصیحت، نبی کریم ﷺ کی آمد کی بشارت (باسم احمد) اور حواریوں کی طرح اللہ کا مددگار بننے کی دعوت بیان ہوئی ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city is named in it, though there is a reference to the historical background of the Children of Israel and the disciples (Hawariyyun).",
          "textUr": "اس میں کسی مخصوص شہر کا نام نہیں آیا، البتہ بنی اسرائیل اور حواریین کے تاریخی پس منظر کا اشارہ ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Abdullah bin Salam (may Allah be pleased with him) narrated that a group of Companions discussed among themselves that if they knew which deed was most beloved to Allah, they would surely perform it; upon this, Surah Al-Saf was revealed and the Messenger of Allah ﷺ recited the entire Surah to us. [Sunan al-Tirmidhi: 3309 | Musnad Ahmad: 23787 (Sahih)]",
          "textUr": "حضرت عبداللہ بن سلام رضی اللہ عنہ بیان کرتے ہیں کہ صحابہ کرام کی ایک جماعت نے آپس میں کہا کہ اگر ہمیں معلوم ہو جائے کہ اللہ کو سب سے زیادہ محبوب عمل کون سا ہے تو ہم ضرور کریں، اس پر سورۃ الصف نازل ہوئی اور رسول اللہ ﷺ نے یہ پوری سورت ہمیں پڑھ کر سنائی۔ [سنن ترمذی: 3309 | مسند احمد: 23787 (صحیح)]"
        }
      ]
    },
    "062": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Jumu'ah, Urdu: Friday (Day of Congregation), English: Al-Jumu'ah (The Congregation / Friday).",
          "textUr": "عربی: الجمعہ، اردو: جمعہ کا دن (اجتماع کا دن)، انگریزی: Al-Jumu'ah (The Congregation / Friday)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In verse 9 of this Surah, the command is given to hasten to the remembrance of Allah (the sermon and prayer) and leave off business when the call to prayer is made on Friday; hence it was named \"Al-Jumu'ah\".",
          "textUr": "اس سورت کی آیت 9 میں جمعہ کی نماز کے لیے اذان ہونے پر کاروبار چھوڑ کر اللہ کے ذکر (خطبہ و نماز) کی طرف دوڑنے کا حکم دیا گیا ہے، اسی نسبت سے اس کا نام \"الجمعہ\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ (O you who have believed, when [the adhan] is called for the prayer on the day of Jumu'ah [Friday], then proceed to the remembrance of Allah and leave trade) — Surah Al-Jumu'ah, Verse 9.",
          "textUr": "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ (اے ایمان والو! جب جمعہ کے دن نماز کے لیے پکارا جائے تو اللہ کے ذکر کی طرف دوڑو اور خرید و فروخت چھوڑ دو) — سورۃ الجمعہ، آیت 9."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "11 verses.",
          "textUr": "11 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Madani.",
          "textUr": "مدنی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed after the migration to Madinah between 1 AH and 7 AH.",
          "textUr": "ہجرتِ مدینہ کے بعد سنہ 1 ہجری سے 7 ہجری کے درمیان نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "One Friday, while the Prophet ﷺ was delivering the sermon, a trade caravan arrived in Madinah from Syria and announced its arrival by beating drums, whereupon most people left the sermon and went outside; the closing verses were revealed to correct this incident.",
          "textUr": "ایک جمعہ کے روز نبی کریم ﷺ خطبہ دے رہے تھے کہ شام سے ایک تجارتی قافلہ مدینہ پہنچا اور ڈھول بجا کر آمد کا اعلان کیا، جس پر اکثر لوگ خطبہ چھوڑ کر باہر نکل گئے، اس واقعے کی اصلاح کے لیے آخری آیات نازل ہوئیں۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The objectives of the Prophet's ﷺ mission, refutation of the arrogance of the Jews, and the rulings and etiquettes of the Friday prayer.",
          "textUr": "بعثتِ نبوی ﷺ کے مقاصد، یہود کے تکبر کا رد اور نمازِ جمعہ کے احکام و آداب۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah mentions the sending of the Messenger ﷺ among the unlettered, his duties of recitation, purification, and teaching the Book and wisdom, the parable of the Jews not acting upon the Divine Book, the challenge to wish for death, and stopping worldly business during the times of the Friday prayer.",
          "textUr": "اس سورت میں امیوں میں رسول ﷺ کی بعثت اور تلاوت، تزکیہ و تعلیم کتاب و حکمت کے فرائض، یہود کی کتابِ الٰہی پر عمل نہ کرنے کی مثال، موت کی تمنا کا چیلنج اور نمازِ جمعہ کے اوقات میں دنیاوی کاروبار روکنے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It reflects the setting of the Friday congregation in Al-Masjid an-Nabawi in Madinah Munawwarah.",
          "textUr": "اس میں مدینہ منورہ کی مسجدِ نبوی میں جمعہ کے اجتماع کا ماحول بیان ہوا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Abu Hurairah (may Allah be pleased with him) narrated that we were sitting with the Prophet ﷺ when Surah Al-Jumu'ah was revealed to him; when he recited the verse **وَآخَرِينَ مِنْهُمْ لَمَّا يَلْحَقُوا بِهِمْ** (Surah Al-Jumu'ah: 3), the Companions asked who those people were. He placed his hand on the shoulder of Hazrat Salman al-Farsi (may Allah be pleased with him) and said: \"Even if faith were near the Pleiades (star), some men from among these (people of Persia) would surely attain it.\" [Sahih al-Bukhari: 4897, 4898 | Sahih Muslim: 2546] Furthermore, he ﷺ used to recite Surah Al-Jumu'ah in the first rak'ah and Surah Al-Munafiqun in the second rak'ah of the Friday prayer. [Sahih Muslim: 877]",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ بیان کرتے ہیں کہ ہم نبی کریم ﷺ کے پاس بیٹھے تھے کہ آپ ﷺ پر سورۃ الجمعہ نازل ہوئی؛ جب آپ ﷺ نے آیت **وَآخَرِينَ مِنْهُمْ لَمَّا يَلْحَقُوا بِهِمْ** (سورۃ الجمعہ: 3) پڑھی تو صحابہ نے پوچھا یہ کون لوگ ہیں؟ آپ ﷺ نے حضرت سلمان فارسی رضی اللہ عنہ کے کندھے پر ہاتھ رکھ کر فرمایا: \"اگر ایمان ثریا (ستارے) کے پاس بھی ہوتا تو ان (فارس) کے لوگوں میں سے کچھ لوگ اسے ضرور حاصل کر لیتے۔\" [صحیح بخاری: 4897، 4898 | صحیح مسلم: 2546] نیز آپ ﷺ جمعہ کی نماز میں پہلی رکعت میں سورۃ الجمعہ اور دوسری رکعت میں سورۃ المنافقون پڑھا کرتے تھے۔ [صحیح مسلم: 877]"
        }
      ]
    },
    "063": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Munafiqun, Urdu: Hypocrites, English: Al-Munafiqun (The Hypocrites).",
          "textUr": "عربی: المنافقون، اردو: منافق لوگ، انگریزی: Al-Munafiqun (The Hypocrites)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, the false oaths and inner malice of the hypocrites (Al-Munafiqun) are exposed; hence it was named \"Al-Munafiqun\".",
          "textUr": "سورت کی پہلی ہی آیت میں منافقین (المنافقون) کی جھوٹی قسموں اور باطنی خبث کا پردہ چاک کیا گیا ہے، اسی نسبت سے اس کا نام \"المنافقون\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "إِذَا جَاءَكَ الْمُنَافِقُونَ قَالُوا نَشْهَدُ إِنَّكَ لَرَسُولُ اللَّهِ ۗ وَاللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُ وَاللَّهُ يَشْهَدُ إِنَّ الْمُنَافِقِينَ لَكَاذِبُونَ (When the hypocrites come to you, [O Muhammad], they say, \"We testify that you are the Messenger of Allah.\" And Allah knows that you are His Messenger, and Allah testifies that the hypocrites are liars) — Surah Al-Munafiqun, Verse 1.",
          "textUr": "إِذَا جَاءَكَ الْمُنَافِقُونَ قَالُوا نَشْهَدُ إِنَّكَ لَرَسُولُ اللَّهِ ۗ وَاللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُ وَاللَّهُ يَشْهَدُ إِنَّ الْمُنَافِقِينَ لَكَاذِبُونَ (جب آپ کے پاس منافق آتے ہیں تو کہتے ہیں ہم گواہی دیتے ہیں کہ بے شک آپ اللہ کے رسول ہیں، اور اللہ جانتا ہے کہ بے شک آپ اس کے رسول ہیں اور اللہ گواہی دیتا ہے کہ بے شک منافق یقیناً جھوٹے ہیں) — سورۃ المنافقون، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "11 verses.",
          "textUr": "11 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Madani.",
          "textUr": "مدنی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in 5 or 6 AH while returning from the Expedition of Banu al-Mustaliq (Muraisi).",
          "textUr": "سنہ 5 یا 6 ہجری میں غزوۂ بنی المصطلق (مریسیع) سے واپسی کے موقع پر نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "During the journey of the Expedition of Banu al-Mustaliq, the chief of the hypocrites, Abdullah bin Ubayy, incited the Ansar to stop financial support for the Muhajirin and said that upon returning to Madinah the honorable would expel the meaner; Hazrat Zayd bin Arqam (RA) informed the Prophet ﷺ of this, and this Surah was revealed in confirmation of him.",
          "textUr": "رئیس المنافقین عبداللہ بن ابی نے غزوۂ بنی المصطلق کے سفر میں انصار کو مہاجرین کی مالی مدد روکنے پر اکسایا اور کہا کہ مدینہ واپس جا کر عزت والا ذلیل کو نکال دے گا، جس کی خبر حضرت زید بن ارقمؓ نے نبی ﷺ کو دی اور اس کی تصدیق میں یہ سورت نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Exposing the signs and conspiracies of the hypocrites, and exhorting the believers to spend in the cause of Allah.",
          "textUr": "منافقین کی علامات و سازشوں کی بے نقابی اور مومنین کو انفاق فی سبیل اللہ کی تلقین۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes the false oaths of the hypocrites, the sealing of their hearts, their cowardice despite their pleasing outward appearance, the non-acceptance of seeking forgiveness for them, and at the end instructs the believers not to let love of wealth and children distract them from the remembrance of Allah and to spend before death arrives.",
          "textUr": "اس سورت میں منافقین کی جھوٹی قسموں، ان کے دلوں پر مہر لگ جانے، ظاہری خوش شکل ہونے کے باوجود بزدل ہونے، ان کے استغفار کی عدم قبولیت، اور آخر میں مومنین کو مال و اولاد کی محبت میں اللہ کے ذکر سے غافل نہ ہونے اور موت سے پہلے خرچ کرنے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "Madinah Munawwarah (Al-Madinah, verse 8) is mentioned in it.",
          "textUr": "اس میں مدینہ منورہ (المدینۃ، آیت 8) کا تذکرہ موجود ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Zayd bin Arqam (may Allah be pleased with him) narrated: I heard Abdullah bin Ubayy saying, \"Do not spend on those who are with the Messenger of Allah ﷺ, and if we return to Madinah, the more honorable will surely expel the meaner from it.\" I informed the Prophet ﷺ, so Abdullah bin Ubayy swore a false oath, which caused me great distress; then Allah revealed the entire **Surah Al-Munafiqun** confirming my truthfulness, so the Prophet ﷺ took hold of my ear and said: \"O boy! Allah has proved your statement true.\" [Sahih al-Bukhari: 4900, 4901 | Sahih Muslim: 2772]",
          "textUr": "حضرت زید بن ارقم رضی اللہ عنہ بیان کرتے ہیں کہ میں نے عبداللہ بن ابی کو یہ کہتے سنا کہ رسول اللہ ﷺ کے ساتھیوں پر خرچ نہ کرو اور اگر ہم مدینہ لوٹے تو عزت والا ذلیل کو نکال باہر کرے گا؛ میں نے نبی ﷺ کو خبر دی تو عبداللہ بن ابی نے جھوٹی قسم کھائی، جس پر مجھے بہت رنج ہوا، پھر اللہ تعالیٰ نے میری سچائی میں پوری **سورۃ المنافقون** نازل فرمائی، تو نبی ﷺ نے میرا کان پکڑ کر فرمایا: \"اے لڑکے! اللہ نے تیری بات سچ کر دکھائی۔\" [صحیح بخاری: 4900، 4901 | صحیح مسلم: 2772]"
        }
      ]
    },
    "064": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Taghabun, Urdu: Loss and Gain (Manifestation of Profit and Loss), English: At-Taghabun (The Mutual Disillusion).",
          "textUr": "عربی: التغابن، اردو: ہار جیت (نفع و نقصان کا کھل جانا)، انگریزی: At-Taghabun (The Mutual Disillusion)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In verse 9 of this Surah, the Day of Judgment is called \"Yawm al-Taghabun\" (the Day when loss and gain, profit and deprivation become manifest); hence it was named \"Al-Taghabun\".",
          "textUr": "اس سورت کی آیت 9 میں قیامت کے دن کو \"یوم التغابن\" (ہار جیت اور نفع و نقصان کے ظاہر ہونے کا دن) کہا گیا ہے، اسی نسبت سے اس کا نام \"التغابن\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "يَوْمَ يَجْمَعُكُمْ لِيَوْمِ الْجَمْعِ ۖ ذَٰلِكَ يَوْمُ التَّغَابُنِ (The Day He will assemble you for the Day of Assembly — that is the Day of Deprivation) — Surah Al-Taghabun, Verse 9.",
          "textUr": "يَوْمَ يَجْمَعُكُمْ لِيَوْمِ الْجَمْعِ ۖ ذَٰلِكَ يَوْمُ التَّغَابُنِ (جس دن وہ تمہیں جمع ہونے کے دن (قیامت) کے لیے اکٹھا کرے گا، وہی ہار جیت (نفع و نقصان کے کھلنے) کا دن ہے) — سورۃ التغابن، آیت 9."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "18 verses.",
          "textUr": "18 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Madani.",
          "textUr": "مدنی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early years after the migration to Madinah.",
          "textUr": "ہجرتِ مدینہ کے ابتدائی سالوں میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Some Muslims who intended to migrate from Makkah were held back from migration and Jihad by their wives and children appealing to their love; it was revealed to teach moderation in this matter and giving precedence to the obedience of Allah.",
          "textUr": "مکہ سے ہجرت کا ارادہ رکھنے والے بعض مسلمانوں کو ان کے بیوی بچوں نے محبت کے واسطے دے کر ہجرت اور جہاد سے روکا تھا، اس معاملے میں اعتدال اور اللہ کی اطاعت کو مقدم رکھنے کی تعلیم دینے کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Belief in Tawhid (monotheism) and Qadar (divine decree), preparation for the Day of Taghabun, and moderation in the love of family and children.",
          "textUr": "توحید و تقدیر پر ایمان، یوم تغابن کی تیاری اور اہل و عیال کی محبت میں اعتدال۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah mentions the glorification of the universe, the creation of mankind, refutation of the disbelievers' denial of the Resurrection, that calamities occur by Allah's permission along with guidance of the heart, being cautious of the trial of wives and children, and giving a goodly loan (Qard Hasan) in the cause of Allah.",
          "textUr": "اس سورت میں کائنات کی تسبیح، تخلیقِ انسان، کافروں کے انکارِ قیامت کا رد، مصیبتوں کے اللہ کے حکم سے آنے اور دل کی ہدایت، بیوی بچوں کی آزمائش سے ہوشیار رہنے اور اللہ کی راہ میں قرض حسنہ دینے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or region is named in it.",
          "textUr": "اس میں کسی مخصوص شہر یا علاقے کا نام نہیں لیا گیا۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "It is narrated from Hazrat Abdullah bin Abbas (may Allah be pleased with them both) that the verse **يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّ مِنْ أَزْوَاجِكُمْ وَأَوْلَادِكُمْ عَدُوًّا لَّكُمْ فَاحْذَرُوهُمْ** (Surah Al-Taghabun: 14) was revealed regarding those people of Makkah who had accepted Islam and wanted to migrate, but their wives and children held them back; then when they came to Madinah and saw that people had advanced far ahead in religion, they intended to punish their wives and children, whereupon Allah revealed the command to pardon and overlook. [Sunan al-Tirmidhi: 3317 | Al-Mustadrak al-Hakim: 3774 (Sahih)]",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما سے روایت ہے کہ آیت **يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّ مِنْ أَزْوَاجِكُمْ وَأَوْلَادِكُمْ عَدُوًّا لَّكُمْ فَاحْذَرُوهُمْ** (سورۃ التغابن: 14) مکہ کے ان لوگوں کے بارے میں نازل ہوئی جو اسلام لا چکے تھے اور ہجرت کرنا چاہتے تھے مگر ان کے بیوی بچوں نے انہیں روک لیا؛ پھر جب وہ مدینہ آئے اور دیکھا کہ لوگ دین میں بہت آگے نکل گئے ہیں تو انہوں نے اپنے بیوی بچوں کو سزا دینے کا ارادہ کیا، جس پر اللہ نے معاف کرنے اور درگزر کرنے کا حکم نازل فرمایا۔ [سنن ترمذی: 3317 | مستدرک حاکم: 3774 (صحیح)]"
        }
      ]
    },
    "065": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Talaq, Urdu: Divorce (Dissolution of Marriage), English: At-Talaq (The Divorce).",
          "textUr": "عربی: الطلاق، اردو: طلاق (نکاح ختم کرنا)، انگریزی: At-Talaq (The Divorce)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "This Surah sets out the Islamic method of pronouncing divorce, the waiting period (Iddah), and detailed rulings regarding the maintenance and lodging of divorced women; hence it was named \"Al-Talaq\".",
          "textUr": "اس سورت میں طلاق دینے کا شرعی طریقہ، عدت کی مدت اور مطلقہ خواتین کے نان و نفقہ و رہائش کے تفصیلی احکام بیان ہوئے ہیں، اسی نسبت سے اس کا نام \"الطلاق\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "يَا أَيُّهَا النَّبِيُّ إِذَا طَلَّقْتُمُ النِّسَاءَ فَطَلِّقُوهُنَّ لِعِدَّتِهِنَّ وَأَحْصُوا الْعِدَّةَ (O Prophet, when you [Muslims] divorce women, divorce them for [the commencement of] their waiting period and keep count of the waiting period) — Surah Al-Talaq, Verse 1.",
          "textUr": "يَا أَيُّهَا النَّبِيُّ إِذَا طَلَّقْتُمُ النِّسَاءَ فَطَلِّقُوهُنَّ لِعِدَّتِهِنَّ وَأَحْصُوا الْعِدَّةَ (اے نبی! جب تم عورتوں کو طلاق دو تو انہیں ان کی عدت کے وقت پر طلاق دو اور عدت کا شمار رکھو) — سورۃ الطلاق، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "12 verses.",
          "textUr": "12 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Madani.",
          "textUr": "مدنی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the middle period after the migration to Madinah.",
          "textUr": "ہجرتِ مدینہ کے درمیانی دور میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "It was revealed to establish clear and organized laws for divorce and the waiting period (Iddah) after incidents occurred where some Companions (including Hazrat Abdullah bin Umar, RA) divorced their wives during menstruation.",
          "textUr": "بعض صحابہ کرام (بشمول حضرت عبداللہ بن عمرؓ) سے حالتِ حیض میں طلاق دینے کے واقعات پیش آنے پر طلاق اور عدت کے واضح و منظم قوانین مقرر کرنے کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Islamic laws of divorce and Iddah, rights of the divorced woman, and the blessings of Taqwa (piety) and Tawakkul (trust in Allah).",
          "textUr": "طلاق و عدت کے شرعی قوانین، مطلقہ کے حقوق اور تقویٰ و توکل کی برکات۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes divorcing according to the Sunnah, not expelling the woman from the home during Iddah, the duration of Iddah in different states (menstruation, menopause, and pregnancy), wages for nursing children, the opening of doors of sustenance upon adopting Taqwa, and the creation of the seven heavens and earths.",
          "textUr": "اس سورت میں سنت کے مطابق طلاق دینے، عدت کے دوران عورت کو گھر سے نہ نکالنے، مختلف حالات (حیض، سنِ یاس اور حمل) میں عدت کی مدت، بچوں کو دودھ پلانے کی اجرت، تقویٰ اختیار کرنے پر رزق کے دروازے کھلنے اور سات آسمانوں و زمینوں کی تخلیق کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "There is a general mention of the destruction of previous disobedient towns (verse 8).",
          "textUr": "اس میں پچھلی نافرمان بستیوں کی تباہی کا عمومی ذکر ہے (آیت 8)۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Abdullah bin Umar (may Allah be pleased with them both) narrated that he divorced his wife while she was menstruating, so Hazrat Umar (RA) asked the Messenger of Allah ﷺ about it. He ﷺ said: \"Order him to take her back, then let her become pure, then menstruate again and become pure, after which if he wishes he may keep her or divorce her before touching her; that is the waiting period which Allah commanded: **فَطَلِّقُوهُنَّ لِعِدَّتِهِنَّ** (Surah Al-Talaq: 1).\" [Sahih al-Bukhari: 4908, 5251 | Sahih Muslim: 1471]",
          "textUr": "حضرت عبداللہ بن عمر رضی اللہ عنہما بیان کرتے ہیں کہ انہوں نے اپنی بیوی کو حالتِ حیض میں طلاق دے دی تھی، تو حضرت عمرؓ نے رسول اللہ ﷺ سے دریافت کیا۔ آپ ﷺ نے فرمایا: \"اسے حکم دو کہ وہ رجوع کرے، پھر اسے پاک ہونے دے، پھر دوبارہ حیض آئے اور پاک ہو، اس کے بعد چاہے تو رکھے اور چاہے تو ہمبستری سے پہلے طلاق دے، یہی وہ عدت ہے جس کا اللہ نے حکم دیا ہے: **فَطَلِّقُوهُنَّ لِعِدَّتِهِنَّ** (سورۃ الطلاق: 1)۔\" [صحیح بخاری: 4908، 5251 | صحیح مسلم: 1471]"
        }
      ]
    },
    "066": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Tahrim, Urdu: Prohibiting / Forbidding, English: At-Tahrim (The Prohibition).",
          "textUr": "عربی: التحریم، اردو: حرام ٹھہرانا، انگریزی: At-Tahrim (The Prohibition)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, it is mentioned that the Prophet ﷺ forbade upon himself (Tahrim) something lawful (honey or Mariyah al-Qibtiyyah, RA) for the sake of his noble wives; hence it was named \"Al-Tahrim\".",
          "textUr": "سورت کی پہلی ہی آیت میں نبی کریم ﷺ کی جانب سے اپنی ازواج مطہرات کی خاطر ایک حلال چیز (شہد یا ماریہ قبطیہؓ) کو اپنے اوپر حرام کر لینے (تحریم) کا ذکر ہے، اسی نسبت سے اس کا نام \"التحریم\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "يَا أَيُّهَا النَّبِيُّ لِمَ تُحَرِّمُ مَا أَحَلَّ اللَّهُ لَكَ ۖ تَبْتَغِي مَرْضَاتَ أَزْوَاجِكَ (O Prophet, why do you prohibit [yourself from] what Allah has made lawful for you, seeking the approval of your wives?) — Surah Al-Tahrim, Verse 1.",
          "textUr": "يَا أَيُّهَا النَّبِيُّ لِمَ تُحَرِّمُ مَا أَحَلَّ اللَّهُ لَكَ ۖ تَبْتَغِي مَرْضَاتَ أَزْوَاجِكَ (اے نبی! آپ اس چیز کو کیوں حرام ٹھہراتے ہیں جسے اللہ نے آپ کے لیے حلال کیا ہے، آپ اپنی بیویوں کی خوشنودی چاہتے ہیں؟) — سورۃ التحریم، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "12 verses.",
          "textUr": "12 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Madani.",
          "textUr": "مدنی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in Madinah Munawwarah in 7 or 8 AH.",
          "textUr": "سنہ 7 یا 8 ہجری میں مدینہ منورہ میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "In a domestic matter involving the noble wives of the Prophet ﷺ, he ﷺ had sworn an oath that he would not drink honey in the future, whereupon Allah Almighty revealed the command not to forbid what is lawful and to offer expiation for the oath.",
          "textUr": "نبی کریم ﷺ کی ازواج مطہرات کے باہمی گھریلو معاملے میں آپ ﷺ نے قسم کھا لی تھی کہ آئندہ شہد نوش نہیں فرمائیں گے، جس پر اللہ تعالیٰ نے حلال چیز کو حرام نہ کرنے اور قسم کا کفارہ ادا کرنے کا حکم نازل فرمایا۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Authority over lawful and unlawful belonging solely to Allah, domestic reform, saving oneself and one's family from Hellfire, and sincere repentance (Tawbah Nasuh).",
          "textUr": "حلال و حرام کا اختیار صرف اللہ کا ہونا، گھریلو اصلاح، اہل و عیال کو جہنم سے بچانا اور نصوح توبہ۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah mentions not forbidding what is lawful, admonishing the noble wives for disclosing a secret, saving oneself and one's family from the Fire of Hell, making sincere repentance (Tawbatan Nasuhan), and the examples of disbelieving and believing women (the wives of Nuh and Lut versus the wife of Pharaoh, Asiyah RA, and Hazrat Maryam RA).",
          "textUr": "اس سورت میں حلال چیز کو حرام نہ کرنے، راز افشا کرنے پر ازواجِ مطہرات کو تنبیہ، اپنے آپ کو اور گھر والوں کو جہنم کی آگ سے بچانے، سچی توبہ (توبۃً نصوحاً) کرنے، اور کافر و مومن عورتوں کی مثال (حضرت نوح و لوط کی بیویاں بمقابلہ فرعون کی بیوی آسیہؓ و حضرت مریمؓ) کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It reflects the setting of the households of the noble wives in Madinah and Egypt (Asiyah, wife of Pharaoh).",
          "textUr": "اس میں مدینہ کے ازواجِ مطہرات کے گھروں اور مصر (آسیہ زوجۂ فرعون) کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Aishah (may Allah be pleased with her) narrated that the Messenger of Allah ﷺ used to drink honey at the house of Hazrat Zaynab bint Jahsh (RA), so Hazrat Hafsah (RA) and I agreed that whichever of us he visits should tell him that the odor of Maghafir (a kind of gum) was coming from his mouth; consequently, he ﷺ swore not to drink honey, whereupon the verse **يَا أَيُّهَا النَّبِيُّ لِمَ تُحَرِّمُ مَا أَحَلَّ اللَّهُ لَكَ** (Surah Al-Tahrim: 1) was revealed. [Sahih al-Bukhari: 4912, 5267 | Sahih Muslim: 1474]",
          "textUr": "حضرت عائشہ رضی اللہ عنہا بیان کرتی ہیں کہ رسول اللہ ﷺ حضرت زینب بنت جحشؓ کے پاس شہد نوش فرماتے تھے، جس پر میں نے اور حضرت حفصہؓ نے طے کیا کہ آپ ﷺ جس کے پاس بھی آئیں وہ کہے کہ آپ کے منہ سے مغافیر (ایک گوند) کی بو آ رہی ہے؛ چنانچہ آپ ﷺ نے شہد نہ پینے کی قسم کھا لی، جس پر آیت **يَا أَيُّهَا النَّبِيُّ لِمَ تُحَرِّمُ مَا أَحَلَّ اللَّهُ لَكَ** (سورۃ التحریم: 1) نازل ہوئی۔ [صحیح بخاری: 4912، 5267 | صحیح مسلم: 1474]"
        }
      ]
    },
    "067": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Mulk (also called \"Tabarak\"), Urdu: Sovereignty (Kingship), English: Al-Mulk (The Sovereignty).",
          "textUr": "عربی: الملک (اسے \"تبارک\" بھی کہا جاتا ہے)، اردو: بادشاہت (سلطنت)، انگریزی: Al-Mulk (The Sovereignty)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, it is proclaimed that the sovereignty (Al-Mulk) of the entire universe is in the hand of Allah alone; hence it was named \"Al-Mulk\".",
          "textUr": "سورت کی پہلی ہی آیت میں اعلان کیا گیا ہے کہ تمام کائنات کی بادشاہت (الملک) اللہ ہی کے ہاتھ میں ہے، اسی نسبت سے اس کا نام \"الملک\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ (Blessed is He in whose hand is dominion, and He is over all things competent) — Surah Al-Mulk, Verse 1.",
          "textUr": "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ (بڑی بابرکت ہے وہ ذات جس کے ہاتھ میں ساری بادشاہی ہے اور وہ ہر چیز پر پوری طرح قادر ہے) — سورۃ الملک، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "30 verses.",
          "textUr": "30 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the middle part of the Makkan period.",
          "textUr": "مکی دور کے درمیانی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "It was revealed in response to the polytheists of Makkah holding secret whispers against the Prophet ﷺ and mocking the Resurrection and the punishment of Allah.",
          "textUr": "مشرکینِ مکہ کی جانب سے نبی کریم ﷺ کے خلاف خفیہ سرگوشیاں کرنے اور قیامت و عذابِ الٰہی کا مذاق اڑانے کے جواب میں نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The absolute sovereignty of Allah, the purpose of death and life (trial), the flawless system of the universe, and salvation from the punishment of the grave and the Hereafter.",
          "textUr": "اللہ کی مطلق حاکمیت، موت و حیات کا مقصد (آزمائش)، کائنات کا بے عیب نظام اور عذابِ قبر و آخرت سے نجات۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah mentions the purpose of creating death and life (to test who does the best deeds), the flawless structure of the seven heavens, the questioning of the dwellers of Hell by its keepers, forgiveness for those who fear Allah unseen, the flight of birds, and sustenance and water being in the control of Allah.",
          "textUr": "اس سورت میں موت و حیات کی تخلیق کا مقصد (کہ کون اچھے عمل کرتا ہے)، سات آسمانوں کی بے عیب ساخت، جہنم کے داروغوں کا دوزخیوں سے سوال، غائبانہ اللہ سے ڈرنے والوں کی مغفرت، پرندوں کے اڑنے اور رزق و پانی کے اللہ کے اختیار میں ہونے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city is named in it, though the expanses of the earth and heavens are mentioned.",
          "textUr": "اس میں کسی مخصوص شہر کا نام نہیں لیا گیا، البتہ زمین و آسمان کی وسعتوں کا ذکر ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "It is narrated from Hazrat Abu Hurairah (may Allah be pleased with him) that the Messenger of Allah ﷺ said: \"There is a Surah in the Noble Qur'an of thirty verses (Surah Al-Mulk) which interceded for a man until he was forgiven, and it is **تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ**.\" [Sunan Abi Dawud: 1400 | Sunan al-Tirmidhi: 2891 | Sunan Ibn Majah: 3786 (Hasan Sahih)] Furthermore, it is stated in an authentic Hadith that this Surah protects from the punishment of the grave. [Al-Mustadrak al-Hakim: 3839 | Sahih al-Jami' by al-Albani: 3643]",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"قرآن مجید میں تیس آیات کی ایک سورت (سورۃ الملک) ہے جس نے ایک شخص کی شفاعت کی یہاں تک کہ اسے بخش دیا گیا، اور وہ **تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ** ہے۔\" [سنن ابی داؤد: 1400 | سنن ترمذی: 2891 | سنن ابن ماجہ: 3786 (حسن صحیح)] نیز صحیح حدیث میں ہے کہ یہ سورت عذابِ قبر سے بچانے والی ہے۔ [مستدرک حاکم: 3839 | صحیح الجامع للألبانی: 3643]"
        }
      ]
    },
    "068": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Qalam (also called \"Nun\"), Urdu: The Pen, English: Al-Qalam (The Pen).",
          "textUr": "عربی: القلم (اسے \"ن\" بھی کہا جاتا ہے)، اردو: قلم، انگریزی: Al-Qalam (The Pen)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty swore an oath by the pen and what the people of the pen write; hence it was named \"Al-Qalam\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے قلم اور اہلِ قلم کی تحریر کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"القلم\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "ن ۚ وَالْقَلَمِ وَمَا يَسْطُرُونَ (Nun. By the pen and what they inscribe) — Surah Al-Qalam, Verse 1.",
          "textUr": "ن ۚ وَالْقَلَمِ وَمَا يَسْطُرُونَ (ن۔ قسم ہے قلم کی اور اس کی جو وہ لکھتے ہیں) — سورۃ القلم، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "52 verses.",
          "textUr": "52 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in Makkah Mukarramah in the very early period of Prophethood.",
          "textUr": "نبوت کے بالکل ابتدائی دور میں مکہ مکرمہ میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "It was revealed in refutation of the false accusation of madness (Majnun) leveled against the Prophet ﷺ by the polytheists of Makkah (especially Walid bin Mughirah) and to bear witness to his ﷺ exalted moral character.",
          "textUr": "مشرکینِ مکہ (بالخصوص ولید بن مغیرہ) کی جانب سے نبی کریم ﷺ پر مجنون (دیوانہ) ہونے کا جھوٹا الزام لگانے کے رد میں اور آپ ﷺ کے اخلاقِ عظیمہ کی گواہی دینے کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Testimony to the exalted moral character of the Prophet ﷺ, condemnation of the bad character of the deniers, and the consequence of ingratitude.",
          "textUr": "نبی کریم ﷺ کے اخلاقِ عظیمہ کی شہادت، منکرین کے برے اخلاق کی مذمت اور ناشکری کا انجام۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah bears witness that the Prophet ﷺ is not mad and possesses an exalted moral character, condemns ill-mannered and insolent chieftains, narrates the cautionary story of the stinginess of the owners of the garden (Ashab al-Jannah) and the burning of their garden, and counsels patience like that of Prophet Yunus (peace be upon him).",
          "textUr": "اس سورت میں نبی ﷺ کے مجنون نہ ہونے اور عظیم اخلاق کے مالک ہونے کی گواہی، بدخو اور گستاخ سرداروں کی مذمت، باغ والوں (اصحاب الجنۃ) کے بخل اور باغ جل جانے کا عبرتناک واقعہ، اور حضرت یونس علیہ السلام کی طرح صبر کرنے کی تلقین بیان ہوئی ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It reflects the background of Yemen (the site of the garden of Ashab al-Jannah near Sana'a, according to commentators).",
          "textUr": "اس میں یمن (صنعاء کے قریب اصحاب الجنۃ کے باغ کا مقام، مفسرین کے مطابق) کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "It is narrated from Hazrat Harithah bin Wahb al-Khuza'i (may Allah be pleased with him) that I heard the Messenger of Allah ﷺ say: \"Shall I not tell you about the people of Paradise? Every weak and humble person (whom people consider insignificant); if he swears an oath by Allah, Allah fulfills it. And shall I not tell you about the people of the Fire? Every harsh, stingy, and arrogant person\" (which is the explanation of the words **عُتُلٍّ بَعْدَ ذَٰلِكَ زَنِيمٍ** in Surah Al-Qalam, verse 13). [Sahih al-Bukhari: 4918, 6071 | Sahih Muslim: 2853]",
          "textUr": "حضرت حارثہ بن وہب خزاعی رضی اللہ عنہ سے روایت ہے کہ میں نے رسول اللہ ﷺ کو فرماتے سنا: \"کیا میں تمہیں جنتیوں کے بارے میں نہ بتاؤں؟ ہر کمزور اور عاجز شخص (جسے لوگ حقیر سمجھتے ہیں) اگر وہ اللہ پر قسم کھا لے تو اللہ اس کی قسم پوری کر دے؛ اور کیا میں تمہیں دوزخیوں کے بارے میں نہ بتاؤں؟ ہر سرکش، بخیل اور تکبر کرنے والا\" (جو سورۃ القلم آیت 13 کے الفاظ **عُتُلٍّ بَعْدَ ذَٰلِكَ زَنِيمٍ** کی تفسیر ہے)۔ [صحیح بخاری: 4918، 6071 | صحیح مسلم: 2853]"
        }
      ]
    },
    "069": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Haqqah, Urdu: The Inevitable Reality (Resurrection), English: Al-Haqqah (The Reality).",
          "textUr": "عربی: الحاقہ، اردو: یقینی طور پر واقع ہونے والی (قیامت)، انگریزی: Al-Haqqah (The Reality)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, the Day of Resurrection is called \"Al-Haqqah\" (true and certain to occur); hence it was named \"Al-Haqqah\".",
          "textUr": "سورت کی پہلی ہی آیت میں قیامت کو \"الحاقہ\" (برحق اور یقینی واقعہ) کہا گیا ہے، اسی نسبت سے اس کا نام \"الحاقہ\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "الْحَاقَّةُ ﴿١﴾ مَا الْحَاقَّةُ (The Inevitable Reality. What is the Inevitable Reality?) — Surah Al-Haqqah, Verses 1–2.",
          "textUr": "الْحَاقَّةُ ﴿١﴾ مَا الْحَاقَّةُ (یقینی واقع ہونے والی (قیامت)۔ کیا ہے وہ یقینی واقع ہونے والی؟) — سورۃ الحاقہ، آیت 1-2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "52 verses.",
          "textUr": "52 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early part of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "It was revealed in refutation of the Quraysh of Makkah denying the Resurrection and declaring the Qur'an to be poetry or soothsaying.",
          "textUr": "قریشِ مکہ کی جانب سے قیامت کو جھٹلانے اور قرآن کو شاعری یا کہانت قرار دینے کے رد میں نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The reality of the Resurrection, receiving the record of deeds in the right or left hand, and the Qur'an being the speech of Allah.",
          "textUr": "قیامت کی حقیقت، نامۂ اعمال کا دائیں یا بائیں ہاتھ میں ملنا اور قرآن کا کلامِ الٰہی ہونا۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes the destruction of Thamud, Ad, Pharaoh, the people of Lut, and the people of Nuh, the blowing of the Trumpet and the carrying of the Divine Throne by eight angels, the joy of those given their record in the right hand, the regret of those given it in the left hand, and the Qur'an being the word of a noble Messenger.",
          "textUr": "اس سورت میں ثمود، عاد، فرعون، قومِ لوط اور قومِ نوح کی تباہی، نفخِ صور اور عرشِ الٰہی کو آٹھ فرشتوں کے اٹھانے، دائیں ہاتھ میں نامۂ اعمال ملنے والوں کی خوشی، بائیں ہاتھ میں ملنے والوں کی حسرت اور قرآن کے کلامِ رسولِ کریم ہونے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It reflects the background of Hijr (Thamud), Ahqaf (Ad), Egypt (Pharaoh), and the overturned cities (Sodom).",
          "textUr": "اس میں حجر (ثمود)، احقاف (عاد)، مصر (فرعون) اور الٹی ہوئی بستیوں (سدوم) کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Umar bin Khattab (may Allah be pleased with him) narrates the incident of his acceptance of Islam, saying: Before accepting Islam, I went out one night intending to trouble the Prophet ﷺ, and he ﷺ was praying in Al-Masjid al-Haram and reciting **Surah Al-Haqqah**; I was amazed by the composition and eloquence of the Qur'an and said in my heart that he is a poet, whereupon he ﷺ recited verse 41 (**وَمَا هُوَ بِقَوْلِ شَاعِرٍ**); then I said in my heart that he is a soothsayer, so he ﷺ recited verse 42 (**وَلَا بِقَوْلِ كَاهِنٍ**), whereby Islam settled in my heart. [Musnad Ahmad: 107 | Tafsir Ibn Kathir (Isnadu Hasan)]",
          "textUr": "حضرت عمر بن خطاب رضی اللہ عنہ اپنے قبولِ اسلام کا واقعہ بیان کرتے ہوئے فرماتے ہیں کہ اسلام لانے سے پہلے میں ایک رات نبی ﷺ کو تکلیف دینے کے ارادے سے نکلا تو آپ ﷺ مسجدِ حرام میں نماز پڑھ رہے تھے اور **سورۃ الحاقہ** کی تلاوت فرما رہے تھے؛ میں قرآن کے نظم و بیان پر حیران رہ گیا اور دل میں کہا کہ یہ تو شاعر ہیں، اتنے میں آپ ﷺ نے آیت 41 (**وَمَا هُوَ بِقَوْلِ شَاعِرٍ**) پڑھی، پھر میں نے دل میں کہا کہ یہ کاہن ہیں، تو آپ ﷺ نے آیت 42 (**وَلَا بِقَوْلِ كَاهِنٍ**) پڑھی، جس سے اسلام میرے دل میں گھر کر گیا۔ [مسند احمد: 107 | تفسیر ابن کثیر (اسنادہ حسن)]"
        }
      ]
    },
    "070": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Ma'arij, Urdu: Stairways of Ascent (Degrees of Elevation), English: Al-Ma'arij (The Ascending Stairways).",
          "textUr": "عربی: المعارج، اردو: عروج کے زینے (بلندیوں کے درجات)، انگریزی: Al-Ma'arij (The Ascending Stairways)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the third verse of the Surah, Allah Almighty is called \"Dhi al-Ma'arij\" (Owner of the heights and stairways of ascent); hence it was named \"Al-Ma'arij\".",
          "textUr": "سورت کی تیسری آیت میں اللہ تعالیٰ کو \"ذی المعارج\" (بلندیوں اور عروج کے زینوں کا مالک) کہا گیا ہے، اسی نسبت سے اس کا نام \"المعارج\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "مِّنَ اللَّهِ ذِي الْمَعَارِجِ ([It is] from Allah, owner of the ways of ascent) — Surah Al-Ma'arij, Verse 3.",
          "textUr": "مِّنَ اللَّهِ ذِي الْمَعَارِجِ (اس اللہ کی طرف سے جو عروج کے زینوں (بلندیوں) کا مالک ہے) — سورۃ المعارج، آیت 3."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "44 verses.",
          "textUr": "44 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed between the early and middle parts of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی سے درمیانی حصے کے درمیان نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "It was revealed in response to a rebellious chieftain of the Quraysh (Nadr bin Harith) mockingly praying that if this Qur'an is true, then rain stones upon us from the sky or bring upon us a punishment.",
          "textUr": "قریش کے ایک سرکش سردار (نضر بن حارث) کی جانب سے بطور استہزا یہ دعا مانگنے پر کہ اگر یہ قرآن حق ہے تو ہم پر آسمان سے پتھر برسا دے یا عذاب لے آ، اس کے جواب میں نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The length and terror of the Day of Resurrection, human impatience, and the noble qualities of those who pray.",
          "textUr": "قیامت کے دن کی طوالت و ہولناکی، انسان کی بے صبری اور نمازیوں کی اعلیٰ صفات۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes the inevitability of Allah's punishment, the ascent of angels in a day equal to fifty thousand years, the criminal's wish to give his sons and wife as ransom to escape punishment, human impatience/faint-heartedness, and the eight qualities of believers who are always steadfast in prayer.",
          "textUr": "اس سورت میں عذابِ الٰہی کے اٹل ہونے، فرشتوں کے پچاس ہزار سال کے برابر دن میں عروج کرنے، مجرم کا عذاب سے بچنے کے لیے اپنے بیٹوں و بیوی کو فدیے میں دینے کی خواہش، انسان کی کم حوصلگی اور ہمیشہ نماز کی پابندی کرنے والے مومنوں کی آٹھ صفات کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or place is mentioned in it.",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا ذکر نہیں آیا۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "It is narrated from Hazrat Abdullah bin Abbas (may Allah be pleased with them both) that the verse **سَأَلَ سَائِلٌ بِعَذَابٍ وَاقِعٍ** (Surah Al-Ma'arij: 1) was revealed regarding Nadr bin Harith, who had said: \"O Allah! If this Qur'an is the truth from You, then rain down stones upon us from the sky or bring us a painful punishment.\" [Al-Mustadrak al-Hakim: 3845 | Tafsir al-Tabari (Sahih)]",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما سے روایت ہے کہ آیت **سَأَلَ سَائِلٌ بِعَذَابٍ وَاقِعٍ** (سورۃ المعارج: 1) نضر بن حارث کے بارے میں نازل ہوئی جس نے کہا تھا: اے اللہ! اگر یہ قرآن تیری طرف سے حق ہے تو ہم پر آسمان سے پتھر برسا یا کوئی دردناک عذاب لے آ۔ [مستدرک حاکم: 3845 | تفسیر طبری (صحیح)]"
        }
      ]
    },
    "071": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Nuh, Urdu: Prophet Nuh (peace be upon him), English: Nuh (Noah).",
          "textUr": "عربی: نوح، اردو: حضرت نوح علیہ السلام، انگریزی: Nuh (Noah)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "This entire Surah consists of the 950-year call to truth by Prophet Nuh (peace be upon him), the stubbornness of his nation, and his supplication and prayer before Allah; therefore, it was named \"Nuh\".",
          "textUr": "یہ پوری سورت حضرت نوح علیہ السلام کی ساڑھے نو سو سالہ دعوتِ حق، ان کی قوم کی ہٹ دھرمی اور اللہ کے حضور ان کی فریاد و دعا پر مشتمل ہے، اس لیے اس کا نام \"نوح\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "إِنَّا أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ أَنْ أَنذِرْ قَوْمَكَ مِن قَبْلِ أَن يَأْتِيَهُمْ عَذَابٌ أَلِيمٌ (Indeed, We sent Noah to his people, [saying], \"Warn your people before there comes to them a painful punishment\") — Surah Nuh, Verse 1.",
          "textUr": "إِنَّا أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ أَنْ أَنذِرْ قَوْمَكَ مِن قَبْلِ أَن يَأْتِيَهُمْ عَذَابٌ أَلِيمٌ (بے شک ہم نے نوح کو ان کی قوم کی طرف بھیجا کہ اپنی قوم کو ڈراؤ اس سے پہلے کہ ان پر دردناک عذاب آ جائے) — سورۃ نوح، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "28 verses.",
          "textUr": "28 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed between the early and middle parts of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی سے درمیانی حصے کے درمیان نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "It was revealed in the atmosphere of the persistent stubbornness of the Quraysh of Makkah and their closing their ears to the call of truth, to console the Prophet ﷺ that Prophet Nuh (peace be upon him) had also preached by every means for centuries.",
          "textUr": "قریشِ مکہ کی مسلسل ہٹ دھرمی اور دعوتِ حق سے کان بند کر لینے کے ماحول میں نبی کریم ﷺ کو تسلی دینے کے لیے نازل ہوئی کہ حضرت نوح علیہ السلام نے بھی صدیوں تک ہر طریقے سے تبلیغ کی تھی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Various methods of calling to Tawhid (monotheism), the blessings of seeking forgiveness (Istighfar), and refutation of idol worship.",
          "textUr": "دعوتِ توحید کے مختلف اسالیب، استغفار کی برکات اور بت پرستی کی تردید۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes Prophet Nuh's (peace be upon him) preaching day and night, secretly and openly, the promise of blessings of rain, wealth, and children through seeking forgiveness, the people's clinging to their five idols (Wadd, Suwa', Yaghuth, Ya'uq, and Nasr), and their eventual drowning in the flood.",
          "textUr": "اس سورت میں حضرت نوح علیہ السلام کا شب و روز، پوشیدہ و اعلانیہ تبلیغ کرنا، استغفار کے ذریعے بارش، مال اور اولاد کی برکتوں کا وعدہ، قوم کے پانچ بتوں (ود، سواع، یغوث، یعوق اور نسر) پر جمے رہنے اور بالآخر طوفان میں غرق ہونے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It reflects the historical background of ancient Iraq (Mesopotamia, the region of the people of Nuh).",
          "textUr": "اس میں قدیم عراق (میسوپوٹیمیا، قومِ نوح کا علاقہ) کا تاریخی پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Abdullah bin Abbas (may Allah be pleased with them both) narrated that the idols of the people of Nuh mentioned in Surah Nuh (verse 23): **وَدًّا وَلَا سُوَاعًا وَلَا يَغُوثَ وَيَعُوقَ وَنَسْرًا** were originally the names of righteous men among the people of Nuh; when they passed away, Satan instigated them to make pictures and statues of them, and subsequent generations began worshiping them, and then these same idols were transferred to various tribes of Arabia. [Sahih al-Bukhari: 4920]",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما بیان کرتے ہیں کہ قومِ نوح کے جن بتوں کا ذکر سورۃ نوح (آیت 23) میں ہے: **وَدًّا وَلَا سُوَاعًا وَلَا يَغُوثَ وَيَعُوقَ وَنَسْرًا**، یہ دراصل قومِ نوح کے نیک لوگوں کے نام تھے؛ جب وہ فوت ہو گئے تو شیطان کے بہکانے پر ان کی تصویریں و مجسمے بنائے گئے اور اگلی نسلوں نے ان کی پوجا شروع کر دی، پھر یہی بت عرب کے مختلف قبائل میں منتقل ہوئے۔ [صحیح بخاری: 4920]"
        }
      ]
    },
    "072": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Jinn, Urdu: Jinn (Hidden Creation), English: Al-Jinn (The Jinn).",
          "textUr": "عربی: الجن، اردو: جنات (مخفی مخلوق)، انگریزی: Al-Jinn (The Jinn)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, the incident of a group of Jinn listening to the Qur'an, believing in it, and going back to invite their people is mentioned; hence it was named \"Al-Jinn\".",
          "textUr": "سورت کی پہلی ہی آیت میں جنات کی ایک جماعت کے قرآن سن کر ایمان لانے اور اپنی قوم میں جا کر دعوت دینے کا واقعہ بیان ہوا ہے، اسی نسبت سے اس کا نام \"الجن\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِّنَ الْجِنِّ فَقَالُوا إِنَّا سَمِعْنَا قُرْآنًا عَجَبًا (Say, [O Muhammad], \"It has been revealed to me that a group of the jinn listened and said, 'Indeed, we have heard an amazing Qur'an'\") — Surah Al-Jinn, Verse 1.",
          "textUr": "قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِّنَ الْجِنِّ فَقَالُوا إِنَّا سَمِعْنَا قُرْآنًا عَجَبًا (کہہ دیجیے میری طرف وحی کی گئی ہے کہ جنات کی ایک جماعت نے (قرآن) سنا تو انہوں نے کہا: بے شک ہم نے ایک عجیب (شاندار) قرآن سنا ہے) — سورۃ الجن، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "28 verses.",
          "textUr": "28 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the final years of the Makkan period (10th year of Prophethood, upon returning from the journey to Ta'if).",
          "textUr": "مکی دور کے آخری سال (سنہ 10 نبوی، سفرِ طائف سے واپسی پر) نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "While returning from Ta'if, the Prophet ﷺ was offering prayer at Wadi Nakhlah when a group of Jinn from Nasibin passed by, listened to the Qur'an, and believed; the news of this incident was given through revelation.",
          "textUr": "جب نبی کریم ﷺ طائف سے واپس آتے ہوئے وادیٔ نخلہ میں نمازِ فجر پڑھ رہے تھے تو نصیبین کے جنات کی ایک جماعت کا وہاں سے گزر ہوا، جنہوں نے قرآن سنا اور ایمان لے آئے، اس واقعے کی اطلاع وحی کے ذریعے دی گئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The Jinn believing in the Qur'an, pure monotheism, etiquettes of mosques, and knowledge of the unseen belonging exclusively to Allah.",
          "textUr": "جنات کا قرآن پر ایمان لانا، توحیدِ خالص، مساجد کے آداب اور علمِ غیب کا اللہ کے ساتھ خاص ہونا۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes the impressions of the Jinn, their being prevented from eavesdropping on the heavens (by piercing meteors), the existence of righteous and wicked groups among the Jinn, calling upon Allah alone in mosques, the Prophet ﷺ not being the master of benefit or harm, and the reality of the knowledge of the unseen.",
          "textUr": "اس سورت میں جنات کے تاثرات، آسمانوں پر خبریں چرانے سے روکے جانے (شہابِ ثاقب)، جنات میں نیک و بد گروہوں کے ہونے، مساجد میں صرف اللہ کو پکارنے، نبی ﷺ کے نفع و نقصان کا مالک نہ ہونے اور علمِ غیب کی حقیقت کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It reflects the background of Wadi Nakhlah (a valley situated between Makkah and Ta'if).",
          "textUr": "اس میں وادیٔ نخلہ (مکہ اور طائف کے درمیان واقع وادی) کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Abdullah bin Abbas (may Allah be pleased with them both) narrated that the Messenger of Allah ﷺ was proceeding toward the market of Ukaz with a group of his Companions; on the way at Wadi Nakhlah he ﷺ led his Companions in the Fajr prayer, so a group of Jinn heard the Qur'an and said: \"By Allah! This is what has come between us and the news of the heavens!\" So they returned to their people, and Allah revealed to the Prophet ﷺ: **قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِّنَ الْجِنِّ** (Surah Al-Jinn: 1). [Sahih al-Bukhari: 773, 4921 | Sahih Muslim: 449]",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما بیان کرتے ہیں کہ رسول اللہ ﷺ اپنے صحابہ کے ایک گروہ کے ساتھ بازارِ عکاظ کی طرف تشریف لے جا رہے تھے، راستے میں وادیٔ نخلہ میں آپ ﷺ نے صحابہ کو فجر کی نماز پڑھائی تو جنات کی ایک جماعت نے قرآن سنا اور کہا: واللہ! یہی وہ کلام ہے جو ہمارے اور آسمان کی خبروں کے درمیان حائل ہو گیا ہے، چنانچہ وہ اپنی قوم کی طرف واپس لوٹے اور اللہ نے نبی ﷺ پر **قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِّنَ الْجِنِّ** (سورۃ الجن: 1) نازل فرمائی۔ [صحیح بخاری: 773، 4921 | صحیح مسلم: 449]"
        }
      ]
    },
    "073": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Muzzammil, Urdu: Wrapped in a Garment (the Noble Prophet ﷺ), English: Al-Muzzammil (The Enshrouded One).",
          "textUr": "عربی: المزمل، اردو: چادر اوڑھنے والے (نبی کریم ﷺ)، انگریزی: Al-Muzzammil (The Enshrouded One)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty addressed the Prophet ﷺ with great affection as \"Ya ayyuha al-Muzzammil\" (O wrapped one); hence it was named \"Al-Muzzammil\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے نبی کریم ﷺ کو نہایت شفقت بھرے انداز میں \"یا ایہا المزمل\" (اے چادر اوڑھنے والے) کہہ کر مخاطب فرمایا ہے، اسی نسبت سے اس کا نام \"المزمل\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "يَا أَيُّهَا الْمُزَّمِّلُ ﴿١﴾ قُمِ اللَّيْلَ إِلَّا قَلِيلًا (O you who wraps himself [in clothing], arise [to pray] the night, except for a little) — Surah Al-Muzzammil, Verses 1–2.",
          "textUr": "يَا أَيُّهَا الْمُزَّمِّلُ ﴿١﴾ قُمِ اللَّيْلَ إِلَّا قَلِيلًا (اے چادر اوڑھنے والے! رات کو (نماز میں) کھڑے رہا کیجیے مگر تھوڑا سا حصہ) — سورۃ المزمل، آیت 1-2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "20 verses.",
          "textUr": "20 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki (the last verse, i.e., verse 20, is Madani according to some narrations).",
          "textUr": "مکی (آخری آیت یعنی آیت 20 بعض روایات کے مطابق مدنی ہے)۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in Makkah Mukarramah in the very early period of Prophethood.",
          "textUr": "نبوت کے بالکل ابتدائی دور میں مکہ مکرمہ میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "It was revealed after the initial revelation to provide spiritual preparation for the Prophet ﷺ to bear the heavy responsibility of Prophethood (Qawl Thaqil) and to train him in Tahajjud and measured recitation of the Qur'an.",
          "textUr": "ابتدائے وحی کے بعد نبی کریم ﷺ کو نبوت کی بھاری ذمہ داری (قولِ ثقیل) اٹھانے کے لیے روحانی تیاری کرانے اور تہجد و ترتیلِ قرآن کی تربیت دینے کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Night prayer (Tahajjud), reciting the Qur'an in measured tones (Tartil), and patience in calling to the truth.",
          "textUr": "قیام اللیل (نمازِ تہجد)، ٹھہر ٹھہر کر قرآن پڑھنا (ترتیل) اور دعوتِ حق میں صبر۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah mentions standing in prayer at night and the command for Tartil of the Qur'an, the heavy burden of revelation, reliance upon Allah, patience over the words of opponents, reference to sending a messenger to Pharaoh, and at the end easing and concession in Tahajjud for the sick, travelers, and fighters in Allah's cause.",
          "textUr": "اس سورت میں رات کے قیام اور ترتیلِ قرآن کا حکم، وحی کے بھاری بوجھ کا بیان، اللہ پر توکل، مخالفین کی باتوں پر صبر، فرعون کی طرف رسول بھیجنے کا حوالہ اور آخر میں بیماروں، مسافروں اور مجاہدین کے لیے تہجد میں آسانی و تخفیف کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "There is a reference to Egypt (mention of sending a messenger to Pharaoh, verse 15).",
          "textUr": "اس میں مصر (فرعون کی طرف رسول بھیجنے کا ذکر، آیت 15) کا اشارہ ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Aishah (may Allah be pleased with her) narrated that when the opening verses of Surah Al-Muzzammil were revealed, the Prophet ﷺ and the Companions stood in night prayer so long for a whole year that their feet would swell, until twelve months later Allah Almighty revealed the final verse of this Surah (**فَاقْرَءُوا مَا تَيَسَّرَ مِنْهُ** — Surah Al-Muzzammil: 20) and granted ease in it. [Sahih Muslim: 746 | Sunan Abi Dawud: 1304 | Sunan al-Nasa'i: 1601]",
          "textUr": "حضرت عائشہ رضی اللہ عنہا بیان کرتی ہیں کہ جب سورۃ المزمل کی ابتدائی آیات نازل ہوئیں تو نبی کریم ﷺ اور صحابہ کرام ایک سال تک راتوں کو اس قدر طویل قیام کرتے رہے کہ ان کے پاؤں سوج جاتے تھے، یہاں تک کہ بارہ مہینے بعد اللہ تعالیٰ نے اس سورت کی آخری آیت (**فَاقْرَءُوا مَا تَيَسَّرَ مِنْهُ** — سورۃ المزمل: 20) نازل فرما کر اس میں تخفیف کر دی۔ [صحیح مسلم: 746 | سنن ابی داؤد: 1304 | سنن نسائی: 1601]"
        }
      ]
    },
    "074": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Muddaththir, Urdu: Wrapped in a Cloak or Mantle (the Noble Prophet ﷺ), English: Al-Muddaththir (The Cloaked One).",
          "textUr": "عربی: المدثر، اردو: کملی یا چادر لپیٹنے والے (نبی کریم ﷺ)، انگریزی: Al-Muddaththir (The Cloaked One)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty addressed the Prophet ﷺ as \"Ya ayyuha al-Muddaththir\" (O cloaked one) and commanded him to stand up to preach Islam; hence it was named \"Al-Muddaththir\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے نبی کریم ﷺ کو \"یا ایہا المدثر\" (اے چادر لپیٹنے والے) کہہ کر تبلیغِ اسلام کے لیے اٹھ کھڑے ہونے کا حکم دیا ہے، اسی نسبت سے اس کا نام \"المدثر\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "يَا أَيُّهَا الْمُدَّثِّرُ ﴿١﴾ قُمْ فَأَنذِرْ (O you who covers himself [with a garment], arise and warn) — Surah Al-Muddaththir, Verses 1–2.",
          "textUr": "يَا أَيُّهَا الْمُدَّثِّرُ ﴿١﴾ قُمْ فَأَنذِرْ (اے چادر لپیٹنے والے! اٹھ کھڑے ہوں اور (لوگوں کو) ڈرائیں) — سورۃ المدثر، آیت 1-2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "56 verses.",
          "textUr": "56 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in Makkah Mukarramah in the very early period of Prophethood (after Fatrat al-Wahy, the pause in revelation).",
          "textUr": "نبوت کے بالکل ابتدائی دور میں (فترۃ الوحی کے بعد) مکہ مکرمہ میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "After the first revelation in the Cave of Hira, revelation paused for some time; then when the Prophet ﷺ saw the angel seated on a chair between heaven and earth, he came home and wrapped himself in a cloak, and at this occasion this Surah was revealed to give the formal command to preach the message.",
          "textUr": "غارِ حرا میں پہلی وحی کے بعد کچھ عرصہ وحی رکی رہی، پھر جب نبی ﷺ نے فرشتے کو آسمان و زمین کے درمیان کرسی پر بیٹھے دیکھا تو گھر آ کر چادر اوڑھ لی، اس موقع پر تبلیغِ رسالت کا باقاعدہ حکم دینے کے لیے یہ سورت نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The formal beginning of inviting to Islam, purity and sincerity, and the end of the arrogant enemy of Islam (Walid bin Mughirah).",
          "textUr": "دعوتِ اسلام کا باقاعدہ آغاز، پاکیزگی و اخلاص اور متکبر دشمنِ اسلام (ولید بن مغیرہ) کا انجام۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah mentions the command to invite and warn, magnifying Allah, purity of garments and the inner self, Walid bin Mughirah's hostility to the Qur'an and the threat of Hell (Saqar), the nineteen angelic keepers of Hell, and the four causes for the criminals entering Hell (not praying, not feeding the needy, indulging in falsehood, and denying the Day of Judgment).",
          "textUr": "اس سورت میں دعوت و انذار کا حکم، اللہ کی کبریائی، کپڑوں اور باطن کی پاکیزگی، ولید بن مغیرہ کی قرآن دشمنی اور جہنم (سقر) کی وعید، جہنم کے انیس داروغہ فرشتوں اور مجرموں کے دوزخ میں جانے کے چار اسباب (نماز نہ پڑھنا، مسکین کو نہ کھلانا، باطل میں مشغول رہنا اور قیامت کو جھٹلانا) کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It reflects the background of the early preaching atmosphere in Makkah Mukarramah.",
          "textUr": "اس میں مکہ مکرمہ کی ابتدائی دعوتی فضا کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Jabir bin Abdullah (may Allah be pleased with them both) narrates the incident of Fatrat al-Wahy from the Prophet ﷺ, that he ﷺ said: \"While I was walking, I suddenly heard a voice from the sky; I looked up and saw the same angel who had come to me in the Cave of Hira sitting on a chair between heaven and earth; I became frightened, returned home and said, 'Wrap me up,' whereupon Allah Almighty revealed **يَا أَيُّهَا الْمُدَّثِّرُ ﴿١﴾ قُمْ فَأَنذِرْ...** (Surah Al-Muddaththir: 1–5), and then the succession of revelation intensified.\" [Sahih al-Bukhari: 4, 3238, 4922 | Sahih Muslim: 161]",
          "textUr": "حضرت جابر بن عبداللہ رضی اللہ عنہما نبی کریم ﷺ سے فترۃ الوحی کا واقعہ بیان کرتے ہیں کہ آپ ﷺ نے فرمایا: \"میں چل رہا تھا کہ اچانک آسمان سے ایک آواز سنی، نظر اٹھائی تو وہی فرشتہ جو غارِ حرا میں آیا تھا آسمان و زمین کے درمیان ایک کرسی پر بیٹھا تھا؛ میں ڈر گیا اور گھر آ کر کہا مجھے چادر اوڑھا دو، اس پر اللہ تعالیٰ نے **يَا أَيُّهَا الْمُدَّثِّرُ ﴿١﴾ قُمْ فَأَنذِرْ...** (سورۃ المدثر: 1 تا 5) نازل فرمائیں، پھر وحی کا سلسلہ تیز ہو گیا۔\" [صحیح بخاری: 4، 3238، 4922 | صحیح مسلم: 161]"
        }
      ]
    },
    "075": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Qiyamah, Urdu: Resurrection (Day of Rising Again), English: Al-Qiyamah (The Resurrection).",
          "textUr": "عربی: القیامہ، اردو: قیامت (دوبارہ جی اٹھنے کا دن)، انگریزی: Al-Qiyamah (The Resurrection)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty swore an oath by the Day of Resurrection (Yawm al-Qiyamah); hence it was named \"Al-Qiyamah\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے قیامت کے دن (یوم القیامہ) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"القیامہ\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ (I swear by the Day of Resurrection) — Surah Al-Qiyamah, Verse 1.",
          "textUr": "لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ (میں قیامت کے دن کی قسم کھاتا ہوں) — سورۃ القیامہ، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "40 verses.",
          "textUr": "40 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "2 Ruku.",
          "textUr": "2 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early part of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "It was revealed in response to the disbelievers of Makkah objecting as to how scattered bones could be reassembled, and verses were also revealed to correct the Prophet's ﷺ haste in memorizing the words during the descent of revelation.",
          "textUr": "کفارِ مکہ کے اس اعتراض کے جواب میں نازل ہوئی کہ بکھری ہوئی ہڈیوں کو دوبارہ کیسے جوڑا جائے گا، نیز وحی کے نزول کے وقت نبی ﷺ کی جانب سے الفاظ یاد رکھنے کی جلدی کی اصلاح کے لیے آیات اتریں۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Proof of the Resurrection and life after death, the Divine promise to preserve revelation, and the scene of the extraction of the soul.",
          "textUr": "قیامت و بعث بعد الموت کا اثبات، وحی کو محفوظ کرنے کا الٰہی وعدہ اور نزعِ روح کا منظر۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes Allah's power to reconstruct even the fingertips (fingerprints) of human beings, the signs of the Day of Resurrection, the method of remembering revelation, the radiant faces beholding their Lord on the Day of Resurrection, and the wrapping of one leg around the other at the time of death.",
          "textUr": "اس سورت میں انسان کی انگلیوں کے پوروں (فنگر پرنٹس) تک کو دوبارہ درست بنا دینے کی قدرت، قیامت کی علامات، وحی یاد رکھنے کا طریقہ، قیامت کے دن تروتازہ چہروں کا اپنے رب کا دیدار کرنا اور موت کے وقت پنڈلی سے پنڈلی لپٹ جانے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or region is named in it.",
          "textUr": "اس میں کسی مخصوص شہر یا علاقے کا نام نہیں لیا گیا۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Abdullah bin Abbas (may Allah be pleased with them both) narrated that when revelation descended upon the Messenger of Allah ﷺ, he ﷺ would move his blessed tongue rapidly out of eagerness to memorize it; upon this, Allah Almighty revealed the verses **لَا تُحَرِّكْ بِهِ لِسَانَكَ لِتَعْجَلَ بِهِ ﴿١٦﴾ إِنَّ عَلَيْنَا جَمْعَهُ وَقُرْآنَهُ** (Surah Al-Qiyamah: 16–17), after which he ﷺ would listen to the revelation silently and recite it just as it was after Hazrat Jibril (peace be upon him) departed. [Sahih al-Bukhari: 5, 4927 | Sahih Muslim: 448]",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما بیان کرتے ہیں کہ رسول اللہ ﷺ پر جب وحی نازل ہوتی تو آپ ﷺ یاد رکھنے کی شدت سے اپنی زبانِ مبارک کو تیزی سے حرکت دیتے تھے، اس پر اللہ تعالیٰ نے آیات **لَا تُحَرِّكْ بِهِ لِسَانَكَ لِتَعْجَلَ بِهِ ﴿١٦﴾ إِنَّ عَلَيْنَا جَمْعَهُ وَقُرْآنَهُ** (سورۃ القیامہ: 16-17) نازل فرمائیں، جس کے بعد آپ ﷺ خاموشی سے وحی سنتے اور حضرت جبرائیلؑ کے جانے کے بعد اسے ویسے ہی پڑھتے۔ [صحیح بخاری: 5، 4927 | صحیح مسلم: 448]"
        }
      ]
    },
    "076": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الانسان (اسے \"الدہر\" بھی کہا جاتا ہے)، اردو: انسان، انگریزی: Al-Insan (The Man).",
          "textEn": "Arabic: Al-Insan (also called \"Ad-Dahr\"), Urdu: Insan (Human/Man), English: Al-Insan (The Man)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں انسان (الانسان) کی تخلیق کی ابتدا اور اس کی آزمائش کا ذکر ہے، اسی نسبت سے اس کا نام \"الانسان\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, the beginning of the creation of man (Al-Insan) and his trial are mentioned; hence, it was named \"Al-Insan\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "هَلْ أَتَىٰ عَلَى الْإِنسَانِ حِينٌ مِّنَ الدَّهْرِ لَمْ يَكُن شَيْئًا مَّذْكُورًا (یقیناً انسان پر زمانے کا ایک ایسا وقت بھی گزرا ہے جب وہ کوئی قابلِ ذکر چیز نہ تھا)— سورۃ الانسان، آیت 1۔",
          "textEn": "هَلْ أَتَىٰ عَلَى الْإِنسَانِ حِينٌ مِّنَ الدَّهْرِ لَمْ يَكُن شَيْئًا مَّذْكُورًا (Has there [not] come upon man a period of time when he was not a thing [even] mentioned?) — Surah Al-Insan, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "31 آیات۔",
          "textEn": "31 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "2 رکوع۔",
          "textEn": "2 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مدنی (بعض مفسرین کے نزدیک مکی، تاہم جمہور کے نزدیک مدنی ہے)۔",
          "textEn": "Madani (Makki according to some commentators, though Madani according to the majority)."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "ہجرتِ مدینہ کے ابتدائی دور میں نازل ہوئی۔",
          "textEn": "Revealed in the early period after the migration to Madinah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "انسان کو اس کی حقیقت یاد دلانے اور اخلاص کے ساتھ مسکینوں، یتیموں اور قیدیوں کو کھانا کھلانے والے نیکوکاروں (ابرار) کے جنتی انعامات بیان کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed to remind man of his reality and to describe the heavenly rewards of the righteous (Abrar) who feed the needy, orphans, and captives with sincerity."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "تخلیقِ انسان، شکر و کفر کی آزادی، ابرار (نیکوکاروں) کے اخلاص اور جنت کی نعمتوں کا بیان۔",
          "textEn": "Creation of man, freedom of gratitude and ingratitude, sincerity of the righteous (Abrar), and description of the blessings of Paradise."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں انسان کو سننے اور دیکھنے والا بنا کر آزمانے، کافروں کی زنجیروں، نیکوکاروں کے محض اللہ کی رضا کے لیے یتیم و مسکین و قیدی کو کھانا کھلانے، جنت کے چشموں (کافور اور سلسبیل) و لباس و مشروبات اور صبر و ذکرِ الٰہی کا بیان ہے۔",
          "textEn": "This Surah describes testing man by granting him hearing and sight, the chains of the disbelievers, the righteous feeding orphans, the needy, and captives solely for the pleasure of Allah, the springs of Paradise (Kafur and Salsabil), garments and drinks, as well as patience and remembrance of Allah."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کسی مخصوص دنیوی مقام کا ذکر نہیں آیا، البتہ جنت کے چشموں (کافور اور سلسبیل) کا ذکر موجود ہے۔",
          "textEn": "No specific worldly place is mentioned in it, though the springs of Paradise (Kafur and Salsabil) are mentioned."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ نبی کریم ﷺ جمعہ کے دن نمازِ فجر میں پہلی رکعت میں **الم تَنزِيلُ (السجدہ)** اور دوسری رکعت میں **هَلْ أَتَىٰ عَلَى الْإِنسَانِ (الانسان / الدہر)** پڑھا کرتے تھے۔ [صحیح بخاری: 891، 1068 | صحیح مسلم: 880]",
          "textEn": "Narrated by Abu Hurairah (may Allah be pleased with him) that the Prophet (peace and blessings of Allah be upon him) used to recite **الم تَنزِيلُ (As-Sajdah)** in the first rak'ah and **هَلْ أَتَىٰ عَلَى الْإِنسَانِ (Al-Insan / Ad-Dahr)** in the second rak'ah of the Fajr prayer on Friday. [Sahih al-Bukhari: 891, 1068 | Sahih Muslim: 880]"
        }
      ]
    },
    "077": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: المرسلات، اردو: بھیجی جانے والی (ہوائیں یا فرشتے)، انگریزی: Al-Mursalat (The Emissaries).",
          "textEn": "Arabic: Al-Mursalat, Urdu: Those Sent Forth (winds or angels), English: Al-Mursalat (The Emissaries)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے پے در پے بھیجی جانے والی ہواؤں یا فرشتوں (المرسلات) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"المرسلات\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the winds or angels sent forth in succession (Al-Mursalat); hence, it was named \"Al-Mursalat\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَالْمُرْسَلَاتِ عُرْفًا (قسم ہے پے در پے (بھلائی کے ساتھ) بھیجی جانے والی ہواؤں / فرشتوں کی)— سورۃ المرسلات، آیت 1۔",
          "textEn": "وَالْمُرْسَلَاتِ عُرْفًا (By those [winds/angels] sent forth in succession [with goodness]) — Surah Al-Mursalat, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "50 آیات۔",
          "textEn": "50 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "2 رکوع۔",
          "textEn": "2 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the early part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفارِ مکہ کی جانب سے قیامت اور فیصلے کے دن (یوم الفصل) کو جھٹلانے کے جواب میں انہیں بار بار تنبیہ کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed to repeatedly warn the disbelievers of Makkah in response to their denial of the Day of Resurrection and the Day of Judgment (Yawm al-Fasl)."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قیامت اور فیصلے کے دن کا یقینی ہونا، جھٹلانے والوں کے لیے ہلاکت اور متقین کی کامیابی۔",
          "textEn": "The certainty of the Resurrection and the Day of Judgment, destruction for the deniers, and success for the righteous (Muttaqin)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں پانچ قسمیں کھا کر قیامت کے وقوع کا اعلان، ستاروں کے بے نور ہونے اور پہاڑوں کے اڑنے کا منظر، پچھلی قوموں کی تباہی، تخلیقِ انسان کے دلائل اور دس مرتبہ **وَيْلٌ يَوْمَئِذٍ لِّلْمُكَذِّبِينَ** (اس دن جھٹلانے والوں کے لیے تباہی ہے) کی وعید بیان ہوئی ہے۔",
          "textEn": "This Surah swears five oaths to announce the occurrence of the Resurrection, depicts the dimming of the stars and the blowing away of mountains, the destruction of past nations, proofs from human creation, and ten times repeats the warning **وَيْلٌ يَوْمَئِذٍ لِّلْمُكَذِّبِينَ** (Woe, that Day, to the deniers)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں بلند پہاڑوں (رواسی شامخات، آیت 27) کا قدرتی حوالہ موجود ہے۔",
          "textEn": "It contains a natural reference to lofty, firmly set mountains (Rawasi Shamikhat, Verse 27)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن مسعود رضی اللہ عنہ بیان کرتے ہیں کہ ہم منیٰ کے ایک غار میں رسول اللہ ﷺ کے ساتھ تھے کہ آپ ﷺ پر **سورۃ المرسلات** نازل ہوئی؛ آپ ﷺ اس کی تلاوت فرما رہے تھے اور میں آپ کے دہنِ مبارک سے سن کر اسے حاصل کر رہا تھا کہ اچانک ایک سانپ نکلا، آپ ﷺ نے فرمایا: \"اسے مار دو\"، ہم اس کی طرف لپکے مگر وہ بل میں گھس گیا، تو آپ ﷺ نے فرمایا: \"وہ تمہارے شر سے بچ گیا جیسے تم اس کے شر سے بچ گئے۔\" [صحیح بخاری: 1830، 4930 | صحیح مسلم: 2234]",
          "textEn": "Abdullah ibn Mas'ud (may Allah be pleased with him) narrated: We were with the Messenger of Allah (peace and blessings of Allah be upon him) in a cave at Mina when **Surah Al-Mursalat** was revealed to him. He was reciting it and I was receiving it directly from his blessed mouth when suddenly a snake came out. He said: \"Kill it.\" We rushed toward it, but it entered its hole, so he said: \"It has been saved from your evil just as you have been saved from its evil.\" [Sahih al-Bukhari: 1830, 4930 | Sahih Muslim: 2234]"
        }
      ]
    },
    "078": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: النبا، اردو: بڑی خبر (قیامت)، انگریزی: An-Naba (The Tidings).",
          "textEn": "Arabic: An-Naba, Urdu: The Great News (Resurrection), English: An-Naba (The Tidings)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی دوسری آیت میں قیامت کو \"النبأ العظیم\" (بہت بڑی خبر) کہا گیا ہے جس کے بارے میں کفار آپس میں اختلاف اور چہ مگوئیاں کرتے تھے، اسی نسبت سے اس کا نام \"النبا\" رکھا گیا۔",
          "textEn": "In the second verse of the Surah, the Resurrection is called \"An-Naba'il-'Azim\" (The Great News), about which the disbelievers used to differ and dispute; hence, it was named \"An-Naba\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "عَمَّ يَتَسَاءَلُونَ ﴿١﴾ عَنِ النَّبَإِ الْعَظِيمِ (یہ لوگ کس چیز کے بارے میں پوچھ گچھ کر رہے ہیں؟ اس بڑی خبر (قیامت) کے بارے میں)— سورۃ النبا، آیت 1-2۔",
          "textEn": "عَمَّ يَتَسَاءَلُونَ ﴿١﴾ عَنِ النَّبَإِ الْعَظِيمِ (About what are they asking one another? About the great news [the Resurrection]) — Surah An-Naba, Verses 1–2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "40 آیات۔",
          "textEn": "40 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "2 رکوع۔",
          "textEn": "2 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the early part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "دعوتِ اسلام کے آغاز میں جب نبی کریم ﷺ نے توحید اور آخرت کی خبر دی تو اہلِ مکہ حیرت اور مذاق کے انداز میں ایک دوسرے سے پوچھنے لگے کہ یہ قیامت کیسی خبر ہے؟ اس کے جواب میں یہ سورت نازل ہوئی۔",
          "textEn": "At the beginning of the call to Islam, when the Prophet (peace and blessings of Allah be upon him) gave news of Tawhid and the Hereafter, the people of Makkah began asking one another in astonishment and mockery what kind of news this Resurrection was; this Surah was revealed in response."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قیامت کا برحق ہونا، کائنات میں قدرتِ الٰہی کی نو نشانیاں اور جہنم و جنت کا انجام۔",
          "textEn": "The truth of the Resurrection, nine signs of Allah's power in the universe, and the final outcome of Hell and Paradise."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں زمین، پہاڑوں، جوڑوں کی تخلیق، نیند، رات، دن، سات آسمان، سورج، بارش اور نباتات کے ذریعے قیامت پر استدلال، یوم الفصل کی ہولناکی، سرکشوں کے ٹھکانے (جہنم)، متقین کے باغات اور اس دن انسان کے یہ کہنے کا بیان ہے کہ کاش میں مٹی ہوتا۔",
          "textEn": "This Surah argues for the Resurrection through the earth, mountains, creation in pairs, sleep, night, day, the seven heavens, the sun, rain, and vegetation; it describes the terror of Yawm al-Fasl, the abode of the transgressors (Hell), the gardens of the righteous, and man saying on that Day, \"Would that I were dust!\""
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں زمین کے بچھونے اور پہاڑوں کے میخوں کی مانند ہونے کا جغرافیائی و قدرتی منظر بیان ہوا ہے۔",
          "textEn": "It describes the geographical and natural scene of the earth as a resting place and the mountains as pegs."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما سے روایت ہے کہ حضرت ابوبکر رضی اللہ عنہ نے عرض کیا: یا رسول اللہ! آپ بوڑھے ہو گئے ہیں۔ آپ ﷺ نے فرمایا: \"مجھے سورۃ ہود، الواقعہ، المرسلات، **عَمَّ يَتَسَاءَلُونَ (سورۃ النبا)** اور اذا الشمس کورت نے بوڑھا کر دیا ہے۔\" [سنن ترمذی: 3297 | السلسلة الصحيحة للألباني: 955]",
          "textEn": "Narrated by Abdullah ibn Abbas (may Allah be pleased with them both) that Abu Bakr (may Allah be pleased with him) said: \"O Messenger of Allah! You have grown gray.\" He (peace and blessings of Allah be upon him) replied: \"Surah Hud, Al-Waqi'ah, Al-Mursalat, **عَمَّ يَتَسَاءَلُونَ (Surah An-Naba)**, and Idhash-Shamsu Kuwwirat have turned me gray.\" [Sunan at-Tirmidhi: 3297 | Al-Silsilah al-Sahihah by al-Albani: 955]"
        }
      ]
    },
    "079": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: النازعات، اردو: سختی سے جان کھینچنے والے (فرشتے)، انگریزی: An-Nazi'at (Those who drag forth).",
          "textEn": "Arabic: An-Nazi'at, Urdu: Those Who Drag Forth Souls Harshly (Angels), English: An-Nazi'at (Those who drag forth)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے کافروں کی روحیں سختی سے کھینچ نکالنے والے فرشتوں (النازعات) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"النازعات\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the angels who violently drag forth the souls of the disbelievers (An-Nazi'at); hence, it was named \"An-Nazi'at\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَالنَّازِعَاتِ غَرْقًا (قسم ہے ان فرشتوں کی جو ڈوب کر (سختی سے جان) کھینچ نکالتے ہیں)— سورۃ النازعات، آیت 1۔",
          "textEn": "وَالنَّازِعَاتِ غَرْقًا (By those [angels] who extract with violence) — Surah An-Nazi'at, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "46 آیات۔",
          "textEn": "46 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "2 رکوع۔",
          "textEn": "2 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the early part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مشرکینِ مکہ کے اس استہزا کے جواب میں نازل ہوئی کہ کیا ہم مر کر بوسیدہ ہڈیاں ہو جانے کے بعد پھر پہلی حالت میں لوٹائے جائیں گے؟ اور قیامت کب آئے گی؟",
          "textEn": "Revealed in response to the mockery of the polytheists of Makkah asking whether they would be restored to their former state after dying and becoming decayed bones, and when the Resurrection would occur."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "موت و حیات بعد الموت کا یقین، فرعون کی سرکشی کا انجام اور قیامت کے علم کا اللہ کے ساتھ خاص ہونا۔",
          "textEn": "Certainty of death and life after death, the end of Pharaoh's rebellion, and the knowledge of the Hour being exclusive to Allah."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں روح قبض کرنے والے فرشتوں کی قسمیں، قیامت کے جھٹکے، حضرت موسیٰ علیہ السلام کا فرعون کو دعوت دینا اور فرعون کی خدائی کے دعوے پر عذاب پانا، آسمان و زمین کی تخلیق اور نفسانی خواہشات سے بچنے والوں کے لیے جنت کا بیان ہے۔",
          "textEn": "This Surah contains oaths by the angels who seize souls, the convulsions of the Resurrection, Prophet Musa (peace be upon him) inviting Pharaoh and Pharaoh being punished for claiming divinity, the creation of heaven and earth, and Paradise for those who restrain themselves from base desires."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں وادیِ مقدس طویٰ (کوہِ طور کا دامن، آیت 16) اور مصر کا پس منظر ملتا ہے۔",
          "textEn": "It contains the background of the sacred valley of Tuwa (at the foot of Mount Tur, Verse 16) and Egypt."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت سہل بن سعد رضی اللہ عنہ بیان کرتے ہیں کہ رسول اللہ ﷺ نے اپنی شہادت کی انگلی اور درمیانی انگلی کو ملا کر (قیامت کے قریب ہونے اور سورۃ النازعات آیت 42 تا 44 کے مفہوم کو بیان کرتے ہوئے) فرمایا: \"مجھے اور قیامت کو ان دو انگلیوں کی طرح قریب بھیجا گیا ہے۔\" [صحیح بخاری: 4936، 6504 | صحیح مسلم: 2950]",
          "textEn": "Sahl ibn Sa'd (may Allah be pleased with him) narrated that the Messenger of Allah (peace and blessings of Allah be upon him) joined his index finger and middle finger (explaining the nearness of the Hour and the meaning of Surah An-Nazi'at verses 42–44) and said: \"I and the Hour have been sent as close as these two fingers.\" [Sahih al-Bukhari: 4936, 6504 | Sahih Muslim: 2950]"
        }
      ]
    },
    "080": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: عبس، اردو: تیوری چڑھائی (چہرے پر ناگواری لائے)، انگریزی: 'Abasa (He Frowned).",
          "textEn": "Arabic: 'Abasa, Urdu: He Frowned (showed displeasure on his face), English: 'Abasa (He Frowned)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں ایک نابینا صحابی (حضرت عبداللہ بن ام مکتومؓ) کی آمد پر نبی کریم ﷺ کے چہرے پر ناگواری کے آثار (عبس) آ جانے پر اللہ تعالیٰ کی طرف سے تنبیہ کا ذکر ہے، اسی نسبت سے اس کا نام \"عبس\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, there is mention of Allah's admonition when displeasure ('Abasa) appeared on the Prophet's face upon the arrival of a blind companion (Abdullah ibn Umm Maktum, may Allah be pleased with him); hence, it was named \"'Abasa\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "عَبَسَ وَتَوَلَّىٰ ﴿١﴾ أَن جَاءَهُ الْأَعْمَىٰ (انہوں نے تیوری چڑھائی اور منہ پھیر لیا، اس بات پر کہ ان کے پاس ایک نابینا آیا)— سورۃ عبس، آیت 1-2۔",
          "textEn": "عَبَسَ وَتَوَلَّىٰ ﴿١﴾ أَن جَاءَهُ الْأَعْمَىٰ (He frowned and turned away, because there came to him the blind man) — Surah 'Abasa, Verses 1–2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "42 آیات۔",
          "textEn": "42 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the early part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "نبی کریم ﷺ قریش کے بڑے سرداروں (عتبہ، ابو جہل، امیہ بن خلف وغیرہ) کو اسلام کی دعوت دے رہے تھے کہ نابینا صحابی حضرت عبداللہ بن ام مکتومؓ آ کر بار بار قرآن سیکھنے کی درخواست کرنے لگے، جس پر گفتگو میں خلل پڑنے سے آپ ﷺ کو ناگواری ہوئی اور یہ سورت نازل ہوئی۔",
          "textEn": "The Prophet (peace and blessings of Allah be upon him) was inviting prominent Quraysh leaders (Utbah, Abu Jahl, Umayyah ibn Khalaf, etc.) to Islam when the blind companion Abdullah ibn Umm Maktum (may Allah be pleased with him) came and repeatedly asked to be taught the Qur'an, interrupting the conversation, which caused displeasure to the Prophet, and this Surah was revealed."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "دعوتِ دین میں غریب و متلاشیِ حق کی قدر و منزلت، انسان کی ناشکری اور قیامت کی ہولناکی۔",
          "textEn": "The honor and worth of the poor and seekers of truth in Islamic Da'wah, man's ingratitude, and the terror of the Resurrection."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں طلبِ ہدایت کے لیے آنے والے غریب کی اہمیت، قرآن کے معزز صحیفوں میں محفوظ ہونے، انسان کی پیدائش سے موت تک اللہ کی نعمتوں، اناج و پھلوں کی روئیدگی، اور قیامت کی کان بہرے کر دینے والی آواز (الصاخہ) کے وقت ہر شخص کے اپنے ماں باپ، بیوی بچوں سے بھاگنے کا بیان ہے۔",
          "textEn": "This Surah highlights the importance of the poor person seeking guidance, the preservation of the Qur'an in honored scriptures, Allah's blessings upon man from birth to death, the growth of grain and fruits, and every person fleeing from their parents, spouse, and children at the deafening blast of the Resurrection (As-Sakhkhah)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کھیتی باڑی، انگور، ترکاری، زیتون، کھجور، گھنے باغات اور میووں کے قدرتی مناظر بیان ہوئے ہیں۔",
          "textEn": "It describes natural scenes of cultivation, grapes, vegetables, olives, date palms, dense gardens, and fruits."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عائشہ رضی اللہ عنہا فرماتی ہیں کہ **عَبَسَ وَتَوَلَّىٰ** (سورۃ عبس) حضرت عبداللہ بن ام مکتوم (نابینا صحابی) کے بارے میں نازل ہوئی تھی جو نبی ﷺ کے پاس آ کر کہنے لگے: یا رسول اللہ! مجھے راہ دکھائیے (قرآن سکھائیے)، اور اس وقت آپ ﷺ کے پاس مشرکین کے سردار بیٹھے تھے؛ اس واقعے کے بعد رسول اللہ ﷺ حضرت ابن ام مکتومؓ کا بے حد اکرام فرماتے تھے اور جب انہیں دیکھتے تو فرماتے: \"مرحبا اس شخص کو جس کی وجہ سے میرے رب نے مجھ پر عتاب فرمایا۔\" [سنن ترمذی: 3331 | مستدرک حاکم: 3861 (صحیح)]",
          "textEn": "Aishah (may Allah be pleased with her) narrated that **عَبَسَ وَتَوَلَّىٰ** (Surah 'Abasa) was revealed regarding Abdullah ibn Umm Maktum (the blind companion), who came to the Prophet (peace and blessings of Allah be upon him) saying: \"O Messenger of Allah, guide me (teach me the Qur'an),\" while leaders of the polytheists were sitting with him. After this incident, the Messenger of Allah used to honor Ibn Umm Maktum greatly and whenever he saw him, he would say: \"Welcome to the one on whose account my Lord admonished me.\" [Sunan at-Tirmidhi: 3331 | Mustadrak al-Hakim: 3861 (Sahih)]"
        }
      ]
    },
    "081": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: التکویر، اردو: لپیٹ دیا جانا (سورج کا بے نور ہو کر لپیٹ دیا جانا)، انگریزی: At-Takwir (The Overthrowing).",
          "textEn": "Arabic: At-Takwir, Urdu: Being Wrapped Up / Darkened (the sun being wrapped up and losing its light), English: At-Takwir (The Overthrowing)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں قیامت کے دن سورج کے لپیٹ دیے جانے اور بے نور ہو جانے (کورت) کا ذکر ہے، اسی نسبت سے اس کا نام \"التکویر\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, the wrapping up and darkening of the sun (Kuwwirat) on the Day of Resurrection is mentioned; hence, it was named \"At-Takwir\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "إِذَا الشَّمْسُ كُوِّرَتْ (جب سورج لپیٹ دیا جائے گا)— سورۃ التکویر، آیت 1۔",
          "textEn": "إِذَا الشَّمْسُ كُوِّرَتْ (When the sun is wrapped up [in darkness]) — Surah At-Takwir, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "29 آیات۔",
          "textEn": "29 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "نبوت کے ابتدائی دور میں مکہ مکرمہ میں نازل ہوئی۔",
          "textEn": "Revealed in Makkah during the early period of Prophethood."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "اہلِ مکہ کو قیامت کی ہولناکیوں کا منظر دکھا کر جگانے اور یہ واضح کرنے کے لیے نازل ہوئی کہ قرآن کسی جن یا شاعر کا کلام نہیں بلکہ امین فرشتے حضرت جبرائیلؑ کے ذریعے نازل کردہ وحی ہے اور نبی ﷺ مجنون نہیں ہیں۔",
          "textEn": "Revealed to awaken the people of Makkah by showing them scenes of the terrors of the Resurrection, and to clarify that the Qur'an is not the word of a jinn or a poet, but revelation brought by the trustworthy angel Jibril (peace be upon him), and that the Prophet is not mad."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قیامت کے کائناتی انقلابات، اعمال ناموں کی پیشی اور قرآن کی صداقت و عظمت۔",
          "textEn": "Cosmic upheavals of the Resurrection, presentation of the records of deeds, and the truth and greatness of the Qur'an."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں قیامت کی بارہ بڑی علامات (سورج کا لپیٹنا، ستاروں کا جھڑنا، پہاڑوں کا چلنا، سمندروں کا بھڑکنا، زندہ درگور بچیوں سے سوال وغیرہ) اور پھر ستاروں و رات و صبح کی قسمیں کھا کر قرآن کے کلامِ الٰہی ہونے کا بیان ہے۔",
          "textEn": "This Surah describes twelve major signs of the Resurrection (wrapping up of the sun, falling of stars, moving of mountains, blazing of seas, questioning of the female infant buried alive, etc.), and then swears by the stars, night, and dawn to affirm that the Qur'an is the Word of Allah."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں افقِ مبین (مکہ مکرمہ کا کھلا آسمان، جہاں نبی ﷺ نے حضرت جبرائیلؑ کو اصلی صورت میں دیکھا، آیت 23) کا اشارہ ملتا ہے۔",
          "textEn": "It contains a reference to the clear horizon (Al-Ufuq al-Mubin, the open sky of Makkah where the Prophet saw Jibril in his true form, Verse 23)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن عمر رضی اللہ عنہما سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"جو شخص یہ پسند کرتا ہو کہ قیامت کے دن کو اس طرح دیکھے گویا وہ اسے اپنی آنکھوں سے دیکھ رہا ہے، تو وہ **إِذَا الشَّمْسُ كُوِّرَتْ** (سورۃ التکویر)، **إِذَا السَّمَاءُ انفَطَرَتْ** (سورۃ الانفطار) اور **إِذَا السَّمَاءُ انشَقَّتْ** (سورۃ الانشقاق) پڑھ لے۔\" [سنن ترمذی: 3333 | مسند احمد: 4806 (صحیح)]",
          "textEn": "Narrated by Abdullah ibn Umar (may Allah be pleased with them both) that the Messenger of Allah (peace and blessings of Allah be upon him) said: \"Whoever wishes to see the Day of Resurrection as though seeing it with his own eyes, let him recite **إِذَا الشَّمْسُ كُوِّرَتْ** (Surah At-Takwir), **إِذَا السَّمَاءُ انفَطَرَتْ** (Surah Al-Infitar), and **إِذَا السَّمَاءُ انشَقَّتْ** (Surah Al-Inshiqaq).\" [Sunan at-Tirmidhi: 3333 | Musnad Ahmad: 4806 (Sahih)]"
        }
      ]
    },
    "082": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الانفطار، اردو: پھٹ جانا (آسمان کا پھٹ جانا)، انگریزی: Al-Infitar (The Cleaving).",
          "textEn": "Arabic: Al-Infitar, Urdu: Splitting Apart (the splitting apart of the sky), English: Al-Infitar (The Cleaving)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں قیامت کے دن آسمان کے پھٹ جانے (انفطرت) کا ذکر ہے، اسی نسبت سے اس کا نام \"الانفطار\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, the splitting apart of the sky (Infatarat) on the Day of Resurrection is mentioned; hence, it was named \"Al-Infitar\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "إِذَا السَّمَاءُ انفَطَرَتْ (جب آسمان پھٹ جائے گا)— سورۃ الانفطار، آیت 1۔",
          "textEn": "إِذَا السَّمَاءُ انفَطَرَتْ (When the sky breaks apart) — Surah Al-Infitar, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "19 آیات۔",
          "textEn": "19 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the early part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "انسان کو اپنے کریم رب کے مقابلے میں دھوکے میں پڑنے اور آخرت سے غافل رہنے پر متنبہ کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed to warn man against being deceived regarding his Generous Lord and remaining heedless of the Hereafter."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قیامت کا زلزلہ، کراماً کاتبین فرشتوں کی نگرانی اور نیک و بد کا انجام۔",
          "textEn": "The upheaval of the Resurrection, supervision by the noble recording angels (Kiraman Katibin), and the end of the righteous and the wicked."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں قیامت کی چار علامات، انسان کو اس کی متناسب تخلیق پر رب کے احسانات یاد دلانا، اعمال لکھنے والے معزز فرشتوں (کراماً کاتبین) کا ذکر، ابرار (نیکوکاروں) کی نعمتیں، فجار (بدکاروں) کا عذاب اور یومِ جزا پر کسی کا کسی کے کام نہ آ سکنے کا بیان ہے۔",
          "textEn": "This Surah describes four signs of the Resurrection, reminds man of his Lord's favors in his balanced creation, mentions the noble angels recording deeds (Kiraman Katibin), the blessings of the righteous (Abrar), the punishment of the wicked (Fujjar), and that on the Day of Recompense no soul will avail another."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا تذکرہ موجود نہیں ہے۔",
          "textEn": "No specific city or place is mentioned in it."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن عمر رضی اللہ عنہما سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"جسے یہ بات خوش کرے کہ وہ قیامت کے دن کو آنکھوں دیکھا حال سمجھے، وہ **إِذَا الشَّمْسُ كُوِّرَتْ**، **إِذَا السَّمَاءُ انفَطَرَتْ** اور **إِذَا السَّمَاءُ انشَقَّتْ** کی تلاوت کرے۔\" [سنن ترمذی: 3333 (صحیح)]",
          "textEn": "Narrated by Abdullah ibn Umar (may Allah be pleased with them both) that the Messenger of Allah (peace and blessings of Allah be upon him) said: \"Whoever would be pleased to see the Day of Resurrection as an eyewitness account, let him recite **إِذَا الشَّمْسُ كُوِّرَتْ**, **إِذَا السَّمَاءُ انفَطَرَتْ**, and **إِذَا السَّمَاءُ انشَقَّتْ**.\" [Sunan at-Tirmidhi: 3333 (Sahih)]"
        }
      ]
    },
    "083": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: المطففین، اردو: ناپ تول میں کمی کرنے والے، انگریزی: Al-Mutaffifin (The Defrauding).",
          "textEn": "Arabic: Al-Mutaffifin, Urdu: Those Who Give Less in Measure and Weight, English: Al-Mutaffifin (The Defrauding)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں ناپ تول میں ڈنڈی مارنے والوں (المطففین) کے لیے تباہی اور ہلاکت کی وعید سنائی گئی ہے، اسی نسبت سے اس کا نام \"المطففین\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, woe and destruction are pronounced upon those who cheat in measure and weight (Al-Mutaffifin); hence, it was named \"Al-Mutaffifin\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَيْلٌ لِّلْمُطَفِّفِينَ (تباہی ہے ناپ تول میں کمی کرنے والوں کے لیے)— سورۃ المطففین، آیت 1۔",
          "textEn": "وَيْلٌ لِّلْمُطَفِّفِينَ (Woe to those who give less [than due]) — Surah Al-Mutaffifin, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "36 آیات۔",
          "textEn": "36 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی (بعض روایات کے مطابق مکہ و مدینہ کے درمیانی دور میں یا ہجرت کے فوراً بعد مدینہ میں نازل ہوئی)۔",
          "textEn": "Makki (according to some narrations, revealed in the transitional period between Makkah and Madinah, or immediately after migration in Madinah)."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے بالکل آخر یا ہجرتِ مدینہ کے بالکل آغاز میں نازل ہوئی۔",
          "textEn": "Revealed at the very end of the Makkan period or the very beginning of the migration to Madinah."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "تاجروں کی اس بددیانتی کی اصلاح کے لیے نازل ہوئی کہ جب وہ لوگوں سے ناپ کر لیتے تھے تو پورا لیتے تھے اور جب دوسروں کو ناپ کر دیتے تھے تو کم دیتے تھے۔",
          "textEn": "Revealed to reform the dishonesty of merchants who, when taking a measure from people, took in full, but when measuring or weighing for others, gave less."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "معاشی دیانت داری (ناپ تول کا انصاف)، سجین و علیین کے رجسٹر اور اہلِ ایمان کا مذاق اڑانے کا انجام۔",
          "textEn": "Economic honesty (justice in measure and weight), the registers of Sijjin and 'Illiyyin, and the consequence of mocking the believers."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں ناپ تول میں کمی کرنے والوں کو آخرت کے حساب سے ڈرانے، بدکاروں کے اعمال نامے \"سجین\" میں اور نیکوکاروں کے \"علیین\" میں ہونے، جنت کی تسنیم نامی نہر و مشروبات، اور دنیا میں مومنوں پر ہنسنے والے کافروں کے قیامت کے دن رسوا ہونے کا بیان ہے۔",
          "textEn": "This Surah warns those who cheat in measure and weight of the reckoning in the Hereafter, states that the records of the wicked are in \"Sijjin\" and those of the righteous are in \"'Illiyyin\", mentions the spring of Tasnim and drinks of Paradise, and describes the humiliation on the Day of Resurrection of the disbelievers who used to laugh at the believers in the world."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں تجارتی منڈیوں (مکہ و مدینہ) کی معاشی اخلاقیات کا پس منظر ملتا ہے۔",
          "textEn": "It reflects the background of commercial ethics in the marketplaces (of Makkah and Madinah)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما بیان کرتے ہیں کہ جب نبی کریم ﷺ مدینہ تشریف لائے تو وہاں کے لوگ ناپ تول میں بہت بددیانتی کرتے تھے، چنانچہ اللہ تعالیٰ نے **وَيْلٌ لِّلْمُطَفِّفِينَ** (سورۃ المطففین: 1) نازل فرمائی، جس کے بعد انہوں نے اپنا ناپ تول بالکل درست کر لیا۔ [سنن نسائی الکبریٰ: 11590 | سنن ابن ماجہ: 2223 (حسن)]",
          "textEn": "Abdullah ibn Abbas (may Allah be pleased with them both) narrated that when the Prophet (peace and blessings of Allah be upon him) arrived in Madinah, the people there were very dishonest in measure and weight, so Allah Almighty revealed **وَيْلٌ لِّلْمُطَفِّفِينَ** (Surah Al-Mutaffifin: 1), after which they completely rectified their measuring and weighing. [Sunan an-Nasa'i al-Kubra: 11590 | Sunan Ibn Majah: 2223 (Hasan)]"
        }
      ]
    },
    "084": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الانشقاق، اردو: پھٹ جانا (آسمان کا پھٹ کر رب کے حکم کی تعمیل کرنا)، انگریزی: Al-Inshiqaq (The Sundering).",
          "textEn": "Arabic: Al-Inshiqaq, Urdu: Splitting Asunder (the sky splitting in obedience to its Lord's command), English: Al-Inshiqaq (The Sundering)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں قیامت کے دن آسمان کے پھٹ جانے (انشقت) کا ذکر ہے، اسی نسبت سے اس کا نام \"الانشقاق\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, the splitting asunder of the sky (Inshaqqat) on the Day of Resurrection is mentioned; hence, it was named \"Al-Inshiqaq\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "إِذَا السَّمَاءُ انشَقَّتْ (جب آسمان پھٹ جائے گا)— سورۃ الانشقاق، آیت 1۔",
          "textEn": "إِذَا السَّمَاءُ انشَقَّتْ (When the sky has split [open]) — Surah Al-Inshiqaq, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "25 آیات۔",
          "textEn": "25 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the early part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفارِ مکہ کی جانب سے قرآن سن کر سجدہ نہ کرنے، قیامت کا انکار کرنے اور انسان کے اپنے رب کی طرف لوٹنے سے غافل رہنے پر تنبیہ کے لیے نازل ہوئی۔",
          "textEn": "Revealed to warn the disbelievers of Makkah for not prostrating upon hearing the Qur'an, denying the Resurrection, and remaining heedless of returning to their Lord."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "ملاقاتِ الٰہی کا سفر، دائیں اور پیٹھ کے پیچھے نامۂ اعمال ملنا اور قرآن پر سجدۂ تعظیم۔",
          "textEn": "The journey toward meeting Allah, receiving the record of deeds in the right hand or behind the back, and prostration of reverence upon hearing the Qur'an."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں آسمان و زمین کا اللہ کے حکم سے پھٹنا اور بوجھ اگل دینا، انسان کا مشقت اٹھاتے ہوئے رب سے جا ملنا، دائیں ہاتھ میں نامۂ اعمال ملنے والوں کا آسان حساب، پیٹھ کے پیچھے ملنے والوں کی موت پکارنا، اور انسان کے ایک حالت سے دوسری حالت میں منتقل ہونے کا بیان ہے۔",
          "textEn": "This Surah describes the sky and earth splitting and casting out their burdens by Allah's command, man toiling laboriously toward meeting his Lord, the easy reckoning for those given their record in the right hand, those given it behind their backs crying out for destruction, and man transitioning from stage to stage."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا ذکر نہیں آیا۔",
          "textEn": "No specific city or place is mentioned in it."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ بیان کرتے ہیں کہ ہم نے رسول اللہ ﷺ کے پیچھے **إِذَا السَّمَاءُ انشَقَّتْ** (سورۃ الانشقاق، آیت 21) اور **اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ** (سورۃ العلق، آیت 19) میں سجدۂ تلاوت کیا۔ [صحیح مسلم: 578]",
          "textEn": "Abu Hurairah (may Allah be pleased with him) narrated: We performed the prostration of recitation (Sajdah Tilawah) behind the Messenger of Allah (peace and blessings of Allah be upon him) in **إِذَا السَّمَاءُ انشَقَّتْ** (Surah Al-Inshiqaq, Verse 21) and **اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ** (Surah Al-'Alaq, Verse 19). [Sahih Muslim: 578]"
        }
      ]
    },
    "085": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: البروج، اردو: برجوں والا (بڑے ستاروں یا کہکشاؤں والا آسمان)، انگریزی: Al-Buruj (The Mansions of the Stars).",
          "textEn": "Arabic: Al-Buruj, Urdu: Possessing Mansions/Constellations (the sky of great stars or galaxies), English: Al-Buruj (The Mansions of the Stars)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے برجوں والے آسمان (السماء ذات البروج) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"البروج\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the sky containing great stars/mansions (As-Sama'i Dhatil-Buruj); hence, it was named \"Al-Buruj\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَالسَّمَاءِ ذَاتِ الْبُرُوجِ (قسم ہے برجوں والے آسمان کی)— سورۃ البروج، آیت 1۔",
          "textEn": "وَالسَّمَاءِ ذَاتِ الْبُرُوجِ (By the sky containing great stars) — Surah Al-Buruj, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "22 آیات۔",
          "textEn": "22 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے درمیانی حصے میں (جب مکہ میں مسلمانوں پر ظلم و ستم انتہا کو پہنچا ہوا تھا) نازل ہوئی۔",
          "textEn": "Revealed in the middle part of the Makkan period (when persecution of Muslims in Makkah had reached its peak)."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مکہ میں ستائے جانے والے کمزور مسلمانوں کو تسلی دینے کے لیے نازل ہوئی کہ پچھلے زمانوں میں بھی اہلِ ایمان کو ایمان لانے کے جرم میں آگ کی خندقوں (اصحاب الاخدود) میں جلایا گیا تھا، مگر انجام کار ظالم تباہ ہوئے۔",
          "textEn": "Revealed to console the persecuted, vulnerable Muslims in Makkah by reminding them that in earlier times believers were also burned in trenches of fire (Ashab al-Ukhdud) for believing, yet ultimately the oppressors were destroyed."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "ایمان پر ثابت قدمی، ظالموں کے لیے جہنم کا عذاب اور قرآن کا لوحِ محفوظ میں ہونا۔",
          "textEn": "Steadfastness in faith, the punishment of Hell for oppressors, and the Qur'an being preserved in Al-Lawh al-Mahfuz."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں آسمان، یومِ موعود اور شاہد و مشہود کی قسمیں، اصحاب الاخدود (خندقوں میں مومنوں کو جلانے والے ظالموں) کی ہلاکت، مومنوں کو ستانے والوں کی سزا، فرعون و ثمود کے لشکروں کا انجام اور قرآنِ مجید کے لوحِ محفوظ میں ہونے کا بیان ہے۔",
          "textEn": "This Surah includes oaths by the sky, the Promised Day, and the witness and what is witnessed; the destruction of the Companions of the Trench (Ashab al-Ukhdud, the oppressors who burned believers in trenches); the punishment of those who persecute believers; the fate of the armies of Pharaoh and Thamud; and the Glorious Qur'an being in a Preserved Tablet (Al-Lawh al-Mahfuz)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں نجران (یمن، جہاں اصحاب الاخدود کا واقعہ پیش آیا)، مصر (فرعون) اور حجر (ثمود) کا تاریخی پس منظر ملتا ہے۔",
          "textEn": "It contains the historical background of Najran (Yemen, where the incident of Ashab al-Ukhdud took place), Egypt (Pharaoh), and Hijr (Thamud)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت صہیب رومی رضی اللہ عنہ سے مروی طویل حدیث میں رسول اللہ ﷺ نے \"اصحاب الاخدود\" کا پورا واقعہ بیان فرمایا کہ ایک ظالم بادشاہ نے ایک لڑکے اور اس کی دعوت پر ایمان لانے والے لوگوں کے لیے آگ کی خندقیں کھدوائیں اور ان میں ڈال دیا، جس میں ایک دودھ پیتے بچے نے اپنی ماں کو صبر کی تلقین کی تھی (یہی واقعہ سورۃ البروج آیت 4 تا 8 میں مذکور ہے)۔ [صحیح مسلم: 3005] نیز آپ ﷺ نمازِ عشاء میں **وَالسَّمَاءِ ذَاتِ الْبُرُوجِ** اور **وَالسَّمَاءِ وَالطَّارِقِ** کی تلاوت فرمایا کرتے تھے۔ [سنن ترمذی: 307 | مسند احمد: 20296 (حسن صحیح)]",
          "textEn": "In a lengthy Hadith narrated by Suhayb ar-Rumi (may Allah be pleased with him), the Messenger of Allah (peace and blessings of Allah be upon him) recounted the entire story of \"Ashab al-Ukhdud\": a tyrannical king had trenches of fire dug for a boy and the people who believed through his call, and cast them into them, wherein a nursing infant urged his mother to be patient (this very incident is mentioned in Surah Al-Buruj, verses 4–8). [Sahih Muslim: 3005] Moreover, he (peace and blessings of Allah be upon him) used to recite **وَالسَّمَاءِ ذَاتِ الْبُرُوجِ** and **وَالسَّمَاءِ وَالطَّارِقِ** in the 'Isha prayer. [Sunan at-Tirmidhi: 307 | Musnad Ahmad: 20296 (Hasan Sahih)]"
        }
      ]
    },
    "086": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الطارق، اردو: رات کو نمودار ہونے والا چمکدار ستارہ، انگریزی: At-Tariq (The Morning Star).",
          "textEn": "Arabic: At-Tariq, Urdu: The Bright Star Appearing at Night, English: At-Tariq (The Morning Star)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے آسمان اور رات کو چمکنے والے ستارے (الطارق) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"الطارق\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the sky and the night-comer bright star (At-Tariq); hence, it was named \"At-Tariq\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَالسَّمَاءِ وَالطَّارِقِ (قسم ہے آسمان کی اور رات کو آنے والے (چمکدار ستارے) کی)— سورۃ الطارق، آیت 1۔",
          "textEn": "وَالسَّمَاءِ وَالطَّارِقِ (By the sky and the night comer [the piercing star]) — Surah At-Tariq, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "17 آیات۔",
          "textEn": "17 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی سے درمیانی حصے کے درمیان نازل ہوئی۔",
          "textEn": "Revealed between the early and middle parts of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفارِ مکہ کی جانب سے مرنے کے بعد دوبارہ زندہ ہونے کے انکار اور قرآن کے خلاف خفیہ سازشوں کے رد میں نازل ہوئی۔",
          "textEn": "Revealed to refute the Makkan disbelievers' denial of resurrection after death and their secret plots against the Qur'an."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "ہر انسان پر نگران فرشتے کی موجودگی، بعث بعد الموت کا ثبوت اور قرآن کا دو ٹوک فیصلہ کن کلام ہونا۔",
          "textEn": "The presence of a guardian angel over every soul, proof of resurrection after death, and the Qur'an being a decisive, conclusive word."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں چمکدار ستارے (النجم الثاقب) کی قسم کھا کر جان پر محافظ فرشتے کے مقرر ہونے کا اعلان، انسان کو اس کی پیدائش کے قطرے پر غور کرنے کی دعوت، قیامت کے دن پوشیدہ رازوں کے کھلنے، قرآن کے قولِ فیصل ہونے اور کافروں کی تدبیروں کے ناکام ہونے کا بیان ہے۔",
          "textEn": "This Surah swears by the piercing star (An-Najm ath-Thaqib) to declare that a protector angel is appointed over every soul, invites man to reflect on the drop of fluid from which he was created, describes the exposure of hidden secrets on the Day of Resurrection, affirms the Qur'an as a decisive statement, and declares the failure of the disbelievers' schemes."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کسی مخصوص شہر یا علاقے کا نام نہیں لیا گیا۔",
          "textEn": "No specific city or region is named in it."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت جابر بن سمرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نمازِ ظہر اور عصر میں **وَالسَّمَاءِ ذَاتِ الْبُرُوجِ** (سورۃ البروج) اور **وَالسَّمَاءِ وَالطَّارِقِ** (سورۃ الطارق) اور ان جیسی سورتوں کی تلاوت فرمایا کرتے تھے۔ [سنن ابی داؤد: 805 | سنن ترمذی: 307 | سنن نسائی: 979 (صحیح)]",
          "textEn": "Narrated by Jabir ibn Samurah (may Allah be pleased with him) that the Messenger of Allah (peace and blessings of Allah be upon him) used to recite **وَالسَّمَاءِ ذَاتِ الْبُرُوجِ** (Surah Al-Buruj), **وَالسَّمَاءِ وَالطَّارِقِ** (Surah At-Tariq), and similar Surahs in the Zuhr and 'Asr prayers. [Sunan Abi Dawud: 805 | Sunan at-Tirmidhi: 307 | Sunan an-Nasa'i: 979 (Sahih)]"
        }
      ]
    },
    "087": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الاعلیٰ، اردو: سب سے بلند و برتر (اللہ تعالیٰ کی صفت)، انگریزی: Al-A'la (The Most High).",
          "textEn": "Arabic: Al-A'la, Urdu: The Most High and Exalted (an attribute of Allah Almighty), English: Al-A'la (The Most High)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ کے سب سے بلند و برتر نام (ربک الاعلیٰ) کی تسبیح بیان کرنے کا حکم دیا گیا ہے، اسی نسبت سے اس کا نام \"الاعلیٰ\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, the command is given to glorify the name of the Most High Lord (Rabbikal-A'la); hence, it was named \"Al-A'la\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَىٰ (اپنے رب کے نام کی تسبیح کیجیے جو سب سے بلند و برتر ہے)— سورۃ الاعلیٰ، آیت 1۔",
          "textEn": "سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَىٰ (Exalt the name of your Lord, the Most High) — Surah Al-A'la, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "19 آیات۔",
          "textEn": "19 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the early part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "نبی کریم ﷺ کو وحی کے الفاظ نہ بھولنے کی تسلی دینے اور پاکیزگی اختیار کرنے والے کامیاب انسانوں کی صفات بیان کرنے کے لیے نازل ہوئی۔",
          "textEn": "Revealed to reassure the Prophet (peace and blessings of Allah be upon him) that he would not forget the words of revelation, and to describe the qualities of successful people who purify themselves."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "تسبیحِ رب، وحی کی حفاظت کا وعدہ، تزکیۂ نفس کی کامیابی اور آخرت کی دائمی زندگی۔",
          "textEn": "Glorification of the Lord, the promise to preserve revelation, success through purification of the soul, and the everlasting life of the Hereafter."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں اللہ کی تخلیق و تقدیر کی صفات، نبی ﷺ کو قرآن یاد کرانے کی ضمانت، نصیحت کا فائدہ اٹھانے والے خوفِ خدا رکھنے والوں، بدبخت منکرین کی آگ، پاکیزگی و نماز اختیار کرنے والوں کی فلاح، دنیا پر آخرت کو ترجیح دینے اور صحفِ ابراہیم و موسیٰ کی تعلیمات کا بیان ہے۔",
          "textEn": "This Surah mentions Allah's attributes of creation and decree, the guarantee that the Prophet will remember the Qur'an, those who fear Allah benefiting from the reminder, the Fire for the wretched deniers, the success of those who purify themselves and pray, preferring the Hereafter over the worldly life, and the teachings of the Scriptures of Ibrahim and Musa."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا ذکر نہیں آیا۔",
          "textEn": "No specific city or place is mentioned in it."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت نعمان بن بشیر رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ عیدین (عید الفطر اور عید الاضحیٰ) اور جمعہ کی نمازوں میں پہلی رکعت میں **سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَىٰ** (سورۃ الاعلیٰ) اور دوسری رکعت میں **هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ** (سورۃ الغاشیہ) کی تلاوت فرمایا کرتے تھے۔ [صحیح مسلم: 878] نیز حضرت عقبہ بن عامرؓ سے مروی ہے کہ جب آیت 1 نازل ہوئی تو آپ ﷺ نے فرمایا: \"اسے اپنے سجدوں میں (سُبْحَانَ رَبِّيَ الْأَعْلَىٰ کی صورت میں) رکھو۔\" [سنن ابی داؤد: 869 (صحیح)]",
          "textEn": "Narrated by Nu'man ibn Bashir (may Allah be pleased with him) that the Messenger of Allah (peace and blessings of Allah be upon him) used to recite **سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَىٰ** (Surah Al-A'la) in the first rak'ah and **هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ** (Surah Al-Ghashiyah) in the second rak'ah of the two Eid prayers ('Eid al-Fitr and 'Eid al-Adha) and the Friday prayer. [Sahih Muslim: 878] Also narrated by 'Uqbah ibn 'Amir (may Allah be pleased with him) that when Verse 1 was revealed, he (peace and blessings of Allah be upon him) said: \"Put it in your prostrations (as Subhana Rabbiyal-A'la).\" [Sunan Abi Dawud: 869 (Sahih)]"
        }
      ]
    },
    "088": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الغاشیہ، اردو: چھا جانے والی (قیامت)، انگریزی: Al-Ghashiyah (The Overwhelming).",
          "textEn": "Arabic: Al-Ghashiyah, Urdu: The Overwhelming Event (Resurrection), English: Al-Ghashiyah (The Overwhelming)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں قیامت کو \"الغاشیہ\" (تمام مخلوقات پر چھا جانے والی آفت) کہا گیا ہے، اسی نسبت سے اس کا نام \"الغاشیہ\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, the Resurrection is called \"Al-Ghashiyah\" (the calamity that overwhelms all creation); hence, it was named \"Al-Ghashiyah\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ (کیا آپ کے پاس چھا جانے والی (قیامت) کی خبر پہنچی ہے؟)— سورۃ الغاشیہ، آیت 1۔",
          "textEn": "هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ (Has there reached you the report of the Overwhelming [event]?) — Surah Al-Ghashiyah, Verse 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "26 آیات۔",
          "textEn": "26 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی سے درمیانی حصے کے درمیان نازل ہوئی۔",
          "textEn": "Revealed between the early and middle parts of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "کفارِ مکہ کی جانب سے قیامت کے انکار اور کائنات کی نشانیوں پر غور نہ کرنے کے رد میں نازل ہوئی۔",
          "textEn": "Revealed to refute the Makkan disbelievers' denial of the Resurrection and their failure to reflect on the signs of the universe."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "قیامت کے دن دوزخیوں اور جنتیوں کے چہروں کا فرق، کائناتی نشانیوں میں غور و فکر اور نبی ﷺ کا منصب (نصیحت کرنا)۔",
          "textEn": "The contrast between the faces of the people of Hell and Paradise on the Day of Resurrection, reflection on cosmic signs, and the Prophet's role (to remind)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں قیامت کے دن ذلیل و خوار دوزخی چہروں اور ان کی خوراک (ضریع و کھولتا پانی)، تروتازہ و خوشحال جنتی چہروں اور جنت کی نعمتوں، اونٹ، آسمان، پہاڑوں اور زمین کی تخلیق میں غور کرنے کی دعوت، اور نبی ﷺ کے داروغہ نہ ہونے بلکہ نصیحت کرنے والے ہونے کا بیان ہے۔",
          "textEn": "This Surah describes the humiliated faces of the people of Hell on the Day of Resurrection and their food (Dari' and boiling water), the joyful, radiant faces of the people of Paradise and its blessings, the invitation to reflect on the creation of the camel, sky, mountains, and earth, and that the Prophet is not a controller over them but a reminder."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں صحرائی ماحول کی معروف نشانیوں یعنی اونٹ، آسمان، پہاڑوں اور زمین کے پھیلاؤ کا ذکر موجود ہے۔",
          "textEn": "It mentions familiar features of the desert environment, namely the camel, the sky, the mountains, and the spreading out of the earth."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت نعمان بن بشیر رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ جمعہ اور دونوں عیدوں کی نماز میں **سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَىٰ** (سورۃ الاعلیٰ) اور **هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ** (سورۃ الغاشیہ) پڑھا کرتے تھے، اور اگر جمعہ اور عید ایک ہی دن جمع ہو جاتے تو دونوں نمازوں میں انہی دو سورتوں کی تلاوت فرماتے۔ [صحیح مسلم: 878]",
          "textEn": "Narrated by Nu'man ibn Bashir (may Allah be pleased with him) that the Messenger of Allah (peace and blessings of Allah be upon him) used to recite **سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَىٰ** (Surah Al-A'la) and **هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ** (Surah Al-Ghashiyah) in the Friday and both Eid prayers, and if Friday and Eid fell on the same day, he would recite these same two Surahs in both prayers. [Sahih Muslim: 878]"
        }
      ]
    },
    "089": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: الفجر، اردو: صبح صادق (فجر کا وقت)، انگریزی: Al-Fajr (The Dawn).",
          "textEn": "Arabic: Al-Fajr, Urdu: True Dawn (the time of Fajr), English: Al-Fajr (The Dawn)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے صبح صادق (الفجر) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"الفجر\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the true dawn (Al-Fajr); hence, it was named \"Al-Fajr\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ (قسم ہے فجر کی، اور دس راتوں کی)— سورۃ الفجر، آیت 1-2۔",
          "textEn": "وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ (By the dawn, and [by] ten nights) — Surah Al-Fajr, Verses 1–2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "30 آیات۔",
          "textEn": "30 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the early part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "قریشِ مکہ کے مال و دولت پر گھمنڈ کرنے، یتیموں و مسکینوں کی حق تلفی کرنے اور سرکشی میں حد سے بڑھ جانے کے رد میں نازل ہوئی۔",
          "textEn": "Revealed to refute the Quraysh of Makkah for boasting over wealth, neglecting the rights of orphans and the needy, and exceeding all bounds in transgression."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "سرکش قوموں کی ہلاکت، مال و غربت کے ذریعے انسان کی آزمائش، معاشرتی عدل اور نفسِ مطمئنہ کی بشارت۔",
          "textEn": "Destruction of rebellious nations, testing of man through wealth and poverty, social justice, and glad tidings for the reassured soul (An-Nafs al-Mutma'innah)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں پانچ قسمیں کھا کر سرکش قوموں (عادِ ارم، ثمود اور میخوں والے فرعون) کی تباہی، انسان کی اس غلط فہمی کی اصلاح کہ دولت عزت اور غربت ذلت کی علامت ہے، یتیموں و مسکینوں کے حقوق اور قیامت کے دن نفسِ مطمئنہ کو جنت میں داخلے کی خوشخبری کا بیان ہے۔",
          "textEn": "This Surah swears five oaths to recount the destruction of rebellious nations ('Ad of Iram, Thamud, and Pharaoh of the stakes), corrects man's misconception that wealth signifies honor and poverty signifies disgrace, emphasizes the rights of orphans and the needy, and gives glad tidings to the reassured soul of entering Paradise on the Day of Resurrection."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں ارم (قومِ عاد کا بلند ستونوں والا شہر، احقاف)، وادی القریٰ/حجر (قومِ ثمود جنہوں نے چٹانیں تراشیں) اور مصر (فرعون) کا جغرافیائی پس منظر ملتا ہے۔",
          "textEn": "It contains the geographical background of Iram (the city of lofty pillars of the people of 'Ad, Al-Ahqaf), Wadi al-Qura/Hijr (the people of Thamud who carved rocks), and Egypt (Pharaoh)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت جابر بن عبداللہ رضی اللہ عنہما سے روایت ہے کہ رسول اللہ ﷺ نے آیت **وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ** (سورۃ الفجر: 1-2) کی تفسیر میں فرمایا: \"عشر سے مراد ذوالحجہ کے دس دن ہیں، وتر سے مراد یومِ عرفہ (نویں ذوالحجہ) ہے اور شفع سے مراد یوم النحر (دسویں ذوالحجہ) ہے۔\" [مسند احمد: 14511 | مستدرک حاکم: 3893 | سنن نسائی الکبریٰ: 11606]",
          "textEn": "Narrated by Jabir ibn Abdullah (may Allah be pleased with them both) that the Messenger of Allah (peace and blessings of Allah be upon him) said in explanation of **وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ** (Surah Al-Fajr: 1–2): \"'Ashr refers to the ten days of Dhul-Hijjah, Witr refers to the Day of 'Arafah (9th of Dhul-Hijjah), and Shaf' refers to Yawm an-Nahr (10th of Dhul-Hijjah).\" [Musnad Ahmad: 14511 | Mustadrak al-Hakim: 3893 | Sunan an-Nasa'i al-Kubra: 11606]"
        }
      ]
    },
    "090": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textUr": "عربی: البلد، اردو: شہر (مکہ مکرمہ)، انگریزی: Al-Balad (The City).",
          "textEn": "Arabic: Al-Balad, Urdu: The City (Makkah al-Mukarramah), English: Al-Balad (The City)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے حرمت والے شہر \"مکہ مکرمہ\" (ہذا البلد) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"البلد\" رکھا گیا۔",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the sacred city of \"Makkah al-Mukarramah\" (Hadhal-Balad); hence, it was named \"Al-Balad\"."
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textUr": "لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ ﴿١﴾ وَأَنتَ حِلٌّ بِهَٰذَا الْبَلَدِ (میں اس شہر (مکہ) کی قسم کھاتا ہوں، اور آپ اس شہر میں مقیم ہیں)— سورۃ البلد، آیت 1-2۔",
          "textEn": "لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ ﴿١﴾ وَأَنتَ حِلٌّ بِهَٰذَا الْبَلَدِ (I swear by this city [Makkah], and you, [O Muhammad], are free of restriction in this city) — Surah Al-Balad, Verses 1–2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textUr": "20 آیات۔",
          "textEn": "20 verses."
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textUr": "1 رکوع۔",
          "textEn": "1 Ruku."
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textUr": "مکی۔",
          "textEn": "Makki."
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔",
          "textEn": "Revealed in the early part of the Makkan period."
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textUr": "مکہ کے بعض متکبر سرداروں (ابو الاشدین وغیرہ) کے اس غرور کے رد میں نازل ہوئی جو اپنی جسمانی طاقت اور دولت کے نشے میں سمجھتے تھے کہ ان پر کوئی قابو نہیں پا سکتا۔",
          "textEn": "Revealed to refute the arrogance of certain haughty leaders of Makkah (such as Abul-Ashaddayn and others) who, intoxicated by their physical strength and wealth, thought no one could overpower them."
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textUr": "انسان کی مشقت بھری زندگی، نعمتوں پر شکرگزاری اور نیکی کی دشوار گزار گھاٹی (فلاح کے اعمال)۔",
          "textEn": "Man's life of toil and hardship, gratitude for blessings, and the steep path of righteousness (deeds leading to success)."
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textUr": "اس سورت میں شہرِ مکہ کی قسم کھا کر انسان کے مشقت میں پیدا کیے جانے کا بیان، دولت لٹانے پر فخر کرنے والے کی سرزنش، آنکھوں، زبان و ہونٹوں اور خیر و شر کے دو راستوں کی نعمت، اور دشوار گزار گھاٹی پار کرنے (غلام آزاد کرنا، بھوک میں یتیم و مسکین کو کھلانا اور ایمان و صبر و رحم کی نصیحت کرنا) کا بیان ہے۔",
          "textEn": "This Surah swears by the city of Makkah to state that man was created into hardship, rebukes the one who boasts of squandering wealth, reminds of the blessings of eyes, a tongue, two lips, and the two highways of good and evil, and describes overcoming the steep path (freeing a slave, feeding an orphan or needy person in times of famine, and enjoining faith, patience, and compassion)."
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textUr": "اس میں مکہ مکرمہ (البلد الامین، آیت 1-2) کا صراحت کے ساتھ ذکر موجود ہے۔",
          "textEn": "It explicitly mentions Makkah al-Mukarramah (Al-Balad al-Amin, Verses 1–2)."
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textUr": "حضرت اسماء بنت ابی بکر رضی اللہ عنہا بیان کرتی ہیں کہ رسول اللہ ﷺ نے غلام آزاد کرنے (فکِ رقبہ، جو سورۃ البلد آیت 13 میں نیکی کی گھاٹی قرار دیا گیا ہے) کی ترغیب دیتے ہوئے فرمایا: \"جو شخص کسی مسلمان غلام کو آزاد کرے گا، اللہ تعالیٰ اس کے ہر عضو کے بدلے اس کے ہر عضو کو جہنم کی آگ سے آزاد فرما دے گا۔\" [صحیح بخاری: 2517 | صحیح مسلم: 1509]",
          "textEn": "Asma' bint Abi Bakr (may Allah be pleased with her) narrated that the Messenger of Allah (peace and blessings of Allah be upon him), encouraging the freeing of a slave (Fakk-u Raqabah, which is described in Surah Al-Balad, Verse 13 as the steep path of righteousness), said: \"Whoever frees a Muslim slave, Allah will free every limb of his from the Fire of Hell in exchange for every limb of the slave.\" [Sahih al-Bukhari: 2517 | Sahih Muslim: 1509]"
        }
      ]
    },
    "091": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Ash-Shams, Urdu: Sun (Suraj), English: Ash-Shams (The Sun).",
          "textUr": "عربی: الشمس، اردو: سورج، انگریزی: Ash-Shams (The Sun)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the sun and its brightness (Ash-Shams wa duhaha); for this reason, it was named \"Ash-Shams\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے سورج اور اس کی دھوپ (الشمس وضحاها) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"الشمس\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَالشَّمْسِ وَضُحَاهَا (By the sun and its brightness) – Surah Ash-Shams, Verse 1.",
          "textUr": "وَالشَّمْسِ وَضُحَاهَا (قسم ہے سورج کی اور اس کی دھوپ کی) – سورة الشمس، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "15 verses.",
          "textUr": "15 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early part of the Makki period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to clarify the true criterion of human success and failure, and to warn the Quraysh of Makkah through the example of the rebellion and destruction of the people of Thamud.",
          "textUr": "انسان کی کامیابی اور ناکامی کا اصل معیار واضح کرنے اور قریشِ مکہ کو قومِ ثمود کی سرکشی و تباہی سے عبرت دلانے کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The success of purifying the soul (Tazkiyat al-Nafs), the failure of corrupting the soul, and the fate of the people of Thamud.",
          "textUr": "تزکیۂ نفس (نفس کی پاکیزگی) کی کامیابی، نفس کو آلودہ کرنے کی ناکامی اور قومِ ثمود کا انجام۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, after swearing seven cosmic oaths, the fundamental principle is stated that whoever purifies their soul succeeds and whoever buries it in sins fails; then, as an example, it mentions the most wretched person of the people of Thamud hamstringing the she-camel of Allah and the destruction of the entire nation.",
          "textUr": "اس سورت میں سات کائناتی قسمیں کھا کر یہ بنیادی اصول بیان کیا گیا کہ جس نے اپنے نفس کو پاک کر لیا وہ کامیاب ہوا اور جس نے اسے گناہوں میں دبا دیا وہ نامراد ہوا؛ پھر اس کی مثال میں قومِ ثمود کے سب سے بدبخت شخص کی جانب سے اللہ کی اونٹنی کی کونچیں کاٹنے اور پوری قوم کے ہلاک ہونے کا ذکر ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It contains the historical background of Al-Hijr (the region of the people of Thamud).",
          "textUr": "اس میں حجر (قومِ ثمود کا علاقہ) کا تاریخی پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Abdullah bin Zam'ah (may Allah be pleased with him) narrates that the Messenger of Allah (peace and blessings of Allah be upon him) mentioned the she-camel and the wretched man who hamstrung it (mentioned in Surah Ash-Shams, Verse 12: إِذِ انبَعَثَ أَشْقَاهَا) in a sermon and said: \"A mighty, rebellious, and arrogant man of that people rushed forward toward the she-camel (and killed it).\" [Sahih al-Bukhari: 3377, 4942, 6042 | Sahih Muslim: 2855]",
          "textUr": "حضرت عبداللہ بن زمعہ رضی اللہ عنہ بیان کرتے ہیں کہ رسول اللہ ﷺ نے ایک خطبے میں اونٹنی اور اس کی کونچیں کاٹنے والے بدبخت (جس کا ذکر سورۃ الشمس آیت 12: **إِذِ انبَعَثَ أَشْقَاهَا** میں ہے) کا تذکرہ کیا اور فرمایا: \"اس قوم کا ایک طاقتور، سرکش اور متکبر شخص اس اونٹنی کی طرف لپکا (اور اسے مار ڈالا)۔\" [صحیح بخاری: 3377، 4942، 6042 | صحیح مسلم: 2855]"
        }
      ]
    },
    "092": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Layl, Urdu: Night (Raat), English: Al-Layl (The Night).",
          "textUr": "عربی: الليل، اردو: رات، انگریزی: Al-Layl (The Night)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the enveloping night (Al-Layl); for this reason, it was named \"Al-Layl\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے چھا جانے والی رات (اللیل) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"الليل\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَاللَّيْلِ إِذَا يَغْشَىٰ (By the night when it covers) – Surah Al-Layl, Verse 1.",
          "textUr": "وَاللَّيْلِ إِذَا يَغْشَىٰ (قسم ہے رات کی جب وہ چھا جائے) – سورۃ الليل، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "21 verses.",
          "textUr": "21 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early part of the Makki period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in praise of the believers who adopt generosity and piety (especially Hazrat Abu Bakr Siddiq, who purchased and freed several oppressed slaves including Hazrat Bilal) and in condemnation of the chiefs who practice stinginess and arrogance (such as Umayyah bin Khalaf and others).",
          "textUr": "سخاوت و تقویٰ اختیار کرنے والے اہلِ ایمان (بالخصوص حضرت ابوبکر صدیقؓ جنہوں نے حضرت بلالؓ سمیت کئی مظلوم غلاموں کو خرید کر آزاد کیا) کی تحسین اور بخل و تکبر کرنے والے سرداروں (امیہ بن خلف وغیرہ) کی مذمت میں نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The diversity of human efforts, the path of ease for generosity and piety, and the outcome of hardship for stinginess and self-sufficiency.",
          "textUr": "انسانی کوششوں کا فرق، سخاوت و تقویٰ پر آسانی کی راہ اور بخل و بے نیازی پر دشواری کا انجام۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, after swearing by the night, the day, and the creation of male and female, it is explained that human efforts differ; whoever gives wealth in the way of Allah, has piety, and affirms goodness is facilitated toward ease, while whoever is stingy and indifferent faces hardship and the fuel of Hell.",
          "textUr": "اس سورت میں رات، دن اور نر و مادہ کی تخلیق کی قسم کھا کر بتایا گیا کہ انسانوں کی کوششیں مختلف ہیں؛ جو اللہ کی راہ میں مال دیتا ہے، تقویٰ رکھتا ہے اور نیکی کی تصدیق کرتا ہے اسے آسانی کی راہ ملتی ہے، اور جو بخل و بے پرواہی کرتا ہے اسے سختی اور جہنم کا ایندھن ملتا ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or place is mentioned in it.",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا ذکر نہیں آیا۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Jabir bin Abdullah (may Allah be pleased with them both) narrates that Hazrat Mu'adh bin Jabal used to recite long Surahs in the Isha prayer, about which a Companion complained. The Prophet (peace and blessings of Allah be upon him) said to Hazrat Mu'adh: \"Do you want to cause trial (fitnah)? Why do you not recite سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَىٰ, وَالشَّمْسِ وَضُحَاهَا, and وَاللَّيْلِ إِذَا يَغْشَىٰ (Surah Al-Layl)?\" [Sahih al-Bukhari: 705, 6106 | Sahih Muslim: 465]",
          "textUr": "حضرت جابر بن عبداللہ رضی اللہ عنہما بیان کرتے ہیں کہ حضرت معاذ بن جبلؓ نمازِ عشاء میں طویل سورتیں پڑھتے تھے جس پر ایک صحابی نے شکایت کی، تو نبی کریم ﷺ نے حضرت معاذؓ سے فرمایا: \"کیا تم فتنہ برپا کرنا چاہتے ہو؟ تم **سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَىٰ**، **وَالشَّمْسِ وَضُحَاهَا** اور **وَاللَّيْلِ إِذَا يَغْشَىٰ** (سورۃ الليل) کیوں نہیں پڑھتے؟\" [صحیح بخاری: 705، 6106 | صحیح مسلم: 465]"
        }
      ]
    },
    "093": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Ad-Duhaa, Urdu: Morning hours / Daylight (Chasht ka waqt / Din ki roshni), English: Ad-Duhaa (The Morning Hours).",
          "textUr": "عربی: الضحىٰ، اردو: چاشت کا وقت (دن کی روشنی)، انگریزی: Ad-Duhaa (The Morning Hours)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the bright sunlight of the morning hours (Ad-Duhaa); for this reason, it was named \"Ad-Duhaa\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے چاشت کے وقت کی روشن دھوپ (الضحىٰ) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"الضحىٰ\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَالضُّحَىٰ ﴿١﴾ وَاللَّيْلِ إِذَا سَجَىٰ (By the morning brightness, and by the night when it settles peacefully) – Surah Ad-Duhaa, Verses 1–2.",
          "textUr": "وَالضُّحَىٰ ﴿١﴾ وَاللَّيْلِ إِذَا سَجَىٰ (قسم ہے چاشت کے وقت (کی روشنی) کی، اور رات کی جب وہ پرسکون ہو کر چھا جائے) – سورۃ الضحىٰ، آیت 1-2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "11 verses.",
          "textUr": "11 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in Makkah Mukarramah during the early period of Prophethood.",
          "textUr": "نبوت کے ابتدائی دور میں مکہ مکرمہ میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "When revelation paused for a few days, the polytheists of Makkah (especially Abu Lahab's wife Umm Jamil) taunted that Muhammad's Lord had forsaken him and become displeased; in refutation of this, the Surah was revealed to console and give glad tidings to the Prophet (peace and blessings of Allah be upon him).",
          "textUr": "جب کچھ دنوں کے لیے وحی کا سلسلہ رکا رہا تو مشرکینِ مکہ (بالخصوص ابو لہب کی بیوی ام جمیل) نے طعنہ دیا کہ محمد ﷺ کے رب نے انہیں چھوڑ دیا ہے اور ناراض ہو گیا ہے، اس کے رد میں نبی ﷺ کو تسلی و بشارت دینے کے لیے یہ سورت نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Allah's eternal love and support for the Noble Prophet (peace and blessings of Allah be upon him), past favors, and kind treatment toward the orphan and the petitioner.",
          "textUr": "نبی کریم ﷺ سے اللہ کی دائمی محبت و نصرت، ماضی کے احسانات اور یتیم و سائل سے حسنِ سلوک۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, swearing by the morning brightness and the night, it is declared that your Lord has neither forsaken you nor is He displeased, and indeed the Hereafter is better for you than this world; then, reminding of the favors of sheltering in orphanhood, granting guidance, and enriching, it commands not to be harsh to the orphan, not to repulse the petitioner, and to proclaim the bounty of the Lord.",
          "textUr": "اس سورت میں چاشت اور رات کی قسم کھا کر اعلان کیا گیا کہ آپ کے رب نے نہ آپ کو چھوڑا ہے اور نہ ناراض ہوا ہے، بلکہ آخرت آپ کے لیے دنیا سے بہتر ہے؛ پھر یتیمی میں پناہ دینے، راہنمائی عطا کرنے اور غنی کر دینے کے احسانات یاد دلا کر یتیم پر سختی نہ کرنے، سائل کو نہ جھڑکنے اور رب کی نعمت بیان کرنے کا حکم دیا گیا۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It contains the background of the early life circumstances of the Noble Prophet (peace and blessings of Allah be upon him) in Makkah Mukarramah.",
          "textUr": "اس میں مکہ مکرمہ میں نبی کریم ﷺ کی ابتدائی زندگی کے حالات کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Jundub bin Abdullah al-Bajali (may Allah be pleased with him) narrates that the Noble Prophet (peace and blessings of Allah be upon him) fell ill and could not get up for Tahajjud for one or two nights, so a woman (Umm Jamil) came and said: \"O Muhammad! I think your devil (angel) has left you.\" Upon this, Allah Almighty revealed: وَالضُّحَىٰ ﴿١﴾ وَاللَّيْلِ إِذَا سَجَىٰ ﴿٢﴾ مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ (Surah Ad-Duhaa: 1 to 3). [Sahih al-Bukhari: 1124, 4950, 4951 | Sahih Muslim: 1797]",
          "textUr": "حضرت جندب بن عبداللہ بجلی رضی اللہ عنہ بیان کرتے ہیں کہ نبی کریم ﷺ بیمار ہوئے تو ایک یا دو رات تہجد کے لیے نہ اٹھ سکے، چنانچہ ایک عورت (ام جمیل) آئی اور کہنے لگی: اے محمد! میرا خیال ہے تمہارے شیطان (فرشتے) نے تمہیں چھوڑ دیا ہے؛ اس پر اللہ تعالیٰ نے **وَالضُّحَىٰ ﴿١﴾ وَاللَّيْلِ إِذَا سَجَىٰ ﴿٢﴾ مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ** (سورۃ الضحىٰ: 1 تا 3) نازل فرمائی۔ [صحیح بخاری: 1124، 4950، 4951 | صحیح مسلم: 1797]"
        }
      ]
    },
    "094": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Ash-Sharh (also called \"Alam Nashrah\" or \"Al-Inshirah\"), Urdu: Opening / Expanding the chest (Khol dena / Seena kushada kar dena), English: Ash-Sharh (The Relief).",
          "textUr": "عربی: الشرح (اسے \"الم نشرح\" یا \"الانشراح\" بھی کہا جاتا ہے)، اردو: کھول دینا (سینہ کشادہ کر دینا)، انگریزی: Ash-Sharh (The Relief)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty mentions His great favor upon the Noble Prophet (peace and blessings of Allah be upon him), namely expanding his chest for faith, wisdom, and light (Alam nashrah laka sadrak); for this reason, it was named \"Ash-Sharh\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے نبی کریم ﷺ پر اپنے عظیم احسان یعنی آپ کے سینے کو ایمان، حکمت اور نور کے لیے کھول دینے (ألم نشرح لك صدرك) کا ذکر کیا ہے، اسی نسبت سے اس کا نام \"الشرح\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ (Did We not expand for you your chest?) – Surah Ash-Sharh, Verse 1.",
          "textUr": "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ (کیا ہم نے آپ کی خاطر آپ کا سینہ کشادہ نہیں کر دیا؟) – سورۃ الشرح، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "8 verses.",
          "textUr": "8 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early period of Prophethood, immediately after Surah Ad-Duhaa.",
          "textUr": "نبوت کے ابتدائی دور میں، سورۃ الضحىٰ کے متصل بعد نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in view of the intense opposition and difficulties from the Quraysh during the early call to Islam, to encourage the Noble Prophet (peace and blessings of Allah be upon him) and assure him that with every hardship comes twofold ease.",
          "textUr": "ابتدائی دعوت میں قریش کی شدید مخالفت اور مشکلات کے پیشِ نظر نبی کریم ﷺ کو حوصلہ دینے اور یہ یقین دلانے کے لیے نازل ہوئی کہ ہر تنگی کے ساتھ دوہری آسانی وابستہ ہے۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The great virtues of the Noble Prophet (peace and blessings of Allah be upon him) (expansion of the chest, elevation of his mention), the law of ease after hardship, and devotion in worship.",
          "textUr": "نبی کریم ﷺ کے عظیم فضائل (شرحِ صدر، رفعِ ذکر)، تنگی کے بعد آسانی کا قانون اور عبادت میں یکسوئی۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, three major blessings of Allah upon the Prophet (peace and blessings of Allah be upon him) (expanding the chest, lightening the heavy burden, and elevating his mention) are stated; then it is emphasized twice that indeed with hardship comes ease, and at the end it commands that when free from preaching, one should strive in worship and supplication and turn exclusively to the Lord.",
          "textUr": "اس سورت میں نبی ﷺ پر اللہ کے تین بڑے انعامات (شرحِ صدر، بھاری بوجھ ہلکا کرنا اور آپ کا ذکر بلند کرنا) بیان کیے گئے ہیں، پھر دو مرتبہ تاکید کے ساتھ فرمایا گیا کہ بے شک ہر تنگی کے ساتھ آسانی ہے، اور آخر میں تبلیغ سے فارغ ہو کر عبادت و دعا میں محنت کرنے اور رب کی طرف متوجہ ہونے کا حکم دیا گیا۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "There is no mention of any specific city or place in it.",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا تذکرہ موجود نہیں ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "It is narrated from Hazrat Abu Sa'id al-Khudri (may Allah be pleased with him) that the Messenger of Allah (peace and blessings of Allah be upon him) said regarding the meaning of the verse وَرَفَعْنَا لَكَ ذِكْرَكَ (Surah Ash-Sharh: 4): \"Jibril (peace be upon him) came to me and said: 'Your Lord says: Do you know how I have raised your mention? Whenever I am mentioned, you are mentioned along with Me (i.e., in the Kalima, Adhan, Iqamah, and Tashahhud).'\" [Musnad Abi Ya'la: 1380 | Tafsir Ibn Kathir (Isnaduhu Hasan)]",
          "textUr": "حضرت ابو سعید خدری رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے آیت **وَرَفَعْنَا لَكَ ذِكْرَكَ** (سورۃ الشرح: 4) کے مفہوم میں فرمایا: \"میرے پاس جبرائیلؑ آئے اور کہا: آپ کا رب فرماتا ہے کہ جانتے ہو میں نے آپ کا ذکر کیسے بلند کیا؟ جب بھی میرا ذکر کیا جاتا ہے تو میرے ساتھ آپ کا ذکر بھی کیا جاتا ہے (یعنی کلمہ، اذان، اقامت اور تشہد میں)۔\" [مسند ابی یعلیٰ: 1380 | تفسیر ابن کثیر (اسنادہ حسن)]"
        }
      ]
    },
    "095": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: At-Tin, Urdu: Fig (Injeer), English: At-Tin (The Fig).",
          "textUr": "عربی: التين، اردو: انجیر، انگریزی: At-Tin (The Fig)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the fig (At-Tin) and the olive; for this reason, it was named \"At-Tin\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے انجیر (التین) اور زیتون کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"التين\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَالتِّينِ وَالزَّيْتُونِ (By the fig and the olive) – Surah At-Tin, Verse 1.",
          "textUr": "وَالتِّينِ وَالزَّيْتُونِ (قسم ہے انجیر کی اور زیتون کی) – سورۃ التین، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "8 verses.",
          "textUr": "8 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early part of the Makki period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to refute those who deny the Day of Recompense and Punishment by clarifying the natural greatness of humankind and the reality of their fall into the lowest state due to evil deeds.",
          "textUr": "انسان کی فطری عظمت اور پھر برے اعمال کی وجہ سے اس کے پستی میں گر جانے کی حقیقت واضح کر کے جزا و سزا کے دن کو جھٹلانے والوں کا رد کرنے کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The best stature of humankind (Ahsan-i Taqwim), the virtue of faith and righteous deeds, and Allah being the Most Just of Judges (Ahkam al-Hakimin).",
          "textUr": "انسان کی بہترین ساخت (احسنِ تقویم)، ایمان و عملِ صالح کی فضیلت اور اللہ کا احکم الحاکمین ہونا۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, swearing by the fig, the olive, Mount Sinai, and the secure city of Makkah, it is stated that Allah created humankind in the best stature, then (upon disobedience) returned them to the lowest of the low, except those who believe and do righteous deeds, for whom there is an unending reward; and at the end is the declaration that Allah is the Most Just of Judges.",
          "textUr": "اس سورت میں انجیر، زیتون، طورِ سینا اور امن والے شہر مکہ کی قسمیں کھا کر بتایا گیا کہ اللہ نے انسان کو بہترین ساخت پر پیدا کیا، پھر (نافرمانی پر) اسے سب سے نچلی حالت میں لوٹا دیا، سوائے ان لوگوں کے جو ایمان لائے اور نیک عمل کیے جن کے لیے بے انتہا اجر ہے، اور آخر میں اللہ کے سب سے بڑا حاکم ہونے کا اعلان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It alludes to four sacred regions: the land of Sham and Palestine (the region of figs and olives, where Prophet Isa (peace be upon him) was sent), Mount Sinai (where Prophet Musa (peace be upon him) received Prophethood), and Al-Balad al-Amin, i.e., Makkah Mukarramah (where the Noble Prophet (peace and blessings of Allah be upon him) was sent).",
          "textUr": "اس میں چار مقدس خطوں کی طرف اشارہ ہے: سرزمینِ شام و فلسطین (انجیر و زیتون کا علاقہ، جہاں حضرت عیسیٰؑ مبعوث ہوئے)، طورِ سینا (جہاں حضرت موسیٰؑ کو نبوت ملی) اور البلد الامین یعنی مکہ مکرمہ (جہاں نبی کریم ﷺ مبعوث ہوئے)۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Bara' bin Azib (may Allah be pleased with him) narrates that the Noble Prophet (peace and blessings of Allah be upon him) was on a journey and recited وَالتِّينِ وَالزَّيْتُونِ (Surah At-Tin) in one of the two rak'ahs of the Isha prayer, and I have never heard anyone with a more beautiful voice or better recitation than him (peace and blessings of Allah be upon him). [Sahih al-Bukhari: 767, 769, 4952 | Sahih Muslim: 464]",
          "textUr": "حضرت براء بن عازب رضی اللہ عنہ بیان کرتے ہیں کہ نبی کریم ﷺ ایک سفر میں تھے تو آپ ﷺ نے نمازِ عشاء کی دو رکعتوں میں سے ایک رکعت میں **وَالتِّينِ وَالزَّيْتُونِ** (سورۃ التین) تلاوت فرمائی، اور میں نے آپ ﷺ سے زیادہ خوبصورت آواز والا یا آپ سے بہتر قراءت کرنے والا کسی کو نہیں سنا۔ [صحیح بخاری: 767، 769، 4952 | صحیح مسلم: 464]"
        }
      ]
    },
    "096": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-'Alaq (also called \"Iqra\"), Urdu: Clot of congealed blood / clinging clot (Jama hua khoon / mu'allaq lothra), English: Al-'Alaq (The Clot).",
          "textUr": "عربی: العلق (اسے \"اقرأ\" بھی کہا جاتا ہے)، اردو: جما ہوا خون (معلق لوتھڑا)، انگریزی: Al-'Alaq (The Clot)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the second verse of the Surah, the initial stage of human creation \"Alaq\" (a clinging clot of blood in the mother's womb) is mentioned; for this reason, it was named \"Al-'Alaq\".",
          "textUr": "سورت کی دوسری آیت میں انسان کی تخلیق کی ابتدائی حالت \"علق\" (رحمِ مادر میں معلق خون کے لوتھڑے) کا ذکر ہے، اسی نسبت سے اس کا نام \"العلق\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ (He created man from a clinging clot of blood) – Surah Al-'Alaq, Verse 2.",
          "textUr": "خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ (اس نے انسان کو جمے ہوئے خون (معلق لوتھڑے) سے پیدا کیا) – سورۃ العلق، آیت 2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "19 verses.",
          "textUr": "19 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "On the first day of Prophethood (in the Cave of Hira), the first five verses of this Surah were revealed first of all, and the remaining verses were revealed some time later.",
          "textUr": "نبوت کے پہلے دن (غارِ حرا میں) اس سورت کی ابتدائی پانچ آیات سب سے پہلے نازل ہوئیں، اور باقی آیات کچھ عرصہ بعد نازل ہوئیں۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "The first five verses were revealed in the Cave of Hira as the very first revelation, while the concluding verses were revealed when Abu Jahl threatened to stop the Prophet (peace and blessings of Allah be upon him) from praying at the House of Allah (Baytullah) and—God forbid—place his foot on his neck.",
          "textUr": "ابتدائی پانچ آیات غارِ حرا میں پہلی وحی کے طور پر نازل ہوئیں، جبکہ آخری آیات اس وقت نازل ہوئیں جب ابو جہل نے نبی ﷺ کو بیت اللہ میں نماز پڑھنے سے روکنے اور نعوذ باللہ گردن پر پاؤں رکھنے کی دھمکی دی تھی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The importance of knowledge and the pen, the cause of human transgression (considering oneself self-sufficient), and the greatness of prayer and prostration.",
          "textUr": "علم و قلم کی اہمیت، انسان کی سرکشی کا سبب (خود کو بے نیاز سمجھنا) اور نماز و سجدے کی عظمت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, there is mention of reading in the name of the Lord and teaching knowledge by the pen, a statement of humankind becoming rebellious upon attaining wealth and riches, a warning of dragging the wretched one (Abu Jahl) who forbids prayer at the House of Allah by the forelock, and a command to the Prophet (peace and blessings of Allah be upon him) not to pay heed to him, but to prostrate and draw near to Allah.",
          "textUr": "اس سورت میں رب کے نام سے پڑھنے اور قلم کے ذریعے علم سکھانے کا ذکر، انسان کے مال و دولت پا کر سرکش ہو جانے کا بیان، بیت اللہ میں نماز سے روکنے والے بدبخت (ابو جہل) کو پیشانی کے بالوں سے گھسیٹنے کی وعید اور نبی ﷺ کو اس کی پروا نہ کر کے سجدہ کرنے اور اللہ کا قرب حاصل کرنے کا حکم ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It contains the historical and geographical background of the Cave of Hira (Jabal al-Noor) and Al-Masjid al-Haram (Makkah Mukarramah).",
          "textUr": "اس میں غارِ حرا (جبلِ نور) اور مسجد الحرام (مکہ مکرمہ) کا تاریخی و جغرافیائی پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Aisha (may Allah be pleased with her) narrates the incident of the first revelation that the angel (Jibril, peace be upon him) came to the Prophet (peace and blessings of Allah be upon him) in the Cave of Hira and said: \"Read.\" He (peace and blessings of Allah be upon him) replied: \"I am not a reader.\" After pressing him three times, the angel said: اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ... (Surah Al-'Alaq: 1 to 5). [Sahih al-Bukhari: 3, 4953 | Sahih Muslim: 160] Also, when Abu Jahl prevented him from praying, the concluding verses (Verses 6 to 19) were revealed. [Sahih Muslim: 2797]",
          "textUr": "حضرت عائشہ رضی اللہ عنہا پہلی وحی کا واقعہ بیان کرتی ہیں کہ غارِ حرا میں فرشتہ (جبرائیلؑ) نبی ﷺ کے پاس آیا اور کہا: \"پڑھیے\"، آپ ﷺ نے فرمایا: \"میں پڑھا ہوا نہیں ہوں\"، تین بار دبانے کے بعد فرشتے نے کہا: **اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ...** (سورۃ العلق: 1 تا 5)۔ [صحیح بخاری: 3، 4953 | صحیح مسلم: 160] نیز ابو جہل کے نماز سے روکنے پر آخری آیات (آیت 6 تا 19) نازل ہوئیں۔ [صحیح مسلم: 2797]"
        }
      ]
    },
    "097": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Qadr, Urdu: Honor and Majesty / Night of Decree and Greatness (Qadr o manzilat / Taqdeer o azmat wali raat), English: Al-Qadr (The Power / Night of Decree).",
          "textUr": "عربی: القدر، اردو: قدر و منزلت (تقدیر و عظمت والی رات)، انگریزی: Al-Qadr (The Power / Night of Decree)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, there is mention of the revelation of the Noble Qur'an on \"Laylat al-Qadr\" (the Night of Decree and Majesty); for this reason, it was named \"Al-Qadr\".",
          "textUr": "سورت کی پہلی ہی آیت میں قرآن مجید کے \"ليلة القدر\" (قدر و عظمت والی رات) میں نازل ہونے کا ذکر ہے، اسی نسبت سے اس کا نام \"القدر\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ (Indeed, We sent it [the Qur'an] down during the Night of Decree) – Surah Al-Qadr, Verse 1.",
          "textUr": "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ (بے شک ہم نے اس (قرآن) کو شبِ قدر میں نازل فرمایا ہے) – سورۃ القدر، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "5 verses.",
          "textUr": "5 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki (Madani according to some commentators, however Makki according to the majority).",
          "textUr": "مکی (بعض مفسرین کے نزدیک مدنی، تاہم جمہور کے نزدیک مکی ہے)۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early part of the Makki period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to describe the greatness of the revelation of the Noble Qur'an and to give the Ummah of Muhammad (peace and blessings of Allah be upon him) the glad tidings of a blessed night whose worship is better than a thousand months.",
          "textUr": "قرآن مجید کے نزول کی عظمت بیان کرنے اور امتِ محمدیہ ﷺ کو ایک ایسی بابرکت رات عطا کرنے کی خوشخبری دینے کے لیے نازل ہوئی جس کی عبادت ہزار مہینوں سے بہتر ہے۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The virtue of Laylat al-Qadr, the greatness of the revelation of the Qur'an, and the descent of the angels and the Spirit (Ruh al-Amin).",
          "textUr": "لیلۃ القدر کی فضیلت، نزولِ قرآن کی عظمت اور فرشتوں و روح الامین کا اترنا۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, there is mention of the Qur'an being sent down from Al-Lawh al-Mahfuz to the lowest heaven on the Night of Decree, this single night being better than a thousand months (83 years and 4 months), the descent of Hazrat Jibril (peace be upon him) and the angels with every matter of goodness, and complete peace prevailing until the break of dawn.",
          "textUr": "اس سورت میں لوحِ محفوظ سے آسمانِ دنیا پر شبِ قدر میں قرآن کے اتارے جانے، اس ایک رات کے ہزار مہینوں (83 سال اور 4 ماہ) سے بہتر ہونے، اس میں حضرت جبرائیلؑ اور فرشتوں کے ہر امرِ خیر کے ساتھ اترنے اور طلوعِ فجر تک مکمل سلامتی رہنے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific earthly place is mentioned in it; however, the spiritual scene of the descent of angels from the heavens to the earth is described.",
          "textUr": "اس میں کسی مخصوص دنیوی مقام کا ذکر نہیں آیا، البتہ آسمان سے زمین پر فرشتوں کے نزول کا روحانی منظر بیان ہوا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "It is narrated from Hazrat Abu Hurairah (may Allah be pleased with him) that the Messenger of Allah (peace and blessings of Allah be upon him) said: \"Whoever stands (in worship) during Laylat al-Qadr out of faith and hoping for reward, all his previous sins will be forgiven.\" [Sahih al-Bukhari: 35, 1901, 2014 | Sahih Muslim: 760]",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے فرمایا: \"جو شخص لیلۃ القدر میں ایمان کے ساتھ اور ثواب کی نیت سے قیام (عبادت) کرے گا، اس کے پچھلے تمام گناہ معاف کر دیے جائیں گے۔\" [صحیح بخاری: 35، 1901، 2014 | صحیح مسلم: 760]"
        }
      ]
    },
    "098": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Bayyinah, Urdu: Clear Proof (Wazih daleel / Roshan suboot yani Nabi Kareem ﷺ aur Qur'an), English: Al-Bayyinah (The Clear Proof).",
          "textUr": "عربی: البينة، اردو: واضح دلیل (روشن ثبوت یعنی نبی کریم ﷺ اور قرآن)، انگریزی: Al-Bayyinah (The Clear Proof)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, \"Al-Bayyinah\" (the Clear Proof) is mentioned, stating that the People of the Book and the polytheists were not going to desist from their disbelief until the Clear Proof (the Messenger, peace and blessings of Allah be upon him) came to them; for this reason, it was named \"Al-Bayyinah\".",
          "textUr": "سورت کی پہلی ہی آیت میں \"البينة\" (واضح دلیل) کا ذکر ہے کہ اہلِ کتاب اور مشرکین اپنے کفر سے باز آنے والے نہ تھے جب تک ان کے پاس واضح دلیل (رسول ﷺ) نہ آ جاتی، اسی نسبت سے اس کا نام \"البينة\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ (Those who disbelieved among the People of the Book and the polytheists were not to be parted [from misguidance] until there came to them clear evidence) – Surah Al-Bayyinah, Verse 1.",
          "textUr": "لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ (اہلِ کتاب اور مشرکین میں سے کفر کرنے والے باز آنے والے نہ تھے یہاں تک کہ ان کے پاس واضح دلیل آ جاتی) – سورۃ البینہ، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "8 verses.",
          "textUr": "8 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Madani.",
          "textUr": "مدنی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early years after the migration to Madinah.",
          "textUr": "ہجرتِ مدینہ کے ابتدائی سالوں میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Before the commissioning of the Noble Prophet (peace and blessings of Allah be upon him), the Jews and Christians of Madinah used to give glad tidings of his coming, but when he (peace and blessings of Allah be upon him) arrived, they denied him out of envy; this Surah was revealed to expose their divisiveness.",
          "textUr": "مدینہ کے یہود و نصاریٰ نبی کریم ﷺ کی بعثت سے پہلے آپ کے آنے کی بشارتیں دیتے تھے، مگر جب آپ ﷺ تشریف لے آئے تو حسد کی وجہ سے انکار کر بیٹھے، اس پر ان کی تفرقہ بازی کو واضح کرنے کے لیے یہ سورت نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The Prophethood of Muhammad (peace and blessings of Allah be upon him) being the Clear Proof, the fundamental pillars of the pure religion, and the fate of the believer and the disbeliever.",
          "textUr": "رسالتِ محمدی ﷺ کا واضح دلیل ہونا، دینِ خالص کے بنیادی ارکان اور مومن و کافر کا انجام۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, there is mention of the arrival of the Messenger (peace and blessings of Allah be upon him) reciting purified scriptures, the division of the People of the Book, the true essence of religion (sincere monotheism, prayer, and Zakah), the disbelievers among the People of the Book and polytheists being the worst of creatures (Sharr al-Bariyyah), and those of faith and righteous deeds being the best of creatures (Khayr al-Bariyyah) and deserving of the Gardens of Eden.",
          "textUr": "اس سورت میں پاکیزہ صحیفے پڑھ کر سنانے والے رسول ﷺ کی آمد، اہلِ کتاب کے تفرقے، دین کے اصل خلاصے (اخلاصِ توحید، نماز اور زکوٰۃ)، اہلِ کتاب و مشرکین میں سے کافروں کے بدترین مخلوق (شر البریہ) ہونے اور ایمان و عملِ صالح والوں کے بہترین مخلوق (خیر البریہ) اور جنتِ عدن کے مستحق ہونے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It contains the background of the intellectual environment of the People of the Book (Jews and Christians) and the polytheists in Madinah Munawwarah.",
          "textUr": "اس میں مدینہ منورہ کے اہلِ کتاب (یہود و نصاریٰ) اور مشرکین کے فکری ماحول کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "It is narrated from Hazrat Anas bin Malik (may Allah be pleased with him) that the Messenger of Allah (peace and blessings of Allah be upon him) said to Hazrat Ubayy bin Ka'b (may Allah be pleased with him): \"Allah has commanded me to recite لَمْ يَكُنِ الَّذِينَ كَفَرُوا (Surah Al-Bayyinah) to you.\" Hazrat Ubayy asked in astonishment and joy: \"Did Allah mention my name?\" He (peace and blessings of Allah be upon him) said: \"Yes.\" So Hazrat Ubayy bin Ka'b wept (out of overwhelming emotion). [Sahih al-Bukhari: 3809, 4959, 4960 | Sahih Muslim: 799]",
          "textUr": "حضرت انس بن مالک رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے حضرت ابی بن کعب رضی اللہ عنہ سے فرمایا: \"مجھے اللہ نے حکم دیا ہے کہ میں تمہیں **لَمْ يَكُنِ الَّذِينَ كَفَرُوا** (سورۃ البینہ) پڑھ کر سناؤں۔\" حضرت ابیؓ نے حیرت و خوشی سے پوچھا: کیا اللہ نے میرا نام لیا ہے؟ آپ ﷺ نے فرمایا: \"ہاں\"، تو حضرت ابی بن کعبؓ (فرطِ جذبات سے) رونے لگے۔ [صحیح بخاری: 3809، 4959، 4960 | صحیح مسلم: 799]"
        }
      ]
    },
    "099": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Az-Zilzal (also called \"Az-Zalzalah\"), Urdu: Severe Earthquake (Shadeed zalzala / Bhonchaal), English: Az-Zalzalah (The Earthquake).",
          "textUr": "عربی: الزلزال (اسے \"الزلزلة\" بھی کہا جاتا ہے)، اردو: شدید زلزلہ (بھونچال)، انگریزی: Az-Zalzalah (The Earthquake)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, there is mention of the earth shaking with its severe earthquake (Zilzalaha) on the Day of Resurrection; for this reason, it was named \"Az-Zilzal\".",
          "textUr": "سورت کی پہلی ہی آیت میں قیامت کے دن زمین کے شدید زلزلے (زلزالها) سے لرز اٹھنے کا ذکر ہے، اسی نسبت سے اس کا نام \"الزلزال\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا (When the earth is shaken with its [final] earthquake) – Surah Az-Zilzal, Verse 1.",
          "textUr": "إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا (جب زمین اپنے شدید زلزلے سے ہلا دی جائے گی) – سورۃ الزلزال، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "8 verses.",
          "textUr": "8 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Madani (Makki according to some commentators, however Madani according to numerous narrations).",
          "textUr": "مدنی (بعض مفسرین کے نزدیک مکی، تاہم متعدد روایات کے مطابق مدنی ہے)۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early period of the migration to Madinah.",
          "textUr": "ہجرتِ مدینہ کے ابتدائی دور میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to remove people from the misconception that there is no benefit in a small good deed and no accountability for a minor sin.",
          "textUr": "لوگوں کو اس غلط فہمی سے نکالنے کے لیے نازل ہوئی کہ چھوٹی نیکی کا کوئی فائدہ نہیں اور چھوٹے گناہ پر کوئی پکڑ نہیں ہوگی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The earthquakes of the Day of Resurrection, the testimony of the earth, and the complete reckoning of every atom's weight of good and evil.",
          "textUr": "قیامت کے زلزلے، زمین کی گواہی اور ذرہ برابر نیکی و بدی کا پورا پورا حساب۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, there is mention of the severe quaking of the earth and throwing out its inner treasures and the dead, humankind asking in panic what has happened to it, the earth reporting all events that occurred upon it, people coming forth in scattered groups to be shown their deeds, and seeing every atom's weight of good and evil.",
          "textUr": "اس سورت میں زمین کے سخت بھونچال اور اپنے اندر کے خزانے و مردے باہر نکال پھینکنے، انسان کے گھبرا کر پوچھنے کہ اسے کیا ہو گیا، زمین کے اپنے اوپر ہونے والے تمام واقعات بیان کرنے، انسانوں کے مختلف گروہوں میں اعمال دیکھنے کے لیے نکلنے اور ذرہ برابر نیکی و بدی دیکھ لینے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or region is named in it; rather, the scene of the earthquake of the entire globe is depicted.",
          "textUr": "اس میں کسی مخصوص شہر یا علاقے کا نام نہیں لیا گیا، بلکہ پوری کرۂ ارض کے زلزلے کا منظر بیان ہوا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Abu Hurairah (may Allah be pleased with him) narrates that the Messenger of Allah (peace and blessings of Allah be upon him) recited the verse يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا (Surah Az-Zilzal: 4) and asked: \"Do you know what its news is?\" The Companions said: \"Allah and His Messenger know best.\" He (peace and blessings of Allah be upon him) said: \"Its news is that it will testify against every male and female servant regarding what they did upon its back on such-and-such day.\" [Jami' at-Tirmidhi: 2429, 3353 | Musnad Ahmad: 8921 (Sahih)] Also, in Sahih al-Bukhari, he (peace and blessings of Allah be upon him) declared the last two verses of this Surah (Faman ya'mal mithqala dharratin...) to be \"comprehensive and unique verses.\" [Sahih al-Bukhari: 4962 | Sahih Muslim: 987]",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ بیان کرتے ہیں کہ رسول اللہ ﷺ نے آیت **يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا** (سورۃ الزلزال: 4) کی تلاوت فرمائی اور پوچھا: \"کیا تم جانتے ہو زمین کی خبریں کیا ہیں؟\" صحابہ نے کہا اللہ اور اس کے رسول بہتر جانتے ہیں؛ آپ ﷺ نے فرمایا: \"اس کی خبریں یہ ہیں کہ وہ ہر بندے اور بندی کے خلاف گواہی دے گی کہ اس نے اس کی پشت پر فلاں فلاں دن یہ یہ عمل کیا تھا۔\" [سنن ترمذی: 2429، 3353 | مسند احمد: 8921 (صحیح)] نیز صحیح بخاری میں آپ ﷺ نے اس سورت کی آخری دو آیات (فمن يعمل مثقال ذرة...) کو \"جامع اور انوکھی آیات\" قرار دیا۔ [صحیح بخاری: 4962 | صحیح مسلم: 987]"
        }
      ]
    },
    "100": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-'Adiyat, Urdu: Panting runners / War horses (Hanptay huay dorne walay / Jangi ghoray), English: Al-'Adiyat (The Courser).",
          "textUr": "عربی: العاديات، اردو: ہانپتے ہوئے دوڑنے والے (جنگی گھوڑے)، انگریزی: Al-'Adiyat (The Courser)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by the panting, fast-running horses of the Mujahidin (Al-'Adiyat); for this reason, it was named \"Al-'Adiyat\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے ہانپتے ہوئے تیز دوڑنے والے مجاہدین کے گھوڑوں (العاديات) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"العاديات\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَالْعَادِيَاتِ ضَبْحًا (By the racers [horses], panting) – Surah Al-'Adiyat, Verse 1.",
          "textUr": "وَالْعَادِيَاتِ ضَبْحًا (قسم ہے ان (گھوڑوں) کی جو ہانپتے ہوئے دوڑتے ہیں) – سورۃ العاديات، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "11 verses.",
          "textUr": "11 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki (Madani according to some commentators, however Makki according to the majority).",
          "textUr": "مکی (بعض مفسرین کے نزدیک مدنی، تاہم جمہور کے نزدیک مکی ہے)۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early part of the Makki period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to warn against human ingratitude and intense love of wealth and possessions, noting that speechless horses risk their lives at the signal of their master, whereas human beings are ungrateful to their Creator and Master.",
          "textUr": "انسان کی ناشکری اور مال و دولت کی شدید محبت پر تنبیہ کرنے کے لیے نازل ہوئی کہ بے زبان گھوڑے اپنے مالک کے اشارے پر جان کی بازی لگا دیتے ہیں مگر انسان اپنے خالق و مالک کا ناشکرا ہے۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Human ingratitude and greed for wealth, and the warning of graves being overturned and the secrets of breasts being exposed on the Day of Resurrection.",
          "textUr": "انسان کی ناشکری و مال کی حرص اور قیامت کے دن قبروں کے اکھاڑے جانے و سینوں کے راز کھلنے کی تنبیہ۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, swearing by five states of war horses (running while panting, striking sparks with their hooves, raiding at dawn, stirring up dust, and plunging into the midst of the enemy army), it describes humankind's ingratitude, being ensnared in the love of wealth, and the exposure of the secrets of hearts on the Day of Resurrection.",
          "textUr": "اس سورت میں جنگی گھوڑوں کی پانچ کیفیات (ہانپتے دوڑنا، ٹاپوں سے چنگاریاں اڑانا، صبح کے وقت چھاپہ مارنا، گرد و غبار اڑانا اور دشمن کے لشکر کے بیچ میں گھس جانا) کی قسم کھا کر انسان کے ناشکرے ہونے، مال کی محبت میں گرفتار ہونے اور قیامت کے دن دلوں کے بھید ظاہر ہونے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or place is mentioned in it.",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا ذکر نہیں آیا۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Abdullah bin Abbas (may Allah be pleased with them both) narrates that the Noble Prophet (peace and blessings of Allah be upon him) dispatched an expedition (Sariyyah) whose news did not arrive for a month, causing him (peace and blessings of Allah be upon him) concern. Meanwhile, in the context of their horses returning victorious at dawn—or to give the example of the loyalty of war horses—وَالْعَادِيَاتِ ضَبْحًا (Surah Al-'Adiyat) was revealed, in which Allah stated that horses are loyal to their master, whereas humankind is exceedingly ungrateful to their Lord. [Tafsir al-Tabari | Al-Mustadrak al-Hakim: 3917]",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما بیان کرتے ہیں کہ نبی کریم ﷺ نے ایک لشکر (سریہ) روانہ فرمایا تھا جس کی خبر ایک ماہ تک نہ پہنچی تو آپ ﷺ کو فکر لاحق ہوئی، اسی دوران صبح کے وقت ان کے گھوڑوں کی فتحیابی کے ساتھ واپسی کے پس منظر میں یا جنگی گھوڑوں کی وفاداری کی مثال دینے کے لیے **وَالْعَادِيَاتِ ضَبْحًا** (سورۃ العاديات) نازل ہوئی، جس میں اللہ نے فرمایا کہ گھوڑے اپنے مالک کے وفادار ہیں مگر انسان اپنے رب کا بڑا ناشکرا ہے۔ [تفسیر طبری | مستدرک حاکم: 3917]"
        }
      ]
    },
    "101": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Qari'ah, Urdu: The Striking Calamity (Kharkhara dene wali / Dilon ko dehla dene wali Qiyamat), English: Al-Qari'ah (The Calamity).",
          "textUr": "عربی: القارعة، اردو: کھڑکھڑا دینے والی (دلوں کو دہلا دینے والی قیامت)، انگریزی: Al-Qari'ah (The Calamity)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, the Day of Resurrection is called \"Al-Qari'ah\" (a calamity that strikes and terrifies hearts with severe clattering); for this reason, it was named \"Al-Qari'ah\".",
          "textUr": "سورت کی پہلی ہی آیت میں قیامت کو \"القارعة\" (شدید کھڑکھڑاہٹ سے دلوں کو دہلا دینے والی آفت) کہا گیا ہے، اسی نسبت سے اس کا نام \"القارعة\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "الْقَارِعَةُ ﴿١﴾ مَا الْقَارِعَةُ (The Striking Calamity. What is the Striking Calamity?) – Surah Al-Qari'ah, Verses 1–2.",
          "textUr": "الْقَارِعَةُ ﴿١﴾ مَا الْقَارِعَةُ (کھڑکھڑا دینے والی (قیامت)۔ کیا ہے وہ کھڑکھڑا دینے والی؟) – سورۃ القارعہ، آیت 1-2."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "11 verses.",
          "textUr": "11 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early part of the Makki period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in refutation of the disbelievers of Makkah denying the terror of the Day of Resurrection and the weighing of deeds (Mizan).",
          "textUr": "کفارِ مکہ کی جانب سے قیامت کی ہولناکی اور اعمال کے وزن (میزان) کے انکار کے رد میں نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The upheaval of the Day of Resurrection, the outcome of good deeds being heavy or light on the Scale of Deeds, and the severity of Hell (Hawiyah).",
          "textUr": "قیامت کا زلزلہ، میزانِ عمل میں نیکیوں کے بھاری یا ہلکے ہونے کا انجام اور جہنم (ہاویہ) کی شدت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, there is mention of people becoming like scattered moths and mountains like carded, multicolored wool on the Day of Resurrection, the pleasant life ('Ishah Radiyah) of those whose scales of good deeds are heavy, and those whose scales are light falling into the deep abyss (Hawiyah, i.e., a blazing fire).",
          "textUr": "اس سورت میں قیامت کے دن انسانوں کے بکھرے ہوئے پروانوں اور پہاڑوں کے دھنکی ہوئی رنگ برنگی اون کی طرح ہو جانے، نیکیوں کے پلڑے بھاری ہونے والوں کی خوشگوار زندگی (عیشتِ راضیہ) اور پلڑے ہلکے ہونے والوں کے گہری کھائی (ہاویہ یعنی دہکتی آگ) میں گرنے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or place is mentioned in it.",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا ذکر نہیں آیا۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "It is narrated from Hazrat Abu Hurairah (may Allah be pleased with him) that the Messenger of Allah (peace and blessings of Allah be upon him), explaining the importance of the weight of good deeds on the Scale (mentioned in Surah Al-Qari'ah, Verses 6 to 9), said: \"There are two phrases that are light on the tongue, heavy on the Scale, and very beloved to the Most Merciful: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.\" [Sahih al-Bukhari: 6406, 6682 | Sahih Muslim: 2694]",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے میزانِ عمل میں نیکیوں کے وزن (جس کا ذکر سورۃ القارعہ آیت 6 تا 9 میں ہے) کی اہمیت بیان کرتے ہوئے فرمایا: \"دو کلمے ایسے ہیں جو زبان پر ہلکے ہیں، میزان میں بہت بھاری ہیں اور رحمٰن کو نہایت محبوب ہیں: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ۔\" [صحیح بخاری: 6406، 6682 | صحیح مسلم: 2694]"
        }
      ]
    },
    "102": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: At-Takathur, Urdu: Desire to amass more wealth and children than one another (Aik doosray se barh kar maal o awlad jama karne ki khwahish), English: At-Takathur (The Rivalry in World Increase).",
          "textUr": "عربی: التكاثر، اردو: ایک دوسرے سے بڑھ کر مال و اولاد جمع کرنے کی خواہش، انگریزی: At-Takathur (The Rivalry in World Increase)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, there is mention of people becoming heedless in mutual rivalry for the abundance of worldly wealth and possessions (At-Takathur); for this reason, it was named \"At-Takathur\".",
          "textUr": "سورت کی پہلی ہی آیت میں انسانوں کے باہمی مقابلے میں دنیاوی مال و اسباب کی کثرت (التكاثر) میں غافل ہو جانے کا ذکر ہے، اسی نسبت سے اس کا نام \"التكاثر\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "أَلْهَاكُمُ التَّكَاثُرُ (Competition in [worldly] increase has diverted you) – Surah At-Takathur, Verse 1.",
          "textUr": "أَلْهَاكُمُ التَّكَاثُرُ (تمہیں ایک دوسرے سے بڑھ کر مال و اولاد جمع کرنے کی ہوس نے غافل کر دیا) – سورۃ التکاثر، آیت 1."
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "8 verses.",
          "textUr": "8 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in the early part of the Makki period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in refutation of the mutual boasting and pride of two clans of Quraysh (Banu Abd Manaf and Banu Sahm), to the extent that they would go to the graveyards and count the number of their deceased elders to claim superiority over one another.",
          "textUr": "قریش کے دو خاندانوں (بنی عبد مناف اور بنی سہم) کے باہمی فخر و غرور اور یہاں تک کہ قبرستانوں میں جا کر اپنے مرے ہوئے بزرگوں کی تعداد گن کر ایک دوسرے پر برتری جتانے کے رد میں نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Condemnation of worldliness and greed for abundant wealth, the unfolding of reality after death, and the announcement of accountability for blessings.",
          "textUr": "دنیا پرستی اور کثرتِ مال کی ہوس کی مذمت، موت کے بعد حقیقت کھلنے اور نعمتوں کے حساب کا اعلان۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, there is mention of being preoccupied with the abundance of wealth and children until reaching the grave, soon coming to know the reality after death, seeing Hell with one's own eyes, and being questioned on the Day of Resurrection about every blessing bestowed by Allah.",
          "textUr": "اس سورت میں مال و اولاد کی کثرت میں مشغول ہو کر قبر تک جا پہنچنے، مرنے کے بعد عنقریب حقیقت جان لینے، جہنم کو اپنی آنکھوں سے دیکھ لینے اور قیامت کے دن اللہ کی عطا کردہ ہر نعمت کے بارے میں باز پرس ہونے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It contains the social background of tribal boasting in Makkah Mukarramah and the graveyards (Al-Maqabir, Verse 2).",
          "textUr": "اس میں مکہ مکرمہ کے قبائلی تفاخر اور قبرستانوں (المقابر، آیت 2) کا معاشرتی پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Hazrat Abdullah bin al-Shikhkhir (may Allah be pleased with him) narrates: I came to the Noble Prophet (peace and blessings of Allah be upon him) while he was reciting أَلْهَاكُمُ التَّكَاثُرُ (Surah At-Takathur), and he said: \"The son of Adam says: 'My wealth, my wealth!' Whereas, O son of Adam, your wealth is only that which you ate and consumed, or wore and wore out, or gave in charity and sent ahead.\" [Sahih Muslim: 2958 | Jami' at-Tirmidhi: 2342, 3354]",
          "textUr": "حضرت عبداللہ بن شخیر رضی اللہ عنہ بیان کرتے ہیں کہ میں نبی کریم ﷺ کی خدمت میں حاضر ہوا تو آپ ﷺ **أَلْهَاكُمُ التَّكَاثُرُ** (سورۃ التکاثر) کی تلاوت فرما رہے تھے، اور فرمایا: \"ابنِ آدم کہتا ہے میرا مال، میرا مال! حالانکہ اے ابنِ آدم تیرا مال تو صرف وہی ہے جو تو نے کھا کر ختم کر دیا، یا پہن کر پرانا کر دیا، یا صدقہ کر کے آگے بھیج دیا۔\" [صحیح مسلم: 2958 | سنن ترمذی: 2342، 3354]"
        }
      ]
    },
    "103": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-'Asr, Urdu: Time (or the afternoon/declining day), English: Al-'Asr (The Declining Day / Time).",
          "textUr": "عربی: العصر، اردو: زمانہ (یا عصر کا وقت)، انگریزی: Al-'Asr (The Declining Day / Time)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty swears by passing time (Al-'Asr); in reference to this, it was named \"Al-'Asr\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے گزرتے ہوئے زمانے (العصر) کی قسم کھائی ہے، اسی نسبت سے اس کا نام \"العصر\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَالْعَصْرِ ﴿١﴾ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ (By time! Indeed, mankind is in loss) — Surah Al-'Asr, verses 1–2.",
          "textUr": "وَالْعَصْرِ ﴿١﴾ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ (قسم ہے زمانے کی! بے شک انسان یقیناً بڑے خسارے میں ہے) — سورۃ العصر، آیت 1-2۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "3 verses.",
          "textUr": "3 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed during the early part of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to state the clear and comprehensive law of humanity's true success and failure: in the swift passage of time, every human being is in loss except the believers who possess four qualities.",
          "textUr": "انسانیت کی حقیقی کامیابی اور ناکامی کا دو ٹوک اور جامع قانون بیان کرنے کے لیے نازل ہوئی کہ وقت کی تیز رفتاری میں ہر انسان گھاٹے میں ہے سوائے چار صفات کے حامل مومنوں کے۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The four fundamental conditions for saving humanity from loss: faith (Iman), righteous deeds (Amal-e-Salih), mutual advising to truth (Tawasi bil-Haqq), and mutual advising to patience (Tawasi bis-Sabr).",
          "textUr": "انسان کے خسارے سے بچنے کی چار بنیادی شرائط: ایمان، عملِ صالح، تواصی بالحق اور تواصی بالصبر۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this brief yet remarkably comprehensive Surah, Allah swears by time to declare that all mankind is in loss, and exempts from this ruin only those who believe, do righteous deeds, advise one another to truth, and enjoin patience upon one another.",
          "textUr": "اس مختصر مگر نہایت جامع سورت میں زمانے کی قسم کھا کر تمام انسانوں کے خسارے میں ہونے کا اعلان ہے، اور اس نقصان سے صرف ان لوگوں کو مستثنیٰ قرار دیا گیا ہے جو ایمان لائیں، نیک اعمال کریں، ایک دوسرے کو حق کی نصیحت کریں اور صبر کی تلقین کریں۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or region is named in this Surah.",
          "textUr": "اس میں کسی مخصوص شہر یا علاقے کا نام نہیں لیا گیا۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Abu Madinah ad-Darimi (may Allah be pleased with him), a Companion of the Messenger, narrated that whenever two men from among the Companions of the Messenger of Allah ﷺ met, they would not part until one of them recited **وَالْعَصْرِ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ** (Surah Al-'Asr) to the other and then offered Salam. [Al-Mu'jam al-Awsat by al-Tabarani: 5124 | Shu'ab al-Iman by al-Bayhaqi: 8635 | Al-Silsilah al-Sahihah by al-Albani: 2648]",
          "textUr": "حضرت ابو مدینہ دارمی رضی اللہ عنہ (جو صحابی رسول ہیں) بیان کرتے ہیں کہ رسول اللہ ﷺ کے اصحاب میں سے جب دو آدمی آپس میں ملتے تو اس وقت تک جدا نہ ہوتے جب تک ان میں سے ایک دوسرے کو **وَالْعَصْرِ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ** (سورۃ العصر) پڑھ کر نہ سنا دیتا اور پھر سلام نہ کر لیتا۔ [المعجم الأوسط للطبراني: 5124 | شعب الایمان للبیہقی: 8635 | السلسلة الصحيحة للألباني: 2648]"
        }
      ]
    },
    "104": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Humazah, Urdu: Slanderer and fault-finder, English: Al-Humazah (The Traducer).",
          "textUr": "عربی: الهمزه، اردو: طعنہ زنی اور عیب جوئی کرنے والا، انگریزی: Al-Humazah (The Traducer)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, destruction is declared for the one who taunts people to their faces (Humazah) and backbites and finds fault behind their backs (Lumazah); in reference to this, it was named \"Al-Humazah\".",
          "textUr": "سورت کی پہلی ہی آیت میں لوگوں کے منہ پر طعنے دینے والے (ہمزہ) اور پیٹھ پیچھے غیبت و عیب جوئی کرنے والے (لمزہ) کے لیے تباہی کا اعلان ہے، اسی نسبت سے اس کا نام \"الہمزہ\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ (Woe to every scorner and mocker) — Surah Al-Humazah, verse 1.",
          "textUr": "وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ (تباہی ہے ہر طعنہ دینے والے، عیب جوئی کرنے والے کے لیے) — سورۃ الہمزہ، آیت 1۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "9 verses.",
          "textUr": "9 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed during the early part of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed in response to certain wealthy leaders of Quraysh (such as Umayyah ibn Khalaf, Akhnas ibn Shariq, and others) who mocked and found fault with the Prophet ﷺ and poor Muslims, and who assumed on account of their wealth that they would live forever.",
          "textUr": "قریش کے بعض مالدار سرداروں (امیہ بن خلف، اخنس بن شریق وغیرہ) کی جانب سے نبی کریم ﷺ اور غریب مسلمانوں کا مذاق اڑانے، عیب جوئی کرنے اور دولت کے بل بوتے پر خود کو ہمیشہ زندہ رہنے والا سمجھنے کے رد میں نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Condemnation of backbiting, taunting, and greed for wealth, and a description of the crushing Fire of Hell (Al-Hutamah).",
          "textUr": "غیبت، طعنہ زنی اور مال کی حرص کی مذمت اور جہنم کی چورا چورا کر دینے والی آگ (حطمہ) کا بیان۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah announces destruction for every taunter, fault-finder, and hoarder who counts his wealth; refutes his false notion that his wealth will make him immortal; and describes how he will be cast into \"Al-Hutamah\" (Allah's kindled Fire that reaches the hearts) and bound to extended columns.",
          "textUr": "اس سورت میں ہر طعنہ زن و عیب جو اور مال گن گن کر جمع کرنے والے کی تباہی، اس کے اس باطل گمان کا رد کہ دولت اسے ہمیشہ زندہ رکھے گی، اور اسے \"حطمہ\" (اللہ کی بھڑکائی ہوئی آگ جو دلوں تک جا پہنچتی ہے) میں پھینکے جانے اور لمبے ستونوں میں جکڑے جانے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or place is mentioned in this Surah.",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا تذکرہ موجود نہیں ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Abu Hurayrah (may Allah be pleased with him) narrated that the Messenger of Allah ﷺ (explaining the prohibition of backbiting and fault-finding, against which a warning is given in Surah Al-Humazah, verse 1) said: \"Do you know what backbiting is? It is mentioning your brother in a way that he dislikes. If what you say is true of him, you have backbitten him; and if it is not true of him, you have slandered him.\" [Sahih Muslim: 2589]",
          "textUr": "حضرت ابو ہریرہ رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے (غیبت و عیب جوئی کی حرمت بیان کرتے ہوئے، جس پر سورۃ الہمزہ آیت 1 میں وعید آئی ہے) فرمایا: \"کیا تم جانتے ہو غیبت کیا ہے؟ اپنے بھائی کا اس طرح ذکر کرنا جسے وہ ناپسند کرے؛ اگر وہ بات اس میں موجود ہو تو تم نے اس کی غیبت کی اور اگر نہ ہو تو تم نے اس پر بہتان باندھا۔\" [صحیح مسلم: 2589]"
        }
      ]
    },
    "105": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Fil, Urdu: The Elephant (the army of the Companions of the Elephant), English: Al-Fil (The Elephant).",
          "textUr": "عربی: الفيل، اردو: ہاتھی (اصحابِ فیل کا لشکر)، انگریزی: Al-Fil (The Elephant)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, the destruction of Abrahah, the ruler of Yemen, and his elephant-led army (Ashab al-Fil) who came to demolish the House of Allah is recounted; in reference to this, it was named \"Al-Fil\".",
          "textUr": "سورت کی پہلی ہی آیت میں بیت اللہ کو ڈھانے کے لیے آنے والے یمن کے حکمران ابرہہ اور اس کے ہاتھیوں والے لشکر (اصحابِ الفیل) کی تباہی کا واقعہ بیان ہوا ہے، اسی نسبت سے اس کا نام \"الفیل\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ (Have you not seen how your Lord dealt with the Companions of the Elephant?) — Surah Al-Fil, verse 1.",
          "textUr": "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ (کیا آپ نے نہیں دیکھا کہ آپ کے رب نے ہاتھی والوں کے ساتھ کیسا معاملہ فرمایا؟) — سورۃ الفیل، آیت 1۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "5 verses.",
          "textUr": "5 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed during the early part of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to remind the Quraysh of Makkah of the famous historical event that occurred just a few weeks before the blessed birth of the Prophet ﷺ (in 570 CE), showing how Allah protected the Ka'bah from Abrahah's mighty army through flocks of Ababil birds.",
          "textUr": "قریش مکہ کو وہ مشہور تاریخی واقعہ یاد دلانے کے لیے نازل ہوئی جو نبی کریم ﷺ کی ولادتِ باسعادت سے محض چند ہفتے پہلے (570 عیسوی میں) پیش آیا تھا، کہ کس طرح اللہ نے ابابیل پرندوں کے ذریعے ابرہہ کے عظیم لشکر سے کعبے کی حفاظت فرمائی تھی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Divine protection of the House of Allah and the exemplary destruction of those who plot against Allah's sanctuary.",
          "textUr": "بیت اللہ کی الٰہی حفاظت اور اللہ کے گھر کے خلاف سازش کرنے والوں کی عبرتناک تباہی۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah recounts how the plot of the Companions of the Elephant to destroy the Ka'bah was foiled by sending flocks of birds (Ababil) against them that pelted them with stones of baked clay, leaving the entire army crushed like devoured straw.",
          "textUr": "اس سورت میں اصحابِ فیل کی کعبہ گرانے کی تدبیر کو ناکام بنانے، ان پر جھنڈ کے جھنڈ پرندے (ابابیل) بھیجنے جنہوں نے ان پر پکی ہوئی مٹی کی کنکریاں برسائیں، اور پورے لشکر کو کھائے ہوئے بھوسے کی طرح پامال کر دینے کا بیان ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It carries the historical and geographical backdrop of Makkah al-Mukarramah (Wadi Muhassar, between Muzdalifah and Mina, where the elephant knelt down and the army was destroyed).",
          "textUr": "اس میں مکہ مکرمہ (محسر کی وادی، مزدلفہ اور منیٰ کے درمیان جہاں ہاتھی بیٹھ گیا تھا اور لشکر تباہ ہوا) کا تاریخی و جغرافیائی پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Al-Miswar ibn Makhramah and Marwan (may Allah be pleased with them) narrated in the lengthy Hadith of the Treaty of Hudaybiyyah that when the Messenger of Allah ﷺ neared Makkah, his she-camel (Qaswa) knelt down and refused to go further. The people said, \"Qaswa has become stubborn,\" whereupon he ﷺ said: \"Qaswa has not become stubborn, nor is that her habit; rather, she has been held back by the One Who held back the Elephant (Ashab al-Fil, mentioned in Surah Al-Fil) from entering Makkah.\" [Sahih al-Bukhari: 2731, 2732]",
          "textUr": "حضرت مسور بن مخرمہ اور مروان رضی اللہ عنہما صلح حدیبیہ کی طویل حدیث میں بیان کرتے ہیں کہ جب رسول اللہ ﷺ مکہ کے قریب پہنچے تو آپ ﷺ کی اونٹنی (قصواء) بیٹھ گئی اور آگے نہ بڑھی؛ لوگوں نے کہا قصواء اڑ گئی ہے، تو آپ ﷺ نے فرمایا: \"قصواء نہ اڑی ہے اور نہ یہ اس کی عادت ہے، بلکہ اسے اس ذات نے روک لیا ہے جس نے ہاتھی (اصحاب الفیل، جن کا ذکر سورۃ الفیل میں ہے) کو مکہ میں داخل ہونے سے روک دیا تھا۔\" [صحیح بخاری: 2731, 2732]"
        }
      ]
    },
    "106": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Quraysh, Urdu: Quraysh (the noble tribe of Makkah al-Mukarramah), English: Quraysh.",
          "textUr": "عربی: قریش، اردو: قریش (مکہ مکرمہ کا معزز قبیلہ)، انگریزی: Quraysh."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, the name of the tribe of the people of Makkah, \"Quraysh,\" is explicitly mentioned alongside Allah's special favors upon them; in reference to this, it was named \"Quraysh\".",
          "textUr": "سورت کی پہلی ہی آیت میں اہلِ مکہ کے قبیلے \"قریش\" کا نام صراحت کے ساتھ آیا ہے اور ان پر اللہ کے خصوصی احسانات کا ذکر ہے، اسی نسبت سے اس کا نام \"قریش\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "لِإِيلَافِ قُرَيْشٍ (For the accustomed security [and familiarity] of the Quraysh) — Surah Quraysh, verse 1.",
          "textUr": "لِإِيلَافِ قُرَيْشٍ (قریش کو مانوس کرنے (اور امن و الفت دینے) کی وجہ سے) — سورۃ قریش، آیت 1۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "4 verses.",
          "textUr": "4 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed during the early part of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "After the destruction of the Companions of the Elephant, the prestige and reverence of Quraysh were established throughout Arabia, enabling their trade caravans to travel safely without fear. This Surah was revealed to call them, in gratitude for this favor, to abandon idolatry and worship only the Lord of the Ka'bah.",
          "textUr": "اصحابِ فیل کی تباہی کے بعد پورے عرب میں قریش کی عظمت و احترام قائم ہو گیا تھا جس کی بدولت ان کے تجارتی قافلے بے خوف و خطر سفر کرتے تھے، اس احسان کے بدلے انہیں بت پرستی چھوڑ کر صرف ربِ کعبہ کی عبادت کرنے کی دعوت دینے کے لیے یہ سورت نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Allah's two great favors upon Quraysh (sustenance in hunger and security from fear) and the command to worship only the Lord of the Ka'bah.",
          "textUr": "قریش پر اللہ کے دو عظیم احسانات (بھوک میں رزق اور خوف میں امن) اور صرف ربِ کعبہ کی عبادت کا حکم۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "Mentioning the safety and security of Quraysh's winter (Yemen) and summer (Syria/Sham) trade journeys, this Surah commands them to worship the Lord of this House (the Ka'bah), Who fed them against hunger and made them safe from fear.",
          "textUr": "اس سورت میں قریش کے سردیوں (یمن) اور گرمیوں (شام) کے تجارتی سفروں کے امن و امان کا ذکر کرتے ہوئے انہیں حکم دیا گیا کہ وہ اس گھر (کعبہ) کے رب کی عبادت کریں جس نے انہیں بھوک میں کھلایا اور خوف سے امن بخشا۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It contains geographical references to Makkah al-Mukarramah (Baytullah), Yemen (the winter trade route), and Sham/Syria (the summer trade route).",
          "textUr": "اس میں مکہ مکرمہ (بیت اللہ)، یمن (سردیوں کا تجارتی راستہ) اور ملکِ شام (گرمیوں کا تجارتی راستہ) کا جغرافیائی حوالہ موجود ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Umm Hani bint Abi Talib (may Allah be pleased with her) narrated that the Messenger of Allah ﷺ (mentioning the virtues of Quraysh) said: \"Allah Almighty has favored Quraysh with seven distinctions... (one of which is that) Allah revealed an entire Surah of the Qur'an about them in which He mentioned no one other than them: **لِإِيلَافِ قُرَيْشٍ** (Surah Quraysh).\" [Al-Mu'jam al-Kabir by al-Tabarani: 24/415 | Al-Mustadrak by al-Hakim: 4786 | Al-Silsilah al-Sahihah by al-Albani: 1945]",
          "textUr": "حضرت ام ہانی بنت ابی طالب رضی اللہ عنہا سے روایت ہے کہ رسول اللہ ﷺ نے (قریش کے فضائل بیان کرتے ہوئے) فرمایا: \"اللہ تعالیٰ نے قریش کو سات خصوصیات سے نوازا ہے... (جن میں سے ایک یہ ہے کہ) اللہ نے ان کے بارے میں قرآن کی ایک پوری سورت نازل فرمائی جس میں ان کے سوا کسی اور کا ذکر نہیں کیا: **لِإِيلَافِ قُرَيْشٍ** (سورۃ قریش)۔\" [المعجم الکبیر للطبرانی: 24/415 | مستدرک حاکم: 4786 | السلسلة الصحيحة للألباني: 1945]"
        }
      ]
    },
    "107": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Ma'un, Urdu: Small everyday necessities (minor daily assistance), English: Al-Ma'un (The Small Kindnesses).",
          "textUr": "عربی: الماعون، اردو: معمولی برتنے کی چیز (روزمرہ کی چھوٹی مدد)، انگریزی: Al-Ma'un (The Small Kindnesses)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the last verse of the Surah, miserly and hypocritical people who withhold even small everyday necessities (Al-Ma'un, such as utensils, salt, water, etc.) when asked are condemned; in reference to this, it was named \"Al-Ma'un\".",
          "textUr": "سورت کی آخری آیت میں معمولی برتنے کی چیزیں (الماعون، جیسے برتن، نمک، پانی وغیرہ) تک مانگنے پر نہ دینے والے بخیل اور ریاکار لوگوں کی مذمت کی گئی ہے، اسی نسبت سے اس کا نام \"الماعون\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "وَيَمْنَعُونَ الْمَاعُونَ (And withhold simple assistance / small kindnesses) — Surah Al-Ma'un, verse 7.",
          "textUr": "وَيَمْنَعُونَ الْمَاعُونَ (اور معمولی برتنے کی چیز بھی روک رکھتے ہیں (نہیں دیتے)) — سورۃ الماعون، آیت 7۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "7 verses.",
          "textUr": "7 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki (according to some exegetes, the opening verses are Makki and the concluding verses are Madani).",
          "textUr": "مکی (بعض مفسرین کے نزدیک ابتدائی آیات مکی اور آخری آیات مدنی ہیں)۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed during the early part of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to expose the misdeeds of those deniers of the Hereafter and hypocrites who repulsed orphans, did not feed the needy, and prayed only to be seen by others.",
          "textUr": "ان منکرینِ آخرت اور ریاکاروں کی بداعمالیوں کو بے نقاب کرنے کے لیے نازل ہوئی جو یتیموں کو دھکے دیتے، مسکینوں کو کھانا نہ کھلاتے اور دکھاوے کی نماز پڑھتے تھے۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The moral consequences of denying the Hereafter, the rights of the orphan and the needy, and condemnation of ostentation (Riya).",
          "textUr": "آخرت کے انکار کے اخلاقی اثرات، یتیم و مسکین کے حقوق اور ریاکاری کی مذمت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah describes the traits of one who denies the Day of Judgment: he pushes away the orphan and does not encourage feeding the poor. It also declares woe for heedless worshippers who are neglectful of their prayers, who make a show of them, and who refuse even small kindnesses to others.",
          "textUr": "اس سورت میں جزا و سزا کے دن کو جھٹلانے والے شخص کی علامات بیان کی گئی ہیں کہ وہ یتیم کو دھکے دیتا ہے اور مسکین کو کھلانے کی ترغیب نہیں دیتا؛ نیز ان بے خبر نمازیوں کے لیے تباہی کا اعلان ہے جو نماز سے غافل رہتے ہیں، دکھاوا کرتے ہیں اور معمولی برتنے کی چیز بھی دوسروں کو نہیں دیتے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or place is mentioned in this Surah.",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا ذکر نہیں آیا۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Sa'd ibn Abi Waqqas (may Allah be pleased with him) narrated: I asked the Messenger of Allah ﷺ about the verse **الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ** (Surah Al-Ma'un: 5), and he ﷺ replied: \"It refers to those who delay their prayer beyond its appointed time.\" [Musnad Abi Ya'la: 716 | Tafsir Ibn Kathir (authentic both as Mawquf and Marfu')]",
          "textUr": "حضرت سعد بن ابی وقاص رضی اللہ عنہ بیان کرتے ہیں کہ میں نے رسول اللہ ﷺ سے آیت **الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ** (سورۃ الماعون: 5) کے بارے میں پوچھا تو آپ ﷺ نے فرمایا: \"اس سے مراد وہ لوگ ہیں جو نماز کو اس کے مقررہ وقت سے مؤخر (تاخیر) کرتے ہیں۔\" [مسند ابی یعلیٰ: 716 | تفسیر ابن کثیر (موقوفاً و مرفوعاً صحیح)]"
        }
      ]
    },
    "108": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Kawthar, Urdu: Abundant good (and the Pond of Kawthar in Paradise), English: Al-Kawthar (The Abundance).",
          "textUr": "عربی: الکوثر، اردو: خیرِ کثیر (اور جنت میں حوضِ کوثر)، انگریزی: Al-Kawthar (The Abundance)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, Allah Almighty gives the Prophet ﷺ the glad tidings of granting him \"Al-Kawthar\" (abundant goodness and the Pond of Kawthar in Paradise); in reference to this, it was named \"Al-Kawthar\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ تعالیٰ نے نبی کریم ﷺ کو \"الکوثر\" (بے شمار بھلائیاں اور جنت کا حوضِ کوثر) عطا فرمانے کی خوشخبری دی ہے، اسی نسبت سے اس کا نام \"الکوثر\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ (Indeed, We have granted you Al-Kawthar [abundant good and the Pond of Kawthar]) — Surah Al-Kawthar, verse 1.",
          "textUr": "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ (بے شک ہم نے آپ کو کوثر (خیرِ کثیر اور حوضِ کوثر) عطا فرما دیا ہے) — سورۃ الکوثر، آیت 1۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "3 verses (this is the shortest Surah in the Noble Qur'an).",
          "textUr": "3 آیات (یہ قرآن مجید کی سب سے مختصر سورت ہے)۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki (Madani according to some narrations, though the majority of scholars hold it to be Makki).",
          "textUr": "مکی (بعض روایات کے مطابق مدنی، تاہم جمہور محققین کے نزدیک مکی ہے)۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed during the middle part of the Makkan period (upon the passing of the Prophet's ﷺ sons).",
          "textUr": "مکی دور کے درمیانی حصے میں (نبی کریم ﷺ کے صاحبزادوں کی وفات کے موقع پر) نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "When the Prophet's ﷺ son (Qasim or 'Abdullah) passed away, the Quraysh leader Al-'As ibn Wa'il rejoiced and taunted him ﷺ as being \"Abtar\" (cut off, without male progeny); in response, Allah Almighty revealed this Surah.",
          "textUr": "جب نبی کریم ﷺ کے صاحبزادے (حضرت قاسم یا عبداللہ) کا انتقال ہوا تو قریش کے سردار عاص بن وائل نے خوشی مناتے ہوئے آپ ﷺ کو \"ابتر\" (بے اولاد اور کٹی ہوئی نسل والا) ہونے کا طعنہ دیا، جس کے جواب میں اللہ تعالیٰ نے یہ سورت نازل فرمائی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Bestowal of abundant good and the Pond of Kawthar upon the Prophet ﷺ, the command to pray and offer sacrifice, and the utter failure of the enemies of the Messenger ﷺ.",
          "textUr": "نبی کریم ﷺ کو خیرِ کثیر اور حوضِ کوثر کی عطا، نماز و قربانی کا حکم اور دشمنانِ رسول ﷺ کی نامرادی۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this shortest Surah, giving the Prophet ﷺ the glad tidings of abundant good and the Pond of Kawthar, he is commanded in gratitude to pray and offer sacrifice solely for his Lord, and it is declared that it is his enemy who is truly cut off and forgotten (Abtar).",
          "textUr": "اس مختصر ترین سورت میں نبی ﷺ کو خیرِ کثیر اور حوضِ کوثر عطا کرنے کی بشارت دیتے ہوئے شکرانے کے طور پر صرف اپنے رب کے لیے نماز پڑھنے اور قربانی کرنے کا حکم دیا گیا ہے، اور اعلان کیا گیا ہے کہ آپ کا دشمن ہی بے نام و نشان (ابتر) ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific earthly city is named in this Surah, though the river/Pond of Kawthar in Paradise is mentioned.",
          "textUr": "اس میں کسی مخصوص دنیوی شہر کا نام نہیں لیا گیا، البتہ جنت کی نہر حوضِ کوثر کا ذکر موجود ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Anas ibn Malik (may Allah be pleased with him) narrated that one day while the Messenger of Allah ﷺ was sitting among us, a brief slumber came over him. Then he raised his blessed head smiling and said: \"A Surah has just been revealed to me.\" Then he recited **بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ...** and asked: \"Do you know what Al-Kawthar is?\" The Companions said, \"Allah and His Messenger know best.\" He ﷺ said: \"It is a river in Paradise that my Lord has promised me; in it is abundant good, and it has a Pond to which my Ummah will come to drink on the Day of Resurrection; its vessels are as numerous as the stars in the sky.\" [Sahih Muslim: 400 | Sunan Abi Dawud: 784 | Sunan al-Nasa'i: 904]",
          "textUr": "حضرت انس بن مالک رضی اللہ عنہ بیان کرتے ہیں کہ ایک روز رسول اللہ ﷺ ہمارے درمیان تشریف فرما تھے کہ آپ ﷺ پر غنودگی سی طاری ہوئی، پھر آپ ﷺ مسکراتے ہوئے سر مبارک اٹھا کر فرمانے لگے: \"ابھی مجھ پر ایک سورت نازل ہوئی ہے\"، پھر آپ ﷺ نے **بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ...** تلاوت فرمائی اور پوچھا: \"کیا تم جانتے ہو کوثر کیا ہے؟\" صحابہ نے کہا اللہ اور اس کے رسول بہتر جانتے ہیں؛ آپ ﷺ نے فرمایا: \"یہ جنت کی ایک نہر ہے جس کا وعدہ میرے رب نے مجھ سے فرمایا ہے، اس میں خیرِ کثیر ہے اور اس پر ایک حوض ہے جس پر قیامت کے دن میری امت پانی پینے آئے گی، اس کے برتن آسمان کے ستاروں کی تعداد کے برابر ہیں۔\" [صحیح مسلم: 400 | سنن ابی داؤد: 784 | سنن نسائی: 904]"
        }
      ]
    },
    "109": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Kafirun, Urdu: Those who disbelieve (rejecters), English: Al-Kafirun (The Disbelievers).",
          "textUr": "عربی: الکافرون، اردو: کفر کرنے والے (منکرین)، انگریزی: Al-Kafirun (The Disbelievers)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, the disbelievers (Al-Kafirun) are addressed to declare complete dissociation from their polytheistic deities; in reference to this, it was named \"Al-Kafirun\".",
          "textUr": "سورت کی پہلی ہی آیت میں کافروں (الْكَافِرُونَ) کو مخاطب کر کے ان کے شرکیہ معبودوں سے مکمل بیزاری کا اعلان کیا گیا ہے، اسی نسبت سے اس کا نام \"الکافرون\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "قُلْ يَا أَيُّهَا الْكَافِرُونَ (Say: O disbelievers!) — Surah Al-Kafirun, verse 1.",
          "textUr": "قُلْ يَا أَيُّهَا الْكَافِرُونَ (کہہ دیجیے: اے کافرو!) — سورۃ الکافرون، آیت 1۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "6 verses.",
          "textUr": "6 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed during the early part of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "The leaders of Quraysh (Walid ibn al-Mughirah, Al-'As ibn Wa'il, Al-Aswad ibn 'Abd al-Muttalib, and Umayyah ibn Khalaf) proposed a compromise to the Prophet ﷺ that he worship their deities for one year and they worship his Lord for one year. This Surah was revealed to decisively reject that polytheistic compromise.",
          "textUr": "قریش کے سرداروں (ولید بن مغیرہ، عاص بن وائل، اسود بن عبدالمطلب اور امیہ بن خلف) نے نبی کریم ﷺ کو مصالحت کی پیشکش کی کہ ایک سال آپ ہمارے معبودوں کی عبادت کریں اور ایک سال ہم آپ کے معبود کی عبادت کریں، اس شرکیہ سمجھوتے کو دو ٹوک مسترد کرنے کے لیے یہ سورت نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "A complete line of demarcation between Tawhid (monotheism) and Shirk (polytheism), disavowal of idolatry, and unwavering steadfastness in creed.",
          "textUr": "توحید اور شرک کے درمیان مکمل خطِ امتیاز، شرک سے براءت اور عقیدے پر غیر متزلزل استقامت۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "In this Surah, the disbelievers are told in unmistakable terms: I do not worship the false deities that you worship, nor do you worship the One Allah Whom I worship; therefore, for you is your religion (polytheism) and for me is my religion (monotheism and Islam).",
          "textUr": "اس سورت میں کافروں کو دو ٹوک الفاظ میں بتا دیا گیا ہے کہ میں ان جھوٹے معبودوں کی عبادت نہیں کرتا جن کی تم پوجا کرتے ہو، اور نہ تم اس ایک اللہ کی عبادت کرنے والے ہو جس کی میں عبادت کرتا ہوں؛ پس تمہارے لیے تمہارا دین (شرک) ہے اور میرے لیے میرا دین (توحید و اسلام) ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It reflects the backdrop of the dawah dialogue between the polytheists of Makkah al-Mukarramah and the Prophet ﷺ.",
          "textUr": "اس میں مکہ مکرمہ کے مشرکین اور نبی کریم ﷺ کے درمیان دعوتی مکالمے کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Farwah ibn Nawfal al-Ashja'i (may Allah be pleased with him) narrated from his father that he said to the Prophet ﷺ: \"O Messenger of Allah! Teach me something to recite when I go to sleep.\" He ﷺ said: \"Recite **قُلْ يَا أَيُّهَا الْكَافِرُونَ** (Surah Al-Kafirun) and then go to sleep, for it is a declaration of innocence (disavowal) from polytheism.\" [Sunan Abi Dawud: 5055 | Sunan al-Tirmidhi: 3403 (Sahih)] Furthermore, he ﷺ used to recite Surah Al-Kafirun and Surah Al-Ikhlas in the two Sunnah rak'ahs of Fajr and the two Sunnah rak'ahs after Maghrib. [Sahih Muslim: 726]",
          "textUr": "حضرت فروہ بن نوفل اشجعی رضی اللہ عنہ اپنے والد سے روایت کرتے ہیں کہ انہوں نے نبی کریم ﷺ سے عرض کیا: یا رسول اللہ! مجھے کوئی ایسی چیز سکھا دیجیے جو میں سونے کے وقت پڑھوں؛ آپ ﷺ نے فرمایا: \"**قُلْ يَا أَيُّهَا الْكَافِرُونَ** (سورۃ الکافرون) پڑھ کر سویا کرو، کیونکہ یہ شرک سے براءت (بیزاری) ہے۔\" [سنن ابی داؤد: 5055 | سنن ترمذی: 3403 (صحیح)] نیز آپ ﷺ فجر کی دو سنتوں اور مغرب کے بعد کی دو سنتوں میں سورۃ الکافرون اور سورۃ الاخلاص پڑھا کرتے تھے۔ [صحیح مسلم: 726]"
        }
      ]
    },
    "110": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: An-Nasr, Urdu: The help of Allah, English: An-Nasr (The Divine Support).",
          "textUr": "عربی: النصر، اردو: اللہ کی مدد، انگریزی: An-Nasr (The Divine Support)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, the help of Allah (Nasrullah) and the Conquest of Makkah are mentioned; in reference to this, it was named \"An-Nasr\".",
          "textUr": "سورت کی پہلی ہی آیت میں اللہ کی مدد (نصر اللہ) اور فتحِ مکہ کا ذکر ہے، اسی نسبت سے اس کا نام \"النصر\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ (When the help of Allah and the Victory [the Conquest of Makkah] come) — Surah An-Nasr, verse 1.",
          "textUr": "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ (جب اللہ کی مدد اور فتح (فتحِ مکہ) آ جائے) — سورۃ النصر، آیت 1۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "3 verses.",
          "textUr": "3 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Madani.",
          "textUr": "مدنی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in 10 AH (during the Days of Tashriq, at Mina on the occasion of the Farewell Pilgrimage). (It is the last complete Surah of the Noble Qur'an to be revealed.)",
          "textUr": "سنہ 10 ہجری (ایامِ تشریق، حجۃ الوداع کے موقع پر منیٰ میں) نازل ہوئی۔ (یہ قرآن مجید کی سب سے آخر میں نازل ہونے والی مکمل سورت ہے)۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed after the Conquest of Makkah, when tribes across the Arabian Peninsula began entering Islam in multitudes, to give a subtle indication that the Prophet's ﷺ passing was drawing near and to instruct him to glorify Allah, praise Him, and seek forgiveness upon victory and success rather than showing pride.",
          "textUr": "فتحِ مکہ کے بعد جب پورے جزیرۂ عرب کے قبائل جوق در جوق اسلام میں داخل ہونے لگے تو نبی کریم ﷺ کے وصال کے قریب آ جانے کا لطیف اشارہ دینے اور فتح و کامیابی پر تکبر کے بجائے تسبیح، حمد اور استغفار کی تلقین کرنے کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The universal triumph of Islam, people embracing Islam in multitudes, and the command to glorify Allah and seek forgiveness at the time of victory.",
          "textUr": "اسلام کی عالمگیر فتح، لوگوں کا جوق در جوق اسلام قبول کرنا اور فتح کے وقت تسبیح و استغفار کا حکم۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "Depicting the arrival of Allah's help and victory and people entering the religion of Allah in troops, this Surah commands praising and glorifying one's Lord upon this great triumph and seeking His forgiveness, for indeed He is Ever-Accepting of repentance.",
          "textUr": "اس سورت میں اللہ کی مدد اور فتح آ جانے اور لوگوں کے گروہ در گروہ دینِ الٰہی میں داخل ہونے کا منظر بیان کرتے ہوئے حکم دیا گیا کہ اس عظیم کامیابی پر اپنے رب کی حمد کے ساتھ تسبیح کریں اور اس سے بخشش مانگیں، بے شک وہ بڑا توبہ قبول کرنے والا ہے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It carries the backdrop of the Conquest of Makkah (Al-Fath, verse 1) and Mina (where this Surah was revealed during the Farewell Pilgrimage).",
          "textUr": "اس میں فتحِ مکہ (الفتح، آیت 1) اور منیٰ (جہاں حجۃ الوداع کے دوران یہ سورت نازل ہوئی) کا پس منظر ملتا ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "'Abdullah ibn 'Abbas (may Allah be pleased with both of them) narrated that 'Umar (may Allah be pleased with him) used to seat him in gatherings with the Companions who fought at Badr. One day he asked the Companions about **إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ** (Surah An-Nasr), and they said it commands praising Allah and seeking forgiveness at the time of victory. When 'Umar asked me, I said: \"It is the announcement of the appointed time (passing) of the Messenger of Allah ﷺ that Allah gave him.\" 'Umar said: \"I too know nothing of this Surah except what you have said.\" [Sahih al-Bukhari: 4294, 4970] Furthermore, 'A'ishah (may Allah be pleased with her) narrated that after this Surah was revealed, the Prophet ﷺ used to recite frequently in every Ruku and Sujud: SubhanakAllahumma Rabbana wa bihamdika, Allahummaghfir li. [Sahih al-Bukhari: 4968 | Sahih Muslim: 484]",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما بیان کرتے ہیں کہ حضرت عمرؓ مجھے بدری صحابہ کے ساتھ مجلس میں بٹھاتے تھے؛ ایک روز انہوں نے صحابہ سے **إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ** (سورۃ النصر) کے بارے میں پوچھا تو انہوں نے کہا کہ اس میں فتح کے وقت اللہ کی حمد و استغفار کا حکم ہے؛ حضرت عمرؓ نے مجھ سے پوچھا تو میں نے کہا: \"یہ رسول اللہ ﷺ کی اجل (وفات) کی خبر ہے جو اللہ نے آپ کو دی ہے\"، تو حضرت عمرؓ نے فرمایا: \"میں بھی اس سورت سے وہی جانتا ہوں جو تم نے کہا۔\" [صحیح بخاری: 4294, 4970] نیز حضرت عائشہؓ فرماتی ہیں کہ اس سورت کے نازل ہونے کے بعد آپ ﷺ ہر رکوع و سجدے میں کثرت سے سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ اللَّهُمَّ اغْفِرْ لِي پڑھا کرتے تھے۔ [صحیح بخاری: 4968 | صحیح مسلم: 484]"
        }
      ]
    },
    "111": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Masad (also known as \"Al-Lahab\"), Urdu: Tightly twisted rope, English: Al-Masad (The Palm Fiber).",
          "textUr": "عربی: المسد (اسے \"اللھب\" بھی کہا جاتا ہے)، اردو: بٹی ہوئی مضبوط رسی، انگریزی: Al-Masad (The Palm Fiber)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the last verse of the Surah, it is mentioned that around the neck of Abu Lahab's wife (Umm Jamil), who tormented the Prophet ﷺ, there will be a twisted rope of Hellfire (Hablun min masad); in reference to this, it was named \"Al-Masad\".",
          "textUr": "سورت کی آخری آیت میں نبی کریم ﷺ کو اذیتیں دینے والی ابو لہب کی بیوی (ام جمیل) کے گلے میں جہنم کی بٹی ہوئی رسی (حبل من مسد) ہونے کا ذکر ہے، اسی نسبت سے اس کا نام \"المسد\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ (Around her neck is a rope of twisted palm fiber) — Surah Al-Masad, verse 5.",
          "textUr": "فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ (اس کی گردن میں مونجھ کی بٹی ہوئی رسی ہوگی) — سورۃ المسد، آیت 5۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "5 verses.",
          "textUr": "5 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed in Makkah al-Mukarramah during the early period of Prophethood (when the Prophet stood on Mount Safa to publicly invite Quraysh).",
          "textUr": "نبوت کے ابتدائی دور میں (جب کوہِ صفا پر کھڑے ہو کر قریش کو اعلانیہ دعوت دی گئی) مکہ مکرمہ میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "When the Prophet ﷺ climbed Mount Safa and warned Quraysh of Allah's punishment, his uncle Abu Lahab insolently said: \"May you perish! Is this why you gathered us?\" In response, this declaration of ruin for Abu Lahab and his wife was revealed.",
          "textUr": "جب نبی کریم ﷺ نے کوہِ صفا پر چڑھ کر قریش کو اللہ کے عذاب سے ڈرایا تو آپ کے چچا ابو لہب نے گستاخانہ الفاظ میں کہا: \"تیرے لیے ہلاکت ہو! کیا تو نے ہمیں اسی لیے جمع کیا تھا؟\" اس کے جواب میں ابو لہب اور اس کی بیوی کی ہلاکت کا اعلان نازل ہوا۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "The failure and ruin of the enemies of the Messenger ﷺ (Abu Lahab and his wife) and the helplessness of wealth and offspring.",
          "textUr": "دشمنانِ رسول ﷺ (ابو لہب اور اس کی بیوی) کی نامرادی اور مال و اولاد کی بے بسی۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah declares the ruin of both hands of Abu Lahab and his own destruction: neither his wealth nor what he earned availed him. Soon he will enter a blazing Fire, and his slanderous, tormenting wife—the carrier of firewood—will have a tightly twisted rope around her neck.",
          "textUr": "اس سورت میں ابو لہب کے دونوں ہاتھ ٹوٹنے اور اس کے خود برباد ہونے کا اعلان ہے کہ نہ اس کا مال اس کے کام آیا اور نہ اس کی کمائی؛ عنقریب وہ بھڑکتی ہوئی آگ میں داخل ہوگا، اور اس کی لکڑیاں ڈھونے والی (چغل خور و اذیت رساں) بیوی کی گردن میں مضبوط بٹی ہوئی رسی ہوگی۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "It includes the historical location of Mount Safa (Makkah al-Mukarramah, from where the public call to Islam was made).",
          "textUr": "اس میں کوہِ صفا (مکہ مکرمہ، جہاں سے دعوتِ عام دی گئی) کا تاریخی مقام شامل ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "'Abdullah ibn 'Abbas (may Allah be pleased with both of them) narrated that when the verse **وَأَنذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ** was revealed, the Prophet ﷺ climbed Mount Safa and called out to all the tribes of Quraysh. When everyone gathered, he ﷺ said: \"If I were to inform you that an army behind this mountain is about to attack you, would you believe me?\" They all said yes. He ﷺ said: \"Then I am a warner to you before a severe punishment.\" Thereupon Abu Lahab said: \"May you perish! Is this why you gathered us?\" Then this Surah was revealed: **تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ** (Surah Al-Masad: 1). [Sahih al-Bukhari: 4770, 4801, 4971 | Sahih Muslim: 208]",
          "textUr": "حضرت عبداللہ بن عباس رضی اللہ عنہما بیان کرتے ہیں کہ جب آیت **وَأَنذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ** نازل ہوئی تو نبی کریم ﷺ کوہِ صفا پر چڑھے اور قریش کے تمام قبائل کو آواز دی، جب سب جمع ہو گئے تو آپ ﷺ نے فرمایا: \"اگر میں تمہیں خبر دوں کہ اس پہاڑ کے پیچھے سے ایک لشکر تم پر حملہ کرنے والا ہے تو کیا تم میری بات سچ مانو گے؟\" سب نے کہا ہاں، آپ ﷺ نے فرمایا: \"پس میں تمہیں ایک سخت عذاب سے پہلے ڈرانے والا ہوں\"، اس پر ابو لہب نے کہا: \"تباہ ہو تو! کیا تو نے ہمیں اسی لیے جمع کیا تھا؟\" تب یہ سورت نازل ہوئی: **تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ** (سورۃ المسد: 1)۔ [صحیح بخاری: 4770, 4801, 4971 | صحیح مسلم: 208]"
        }
      ]
    },
    "112": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Ikhlas (also known as \"At-Tawhid\"), Urdu: Purifying/making sincere (pure monotheism), English: Al-Ikhlas (The Sincerity).",
          "textUr": "عربی: الاخلاص (اسے \"التوحید\" بھی کہا جاتا ہے)، اردو: خالص کرنا (توحیدِ خالص)، انگریزی: Al-Ikhlas (The Sincerity)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In this Surah, the Essence and Attributes of Allah Almighty are described as completely pure and free (Al-Ikhlas) from every form of polytheism, partner, and offspring; therefore, it was named \"Al-Ikhlas\".",
          "textUr": "اس سورت میں اللہ تعالیٰ کی ذات و صفات کو ہر قسم کے شرک، شریک اور اولاد سے بالکل پاک اور خالص (الاخلاص) بیان کیا گیا ہے، اس لیے اس کا نام \"الاخلاص\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ (Say: He is Allah, the One. Allah, the Eternal Refuge [Self-Sufficient]) — Surah Al-Ikhlas, verses 1–2.",
          "textUr": "قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ (کہہ دیجیے: وہ اللہ یکتا ہے۔ اللہ بے نیاز (سب کا سہارا) ہے) — سورۃ الاخلاص، آیت 1-2۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "4 verses.",
          "textUr": "4 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki.",
          "textUr": "مکی۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed during the early part of the Makkan period.",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "The polytheists of Makkah and the People of the Book asked the Prophet ﷺ to describe the lineage (ancestry and nature) of his Lord and what He is made of; in response, this comprehensive introduction to Allah Almighty's Oneness and Self-Sufficiency was revealed.",
          "textUr": "مشرکینِ مکہ اور اہلِ کتاب نے نبی کریم ﷺ سے سوال کیا تھا کہ اپنے رب کا نسب (خاندان و حقیقت) بیان کیجیے کہ وہ کس چیز سے بنا ہے، اس کے جواب میں اللہ تعالیٰ کی وحدانیت اور بے نیازی کا جامع تعارف نازل ہوا۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Pure monotheism (Tawhid-e-Khalis), Allah's Oneness (Ahadiyyah), His Self-Sufficiency (Samadiyyah), and His being free of parents and offspring.",
          "textUr": "توحیدِ خالص، اللہ کی یکتائی (احدیت)، بے نیازی (صمدیت) اور والدین و اولاد سے پاک ہونا۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This great Surah presents the complete essence of the creed of Tawhid: Allah is One in His Essence and Attributes; He is independent of all while the entire creation depends on Him; He neither begets nor is begotten; and there is none comparable to Him.",
          "textUr": "اس عظیم سورت میں عقیدۂ توحید کا مکمل نچوڑ بیان کیا گیا ہے کہ اللہ اپنی ذات و صفات میں یکتا ہے، وہ سب سے بے نیاز اور ساری کائنات اس کی محتاج ہے، نہ اس سے کوئی پیدا ہوا اور نہ وہ کسی سے پیدا ہوا، اور اس کے برابر کا کوئی نہیں۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or region is named in this Surah.",
          "textUr": "اس میں کسی مخصوص شہر یا علاقے کا نام نہیں لیا گیا۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "Abu Sa'id al-Khudri (may Allah be pleased with him) narrated that the Messenger of Allah ﷺ asked the Companions: \"Is any one of you unable to recite one-third of the Qur'an in a single night?\" The Companions found that difficult, so he ﷺ said: \"**اللَّهُ الْوَاحِدُ الصَّمَدُ** (Surah Al-Ikhlas) is equivalent to one-third of the Qur'an.\" [Sahih al-Bukhari: 5015, 6643, 7374 | Sahih Muslim: 811]",
          "textUr": "حضرت ابو سعید خدری رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے صحابہ سے فرمایا: \"کیا تم میں سے کوئی اس بات سے عاجز ہے کہ ایک رات میں تہائی قرآن پڑھ لے؟\" صحابہ کو یہ بات مشکل لگی تو آپ ﷺ نے فرمایا: \"**اللَّهُ الْوَاحِدُ الصَّمَدُ** (سورۃ الاخلاص) ایک تہائی قرآن کے برابر ہے۔\" [صحیح بخاری: 5015, 6643, 7374 | صحیح مسلم: 811]"
        }
      ]
    },
    "113": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: Al-Falaq, Urdu: The light of dawn (or splitting/cleaving open), English: Al-Falaq (The Daybreak).",
          "textUr": "عربی: الفلق، اردو: صبح کی روشنی (یا پھاڑ کر نکالنا)، انگریزی: Al-Falaq (The Daybreak)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, the command is given to seek refuge in the Lord Who splits open the dawn (Rabb al-Falaq); in reference to this, it was named \"Al-Falaq\".",
          "textUr": "سورت کی پہلی ہی آیت میں صبح کو پھاڑ کر نکالنے والے رب (رب الفلق) کی پناہ مانگنے کا حکم دیا گیا ہے، اسی نسبت سے اس کا نام \"الفلق\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ (Say: I seek refuge in the Lord of the daybreak) — Surah Al-Falaq, verse 1.",
          "textUr": "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ (کہہ دیجیے: میں صبح کے رب کی پناہ مانگتا ہوں) — سورۃ الفلق، آیت 1۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "5 verses.",
          "textUr": "5 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki (Madani according to some narrations, though the majority of scholars hold it to be Makki).",
          "textUr": "مکی (بعض روایات کے مطابق مدنی، تاہم جمہور محققین کے نزدیک مکی ہے)۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed during the early part of the Makkan period (and in Madinah, during the incident of Labid ibn al-A'sam's magic, its recitation for Ruqyah was instructed).",
          "textUr": "مکی دور کے ابتدائی حصے میں نازل ہوئی (اور مدینہ میں لبید بن اعصم کے جادو کے واقعے میں اس کے ذریعے دم کرنے کا حکم دیا گیا)۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to teach humanity how to seek Allah's refuge for protection against all visible and hidden evils of the world (the calamities of the dark night, the blowings of sorcerers, and the envy of the envious).",
          "textUr": "انسان کو دنیا کے تمام ظاہری و مخفی شرور (اندھیری رات کی آفات، جادوگروں کی پھونکوں اور حاسدوں کے حسد) سے بچانے کے لیے اللہ کی پناہ مانگنے کا طریقہ سکھانے کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Seeking Allah's refuge from the evil of created beings, the afflictions of the dark night, magic/sorcery, and envy.",
          "textUr": "مخلوقات کے شر، اندھیری رات کی مصیبتوں، جادو ٹونے اور حسد سے اللہ کی پناہ طلب کرنا۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah instructs seeking refuge in the Lord of the daybreak so as to be protected from the evil of all creation, from the evil of darkness when it settles, from the evil of witches blowing on knots, and from the evil of an envier when he envies.",
          "textUr": "اس سورت میں صبح کے پیدا کرنے والے رب کی پناہ طلب کرنے کی تلقین ہے تاکہ ہر مخلوق کے شر سے، اندھیری رات کے پھیل جانے کے شر سے، گرہوں میں پھونکنے والی جادوگرنیوں کے شر سے اور حاسد کے حسد کے شر سے حفاظت مل سکے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or place is mentioned in this Surah.",
          "textUr": "اس میں کسی مخصوص شہر یا مقام کا ذکر نہیں آیا۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "'Uqbah ibn 'Amir (may Allah be pleased with him) narrated that the Messenger of Allah ﷺ said: \"Have you not seen the verses revealed to me tonight, the like of which has never been seen: **قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ** (Surah Al-Falaq) and **قُلْ أَعُوذُ بِرَبِّ النَّاسِ** (Surah An-Nas)?\" [Sahih Muslim: 814 | Sunan al-Tirmidhi: 2902, 3367] Furthermore, 'A'ishah (may Allah be pleased with her) narrated that every night before going to sleep, the Prophet ﷺ would recite Surah Al-Ikhlas, Al-Falaq, and An-Nas, blow into his hands, and wipe them over his entire body. [Sahih al-Bukhari: 5017]",
          "textUr": "حضرت عقبہ بن عامر رضی اللہ عنہ بیان کرتے ہیں کہ رسول اللہ ﷺ نے فرمایا: \"کیا تم نے نہیں دیکھا کہ آج رات مجھ پر ایسی آیات نازل ہوئی ہیں جن جیسی کبھی نہیں دیکھی گئیں: **قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ** (سورۃ الفلق) اور **قُلْ أَعُوذُ بِرَبِّ النَّاسِ** (سورۃ الناس)۔\" [صحیح مسلم: 814 | سنن ترمذی: 2902, 3367] نیز حضرت عائشہؓ فرماتی ہیں کہ نبی ﷺ ہر رات سونے سے پہلے سورۃ الاخلاص، الفلق اور الناس پڑھ کر ہاتھوں پر دم کرتے اور پورے جسم پر پھیرتے تھے۔ [صحیح بخاری: 5017]"
        }
      ]
    },
    "114": {
      "sections": [
        {
          "en": "1. Surah Name & Meaning",
          "ur": "1. سورت کا نام اور معنی",
          "textEn": "Arabic: An-Nas, Urdu: Humans (people), English: An-Nas (Mankind).",
          "textUr": "عربی: الناس، اردو: انسان (لوگ)، انگریزی: An-Nas (Mankind)."
        },
        {
          "en": "2. Reason for Naming (Wajh Tasmiya)",
          "ur": "2. وجہ تسمیہ",
          "textEn": "In the very first verse of the Surah, seeking refuge in the Lord, Sovereign, and Deity of all mankind (Rabb an-Nas, Malik an-Nas, Ilah an-Nas) is mentioned; in reference to this, it was named \"An-Nas\".",
          "textUr": "سورت کی پہلی ہی آیت میں تمام انسانوں کے رب، بادشاہ اور معبود (رب الناس، ملک الناس، الٰہ الناس) کی پناہ مانگنے کا ذکر ہے، اسی نسبت سے اس کا نام \"الناس\" رکھا گیا۔"
        },
        {
          "en": "3. Qur'anic Word for the Name",
          "ur": "3. نام کا قرآنی لفظ",
          "textEn": "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴿١﴾ مَلِكِ النَّاسِ ﴿٢﴾ إِلَٰهِ النَّاسِ (Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the true God of mankind) — Surah An-Nas, verses 1–3.",
          "textUr": "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴿١﴾ مَلِكِ النَّاسِ ﴿٢﴾ إِلَٰهِ النَّاسِ (کہہ دیجیے: میں انسانوں کے رب، انسانوں کے بادشاہ، انسانوں کے حقیقی معبود کی پناہ مانگتا ہوں) — سورۃ الناس، آیت 1-3۔"
        },
        {
          "en": "4. Total Verses (Ayat)",
          "ur": "4. کل آیات",
          "textEn": "6 verses.",
          "textUr": "6 آیات۔"
        },
        {
          "en": "5. Total Ruku",
          "ur": "5. کل رکوع",
          "textEn": "1 Ruku.",
          "textUr": "1 رکوع۔"
        },
        {
          "en": "6. Makki or Madani",
          "ur": "6. مکی یا مدنی",
          "textEn": "Makki (Madani according to some narrations, though the majority of scholars hold it to be Makki).",
          "textUr": "مکی (بعض روایات کے مطابق مدنی، تاہم جمہور محققین کے نزدیک مکی ہے)۔"
        },
        {
          "en": "7. Period of Revelation",
          "ur": "7. زمانۂ نزول",
          "textEn": "Revealed during the early part of the Makkan period, alongside Surah Al-Falaq (as Al-Mu'awwidhatayn).",
          "textUr": "مکی دور کے ابتدائی حصے میں، سورۃ الفلق کے ساتھ (معوذتین کے طور پر) نازل ہوئی۔"
        },
        {
          "en": "8. Context of Revelation (Shan-e-Nuzul)",
          "ur": "8. شانِ نزول",
          "textEn": "Revealed to teach seeking Allah's refuge for protection against humanity's greatest internal enemy—the whispers of Satan (who casts evil into hearts and retreats upon the remembrance of Allah).",
          "textUr": "انسان کے سب سے بڑے باطنی دشمن یعنی شیطان کے وسوسوں (جو دلوں میں برائی ڈالتا ہے اور اللہ کے ذکر سے پیچھے ہٹ جاتا ہے) سے بچنے کے لیے اللہ کی پناہ سکھانے کے لیے نازل ہوئی۔"
        },
        {
          "en": "9. Central Theme",
          "ur": "9. مرکزی موضوع",
          "textEn": "Seeking Allah's refuge from the evil of the retreating whisperer (Waswas Khannas) from among jinn and mankind.",
          "textUr": "جن و انس میں سے وسوسہ ڈالنے والے شیطان (وسواس خناس) کے شر سے اللہ کی پناہ طلب کرنا۔"
        },
        {
          "en": "10. Summary",
          "ur": "10. خلاصہ",
          "textEn": "This Surah commands seeking refuge in the Sustainer, true Sovereign, and Deity of all mankind so as to be safeguarded from the evil of the sneaking whisperer who whispers into hearts—whether that whisperer be from among the jinn or from among mankind.",
          "textUr": "اس سورت میں تمام انسانوں کے پالنے والے، حقیقی بادشاہ اور معبود کی پناہ طلب کرنے کا حکم ہے تاکہ پیچھے ہٹ ہٹ کر دلوں میں وسوسے ڈالنے والے شیطان کے شر سے محفوظ رہا جا سکے، خواہ وہ وسوسہ ڈالنے والا جنات میں سے ہو یا انسانوں میں سے۔"
        },
        {
          "en": "11. Geography & Places Mentioned",
          "ur": "11. جغرافیہ",
          "textEn": "No specific city or region is named in this Surah; rather, all of humankind (An-Nas) is mentioned.",
          "textUr": "اس میں کسی مخصوص شہر یا علاقے کا نام نہیں لیا گیا، بلکہ پوری نوعِ انسانی (الناس) کا ذکر ہے۔"
        },
        {
          "en": "12. Authentic Hadith & Virtues",
          "ur": "12. مستند حدیث / فضیلت",
          "textEn": "'Uqbah ibn 'Amir (may Allah be pleased with him) narrated that the Messenger of Allah ﷺ commanded him to recite the **Mu'awwidhat** (Surah Al-Ikhlas, Surah Al-Falaq, and Surah An-Nas) after every prayer. [Sunan Abi Dawud: 1523 | Sunan al-Tirmidhi: 2903 | Sunan al-Nasa'i: 1336 (Sahih)] Furthermore, 'A'ishah (may Allah be pleased with her) narrated that whenever the Prophet ﷺ fell ill, he would recite the Mu'awwidhatayn (Surah Al-Falaq and Surah An-Nas) over himself and blow. [Sahih al-Bukhari: 4439, 5016 | Sahih Muslim: 2192]",
          "textUr": "حضرت عقبہ بن عامر رضی اللہ عنہ سے روایت ہے کہ رسول اللہ ﷺ نے مجھے ہر نماز کے بعد **معوذات** (یعنی سورۃ الاخلاص، سورۃ الفلق اور سورۃ الناس) پڑھنے کا حکم فرمایا۔ [سنن ابی داؤد: 1523 | سنن ترمذی: 2903 | سنن نسائی: 1336 (صحیح)] نیز حضرت عائشہؓ سے روایت ہے کہ جب نبی کریم ﷺ بیمار ہوتے تو اپنے اوپر معوذتین (سورۃ الفلق اور سورۃ الناس) پڑھ کر دم فرماتے تھے۔ [صحیح بخاری: 4439, 5016 | صحیح مسلم: 2192]"
        }
      ]
    }
  };

  const style = document.createElement("style");
  style.textContent = `
    .surah-info-action-row {
      display: block;
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
      margin-top: 12px;
    }

    .surah-info-button {
      display: block;
      width: 100%;
      box-sizing: border-box;
      padding: 10px 14px;
      border: 1px solid rgba(217, 189, 120, 0.42);
      border-radius: 10px;
      color: #f4dfaa;
      background: rgba(217, 189, 120, 0.08);
      font-weight: 700;
      font-size: 12px;
      cursor: pointer;
      transition: background 0.22s ease, border-color 0.22s ease, transform 0.22s ease;
    }

    .surah-info-button:hover {
      background: rgba(217, 189, 120, 0.18);
      border-color: #f4dfaa;
      transform: translateY(-1px);
    }

    #surah-info-modal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 999999;
      background: rgba(2, 10, 7, 0.86);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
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
      max-width: 820px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 28px;
      box-sizing: border-box;
      border-radius: 22px;
      color: #f3f7ef;
      background: linear-gradient(155deg, #0e281f, #061510);
      border: 1px solid rgba(217, 189, 120, 0.42);
      box-shadow: 0 28px 90px rgba(0, 0, 0, 0.72);
    }

    .surah-info-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 15px;
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(217, 189, 120, 0.22);
    }

    .surah-info-label {
      color: #38d6a0;
      font-size: 11px;
      letter-spacing: 2px;
      font-weight: 800;
    }

    .surah-info-top h2 {
      margin: 8px 0 0;
      font-size: 32px;
      color: #f4dfaa;
      font-family: 'Playfair Display', Georgia, serif;
    }

    .surah-info-close {
      border: 1px solid rgba(217, 189, 120, 0.35);
      color: #f4dfaa;
      background: rgba(255, 255, 255, 0.06);
      border-radius: 10px;
      font-size: 24px;
      width: 40px;
      height: 40px;
      cursor: pointer;
      flex-shrink: 0;
    }

    .surah-info-close:hover {
      background: rgba(217, 189, 120, 0.16);
    }

    .surah-info-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin: 18px 0;
    }

    .surah-info-badge {
      font-size: 12px;
      color: #b3c4b9;
    }

    #surah-info-language {
      padding: 10px 18px;
      border: 1px solid #f5dfa5;
      border-radius: 999px;
      background: linear-gradient(135deg, #f1d99b, #c49b50);
      color: #142419;
      cursor: pointer;
      font-weight: 800;
      font-size: 13px;
    }

    .surah-info-section {
      padding: 18px 20px;
      margin: 13px 0;
      border: 1px solid rgba(217, 189, 120, 0.2);
      border-radius: 15px;
      background: rgba(255, 255, 255, 0.035);
    }

    .surah-info-section.rtl {
      direction: rtl;
      text-align: right;
      font-family: 'jameel-noori-nastaleeq-regular', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', sans-serif;
    }

    .surah-info-section h3 {
      margin: 0 0 12px;
      color: #f4dfaa;
      font-size: 19px;
    }

    .surah-info-section p {
      margin: 0;
      line-height: 1.95;
      color: #dde7df;
      white-space: pre-wrap;
      font-size: 16.5px;
    }

    .surah-info-section.rtl h3 {
      font-size: 23px;
      line-height: 2;
    }

    .surah-info-section.rtl p {
      font-size: 22px;
      line-height: 2.25;
    }

    .surah-info-footer {
      text-align: center;
      color: #8ea396;
      font-size: 11px;
      letter-spacing: 2px;
      margin-top: 24px;
      padding-top: 14px;
      border-top: 1px solid rgba(217, 189, 120, 0.18);
    }


    .surah-info-window,
    .surah-info-window *,
    .hero-ayah,
    .hero-ayah * {
      -webkit-user-select: text;
      user-select: text;
    }

    .surah-info-actions-bar {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .surah-copy-btn {
      padding: 7px 13px;
      border: 1px solid rgba(217, 189, 120, 0.42);
      border-radius: 999px;
      background: rgba(217, 189, 120, 0.1);
      color: #f4dfaa;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      user-select: none !important;
      -webkit-user-select: none !important;
      transition: background 0.2s ease, border-color 0.2s ease;
    }

    .surah-copy-btn:hover {
      background: rgba(217, 189, 120, 0.22);
      border-color: #f4dfaa;
    }

    .surah-copy-btn.copied {
      background: rgba(56, 214, 160, 0.2);
      border-color: #38d6a0;
      color: #9bf2d0;
    }

    .surah-section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 10px;
    }

    .surah-section-head h3 {
      margin: 0;
    }

    @media (max-width: 600px) {
      .surah-info-window {
        padding: 18px;
      }

      #surah-info-modal {
        padding: 10px;
      }
    }
  `;
  document.head.appendChild(style);

  const modal = document.createElement("div");
  modal.id = "surah-info-modal";
  modal.innerHTML = `
    <div class="surah-info-window" role="dialog" aria-modal="true" aria-labelledby="surah-info-title">
      <div class="surah-info-top">
        <div>
          <span class="surah-info-label">QURAN ENCYCLOPEDIA</span>
          <h2 id="surah-info-title">Surah Information</h2>
        </div>
        <button class="surah-info-close" aria-label="Close">×</button>
      </div>

      <div class="surah-info-controls">
        <span class="surah-info-badge" id="surah-info-badge">38 Verified Encyclopedia Sections</span>
        <div class="surah-info-actions-bar">
          <button type="button" class="surah-copy-btn" id="surah-info-copy-all">Copy All</button>
          <button id="surah-info-language">اردو میں پڑھیں</button>
        </div>
      </div>

      <div id="surah-info-content"></div>

      <div class="surah-info-footer">
        AL-QURAN · KNOWLEDGE &amp; UNDERSTANDING
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const content = modal.querySelector("#surah-info-content");

  function copyText(text, btn) {
    const done = () => {
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = language === "en" ? "Copied ✓" : "کاپی ہو گیا ✓";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove("copied");
      }, 1600);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    ta.remove();
    done();
  }

  const copyAllBtn = modal.querySelector("#surah-info-copy-all");
  if (copyAllBtn) {
    copyAllBtn.addEventListener("click", () => {
      const data = surahData[currentNumber];
      if (!data) return;
      const fullText = title.textContent + "\n\n" + data.sections.map(s => {
        const h = language === "en" ? s.en : s.ur;
        const b = language === "en" ? s.textEn : s.textUr;
        return h + "\n" + b;
      }).join("\n\n");
      copyText(fullText, copyAllBtn);
    });
  }

  const heroAyah = document.querySelector(".hero-ayah");
  if (heroAyah && !heroAyah.querySelector(".surah-copy-btn")) {
    const ayahBtn = document.createElement("button");
    ayahBtn.type = "button";
    ayahBtn.className = "surah-copy-btn";
    ayahBtn.style.marginTop = "10px";
    ayahBtn.textContent = "Copy Ayah & Translation";
    ayahBtn.addEventListener("click", () => {
      const ar = heroAyah.querySelector(".hero-ayah-ar")?.textContent.trim() || "";
      const ur = heroAyah.querySelector(".hero-ayah-ur")?.textContent.trim() || "";
      const en = heroAyah.querySelector(".hero-ayah-en")?.textContent.trim() || "";
      copyText([ar, ur, en].filter(Boolean).join("\n"), ayahBtn);
    });
    heroAyah.appendChild(ayahBtn);
  }

  const title = modal.querySelector("#surah-info-title");
  const badge = modal.querySelector("#surah-info-badge");

  function showInformation(number, name) {
    currentNumber = number;
    currentName = name;
    const data = surahData[number];

    title.textContent = `${number} — ${name}`;
    content.innerHTML = "";

    if (!data) {
      badge.textContent = language === "en" ? "Entry in Progress" : "تیاری جاری ہے";
      const message = document.createElement("p");
      message.textContent = language === "en"
        ? "Detailed 38-point encyclopedia information for this Surah is being prepared with verified references."
        : "اس سورت کی 38 نکات پر مشتمل تفصیلی معلومات مستند حوالوں کے ساتھ تیار کی جا رہی ہیں۔";
      message.style.lineHeight = "2";
      if (language === "ur") {
        message.dir = "rtl";
      }
      content.appendChild(message);
    } else {
      badge.textContent = language === "en"
        ? `${data.sections.length} Verified Sections (English)`
        : `${data.sections.length} مستند علمی نکات (اردو)`;

      data.sections.forEach(section => {
        const box = document.createElement("article");
        box.className = "surah-info-section" + (language === "ur" ? " rtl" : "");

        const secTitle = language === "en" ? section.en : section.ur;
        const secBody = language === "en" ? section.textEn : section.textUr;

        const headRow = document.createElement("div");
        headRow.className = "surah-section-head";

        const heading = document.createElement("h3");
        heading.textContent = secTitle;

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "surah-copy-btn";
        copyBtn.textContent = language === "en" ? "Copy" : "کاپی کریں";
        copyBtn.addEventListener("click", () => {
          copyText(secTitle + "\n" + secBody, copyBtn);
        });

        headRow.append(heading, copyBtn);

        const paragraph = document.createElement("p");
        paragraph.textContent = secBody;

        box.append(headRow, paragraph);
        content.appendChild(box);
      });
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  cards.forEach((card, index) => {
    const number = String(index + 1).padStart(3, "0");
    const heading = card.querySelector(".name");
    const name = heading ? heading.textContent.trim() : "Surah " + number;
    const infoArea = card.querySelector(".info");

    if (!infoArea) return;

    const actionRow = document.createElement("div");
    actionRow.className = "surah-info-action-row";

    const button = document.createElement("button");
    button.className = "surah-info-button";
    button.textContent = "Learn About This Surah →";

    button.addEventListener("click", () => {
      showInformation(number, name);
    });

    actionRow.appendChild(button);
    infoArea.appendChild(actionRow);
  });

  modal.querySelector("#surah-info-language").addEventListener("click", () => {
    language = language === "en" ? "ur" : "en";

    modal.querySelector("#surah-info-language").textContent =
      language === "en" ? "اردو میں پڑھیں" : "Read in English";

    if (copyAllBtn) {
      copyAllBtn.textContent = language === "en" ? "Copy All" : "سب کاپی کریں";
    }

    cards.forEach(card => {
      const button = card.querySelector(".surah-info-button");
      if (button) {
        button.textContent = language === "en"
          ? "Learn About This Surah →"
          : "اس سورت کے بارے میں جانیں ←";
      }
    });

    if (currentNumber) {
      showInformation(currentNumber, currentName);
    }
  });

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  modal.querySelector(".surah-info-close").addEventListener("click", closeModal);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  console.log("Surah Encyclopedia loaded:", cards.length, "cards");
});