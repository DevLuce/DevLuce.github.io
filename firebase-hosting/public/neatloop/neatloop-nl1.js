/**
 * NeatLoop Official Web NL1 Schedule Codec Engine
 * Bit-identical to `src/domain/nl1Codec.ts` (UTF-8 + URL-safe Base64 + JSON wire schema).
 * Works in browsers (`window.NeatLoopNL1`) and Node/Jest (`require('./neatloop-nl1.js')`).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NeatLoopNL1 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const NL1_PREFIX = 'NL1:';
  const NL1_VERSION = 1;
  const MAX_NL1_ROOMS = 20;
  const MAX_NL1_TASKS = 200;
  const MAX_NL1_NAME_LENGTH = 40;
  const MIN_NL1_CYCLE_DAYS = 1;
  const MAX_NL1_CYCLE_DAYS = 365;
  const MIN_NL1_ESTIMATED_MINUTES = 1;
  const MAX_NL1_ESTIMATED_MINUTES = 120;

  const ROOM_ICON_KEYS = [
    'kitchen',
    'bathroom',
    'bedroom',
    'living',
    'entryway',
    'laundry',
    'workspace',
    'balcony',
  ];
  const VALID_ROOM_ICON_SET = new Set(ROOM_ICON_KEYS);
  const VALID_PRESET_HINTS = new Set(['studio', 'couple', 'family', 'custom']);
  const BASE64URL_ALPHABET =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const BASE64URL_LOOKUP = {};
  for (let idx = 0; idx < BASE64URL_ALPHABET.length; idx += 1) {
    BASE64URL_LOOKUP[BASE64URL_ALPHABET[idx]] = idx;
  }

  const STANDARD_TASKS = {
    tidy_desk_table: { room: 'living', d: 2, m: 5, e: 1, en: '5-min desk & table tidy', ko: '책상·테이블 5분 정리', ja: 'テーブル・机の5分片付け', es: 'Ordenar mesa en 5 min', de: 'Tisch & Ablagen in 5 Min ordnen', 'zh-hant': '書桌與茶几 5 分鐘整理' },
    vacuum_living_floor: { room: 'living', d: 4, m: 10, e: 2, en: 'Vacuum living room floor', ko: '거실 바닥 청소기 돌리기', ja: 'リビングの床に掃除機をかける', es: 'Aspirar el suelo del salón', de: 'Wohnzimmerboden saugen', 'zh-hant': '吸塵客廳地板' },
    wipe_tv_shelves: { room: 'living', d: 7, m: 5, e: 1, en: 'Dust TV stand & shelves', ko: 'TV 장식장·선반 먼지 닦기', ja: 'テレビ台・棚のホコリ取り', es: 'Quitar polvo del mueble TV y estantes', de: 'TV-Board & Regale abstauben', 'zh-hant': '擦拭電視櫃與層架灰塵' },
    air_out_living: { room: 'living', d: 2, m: 3, e: 1, en: 'Open windows & air out room', ko: '거실 창문 열어 환기하기', ja: '窓を開けてリビング換気', es: 'Abrir ventanas y ventilar', de: 'Fenster öffnen & stoßlüften', 'zh-hant': '開窗通風換氣' },
    fluff_sofa_cushions: { room: 'living', d: 5, m: 4, e: 1, en: 'Tidy sofa & cushions', ko: '소파·쿠션 정돈하기', ja: 'ソファとクッションを整える', es: 'Acomodar sofá y cojines', de: 'Sofa & Kissen aufschütteln', 'zh-hant': '整理沙發與抱枕' },
    mop_living_floor: { room: 'living', d: 7, m: 15, e: 3, en: 'Mop living room floor', ko: '거실 바닥 물걸레질', ja: 'リビングの床を水拭き', es: 'Fregar el suelo del salón', de: 'Wohnzimmerboden feucht wischen', 'zh-hant': '濕拖客廳地板' },
    wash_dishes_sink: { room: 'kitchen', d: 1, m: 5, e: 1, en: 'Wash dishes & rinse sink', ko: '설거지 & 싱크대 헹구기', ja: '食器洗い＆シンクすすぎ', es: 'Lavar platos y enjuagar fregadero', de: 'Geschirr spülen & Spüle abspülen', 'zh-hant': '洗碗並沖淨水槽' },
    wipe_kitchen_counter: { room: 'kitchen', d: 2, m: 5, e: 1, en: 'Wipe kitchen counters', ko: '주방 조리대 닦기', ja: 'キッチンカウンター拭き', es: 'Limpiar encimeras de cocina', de: 'Küchenarbeitsplatte abwischen', 'zh-hant': '擦拭廚房流理台' },
    empty_kitchen_trash: { room: 'kitchen', d: 3, m: 4, e: 1, en: 'Empty trash & recycling', ko: '쓰레기·분리수거 비우기', ja: 'ゴミ出し・分別リセット', es: 'Sacar basura y reciclaje', de: 'Müll & Recycling leeren', 'zh-hant': '倒垃圾與資源回收' },
    wipe_stovetop: { room: 'kitchen', d: 5, m: 8, e: 2, en: 'Wipe stovetop & splashback', ko: '가스레인지·인덕션 닦기', ja: 'コンロ・壁面の油汚れ拭き', es: 'Limpiar placa y salpicadero', de: 'Herd & Spritzschutz reinigen', 'zh-hant': '擦拭爐台與防油牆面' },
    clean_microwave: { room: 'kitchen', d: 10, m: 6, e: 2, en: 'Wipe inside microwave', ko: '전자레인지 내부 닦기', ja: '電子レンジ庫内を拭く', es: 'Limpiar interior del microondas', de: 'Mikrowelle innen auswischen', 'zh-hant': '清潔微波爐內部' },
    wipe_fridge_handles: { room: 'kitchen', d: 7, m: 4, e: 1, en: 'Wipe fridge door & handles', ko: '냉장고 문·손잡이 닦기', ja: '冷蔵庫ドア・取っ手拭き', es: 'Limpiar puerta y asas de nevera', de: 'Kühlschranktür & Griffe abwischen', 'zh-hant': '擦拭冰箱門與把手' },
    mop_kitchen_floor: { room: 'kitchen', d: 7, m: 10, e: 2, en: 'Mop kitchen floor', ko: '주방 바닥 물걸레질', ja: 'キッチン床の水拭き', es: 'Fregar el suelo de la cocina', de: 'Küchenboden wischen', 'zh-hant': '濕拖廚房地板' },
    clean_sink_drain: { room: 'kitchen', d: 7, m: 6, e: 2, en: 'Clean kitchen sink drain', ko: '싱크대 배수구 세척', ja: 'シンク排水口の洗浄', es: 'Limpiar desagüe del fregadero', de: 'Spülenabfluss reinigen', 'zh-hant': '刷洗水槽排水口' },
    wipe_bathroom_mirror: { room: 'bathroom', d: 5, m: 4, e: 1, en: 'Wipe mirror & shelf', ko: '욕실 거울·선반 물기 제거', ja: '洗面鏡・棚の水滴拭き', es: 'Limpiar espejo y repisa', de: 'Spiegel & Ablage abwischen', 'zh-hant': '擦拭浴室鏡面與層架' },
    scrub_toilet: { room: 'bathroom', d: 5, m: 6, e: 2, en: 'Scrub toilet bowl', ko: '변기 솔질 청소', ja: 'トイレ便器のブラシ掃除', es: 'Limpiar inodoro con cepillo', de: 'Toilette gründlich reinigen', 'zh-hant': '刷洗馬桶' },
    clean_bathroom_sink: { room: 'bathroom', d: 4, m: 5, e: 1, en: 'Wipe bathroom sink & faucet', ko: '세면대·수전 물때 닦기', ja: '洗面台・蛇口の水垢拭き', es: 'Limpiar lavabo y grifo', de: 'Waschbecken & Armatur reinigen', 'zh-hant': '擦拭洗手台與水龍頭' },
    rinse_shower_floor: { room: 'bathroom', d: 7, m: 8, e: 2, en: 'Scrub shower floor & drain', ko: '샤워 바닥·배수구 헹구기', ja: '浴室床・排水口の掃除', es: 'Limpiar suelo y desagüe de ducha', de: 'Duschboden & Abfluss schrubben', 'zh-hant': '刷洗淋浴地板與排水孔' },
    swap_bath_towels: { room: 'bathroom', d: 4, m: 4, e: 1, en: 'Swap fresh bath towels', ko: '욕실 수건 새것으로 교체', ja: 'バスタオルを新しく交換', es: 'Cambiar toallas limpias', de: 'Frische Handtücher aufhängen', 'zh-hant': '更換乾淨浴巾' },
    scrub_shower_glass: { room: 'bathroom', d: 10, m: 10, e: 3, en: 'Clean shower glass & tiles', ko: '샤워부스 유리·타일 닦기', ja: 'シャワーガラス・タイル磨き', es: 'Limpiar mampara y azulejos', de: 'Duschglas & Fliesen reinigen', 'zh-hant': '清潔淋浴拉門玻璃與磁磚' },
    organize_shoes: { room: 'entryway', d: 4, m: 4, e: 1, en: 'Line up entryway shoes', ko: '현관 신발 가지런히 정리', ja: '玄関の靴をきれいに並べる', es: 'Ordenar zapatos de la entrada', de: 'Schuhe im Flur ordnen', 'zh-hant': '排整玄關鞋子' },
    sweep_entryway: { room: 'entryway', d: 5, m: 5, e: 1, en: 'Sweep entryway floor', ko: '현관 바닥 쓸고 닦기', ja: '玄関たたきの掃き掃除', es: 'Barrer suelo de la entrada', de: 'Eingangsbereich fegen', 'zh-hant': '清掃玄關地板' },
    wipe_door_handles: { room: 'entryway', d: 7, m: 3, e: 1, en: 'Wipe door handles & switches', ko: '문손잡이·스위치 닦기', ja: 'ドアノブ・スイッチ拭き', es: 'Limpiar pomos e interruptores', de: 'Türgriffe & Lichtschalter abwischen', 'zh-hant': '擦拭門把與開關面板' },
    sort_mail_packages: { room: 'entryway', d: 4, m: 4, e: 1, en: 'Sort mail & parcel boxes', ko: '우편물·택배 박스 정리', ja: '郵便物・宅配段ボール整理', es: 'Clasificar correo y paquetes', de: 'Post & Pakete sortieren', 'zh-hant': '整理信件與網購紙箱' },
    make_bed_tidy: { room: 'bedroom', d: 1, m: 3, e: 1, en: 'Make bed & smooth duvet', ko: '이불 정돈 & 침구 펴기', ja: 'ベッドメイク・布団を整える', es: 'Hacer la cama y estirar edredón', de: 'Bett machen & Decke glätten', 'zh-hant': '整理床鋪與棉被' },
    change_bed_sheets: { room: 'bedroom', d: 10, m: 10, e: 2, en: 'Change bed sheets & pillowcases', ko: '침대 시트·베개 커버 교체', ja: 'シーツ・枕カバー交換', es: 'Cambiar sábanas y fundas', de: 'Bettwäsche & Bezüge wechseln', 'zh-hant': '更換床單與枕頭套' },
    dust_nightstands: { room: 'bedroom', d: 7, m: 4, e: 1, en: 'Dust nightstands & lamps', ko: '협탁·조명 먼지 닦기', ja: 'ナイトテーブル・照明のホコリ取り', es: 'Quitar polvo de mesitas y lámparas', de: 'Nachttische & Lampen abstauben', 'zh-hant': '擦拭床頭櫃與檯燈灰塵' },
    vacuum_bedroom_floor: { room: 'bedroom', d: 5, m: 8, e: 2, en: 'Vacuum bedroom floor', ko: '침실 바닥 청소기 돌리기', ja: '寝室の床に掃除機をかける', es: 'Aspirar suelo del dormitorio', de: 'Schlafzimmerboden saugen', 'zh-hant': '吸塵臥室地板' },
    tidy_wardrobe_chair: { room: 'bedroom', d: 4, m: 5, e: 1, en: 'Clear clothes chair', ko: '의자 위 옷 정리하기', ja: '椅子に積もった服を片付ける', es: 'Despejar la silla de ropa', de: 'Kleiderstuhl aufräumen', 'zh-hant': '整理椅背堆放衣物' },
    air_out_bedding: { room: 'bedroom', d: 7, m: 5, e: 1, en: 'Air out pillows & blankets', ko: '이불·베개 햇볕 환기', ja: '布団・枕を風通しよく干す', es: 'Ventilar almohadas y mantas', de: 'Kissen & Decken auslüften', 'zh-hant': '通風日曬枕頭與棉被' },
    run_regular_laundry: { room: 'laundry', d: 3, m: 10, e: 2, en: 'Run regular laundry load', ko: '일반 빨래 돌리기', ja: '通常洗濯を回す', es: 'Poner lavadora habitual', de: 'Normale Wäsche waschen', 'zh-hant': '清洗一般衣物' },
    fold_put_away_clothes: { room: 'laundry', d: 4, m: 10, e: 2, en: 'Fold & put away laundry', ko: '마른 빨래 개서 수납하기', ja: '乾いた洗濯物を畳んで収納', es: 'Doblar y guardar la ropa', de: 'Wäsche falten & wegräumen', 'zh-hant': '摺疊並收納乾衣' },
    clean_lint_filter: { room: 'laundry', d: 5, m: 3, e: 1, en: 'Clean dryer lint filter', ko: '건조기 먼지 필터 비우기', ja: '乾燥機の糸くずフィルター掃除', es: 'Limpiar filtro de pelusas', de: 'Flusensieb reinigen', 'zh-hant': '清理烘衣機棉絮濾網' },
    wipe_washer_door: { room: 'laundry', d: 7, m: 4, e: 1, en: 'Wipe washer gasket & door', ko: '세탁기 고무패킹·문 닦기', ja: '洗濯機パッキン・扉を拭く', es: 'Limpiar goma y puerta de lavadora', de: 'Waschmaschinendichtung abwischen', 'zh-hant': '擦拭洗衣機膠條與門蓋' },
    sort_laundry_hamper: { room: 'laundry', d: 3, m: 4, e: 1, en: 'Sort laundry hamper', ko: '빨래 바구니 분류하기', ja: '洗濯カゴの仕分け', es: 'Separar cesto de ropa sucia', de: 'Wäschekorb vorsortieren', 'zh-hant': '分類髒衣籃衣物' },
    clear_workspace_desk: { room: 'workspace', d: 2, m: 5, e: 1, en: 'Clear & wipe work desk', ko: '작업 책상 비우고 닦기', ja: '作業デスクを片付けて拭く', es: 'Despejar y limpiar escritorio', de: 'Schreibtisch freiräumen & abwischen', 'zh-hant': '清空並擦拭工作桌' },
    wipe_keyboard_screen: { room: 'workspace', d: 7, m: 4, e: 1, en: 'Clean keyboard & monitor', ko: '키보드·모니터 먼지 닦기', ja: 'キーボード・モニターの清掃', es: 'Limpiar teclado y monitor', de: 'Tastatur & Monitor reinigen', 'zh-hant': '清潔鍵盤與螢幕灰塵' },
    organize_cables_papers: { room: 'workspace', d: 10, m: 6, e: 2, en: 'Tidy cables & loose papers', ko: '케이블·서류 정돈하기', ja: 'ケーブル・書類の整理', es: 'Ordenar cables y papeles', de: 'Kabel & lose Papiere ordnen', 'zh-hant': '整理線材與散落文件' },
    empty_desk_bin: { room: 'workspace', d: 4, m: 3, e: 1, en: 'Empty desk wastebasket', ko: '책상 휴지통 비우기', ja: 'デスクのゴミ箱を空にする', es: 'Vaciar papelera del escritorio', de: 'Papierkorb am Schreibtisch leeren', 'zh-hant': '清空書桌垃圾桶' },
    dust_bookshelves: { room: 'workspace', d: 14, m: 8, e: 2, en: 'Dust bookshelves', ko: '책장 먼지 닦기', ja: '本棚のホコリを拭く', es: 'Quitar polvo de estanterías', de: 'Bücherregale abstauben', 'zh-hant': '擦拭書架灰塵' },
  };

  const HOME_PRESETS = {
    studio: [
      { k: 'living', t: ['tidy_desk_table', 'vacuum_living_floor', 'wipe_tv_shelves', 'air_out_living'] },
      { k: 'kitchen', t: ['wash_dishes_sink', 'wipe_kitchen_counter', 'empty_kitchen_trash', 'wipe_stovetop'] },
      { k: 'bathroom', t: ['wipe_bathroom_mirror', 'scrub_toilet', 'clean_bathroom_sink', 'rinse_shower_floor'] },
      { k: 'entryway', t: ['organize_shoes', 'sweep_entryway', 'wipe_door_handles', 'sort_mail_packages'] },
    ],
    couple: [
      { k: 'living', t: ['tidy_desk_table', 'vacuum_living_floor', 'wipe_tv_shelves', 'air_out_living', 'fluff_sofa_cushions'] },
      { k: 'kitchen', t: ['wash_dishes_sink', 'wipe_kitchen_counter', 'empty_kitchen_trash', 'wipe_stovetop', 'clean_microwave', 'wipe_fridge_handles'] },
      { k: 'bathroom', t: ['wipe_bathroom_mirror', 'scrub_toilet', 'clean_bathroom_sink', 'rinse_shower_floor', 'swap_bath_towels'] },
      { k: 'bedroom', t: ['make_bed_tidy', 'change_bed_sheets', 'dust_nightstands', 'vacuum_bedroom_floor', 'tidy_wardrobe_chair'] },
      { k: 'laundry', t: ['run_regular_laundry', 'fold_put_away_clothes', 'clean_lint_filter', 'wipe_washer_door', 'sort_laundry_hamper'] },
    ],
    family: [
      { k: 'living', t: ['tidy_desk_table', 'vacuum_living_floor', 'wipe_tv_shelves', 'air_out_living', 'fluff_sofa_cushions', 'mop_living_floor'] },
      { k: 'kitchen', t: ['wash_dishes_sink', 'wipe_kitchen_counter', 'empty_kitchen_trash', 'wipe_stovetop', 'clean_microwave', 'wipe_fridge_handles', 'mop_kitchen_floor', 'clean_sink_drain'] },
      { k: 'bathroom', t: ['wipe_bathroom_mirror', 'scrub_toilet', 'clean_bathroom_sink', 'rinse_shower_floor', 'swap_bath_towels', 'scrub_shower_glass'] },
      { k: 'bedroom', t: ['make_bed_tidy', 'change_bed_sheets', 'dust_nightstands', 'vacuum_bedroom_floor', 'tidy_wardrobe_chair', 'air_out_bedding'] },
      { k: 'laundry', t: ['run_regular_laundry', 'fold_put_away_clothes', 'clean_lint_filter', 'wipe_washer_door', 'sort_laundry_hamper'] },
      { k: 'entryway', t: ['organize_shoes', 'sweep_entryway', 'wipe_door_handles', 'sort_mail_packages'] },
      { k: 'workspace', t: ['clear_workspace_desk', 'wipe_keyboard_screen', 'organize_cables_papers', 'empty_desk_bin', 'dust_bookshelves'] },
    ],
  };

  const ROOM_LABELS = {
    living: { en: 'Living Room', ko: '거실', ja: 'リビング', es: 'Salón', de: 'Wohnzimmer', 'zh-hant': '客廳' },
    kitchen: { en: 'Kitchen', ko: '주방', ja: 'キッチン', es: 'Cocina', de: 'Küche', 'zh-hant': '廚房' },
    bathroom: { en: 'Bathroom', ko: '욕실', ja: 'バスルーム', es: 'Baño', de: 'Badezimmer', 'zh-hant': '浴室' },
    entryway: { en: 'Entryway', ko: '현관', ja: '玄関', es: 'Entrada', de: 'Flur', 'zh-hant': '玄關' },
    bedroom: { en: 'Bedroom', ko: '침실', ja: '寝室', es: 'Dormitorio', de: 'Schlafzimmer', 'zh-hant': '臥室' },
    laundry: { en: 'Laundry', ko: '세탁실', ja: 'ランドリー', es: 'Lavandería', de: 'Waschküche', 'zh-hant': '洗衣間' },
    workspace: { en: 'Workspace', ko: '서재', ja: 'ワークスペース', es: 'Escritorio', de: 'Arbeitsbereich', 'zh-hant': '書房' },
    balcony: { en: 'Balcony', ko: '베란다', ja: 'ベランダ', es: 'Balcón', de: 'Balkon', 'zh-hant': '陽台' },
  };

  function sanitizeNl1Label(raw) {
    return String(raw || '')
      .replace(/[\u0000-\u001F\u007F]/g, '')
      .trim()
      .slice(0, MAX_NL1_NAME_LENGTH);
  }

  function utf8Encode(str) {
    const bytes = [];
    for (let i = 0; i < str.length; i += 1) {
      let codePoint = str.charCodeAt(i);
      if (codePoint >= 0xd800 && codePoint <= 0xdbff && i + 1 < str.length) {
        const low = str.charCodeAt(i + 1);
        if (low >= 0xdc00 && low <= 0xdfff) {
          codePoint = 0x10000 + ((codePoint - 0xd800) << 10) + (low - 0xdc00);
          i += 1;
        }
      }
      if (codePoint <= 0x7f) {
        bytes.push(codePoint);
      } else if (codePoint <= 0x7ff) {
        bytes.push(0xc0 | (codePoint >> 6), 0x80 | (codePoint & 0x3f));
      } else if (codePoint <= 0xffff) {
        bytes.push(
          0xe0 | (codePoint >> 12),
          0x80 | ((codePoint >> 6) & 0x3f),
          0x80 | (codePoint & 0x3f),
        );
      } else {
        bytes.push(
          0xf0 | (codePoint >> 18),
          0x80 | ((codePoint >> 12) & 0x3f),
          0x80 | ((codePoint >> 6) & 0x3f),
          0x80 | (codePoint & 0x3f),
        );
      }
    }
    return new Uint8Array(bytes);
  }

  function utf8Decode(bytes) {
    let out = '';
    let i = 0;
    while (i < bytes.length) {
      const b0 = bytes[i];
      if (b0 <= 0x7f) {
        out += String.fromCharCode(b0);
        i += 1;
      } else if ((b0 & 0xe0) === 0xc0) {
        if (i + 1 >= bytes.length) return null;
        const b1 = bytes[i + 1];
        if ((b1 & 0xc0) !== 0x80) return null;
        const cp2 = ((b0 & 0x1f) << 6) | (b1 & 0x3f);
        if (cp2 < 0x80) return null;
        out += String.fromCharCode(cp2);
        i += 2;
      } else if ((b0 & 0xf0) === 0xe0) {
        if (i + 2 >= bytes.length) return null;
        const b1c = bytes[i + 1];
        const b2c = bytes[i + 2];
        if ((b1c & 0xc0) !== 0x80 || (b2c & 0xc0) !== 0x80) return null;
        const cp3 = ((b0 & 0x0f) << 12) | ((b1c & 0x3f) << 6) | (b2c & 0x3f);
        if (cp3 < 0x800 || (cp3 >= 0xd800 && cp3 <= 0xdfff)) return null;
        out += String.fromCharCode(cp3);
        i += 3;
      } else if ((b0 & 0xf8) === 0xf0) {
        if (i + 3 >= bytes.length) return null;
        const b1d = bytes[i + 1];
        const b2d = bytes[i + 2];
        const b3d = bytes[i + 3];
        if ((b1d & 0xc0) !== 0x80 || (b2d & 0xc0) !== 0x80 || (b3d & 0xc0) !== 0x80) return null;
        const cp4 =
          ((b0 & 0x07) << 18) | ((b1d & 0x3f) << 12) | ((b2d & 0x3f) << 6) | (b3d & 0x3f);
        if (cp4 < 0x10000 || cp4 > 0x10ffff) return null;
        const adj = cp4 - 0x10000;
        out += String.fromCharCode(0xd800 + (adj >> 10), 0xdc00 + (adj & 0x3ff));
        i += 4;
      } else {
        return null;
      }
    }
    return out;
  }

  function base64UrlEncode(bytes) {
    let out = '';
    for (let i = 0; i < bytes.length; i += 3) {
      const b0 = bytes[i];
      const hasB1 = i + 1 < bytes.length;
      const hasB2 = i + 2 < bytes.length;
      const b1 = hasB1 ? bytes[i + 1] : 0;
      const b2 = hasB2 ? bytes[i + 2] : 0;
      out += BASE64URL_ALPHABET[b0 >> 2];
      out += BASE64URL_ALPHABET[((b0 & 0x03) << 4) | (b1 >> 4)];
      if (hasB1) out += BASE64URL_ALPHABET[((b1 & 0x0f) << 2) | (b2 >> 6)];
      if (hasB2) out += BASE64URL_ALPHABET[b2 & 0x3f];
    }
    return out;
  }

  function base64UrlDecode(encoded) {
    if (!encoded || encoded.length % 4 === 1) return null;
    const bytes = [];
    for (let i = 0; i < encoded.length; i += 4) {
      const c0 = BASE64URL_LOOKUP[encoded[i]];
      const c1 = BASE64URL_LOOKUP[encoded[i + 1]];
      if (c0 === undefined || c1 === undefined) return null;
      bytes.push((c0 << 2) | (c1 >> 4));
      if (i + 2 < encoded.length) {
        const c2 = BASE64URL_LOOKUP[encoded[i + 2]];
        if (c2 === undefined) return null;
        bytes.push(((c1 & 0x0f) << 4) | (c2 >> 2));
        if (i + 3 < encoded.length) {
          const c3 = BASE64URL_LOOKUP[encoded[i + 3]];
          if (c3 === undefined) return null;
          bytes.push(((c2 & 0x03) << 6) | c3);
        }
      }
    }
    return new Uint8Array(bytes);
  }

  function encodeNl1Payload(payload) {
    const sanitizedRooms = payload.r.slice(0, MAX_NL1_ROOMS).map(function (room) {
      return {
        k: VALID_ROOM_ICON_SET.has(room.k) ? room.k : '',
        i: VALID_ROOM_ICON_SET.has(room.i) ? room.i : 'living',
        n: sanitizeNl1Label(room.n),
        t: room.t.map(function (tuple) {
          return [
            sanitizeNl1Label(tuple[0]),
            Math.min(MAX_NL1_CYCLE_DAYS, Math.max(MIN_NL1_CYCLE_DAYS, Math.round(tuple[1]))),
            Math.min(
              MAX_NL1_ESTIMATED_MINUTES,
              Math.max(MIN_NL1_ESTIMATED_MINUTES, Math.round(tuple[2])),
            ),
            tuple[3] === 1 || tuple[3] === 2 || tuple[3] === 3 ? tuple[3] : 1,
          ];
        }),
      };
    });

    const normalized = {
      v: NL1_VERSION,
      p: VALID_PRESET_HINTS.has(payload.p) ? payload.p : 'custom',
      r: sanitizedRooms,
    };

    return NL1_PREFIX + base64UrlEncode(utf8Encode(JSON.stringify(normalized)));
  }

  function buildPresetNl1Payload(presetId) {
    const rooms = HOME_PRESETS[presetId] || HOME_PRESETS.studio;
    return {
      v: NL1_VERSION,
      p: HOME_PRESETS[presetId] ? presetId : 'studio',
      r: rooms.map(function (rm) {
        return {
          k: rm.k,
          i: rm.k,
          n: '',
          t: rm.t.map(function (taskKey) {
            const spec = STANDARD_TASKS[taskKey];
            return [taskKey, spec.d, spec.m, spec.e];
          }),
        };
      }),
    };
  }

  function decodeNl1Code(rawInput) {
    if (typeof rawInput !== 'string') return { ok: false, errorCode: 'empty_input' };
    const trimmed = rawInput.trim();
    if (!trimmed) return { ok: false, errorCode: 'empty_input' };
    if (trimmed.indexOf(NL1_PREFIX) !== 0) return { ok: false, errorCode: 'invalid_prefix' };
    const bytes = base64UrlDecode(trimmed.slice(NL1_PREFIX.length));
    if (!bytes) return { ok: false, errorCode: 'invalid_base64' };
    const jsonStr = utf8Decode(bytes);
    if (jsonStr === null) return { ok: false, errorCode: 'invalid_base64' };
    let parsed;
    try {
      parsed = JSON.parse(jsonStr);
    } catch {
      return { ok: false, errorCode: 'invalid_json' };
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, errorCode: 'invalid_json' };
    }
    if (parsed.v !== NL1_VERSION) return { ok: false, errorCode: 'unsupported_version' };
    if (!Array.isArray(parsed.r) || parsed.r.length === 0) {
      return { ok: false, errorCode: 'invalid_rooms' };
    }
    if (parsed.r.length > MAX_NL1_ROOMS) return { ok: false, errorCode: 'too_many_rooms' };
    let totalTasks = 0;
    for (let ri = 0; ri < parsed.r.length; ri += 1) {
      const rm = parsed.r[ri];
      if (!rm || typeof rm !== 'object' || !Array.isArray(rm.t) || rm.t.length === 0) {
        return { ok: false, errorCode: 'invalid_room_entry' };
      }
      totalTasks += rm.t.length;
      if (totalTasks > MAX_NL1_TASKS) return { ok: false, errorCode: 'too_many_tasks' };
    }
    return { ok: true, payload: parsed, totalTaskCount: totalTasks };
  }

  function buildNl1DeepLink(code) {
    return 'neatloop://import?code=' + encodeURIComponent(code);
  }

  return {
    NL1_PREFIX,
    NL1_VERSION,
    ROOM_ICON_KEYS,
    ROOM_LABELS,
    STANDARD_TASKS,
    HOME_PRESETS,
    utf8Encode,
    utf8Decode,
    base64UrlEncode,
    base64UrlDecode,
    encodeNl1Payload,
    buildPresetNl1Payload,
    decodeNl1Code,
    buildNl1DeepLink,
  };
});
