/* NoteGrand — 1-Minute 5-Question Web Audio Sight-Reading & Ear-Training Studio
 * Deterministic mulberry32 generator · accurate enharmonic spelling · 6-language note notation (incl. German H)
 * Pure DOM + SVG createElementNS (safe textContent only) · 1080x1920 9:16 Recital PNG export.
 */
(function (global) {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var THEME_KEY = "notegrand-theme";

  /* ── Theme Toggle (active across landing, privacy, support) ── */
  function initThemeToggle() {
    var root = document.documentElement;
    var btn = document.querySelector('[data-role="theme-toggle"]');
    var saved = null;
    try {
      saved = global.localStorage.getItem(THEME_KEY);
    } catch (_) {}
    if (saved === "ebony") {
      root.setAttribute("data-theme", "ebony");
    }
    function syncPressed() {
      if (!btn) return;
      btn.setAttribute("aria-pressed", root.getAttribute("data-theme") === "ebony" ? "true" : "false");
    }
    syncPressed();
    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "ebony" ? "rosewood" : "ebony";
        if (next === "ebony") {
          root.setAttribute("data-theme", "ebony");
        } else {
          root.removeAttribute("data-theme");
        }
        try {
          global.localStorage.setItem(THEME_KEY, next);
        } catch (_) {}
        syncPressed();
      });
    }
  }

  /* ── Deterministic mulberry32 PRNG ── */
  function hashSeed(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getTodayIso() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  /* ── Music Theory Core (Exact Enharmonic Spelling) ── */
  var LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
  var LETTER_BASE_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  // Key signatures up to 2 sharps / 2 flats for the 1-min web check
  var KEY_SIGS = [
    { id: "C", label: "C", count: 0, type: 0, altered: {} },
    { id: "G", label: "G (1♯)", count: 1, type: 1, altered: { F: 1 } },
    { id: "D", label: "D (2♯)", count: 2, type: 1, altered: { F: 1, C: 1 } },
    { id: "F", label: "F (1♭)", count: 1, type: -1, altered: { B: -1 } },
    { id: "Bb", label: "B♭ (2♭)", count: 2, type: -1, altered: { B: -1, E: -1 } },
  ];

  // Intervals that fit cleanly inside 1 octave (C..B) from root C..E
  var INTERVAL_DEFS = [
    { id: "m2", semitones: 1, letterSteps: 1 },
    { id: "M2", semitones: 2, letterSteps: 1 },
    { id: "m3", semitones: 3, letterSteps: 2 },
    { id: "M3", semitones: 4, letterSteps: 2 },
    { id: "P4", semitones: 5, letterSteps: 3 },
    { id: "TT", semitones: 6, letterSteps: 3 }, // Aug 4th
    { id: "P5", semitones: 7, letterSteps: 4 },
    { id: "m6", semitones: 8, letterSteps: 5 },
    { id: "M6", semitones: 9, letterSteps: 5 },
    { id: "m7", semitones: 10, letterSteps: 6 },
    { id: "M7", semitones: 11, letterSteps: 6 },
  ];

  // Chord definitions with exact diatonic intervals for accurate staff spelling
  var CHORD_DEFS = [
    { id: "maj", steps: [[0, 0], [2, 4], [4, 7]] },
    { id: "min", steps: [[0, 0], [2, 3], [4, 7]] },
    { id: "dim", steps: [[0, 0], [2, 3], [4, 6]] },
    { id: "aug", steps: [[0, 0], [2, 4], [4, 8]] },
    { id: "maj7", steps: [[0, 0], [2, 4], [4, 7], [6, 11]] },
    { id: "dom7", steps: [[0, 0], [2, 4], [4, 7], [6, 10]] },
    { id: "min7", steps: [[0, 0], [2, 3], [4, 7], [6, 10]] },
  ];

  function makeNote(letter, accidental, octave) {
    var midi = (octave + 1) * 12 + LETTER_BASE_PC[letter] + accidental;
    var diatonic = octave * 7 + LETTERS.indexOf(letter);
    return {
      letter: letter,
      accidental: accidental,
      octave: octave,
      midi: midi,
      pc: ((midi % 12) + 12) % 12,
      diatonic: diatonic,
    };
  }

  function spellAbove(rootNote, letterSteps, semitones) {
    var rootIdx = LETTERS.indexOf(rootNote.letter);
    var totalLetter = rootIdx + letterSteps;
    var targetLetter = LETTERS[totalLetter % 7];
    var targetOctave = rootNote.octave + Math.floor(totalLetter / 7);
    var targetMidi = rootNote.midi + semitones;
    var naturalMidi = (targetOctave + 1) * 12 + LETTER_BASE_PC[targetLetter];
    var acc = targetMidi - naturalMidi;
    if (acc < -1 || acc > 1) {
      // Fallback to crisp single sharp/flat spelling if double accidental would occur
      var fallback = [
        ["C", 0], ["C", 1], ["D", 0], ["E", -1], ["E", 0], ["F", 0],
        ["F", 1], ["G", 0], ["A", -1], ["A", 0], ["B", -1], ["B", 0],
      ][((targetMidi % 12) + 12) % 12];
      var oct = Math.floor(targetMidi / 12) - 1;
      return makeNote(fallback[0], fallback[1], oct);
    }
    return makeNote(targetLetter, acc, targetOctave);
  }

  /* ── 6-Language Note Naming (including authentic German H) ── */
  function formatPitch(note, notation, withOctave) {
    var L = note.letter;
    var a = note.accidental;
    var base = "";

    if (notation === "de") {
      if (L === "B" && a === -1) {
        base = "B";
      } else if (L === "B" && a === 0) {
        base = "H";
      } else if (a === 1) {
        base = (L === "B" ? "H" : L) + "is";
      } else if (a === -1) {
        var flatMap = { C: "Ces", D: "Des", E: "Es", F: "Fes", G: "Ges", A: "As", B: "B" };
        base = flatMap[L];
      } else {
        base = L;
      }
    } else {
      var namesMap = {
        cde: { C: "C", D: "D", E: "E", F: "F", G: "G", A: "A", B: "B" },
        solfege: { C: "Do", D: "Re", E: "Mi", F: "Fa", G: "Sol", A: "La", B: "Si" },
        ko: { C: "도", D: "레", E: "미", F: "파", G: "솔", A: "라", B: "시" },
        ja: { C: "ド", D: "レ", E: "ミ", F: "ファ", G: "ソ", A: "ラ", B: "シ" },
      };
      var table = namesMap[notation] || namesMap.cde;
      var accGlyph = a === 1 ? "♯" : a === -1 ? "♭" : "";
      base = table[L] + accGlyph;
    }

    return withOctave ? base + String(note.octave) : base;
  }

  function keyLabelForPc(pc, notation, preferFlat) {
    var sharpSpell = [
      ["C", 0], ["C", 1], ["D", 0], ["D", 1], ["E", 0], ["F", 0],
      ["F", 1], ["G", 0], ["G", 1], ["A", 0], ["A", 1], ["B", 0],
    ];
    var flatSpell = [
      ["C", 0], ["D", -1], ["D", 0], ["E", -1], ["E", 0], ["F", 0],
      ["G", -1], ["G", 0], ["A", -1], ["A", 0], ["B", -1], ["B", 0],
    ];
    var pick = (preferFlat ? flatSpell : sharpSpell)[pc];
    return formatPitch(makeNote(pick[0], pick[1], 4), notation, false);
  }

  /* ── 6-Language UI Copy (Zero promo copy, zero third-party trademarks) ── */
  var I18N = {
    en: {
      qCounter: "Q {i} / {n}",
      sightBadge: "SIGHT-READING",
      intervalBadge: "INTERVAL EAR",
      chordBadge: "CHORD EAR",
      treble: "Treble Clef",
      bass: "Bass Clef",
      keyPrefix: "Key",
      melodic: "Melodic",
      harmonic: "Harmonic",
      promptSight: "Read the staff note and strike the matching piano key.",
      promptInterval: "Listen to the interval from the brass root dot and press the target key.",
      promptChord: "Listen to the chord and identify its quality below.",
      playSound: "Play Audio",
      replay: "Replay",
      arpeggio: "Arpeggio",
      octaveLabel: "Octave {low}–{high}",
      keyboardHint: "Click keys or press A W S E D F T G Y H U J (R to replay)",
      correctVerdict: "Correct!",
      wrongVerdict: "Answer: {ans}",
      nextQ: "Next Question →",
      viewRecital: "View Recital Scorecard →",
      recitalTitle: "1-Minute Concert Recital Report",
      recitalSub: "Seed {seed} · Web Audio Studio Diagnostic",
      gradeLabel: "GRADE",
      kpiAcc: "Accuracy",
      kpiSpeed: "Avg Speed",
      kpiSight: "Sight-Read",
      kpiEar: "Ear & Chord",
      speedUnit: "{s}s / q",
      replayItem: "Listen",
      toastCopied: "Daily seed link copied.",
      toastPng: "9:16 concert score card PNG downloaded.",
      pngFooterSub: "1-Min Web Audio Sight-Reading & Ear Studio",
      intervals: {
        m2: "Minor 2nd", M2: "Major 2nd", m3: "Minor 3rd", M3: "Major 3rd",
        P4: "Perfect 4th", TT: "Tritone (Aug 4th)", P5: "Perfect 5th",
        m6: "Minor 6th", M6: "Major 6th", m7: "Minor 7th", M7: "Major 7th",
      },
      chords: {
        maj: ["Major Triad", "1 · 3 · 5"],
        min: ["Minor Triad", "1 · ♭3 · 5"],
        dim: ["Diminished Triad", "1 · ♭3 · ♭5"],
        aug: ["Augmented Triad", "1 · 3 · ♯5"],
        maj7: ["Major 7th", "1 · 3 · 5 · 7"],
        dom7: ["Dominant 7th", "1 · 3 · 5 · ♭7"],
        min7: ["Minor 7th", "1 · ♭3 · 5 · ♭7"],
      },
    },
    ko: {
      qCounter: "{i} / {n} 문항",
      sightBadge: "오선지 초견",
      intervalBadge: "음정 청음",
      chordBadge: "화음 청음",
      treble: "높은음자리표",
      bass: "낮은음자리표",
      keyPrefix: "조표",
      melodic: "멜로디 음정",
      harmonic: "화성 음정",
      promptSight: "오선지 음표를 읽고 해당 피아노 건반을 누르세요.",
      promptInterval: "브라스 기준음에서 울리는 음정을 듣고 목표 건반을 누르세요.",
      promptChord: "들리는 화음의 성질을 아래 패드에서 선택하세요.",
      playSound: "소리 듣기",
      replay: "다시 듣기",
      arpeggio: "분해 듣기",
      octaveLabel: "옥타브 {low}–{high}",
      keyboardHint: "건반 클릭 또는 키보드 A W S E D F T G Y H U J (R: 다시 듣기)",
      correctVerdict: "정답입니다",
      wrongVerdict: "정답: {ans}",
      nextQ: "다음 문항 →",
      viewRecital: "리사이틀 성적표 보기 →",
      recitalTitle: "1분 콘서트 리사이틀 성적표",
      recitalSub: "시드 {seed} · Web Audio 청음·초견 진단",
      gradeLabel: "GRADE",
      kpiAcc: "정확도",
      kpiSpeed: "평균 속도",
      kpiSight: "초견 도장",
      kpiEar: "음정·화음",
      speedUnit: "{s}초 / 문항",
      replayItem: "다시 듣기",
      toastCopied: "오늘의 시드 링크를 복사했습니다.",
      toastPng: "9:16 콘서트 성적표 PNG를 저장했습니다.",
      pngFooterSub: "1분 Web Audio 오선지 초견·청음 스튜디오",
      intervals: {
        m2: "단2도", M2: "장2도", m3: "단3도", M3: "장3도",
        P4: "완전4도", TT: "증4도(삼온음)", P5: "완전5도",
        m6: "단6도", M6: "장6도", m7: "단7도", M7: "장7도",
      },
      chords: {
        maj: ["장3화음 (Major)", "1 · 3 · 5"],
        min: ["단3화음 (Minor)", "1 · ♭3 · 5"],
        dim: ["감3화음 (Dim)", "1 · ♭3 · ♭5"],
        aug: ["증3화음 (Aug)", "1 · 3 · ♯5"],
        maj7: ["장7화음 (Maj7)", "1 · 3 · 5 · 7"],
        dom7: ["속7화음 (Dom7)", "1 · 3 · 5 · ♭7"],
        min7: ["단7화음 (Min7)", "1 · ♭3 · 5 · ♭7"],
      },
    },
    ja: {
      qCounter: "第 {i} / {n} 問",
      sightBadge: "五線譜 譜読み",
      intervalBadge: "音程 聴音",
      chordBadge: "和音 聴音",
      treble: "ト音記号",
      bass: "ヘ音記号",
      keyPrefix: "調号",
      melodic: "旋律音程",
      harmonic: "和声音程",
      promptSight: "五線譜の音符を読み、対応するピアノ鍵盤を押してください。",
      promptInterval: "基準音マーカーからの音程を聴き、目標の鍵盤を押してください。",
      promptChord: "和音を聴いて、響きの種類を下から選んでください。",
      playSound: "音を聴く",
      replay: "もう一度聴く",
      arpeggio: "アルペジオ再生",
      octaveLabel: "オクターブ {low}–{high}",
      keyboardHint: "鍵盤クリックまたはキー A W S E D F T G Y H U J（R: 再聴）",
      correctVerdict: "正解！",
      wrongVerdict: "正解: {ans}",
      nextQ: "次の問題 →",
      viewRecital: "リサイタル成績表を見る →",
      recitalTitle: "1分コンサート・リサイタル成績表",
      recitalSub: "シード {seed} · Web Audio 譜読み・聴音診断",
      gradeLabel: "GRADE",
      kpiAcc: "正解率",
      kpiSpeed: "平均速度",
      kpiSight: "譜読み",
      kpiEar: "音程・和音",
      speedUnit: "{s}秒 / 問",
      replayItem: "再聴",
      toastCopied: "本日のシードURLをコピーしました。",
      toastPng: "9:16 成績カード PNG を保存しました。",
      pngFooterSub: "1分 Web Audio 五線譜譜読み・聴音スタジオ",
      intervals: {
        m2: "短2度", M2: "長2度", m3: "短3度", M3: "長3度",
        P4: "完全4度", TT: "増4度（三全音）", P5: "完全5度",
        m6: "短6度", M6: "長6度", m7: "短7度", M7: "長7度",
      },
      chords: {
        maj: ["長三和音 (Major)", "1 · 3 · 5"],
        min: ["短三和音 (Minor)", "1 · ♭3 · 5"],
        dim: ["減三和音 (Dim)", "1 · ♭3 · ♭5"],
        aug: ["増三和音 (Aug)", "1 · 3 · ♯5"],
        maj7: ["長七の和音 (Maj7)", "1 · 3 · 5 · 7"],
        dom7: ["属七の和音 (Dom7)", "1 · 3 · 5 · ♭7"],
        min7: ["短七の和音 (Min7)", "1 · ♭3 · 5 · ♭7"],
      },
    },
    es: {
      qCounter: "P {i} / {n}",
      sightBadge: "LECTURA",
      intervalBadge: "INTERVALOS",
      chordBadge: "ACORDES",
      treble: "Clave de Sol",
      bass: "Clave de Fa",
      keyPrefix: "Armadura",
      melodic: "Melódico",
      harmonic: "Armónico",
      promptSight: "Lee la nota del pentagrama y pulsa la tecla correspondiente.",
      promptInterval: "Escucha el intervalo desde la nota base y pulsa la tecla destino.",
      promptChord: "Escucha el acorde y selecciona su cualidad abajo.",
      playSound: "Escuchar",
      replay: "Repetir",
      arpeggio: "Arpegio",
      octaveLabel: "Octava {low}–{high}",
      keyboardHint: "Clic en teclas o teclado A W S E D F T G Y H U J (R: repetir)",
      correctVerdict: "¡Correcto!",
      wrongVerdict: "Respuesta: {ans}",
      nextQ: "Siguiente pregunta →",
      viewRecital: "Ver boletín de recital →",
      recitalTitle: "Boletín de Recital · 1 Minuto",
      recitalSub: "Semilla {seed} · Diagnóstico Web Audio",
      gradeLabel: "GRADO",
      kpiAcc: "Precisión",
      kpiSpeed: "Ritmo medio",
      kpiSight: "Lectura",
      kpiEar: "Oído y Acorde",
      speedUnit: "{s}s / p",
      replayItem: "Oír",
      toastCopied: "Enlace de semilla diaria copiado.",
      toastPng: "Tarjeta de recital 9:16 PNG guardada.",
      pngFooterSub: "Estudio Web Audio de Partituras y Oído",
      intervals: {
        m2: "2.ª menor", M2: "2.ª mayor", m3: "3.ª menor", M3: "3.ª mayor",
        P4: "4.ª justa", TT: "Tritono (4.ª aum.)", P5: "5.ª justa",
        m6: "6.ª menor", M6: "6.ª mayor", m7: "7.ª menor", M7: "7.ª mayor",
      },
      chords: {
        maj: ["Tríada Mayor", "1 · 3 · 5"],
        min: ["Tríada Menor", "1 · ♭3 · 5"],
        dim: ["Disminuido", "1 · ♭3 · ♭5"],
        aug: ["Aumentado", "1 · 3 · ♯5"],
        maj7: ["Mayor 7 (Maj7)", "1 · 3 · 5 · 7"],
        dom7: ["Dominante 7", "1 · 3 · 5 · ♭7"],
        min7: ["Menor 7 (Min7)", "1 · ♭3 · 5 · ♭7"],
      },
    },
    de: {
      qCounter: "Frage {i} / {n}",
      sightBadge: "NOTENLESEN",
      intervalBadge: "INTERVALL-GEHÖR",
      chordBadge: "AKKORD-GEHÖR",
      treble: "Violinschlüssel",
      bass: "Bassschlüssel",
      keyPrefix: "Tonart",
      melodic: "Melodisch",
      harmonic: "Harmonisch",
      promptSight: "Lies die Note im System und spiele die passende Klaviertaste.",
      promptInterval: "Höre das Intervall ab dem Grundton-Punkt und wähle den Zielton.",
      promptChord: "Höre den Akkord und bestimme seine Klangfarbe unten.",
      playSound: "Anhören",
      replay: "Wiederholen",
      arpeggio: "Arpeggio",
      octaveLabel: "Oktave {low}–{high}",
      keyboardHint: "Tasten klicken oder Tastatur A W S E D F T G Y H U J (R: erneut)",
      correctVerdict: "Richtig!",
      wrongVerdict: "Lösung: {ans}",
      nextQ: "Nächste Frage →",
      viewRecital: "Konzert-Ergebnis anzeigen →",
      recitalTitle: "1-Minuten-Konzert-Auswertung",
      recitalSub: "Seed {seed} · Web-Audio-Diagnose",
      gradeLabel: "GRAD",
      kpiAcc: "Genauigkeit",
      kpiSpeed: "Tempo",
      kpiSight: "Notenlesen",
      kpiEar: "Gehörbildung",
      speedUnit: "{s}s / Fr.",
      replayItem: "Hören",
      toastCopied: "Tages-Seed-Link kopiert.",
      toastPng: "9:16-Konzertkarte als PNG gespeichert.",
      pngFooterSub: "1-Min Web-Audio Notenlesen & Gehörbildung",
      intervals: {
        m2: "Kleine Sekunde", M2: "Große Sekunde", m3: "Kleine Terz", M3: "Große Terz",
        P4: "Reine Quarte", TT: "Tritonus (Ü4)", P5: "Reine Quinte",
        m6: "Kleine Sexte", M6: "Große Sexte", m7: "Kleine Septime", M7: "Große Septime",
      },
      chords: {
        maj: ["Dur-Dreiklang", "1 · 3 · 5"],
        min: ["Moll-Dreiklang", "1 · ♭3 · 5"],
        dim: ["Vermindert", "1 · ♭3 · ♭5"],
        aug: ["Übermäßig", "1 · 3 · ♯5"],
        maj7: ["Major 7 (Maj7)", "1 · 3 · 5 · 7"],
        dom7: ["Dominantsept (7)", "1 · 3 · 5 · ♭7"],
        min7: ["Mollsept (Min7)", "1 · ♭3 · 5 · ♭7"],
      },
    },
    "zh-hant": {
      qCounter: "第 {i} / {n} 題",
      sightBadge: "五線譜視奏",
      intervalBadge: "音程聽音",
      chordBadge: "和弦聽音",
      treble: "高音譜號",
      bass: "低音譜號",
      keyPrefix: "調號",
      melodic: "旋律音程",
      harmonic: "和聲音程",
      promptSight: "讀出五線譜上的音符，並按下對應的鋼琴琴鍵。",
      promptInterval: "從黃銅基準音點聆聽音程，並按下目標琴鍵。",
      promptChord: "聆聽和弦音響，於下方選出正確的和弦性質。",
      playSound: "播放聲音",
      replay: "重聽一次",
      arpeggio: "分解琶音",
      octaveLabel: "八度 {low}–{high}",
      keyboardHint: "點擊琴鍵或按鍵盤 A W S E D F T G Y H U J（R 鍵重聽）",
      correctVerdict: "答對了！",
      wrongVerdict: "正確答案：{ans}",
      nextQ: "下一題 →",
      viewRecital: "查看音樂會成績表 →",
      recitalTitle: "1 分鐘音樂會診斷成績表",
      recitalSub: "種子 {seed} · Web Audio 視奏與聽音診斷",
      gradeLabel: "等級",
      kpiAcc: "正確率",
      kpiSpeed: "平均速度",
      kpiSight: "視奏",
      kpiEar: "音程與和弦",
      speedUnit: "{s}秒 / 題",
      replayItem: "重聽",
      toastCopied: "已複製今日種子連結。",
      toastPng: "已下載 9:16 音樂會成績卡 PNG。",
      pngFooterSub: "1 分鐘 Web Audio 五線譜視奏與聽音練習室",
      intervals: {
        m2: "小二度", M2: "大二度", m3: "小三度", M3: "大三度",
        P4: "完全四度", TT: "增四度（三全音）", P5: "完全五度",
        m6: "小六度", M6: "大六度", m7: "小七度", M7: "大七度",
      },
      chords: {
        maj: ["大三和弦 (Major)", "1 · 3 · 5"],
        min: ["小三和弦 (Minor)", "1 · ♭3 · 5"],
        dim: ["減三和弦 (Dim)", "1 · ♭3 · ♭5"],
        aug: ["增三和弦 (Aug)", "1 · 3 · ♯5"],
        maj7: ["大七和弦 (Maj7)", "1 · 3 · 5 · 7"],
        dom7: ["屬七和弦 (Dom7)", "1 · 3 · 5 · ♭7"],
        min7: ["小七和弦 (Min7)", "1 · ♭3 · 5 · ♭7"],
      },
    },
  };

  /* ── 5-Question Deterministic Set Builder ── */
  function pickFrom(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function buildQuestionSet(seedStr) {
    var rng = mulberry32(hashSeed("notegrand-v1:" + seedStr));
    var questions = [];

    // Q1: Sight-reading (Treble clef, C4..B4, C/G/F key sig)
    var q1Key = pickFrom(rng, [KEY_SIGS[0], KEY_SIGS[1], KEY_SIGS[3]]);
    var q1Letter = pickFrom(rng, LETTERS);
    var q1Acc = q1Key.altered[q1Letter] || 0;
    var q1Note = makeNote(q1Letter, q1Acc, 4);
    questions.push({
      id: 1,
      kind: "sight",
      clef: "treble",
      keySig: q1Key,
      octaveBase: 4,
      notes: [q1Note],
      targetNote: q1Note,
      preferFlat: q1Key.type < 0 || q1Acc < 0,
    });

    // Q2: Sight-reading (Bass clef C3..B3 with key sig or explicit accidental)
    var q2Key = pickFrom(rng, [KEY_SIGS[1], KEY_SIGS[2], KEY_SIGS[3], KEY_SIGS[4]]);
    var q2Letter = pickFrom(rng, LETTERS);
    var q2KeyAcc = q2Key.altered[q2Letter] || 0;
    var q2UseExplicit = rng() < 0.45 && q2KeyAcc === 0 && q2Letter !== "E" && q2Letter !== "B";
    var q2Acc = q2UseExplicit ? (q2Key.type < 0 ? -1 : 1) : q2KeyAcc;
    // Keep within C3 (48)..B3 (59) so single 1-octave keyboard matches cleanly
    if (q2Letter === "C" && q2Acc === -1) q2Acc = 0;
    if (q2Letter === "B" && q2Acc === 1) q2Acc = 0;
    var q2Note = makeNote(q2Letter, q2Acc, 3);
    questions.push({
      id: 2,
      kind: "sight",
      clef: "bass",
      keySig: q2Key,
      octaveBase: 3,
      notes: [q2Note],
      targetNote: q2Note,
      preferFlat: q2Key.type < 0 || q2Acc < 0,
    });

    // Q3: Melodic Interval Ear Training (root C4..E4, target <= B4 so both fit in C4–B4)
    var q3RootLetter = pickFrom(rng, ["C", "D", "E"]);
    var q3Root = makeNote(q3RootLetter, 0, 4);
    var q3Candidates = INTERVAL_DEFS.filter(function (iv) {
      return q3Root.midi + iv.semitones <= 71;
    });
    var q3Iv = pickFrom(rng, q3Candidates);
    var q3Target = spellAbove(q3Root, q3Iv.letterSteps, q3Iv.semitones);
    questions.push({
      id: 3,
      kind: "interval",
      playMode: "melodic",
      clef: "treble",
      keySig: KEY_SIGS[0],
      octaveBase: 4,
      rootNote: q3Root,
      targetNote: q3Target,
      interval: q3Iv,
      notes: [q3Root, q3Target],
      preferFlat: q3Target.accidental < 0,
    });

    // Q4: Harmonic Interval Ear Training (different interval from Q3, inside C4..B4)
    var q4RootLetter = pickFrom(rng, ["C", "D", "F"]);
    var q4Root = makeNote(q4RootLetter, 0, 4);
    var q4Candidates = INTERVAL_DEFS.filter(function (iv) {
      return q4Root.midi + iv.semitones <= 71 && iv.id !== q3Iv.id;
    });
    var q4Iv = pickFrom(rng, q4Candidates);
    var q4Target = spellAbove(q4Root, q4Iv.letterSteps, q4Iv.semitones);
    questions.push({
      id: 4,
      kind: "interval",
      playMode: "harmonic",
      clef: "treble",
      keySig: KEY_SIGS[0],
      octaveBase: 4,
      rootNote: q4Root,
      targetNote: q4Target,
      interval: q4Iv,
      notes: [q4Root, q4Target],
      preferFlat: q4Target.accidental < 0,
    });

    // Q5: Chord Ear Training (Triad or 7th chord)
    var useSeventh = rng() < 0.4;
    var pool = useSeventh ? CHORD_DEFS.slice(4) : CHORD_DEFS.slice(0, 4);
    var q5Chord = pickFrom(rng, pool);
    var q5RootLetter = pickFrom(rng, ["C", "D", "F", "G"]);
    var q5Root = makeNote(q5RootLetter, 0, 4);
    var q5Notes = q5Chord.steps.map(function (st) {
      return spellAbove(q5Root, st[0], st[1]);
    });
    // Build 4 deterministic choice ids (triad pool has 4; seventh pool adds maj triad to reach 4)
    var choiceIds = useSeventh ? ["maj7", "dom7", "min7", "maj"] : ["maj", "min", "dim", "aug"];
    questions.push({
      id: 5,
      kind: "chord",
      clef: "treble",
      keySig: KEY_SIGS[0],
      octaveBase: 4,
      rootNote: q5Root,
      chordDef: q5Chord,
      choiceIds: choiceIds,
      notes: q5Notes,
      preferFlat: q5Notes.some(function (n) { return n.accidental < 0; }),
    });

    return questions;
  }

  /* ── Pure DOM SVG Staff Renderer ── */
  function svgEl(tag, attrs, text) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (typeof text === "string") {
      el.textContent = text;
    }
    return el;
  }

  // Staff bottom line diatonic index:
  // Treble bottom line = E4 (4*7 + 2 = 30), top line = F5 (38)
  // Bass bottom line   = G2 (2*7 + 4 = 18), top line = A3 (26)
  function diatonicToY(diatonic, clef) {
    var bottomLineDiatonic = clef === "bass" ? 18 : 30;
    var stepsFromBottom = diatonic - bottomLineDiatonic;
    // Bottom line is at y = 96; each diatonic step goes up by 6px
    return 96 - stepsFromBottom * 6;
  }

  function renderStaffSvg(container, q, revealed, stateClass) {
    while (container.firstChild) container.removeChild(container.firstChild);

    var svg = svgEl("svg", {
      class: "staff-svg",
      viewBox: "0 0 560 144",
      role: "img",
      "aria-label": q.clef === "bass" ? "Bass clef musical staff" : "Treble clef musical staff",
    });

    // Subtle cream-white parchment backing inside SVG
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 560, height: 144, fill: "transparent" }));

    // 5 horizontal staff lines (y = 48, 60, 72, 84, 96)
    var lineYs = [48, 60, 72, 84, 96];
    for (var i = 0; i < lineYs.length; i++) {
      svg.appendChild(
        svgEl("line", {
          x1: 24,
          y1: lineYs[i],
          x2: 536,
          y2: lineYs[i],
          stroke: "#231C20",
          "stroke-width": 1.4,
        })
      );
    }

    // Left & right double barlines
    svg.appendChild(svgEl("line", { x1: 24, y1: 48, x2: 24, y2: 96, stroke: "#141115", "stroke-width": 2 }));
    svg.appendChild(svgEl("line", { x1: 530, y1: 48, x2: 530, y2: 96, stroke: "#141115", "stroke-width": 1.3 }));
    svg.appendChild(svgEl("line", { x1: 536, y1: 48, x2: 536, y2: 96, stroke: "#141115", "stroke-width": 3.4 }));

    // Clef symbol
    if (q.clef === "bass") {
      svg.appendChild(
        svgEl(
          "text",
          {
            x: 34,
            y: 88,
            "font-size": 52,
            "font-family": "Georgia, 'Times New Roman', serif",
            fill: "#141115",
          },
          "\uD834\uDD22"
        )
      );
    } else {
      svg.appendChild(
        svgEl(
          "text",
          {
            x: 34,
            y: 95,
            "font-size": 68,
            "font-family": "Georgia, 'Times New Roman', serif",
            fill: "#141115",
          },
          "\uD834\uDD1E"
        )
      );
    }

    // Key signature sharps or flats
    var ks = q.keySig;
    if (ks && ks.count > 0) {
      var sharpPosTreble = [38, 35]; // F5, C5
      var sharpPosBass = [24, 21];   // F3, C3
      var flatPosTreble = [34, 37];  // B4, E5
      var flatPosBass = [20, 23];    // B2, E3
      var posList =
        ks.type > 0
          ? q.clef === "bass" ? sharpPosBass : sharpPosTreble
          : q.clef === "bass" ? flatPosBass : flatPosTreble;
      var glyph = ks.type > 0 ? "♯" : "♭";
      for (var k = 0; k < ks.count; k++) {
        var ky = diatonicToY(posList[k], q.clef);
        svg.appendChild(
          svgEl(
            "text",
            {
              x: 92 + k * 14,
              y: ky + 7,
              "font-size": 22,
              "font-weight": "700",
              "font-family": "Georgia, serif",
              fill: "#261015",
            },
            glyph
          )
        );
      }
    }

    // If Ear-Training and not yet answered, render resonant acoustic wave motif
    if (q.kind !== "sight" && !revealed) {
      var cx = 290;
      var cy = 72;
      svg.appendChild(svgEl("circle", { cx: cx, cy: cy, r: 9, fill: "#261015" }));
      svg.appendChild(svgEl("circle", { cx: cx, cy: cy, r: 4, fill: "#E2B455" }));
      var radii = [20, 34, 48];
      for (var r = 0; r < radii.length; r++) {
        var rad = radii[r];
        svg.appendChild(
          svgEl("path", {
            d: "M " + (cx - rad) + " " + (cy - 18) + " A " + rad + " " + rad + " 0 0 0 " + (cx - rad) + " " + (cy + 18),
            fill: "none",
            stroke: "#8B1D2C",
            "stroke-width": 2.4 - r * 0.4,
            "stroke-linecap": "round",
            opacity: String(0.85 - r * 0.2),
          })
        );
        svg.appendChild(
          svgEl("path", {
            d: "M " + (cx + rad) + " " + (cy - 18) + " A " + rad + " " + rad + " 0 0 1 " + (cx + rad) + " " + (cy + 18),
            fill: "none",
            stroke: "#8B1D2C",
            "stroke-width": 2.4 - r * 0.4,
            "stroke-linecap": "round",
            opacity: String(0.85 - r * 0.2),
          })
        );
      }
      container.appendChild(svg);
      return;
    }

    // Draw note(s)
    var fillCol =
      stateClass === "correct"
        ? "#059669"
        : stateClass === "wrong"
          ? "#E11D48"
          : "#141115";

    var notes = q.notes || [];
    var isMelodicPair = q.kind === "interval" && q.playMode === "melodic" && notes.length === 2;
    var baseX = isMelodicPair ? 245 : 290;

    for (var idx = 0; idx < notes.length; idx++) {
      var n = notes[idx];
      var ny = diatonicToY(n.diatonic, q.clef);
      var nx = isMelodicPair ? baseX + idx * 88 : baseX;

      // Offset second-interval chord tones slightly right to avoid overlap
      if (!isMelodicPair && idx > 0 && Math.abs(n.diatonic - notes[idx - 1].diatonic) === 1) {
        nx += 16;
      }

      // Ledger lines below bottom line (y > 96) or above top line (y < 48)
      if (ny > 96) {
        for (var ly = 108; ly <= ny; ly += 12) {
          svg.appendChild(
            svgEl("line", {
              x1: nx - 16,
              y1: ly,
              x2: nx + 16,
              y2: ly,
              stroke: "#141115",
              "stroke-width": 1.6,
            })
          );
        }
      } else if (ny < 48) {
        for (var uy = 36; uy >= ny; uy -= 12) {
          svg.appendChild(
            svgEl("line", {
              x1: nx - 16,
              y1: uy,
              x2: nx + 16,
              y2: uy,
              stroke: "#141115",
              "stroke-width": 1.6,
            })
          );
        }
      }

      // Accidental glyph if different from active key signature
      var keyAcc = q.keySig && q.keySig.altered ? q.keySig.altered[n.letter] || 0 : 0;
      if (n.accidental !== keyAcc) {
        var accChar = n.accidental === 1 ? "♯" : n.accidental === -1 ? "♭" : "♮";
        svg.appendChild(
          svgEl(
            "text",
            {
              x: nx - 26,
              y: ny + 7,
              "font-size": 22,
              "font-weight": "700",
              "font-family": "Georgia, serif",
              fill: fillCol,
            },
            accChar
          )
        );
      }

      // Tilted engraved notehead
      svg.appendChild(
        svgEl("ellipse", {
          cx: nx,
          cy: ny,
          rx: 8.6,
          ry: 6.1,
          transform: "rotate(-18 " + nx + " " + ny + ")",
          fill: fillCol,
        })
      );

      // Stem for single note or melodic interval notes
      if (notes.length === 1 || isMelodicPair) {
        var stemDown = ny <= 72;
        var sx = stemDown ? nx - 7.8 : nx + 7.8;
        var sy2 = stemDown ? ny + 38 : ny - 38;
        svg.appendChild(
          svgEl("line", {
            x1: sx,
            y1: ny,
            x2: sx,
            y2: sy2,
            stroke: fillCol,
            "stroke-width": 1.8,
          })
        );
      }
    }

    // Shared stem for harmonic interval or chord
    if (notes.length >= 2 && !isMelodicPair) {
      var ys = notes.map(function (n) { return diatonicToY(n.diatonic, q.clef); });
      var minY = Math.min.apply(null, ys);
      var maxY = Math.max.apply(null, ys);
      var avgY = (minY + maxY) / 2;
      var down = avgY <= 72;
      var stemX = down ? baseX - 7.8 : baseX + 7.8;
      var stemStart = down ? minY : maxY;
      var stemEnd = down ? maxY + 34 : minY - 34;
      svg.appendChild(
        svgEl("line", {
          x1: stemX,
          y1: stemStart,
          x2: stemX,
          y2: stemEnd,
          stroke: fillCol,
          "stroke-width": 1.8,
        })
      );
    }

    container.appendChild(svg);
  }

  /* ── 1080x1920 9:16 Concert Recital Score Card PNG Export ── */
  function exportRecitalPng(state, T, notation) {
    var canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1920;
    var ctx = canvas.getContext("2d");
    if (!ctx) return false;

    // 1. Opaque Deep Concert Rosewood background (minAlpha=255)
    ctx.fillStyle = "#261015";
    ctx.fillRect(0, 0, 1080, 1920);

    // Subtle radial spotlight
    var grad = ctx.createRadialGradient(540, 420, 60, 540, 620, 820);
    grad.addColorStop(0, "rgba(139, 29, 44, 0.42)");
    grad.addColorStop(1, "rgba(27, 10, 14, 0.25)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1920);

    // Brass double border frame (inside 174px top/bottom safe zones)
    ctx.strokeStyle = "rgba(226, 180, 85, 0.55)";
    ctx.lineWidth = 3;
    ctx.strokeRect(72, 180, 936, 1560);
    ctx.strokeStyle = "rgba(226, 180, 85, 0.24)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(86, 194, 908, 1532);

    // Top Emblem & Title
    ctx.textAlign = "center";
    ctx.fillStyle = "#E2B455";
    ctx.font = "700 28px 'JetBrains Mono', monospace";
    ctx.fillText("NOTEGRAND  ·  RECITAL PROGRAM", 540, 266);

    ctx.fillStyle = "#F9F4EC";
    ctx.font = "700 58px Georgia, serif";
    ctx.fillText(T.recitalTitle, 540, 344);

    ctx.fillStyle = "#D6C2C6";
    ctx.font = "600 26px 'JetBrains Mono', monospace";
    ctx.fillText("SEED " + state.seed + "  ·  A4 " + global.NoteGrandAudio.getA4() + " Hz", 540, 396);

    // Pure White Staff Ribbon Card
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(126, 442, 828, 224);
    ctx.strokeStyle = "#E2B455";
    ctx.lineWidth = 3;
    ctx.strokeRect(126, 442, 828, 224);

    // Draw 5 staff lines & the 5 question notes across the ribbon
    ctx.strokeStyle = "#231C20";
    ctx.lineWidth = 2;
    for (var l = 0; l < 5; l++) {
      var ly = 512 + l * 22;
      ctx.beginPath();
      ctx.moveTo(164, ly);
      ctx.lineTo(916, ly);
      ctx.stroke();
    }
    for (var qi = 0; qi < state.results.length; qi++) {
      var res = state.results[qi];
      var qx = 240 + qi * 150;
      var qy = 512 + ((qi * 2 + 1) % 5) * 18;
      ctx.fillStyle = res.ok ? "#059669" : "#E11D48";
      ctx.beginPath();
      ctx.ellipse(qx, qy, 14, 10, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = res.ok ? "#059669" : "#E11D48";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(qx + 12, qy);
      ctx.lineTo(qx + 12, qy - 54);
      ctx.stroke();
    }

    // Grade Brass Seal
    var correctCount = state.results.filter(function (r) { return r.ok; }).length;
    var acc = Math.round((correctCount / state.questions.length) * 100);
    var avgSec = (
      state.results.reduce(function (sum, r) { return sum + r.elapsedMs; }, 0) /
      Math.max(1, state.results.length) /
      1000
    ).toFixed(2);
    var grade = acc >= 100 ? "S" : acc >= 80 ? "A" : acc >= 60 ? "B" : "C";

    ctx.beginPath();
    ctx.arc(540, 820, 102, 0, Math.PI * 2);
    ctx.fillStyle = "#1B0A0E";
    ctx.fill();
    ctx.strokeStyle = "#E2B455";
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.fillStyle = "#E2B455";
    ctx.font = "700 108px Georgia, serif";
    ctx.fillText(grade, 540, 846);
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.fillText(T.gradeLabel, 540, 886);

    // Big Accuracy & Speed KPIs
    ctx.fillStyle = "#F9F4EC";
    ctx.font = "700 54px 'JetBrains Mono', monospace";
    ctx.fillText(acc + "%  ·  " + avgSec + "s", 540, 1004);

    // 3-Dojo Progress Bars
    var sightRes = state.results.filter(function (r) { return r.kind === "sight"; });
    var intRes = state.results.filter(function (r) { return r.kind === "interval"; });
    var chordRes = state.results.filter(function (r) { return r.kind === "chord"; });
    var bars = [
      { label: T.sightBadge, ok: sightRes.filter(function (r) { return r.ok; }).length, total: sightRes.length },
      { label: T.intervalBadge, ok: intRes.filter(function (r) { return r.ok; }).length, total: intRes.length },
      { label: T.chordBadge, ok: chordRes.filter(function (r) { return r.ok; }).length, total: chordRes.length },
    ];

    for (var b = 0; b < bars.length; b++) {
      var by = 1094 + b * 102;
      var ratio = bars[b].total ? bars[b].ok / bars[b].total : 0;
      ctx.textAlign = "left";
      ctx.fillStyle = "#F9F4EC";
      ctx.font = "700 28px sans-serif";
      ctx.fillText(bars[b].label, 146, by);
      ctx.textAlign = "right";
      ctx.fillStyle = "#E2B455";
      ctx.font = "700 28px 'JetBrains Mono', monospace";
      ctx.fillText(bars[b].ok + " / " + bars[b].total, 934, by);

      ctx.fillStyle = "rgba(249, 244, 236, 0.12)";
      ctx.fillRect(146, by + 18, 788, 22);
      ctx.fillStyle = "#E2B455";
      ctx.fillRect(146, by + 18, Math.round(788 * ratio), 22);
    }

    // Red Felt Strip Accent
    ctx.fillStyle = "#8B1D2C";
    ctx.fillRect(146, 1438, 788, 12);

    // Mini 1-Octave Ivory/Ebony Keyboard Silhouette
    var kw = 788 / 7;
    for (var w = 0; w < 7; w++) {
      ctx.fillStyle = "#FDFBF7";
      ctx.fillRect(146 + w * kw, 1450, kw - 4, 118);
    }
    var bOffsets = [1, 2, 4, 5, 6];
    for (var bk = 0; bk < bOffsets.length; bk++) {
      ctx.fillStyle = "#1B181E";
      ctx.fillRect(146 + bOffsets[bk] * kw - 26, 1450, 48, 72);
    }

    // 2-Line Footer inside safe zone
    ctx.textAlign = "center";
    ctx.fillStyle = "#E2B455";
    ctx.font = "700 32px 'JetBrains Mono', monospace";
    ctx.fillText("devluce-studio.web.app/notegrand", 540, 1656);
    ctx.fillStyle = "#D6C2C6";
    ctx.font = "600 26px sans-serif";
    ctx.fillText(T.pngFooterSub + " · " + notation.toUpperCase(), 540, 1702);

    var url = canvas.toDataURL("image/png");
    var a = document.createElement("a");
    a.href = url;
    a.download = "notegrand-recital-" + state.seed + ".png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  }

  /* ── Main Interactive Studio Controller ── */
  function initStudio() {
    var root = document.getElementById("notegrand-demo");
    if (!root) return;

    var langKey = root.getAttribute("data-lang") || "en";
    var T = I18N[langKey] || I18N.en;

    var defaultNotation =
      langKey === "ko"
        ? "ko"
        : langKey === "ja"
          ? "ja"
          : langKey === "es"
            ? "solfege"
            : langKey === "de"
              ? "de"
              : "cde";

    // URL ?daily=YYYY-MM-DD seed sync
    var seedStr = getTodayIso();
    try {
      var params = new URLSearchParams(global.location.search);
      var qDaily = params.get("daily");
      if (qDaily && /^\d{4}-\d{2}-\d{2}$/.test(qDaily)) {
        seedStr = qDaily;
      }
    } catch (_) {}

    var state = {
      seed: seedStr,
      seedNonce: 0,
      notation: defaultNotation,
      questions: buildQuestionSet(seedStr),
      idx: 0,
      answered: false,
      qStartMs: Date.now(),
      results: [],
    };

    var elSeed = root.querySelector('[data-role="seed-badge"]');
    var elCounter = root.querySelector('[data-role="q-counter"]');
    var elDots = root.querySelector('[data-role="q-dots"]');
    var elDojoPill = root.querySelector('[data-role="dojo-pill"]');
    var elScoreMeta = root.querySelector('[data-role="score-meta"]');
    var elPrompt = root.querySelector('[data-role="score-prompt"]');
    var elStaffWrap = root.querySelector('[data-role="staff-wrap"]');
    var elPlayBtn = root.querySelector('[data-role="play-btn"]');
    var elArpBtn = root.querySelector('[data-role="arp-btn"]');
    var elOctaveInd = root.querySelector('[data-role="octave-indicator"]');
    var elChoicePads = root.querySelector('[data-role="choice-pads"]');
    var elFeedback = root.querySelector('[data-role="feedback-strip"]');
    var elFeedbackText = root.querySelector('[data-role="feedback-text"]');
    var elFeedbackSub = root.querySelector('[data-role="feedback-sub"]');
    var elNextBtn = root.querySelector('[data-role="next-btn"]');
    var elKeyboard = root.querySelector('[data-role="piano-keyboard"]');
    var elKeyboardHint = root.querySelector('[data-role="keyboard-hint"]');
    var elDrillPane = root.querySelector('[data-role="drill-pane"]');
    var elRecitalPanel = root.querySelector('[data-role="recital-panel"]');
    var elRecitalTitle = root.querySelector('[data-role="recital-title"]');
    var elRecitalSub = root.querySelector('[data-role="recital-sub"]');
    var elGradeLetter = root.querySelector('[data-role="grade-letter"]');
    var elGradeLabel = root.querySelector('[data-role="grade-label"]');
    var elRecitalKpis = root.querySelector('[data-role="recital-kpis"]');
    var elRecitalLedger = root.querySelector('[data-role="recital-ledger"]');
    var elToast = root.querySelector('[data-role="demo-toast"]');
    var elNewSetBtn = root.querySelector('[data-role="new-set-btn"]');
    var elPngBtn = root.querySelector('[data-role="png-btn"]');
    var elCopyBtn = root.querySelector('[data-role="copy-link-btn"]');
    var elReplayAllBtn = root.querySelector('[data-role="replay-btn"]');

    var toastTimer = null;
    function showToast(msg) {
      if (!elToast) return;
      elToast.textContent = msg;
      elToast.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        elToast.hidden = true;
      }, 2800);
    }

    function playQuestionAudio(q, modeOverride) {
      if (!global.NoteGrandAudio) return;
      if (q.kind === "sight") {
        global.NoteGrandAudio.playNote(q.targetNote.midi, { duration: 1.05 });
      } else if (q.kind === "interval") {
        global.NoteGrandAudio.playInterval(q.rootNote.midi, q.targetNote.midi, modeOverride || q.playMode);
      } else if (q.kind === "chord") {
        var midis = q.notes.map(function (n) { return n.midi; });
        global.NoteGrandAudio.playChord(midis, modeOverride || "harmonic");
      }
    }

    function answerTextFor(q) {
      if (q.kind === "sight") {
        return formatPitch(q.targetNote, state.notation, true);
      }
      if (q.kind === "interval") {
        var ivName = T.intervals[q.interval.id] || q.interval.id;
        return (
          ivName +
          " (" +
          formatPitch(q.rootNote, state.notation, true) +
          " → " +
          formatPitch(q.targetNote, state.notation, true) +
          ")"
        );
      }
      var chInfo = T.chords[q.chordDef.id] || [q.chordDef.id, ""];
      var rootStr = formatPitch(q.rootNote, state.notation, false);
      return rootStr + " " + chInfo[0];
    }

    function renderDots() {
      while (elDots.firstChild) elDots.removeChild(elDots.firstChild);
      for (var i = 0; i < state.questions.length; i++) {
        var dot = document.createElement("span");
        dot.className = "q-dot";
        if (i < state.results.length) {
          dot.classList.add(state.results[i].ok ? "is-correct" : "is-wrong");
        } else if (i === state.idx && !elDrillPane.hidden) {
          dot.classList.add("is-current");
        }
        elDots.appendChild(dot);
      }
    }

    // Build 1-octave 3D keyboard (7 white + 5 black keys)
    var WHITE_PCS = [0, 2, 4, 5, 7, 9, 11];
    var BLACK_PCS = [1, 3, 6, 8, 10];
    var KBD_MAP = {
      a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11,
    };
    var PC_TO_KBD = {
      0: "A", 1: "W", 2: "S", 3: "E", 4: "D", 5: "F", 6: "T", 7: "G", 8: "Y", 9: "H", 10: "U", 11: "J",
    };

    function renderKeyboard(q, highlightMap) {
      while (elKeyboard.firstChild) elKeyboard.removeChild(elKeyboard.firstChild);
      var baseMidi = (q.octaveBase + 1) * 12;

      function createKeyBtn(pc, isBlack) {
        var midi = baseMidi + pc;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = isBlack ? "piano-key--black" : "piano-key--white";
        btn.setAttribute("data-pc", String(pc));
        btn.setAttribute("data-midi", String(midi));

        var lblText = keyLabelForPc(pc, state.notation, q.preferFlat);
        btn.setAttribute("aria-label", lblText + String(q.octaveBase));

        if (highlightMap && highlightMap[pc]) {
          btn.classList.add(highlightMap[pc]);
        }

        // Brass root dot on interval ear training questions
        if (q.kind === "interval" && q.rootNote && q.rootNote.pc === pc) {
          var dot = document.createElement("span");
          dot.className = "key-root-dot";
          dot.setAttribute("aria-hidden", "true");
          btn.appendChild(dot);
        }

        var lbl = document.createElement("span");
        lbl.className = "key-label";
        lbl.textContent = lblText;
        btn.appendChild(lbl);

        var kbd = document.createElement("span");
        kbd.className = "key-kbd";
        kbd.textContent = PC_TO_KBD[pc];
        btn.appendChild(kbd);

        btn.addEventListener("pointerdown", function (ev) {
          ev.preventDefault();
          handleKeyPress(pc, midi, btn);
        });
        btn.addEventListener("click", function (ev) {
          // Support keyboard Enter/Space activation (detail === 0)
          if (ev.detail === 0) {
            handleKeyPress(pc, midi, btn);
          }
        });
        return btn;
      }

      for (var w = 0; w < WHITE_PCS.length; w++) {
        elKeyboard.appendChild(createKeyBtn(WHITE_PCS[w], false));
      }
      for (var b = 0; b < BLACK_PCS.length; b++) {
        elKeyboard.appendChild(createKeyBtn(BLACK_PCS[b], true));
      }

      var lowLabel = keyLabelForPc(0, state.notation, false) + String(q.octaveBase);
      var highLabel = keyLabelForPc(11, state.notation, false) + String(q.octaveBase);
      elOctaveInd.textContent = T.octaveLabel.replace("{low}", lowLabel).replace("{high}", highLabel);
      elKeyboardHint.textContent = T.keyboardHint;
    }

    function flashPressed(btn) {
      if (!btn) return;
      btn.classList.add("is-pressed");
      setTimeout(function () {
        btn.classList.remove("is-pressed");
      }, 150);
    }

    function handleKeyPress(pc, midi, btn) {
      var q = state.questions[state.idx];
      if (!q || elDrillPane.hidden) return;
      flashPressed(btn);

      if (global.NoteGrandAudio) {
        global.NoteGrandAudio.playNote(midi, { duration: 0.9 });
      }

      // On chord questions or already-answered questions, keys act as live audition piano
      if (q.kind === "chord" || state.answered) return;

      var ok = pc === q.targetNote.pc;
      var elapsedMs = Math.max(150, Date.now() - state.qStartMs);
      state.answered = true;
      state.results.push({
        id: q.id,
        kind: q.kind,
        ok: ok,
        elapsedMs: elapsedMs,
        question: q,
      });

      var hl = {};
      hl[q.targetNote.pc] = "is-correct";
      if (!ok) {
        hl[pc] = "is-wrong";
      }
      renderKeyboard(q, hl);
      renderStaffSvg(elStaffWrap, q, true, ok ? "correct" : "wrong");
      showFeedback(q, ok);
      renderDots();
    }

    function handleChordChoice(choiceId) {
      var q = state.questions[state.idx];
      if (!q || q.kind !== "chord" || state.answered) return;

      var ok = choiceId === q.chordDef.id;
      var elapsedMs = Math.max(150, Date.now() - state.qStartMs);
      state.answered = true;
      state.results.push({
        id: q.id,
        kind: q.kind,
        ok: ok,
        elapsedMs: elapsedMs,
        question: q,
      });

      // Style pads
      var pads = elChoicePads.querySelectorAll("button[data-chord-id]");
      for (var i = 0; i < pads.length; i++) {
        var cid = pads[i].getAttribute("data-chord-id");
        pads[i].disabled = true;
        if (cid === q.chordDef.id) {
          pads[i].classList.add("is-correct");
        } else if (cid === choiceId && !ok) {
          pads[i].classList.add("is-wrong");
        }
      }

      // Light up all chord tones on 1-octave keyboard + reveal chord on staff
      var hl = {};
      for (var k = 0; k < q.notes.length; k++) {
        hl[q.notes[k].pc] = ok ? "is-correct" : "is-highlight";
      }
      renderKeyboard(q, hl);
      renderStaffSvg(elStaffWrap, q, true, ok ? "correct" : "wrong");
      playQuestionAudio(q, "arpeggio");
      showFeedback(q, ok);
      renderDots();
    }

    function showFeedback(q, ok) {
      var ans = answerTextFor(q);
      elFeedback.classList.remove("is-correct", "is-wrong");
      elFeedback.classList.add(ok ? "is-correct" : "is-wrong");
      elFeedbackText.textContent = ok ? T.correctVerdict : T.wrongVerdict.replace("{ans}", ans);
      elFeedbackSub.textContent = ans;
      elNextBtn.textContent = state.idx + 1 < state.questions.length ? T.nextQ : T.viewRecital;
      elFeedback.hidden = false;
    }

    function renderChordPads(q) {
      while (elChoicePads.firstChild) elChoicePads.removeChild(elChoicePads.firstChild);
      if (q.kind !== "chord") {
        elChoicePads.hidden = true;
        return;
      }
      elChoicePads.hidden = false;
      for (var i = 0; i < q.choiceIds.length; i++) {
        (function (cid) {
          var meta = T.chords[cid] || [cid, ""];
          var pad = document.createElement("button");
          pad.type = "button";
          pad.className = "choice-pad";
          pad.setAttribute("data-chord-id", cid);

          var main = document.createElement("span");
          main.textContent = meta[0];
          pad.appendChild(main);

          var sub = document.createElement("span");
          sub.className = "choice-pad__sub";
          sub.textContent = meta[1];
          pad.appendChild(sub);

          pad.addEventListener("click", function () {
            handleChordChoice(cid);
          });
          elChoicePads.appendChild(pad);
        })(q.choiceIds[i]);
      }
    }

    function renderCurrentQuestion() {
      var q = state.questions[state.idx];
      state.answered = false;
      state.qStartMs = Date.now();

      elDrillPane.hidden = false;
      elRecitalPanel.hidden = true;
      elFeedback.hidden = true;

      elSeed.textContent = state.seed;
      elCounter.textContent = T.qCounter
        .replace("{i}", String(state.idx + 1))
        .replace("{n}", String(state.questions.length));

      if (q.kind === "sight") {
        elDojoPill.textContent = T.sightBadge;
        elScoreMeta.textContent =
          (q.clef === "bass" ? T.bass : T.treble) + " · " + T.keyPrefix + " " + q.keySig.label;
        elPrompt.textContent = T.promptSight;
        elPlayBtn.textContent = "▶ " + T.playSound;
        elArpBtn.hidden = true;
      } else if (q.kind === "interval") {
        elDojoPill.textContent = T.intervalBadge;
        elScoreMeta.textContent =
          (q.playMode === "harmonic" ? T.harmonic : T.melodic) +
          " · " +
          formatPitch(q.rootNote, state.notation, true);
        elPrompt.textContent = T.promptInterval;
        elPlayBtn.textContent = "▶ " + T.replay;
        elArpBtn.hidden = true;
      } else {
        elDojoPill.textContent = T.chordBadge;
        elScoreMeta.textContent = formatPitch(q.rootNote, state.notation, false) + " · Polyphonic";
        elPrompt.textContent = T.promptChord;
        elPlayBtn.textContent = "▶ " + T.replay;
        elArpBtn.textContent = "♪ " + T.arpeggio;
        elArpBtn.hidden = false;
      }

      renderStaffSvg(elStaffWrap, q, q.kind === "sight", "");
      renderChordPads(q);
      renderKeyboard(q, null);
      renderDots();

      // Auto-play sound on ear-training questions after user has interacted
      if (q.kind !== "sight" && state.idx > 0) {
        playQuestionAudio(q);
      }
    }

    function renderRecitalReport() {
      elDrillPane.hidden = true;
      elRecitalPanel.hidden = false;
      renderDots();

      var total = state.questions.length;
      var okCount = state.results.filter(function (r) { return r.ok; }).length;
      var acc = Math.round((okCount / total) * 100);
      var avgSec = (
        state.results.reduce(function (s, r) { return s + r.elapsedMs; }, 0) /
        Math.max(1, state.results.length) /
        1000
      ).toFixed(2);
      var grade = acc >= 100 ? "S" : acc >= 80 ? "A" : acc >= 60 ? "B" : "C";

      var sightOk = state.results.filter(function (r) { return r.kind === "sight" && r.ok; }).length;
      var sightTot = state.results.filter(function (r) { return r.kind === "sight"; }).length;
      var earOk = state.results.filter(function (r) { return r.kind !== "sight" && r.ok; }).length;
      var earTot = state.results.filter(function (r) { return r.kind !== "sight"; }).length;

      elRecitalTitle.textContent = T.recitalTitle;
      elRecitalSub.textContent = T.recitalSub.replace("{seed}", state.seed);
      elGradeLetter.textContent = grade;
      elGradeLabel.textContent = T.gradeLabel;

      // KPIs
      while (elRecitalKpis.firstChild) elRecitalKpis.removeChild(elRecitalKpis.firstChild);
      var kpis = [
        [T.kpiAcc, acc + "% (" + okCount + "/" + total + ")"],
        [T.kpiSpeed, T.speedUnit.replace("{s}", avgSec)],
        [T.kpiSight, sightOk + " / " + sightTot],
        [T.kpiEar, earOk + " / " + earTot],
      ];
      for (var k = 0; k < kpis.length; k++) {
        var cell = document.createElement("div");
        cell.className = "kpi-cell";
        var kl = document.createElement("div");
        kl.className = "kpi-cell__label";
        kl.textContent = kpis[k][0];
        var kv = document.createElement("div");
        kv.className = "kpi-cell__val tabular";
        kv.textContent = kpis[k][1];
        cell.appendChild(kl);
        cell.appendChild(kv);
        elRecitalKpis.appendChild(cell);
      }

      // Per-question 1-tap replay ledger
      while (elRecitalLedger.firstChild) elRecitalLedger.removeChild(elRecitalLedger.firstChild);
      for (var i = 0; i < state.results.length; i++) {
        (function (res, num) {
          var row = document.createElement("div");
          row.className = "ledger-row";

          var info = document.createElement("div");
          info.className = "ledger-row__info";

          var badge = document.createElement("span");
          badge.className = "ledger-badge " + (res.ok ? "ledger-badge--ok" : "ledger-badge--miss");
          badge.textContent = "Q" + String(num) + (res.ok ? " ✓" : " ✕");
          info.appendChild(badge);

          var desc = document.createElement("span");
          var tag =
            res.kind === "sight"
              ? T.sightBadge
              : res.kind === "interval"
                ? T.intervalBadge
                : T.chordBadge;
          desc.textContent = tag + " · " + answerTextFor(res.question);
          info.appendChild(desc);

          var replayBtn = document.createElement("button");
          replayBtn.type = "button";
          replayBtn.className = "btn btn--score btn--sm";
          replayBtn.textContent = "▶ " + T.replayItem;
          replayBtn.addEventListener("click", function () {
            playQuestionAudio(res.question);
          });

          row.appendChild(info);
          row.appendChild(replayBtn);
          elRecitalLedger.appendChild(row);
        })(state.results[i], i + 1);
      }
    }

    function startFreshSet() {
      state.seedNonce += 1;
      state.seed = getTodayIso() + "-" + String(state.seedNonce);
      state.questions = buildQuestionSet(state.seed);
      state.idx = 0;
      state.results = [];
      renderCurrentQuestion();
    }

    // Bind controls
    elPlayBtn.addEventListener("click", function () {
      var q = state.questions[state.idx];
      if (q) playQuestionAudio(q);
    });

    elArpBtn.addEventListener("click", function () {
      var q = state.questions[state.idx];
      if (q && q.kind === "chord") playQuestionAudio(q, "arpeggio");
    });

    elNextBtn.addEventListener("click", function () {
      if (state.idx + 1 < state.questions.length) {
        state.idx += 1;
        renderCurrentQuestion();
      } else {
        renderRecitalReport();
      }
    });

    if (elNewSetBtn) {
      elNewSetBtn.addEventListener("click", startFreshSet);
    }
    if (elReplayAllBtn) {
      elReplayAllBtn.addEventListener("click", startFreshSet);
    }
    if (elPngBtn) {
      elPngBtn.addEventListener("click", function () {
        exportRecitalPng(state, T, state.notation);
        showToast(T.toastPng);
      });
    }
    if (elCopyBtn) {
      elCopyBtn.addEventListener("click", function () {
        var base = global.location.origin + global.location.pathname;
        var url = base + "?daily=" + encodeURIComponent(getTodayIso());
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            showToast(T.toastCopied);
          }).catch(function () {
            showToast(url);
          });
        } else {
          showToast(url);
        }
      });
    }

    // Notation system chips (C-D-E, Do-Re-Mi, 도레미, ドレミ, DE H)
    var notationBtns = root.querySelectorAll("[data-notation]");
    function syncNotationChips() {
      for (var i = 0; i < notationBtns.length; i++) {
        var active = notationBtns[i].getAttribute("data-notation") === state.notation;
        notationBtns[i].classList.toggle("is-active", active);
        notationBtns[i].setAttribute("aria-pressed", active ? "true" : "false");
      }
    }
    for (var ni = 0; ni < notationBtns.length; ni++) {
      notationBtns[ni].addEventListener("click", function (ev) {
        var val = ev.currentTarget.getAttribute("data-notation");
        if (!val) return;
        state.notation = val;
        syncNotationChips();
        if (!elDrillPane.hidden) {
          var q = state.questions[state.idx];
          if (q) {
            renderKeyboard(q, null);
            if (q.kind === "interval") {
              elScoreMeta.textContent =
                (q.playMode === "harmonic" ? T.harmonic : T.melodic) +
                " · " +
                formatPitch(q.rootNote, state.notation, true);
            } else if (q.kind === "chord") {
              elScoreMeta.textContent = formatPitch(q.rootNote, state.notation, false) + " · Polyphonic";
            }
            if (state.answered) {
              elFeedbackSub.textContent = answerTextFor(q);
            }
          }
        } else {
          renderRecitalReport();
        }
      });
    }
    syncNotationChips();

    // Timbre selector (Grand / Warm EP / Harpsichord)
    var timbreBtns = root.querySelectorAll("[data-timbre]");
    for (var ti = 0; ti < timbreBtns.length; ti++) {
      timbreBtns[ti].addEventListener("click", function (ev) {
        var tName = ev.currentTarget.getAttribute("data-timbre");
        if (!tName || !global.NoteGrandAudio) return;
        global.NoteGrandAudio.setTimbre(tName);
        for (var j = 0; j < timbreBtns.length; j++) {
          var active = timbreBtns[j].getAttribute("data-timbre") === tName;
          timbreBtns[j].classList.toggle("is-active", active);
          timbreBtns[j].setAttribute("aria-pressed", active ? "true" : "false");
        }
        // Audition C4 preview note on timbre switch
        global.NoteGrandAudio.playNote(60, { duration: 0.65 });
      });
    }

    // A4 reference tuning toggle (440 / 442 Hz)
    var a4Btns = root.querySelectorAll("[data-a4]");
    for (var ai = 0; ai < a4Btns.length; ai++) {
      a4Btns[ai].addEventListener("click", function (ev) {
        var hz = Number(ev.currentTarget.getAttribute("data-a4"));
        if (!hz || !global.NoteGrandAudio) return;
        global.NoteGrandAudio.setA4(hz);
        for (var j = 0; j < a4Btns.length; j++) {
          var active = Number(a4Btns[j].getAttribute("data-a4")) === hz;
          a4Btns[j].classList.toggle("is-active", active);
          a4Btns[j].setAttribute("aria-pressed", active ? "true" : "false");
        }
        // Audition A4 reference tone
        global.NoteGrandAudio.playNote(69, { duration: 0.65 });
      });
    }

    // Desktop keyboard support (A W S E D F T G Y H U J + R to replay)
    document.addEventListener("keydown", function (ev) {
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea") return;
      var k = String(ev.key || "").toLowerCase();
      if (elDrillPane.hidden) return;
      var q = state.questions[state.idx];
      if (!q) return;

      if (k === "r") {
        ev.preventDefault();
        playQuestionAudio(q);
        return;
      }
      if (Object.prototype.hasOwnProperty.call(KBD_MAP, k)) {
        ev.preventDefault();
        var pc = KBD_MAP[k];
        var midi = (q.octaveBase + 1) * 12 + pc;
        var keyBtn = elKeyboard.querySelector('[data-pc="' + String(pc) + '"]');
        handleKeyPress(pc, midi, keyBtn);
      }
    });

    renderCurrentQuestion();
  }

  function boot() {
    initThemeToggle();
    initStudio();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
