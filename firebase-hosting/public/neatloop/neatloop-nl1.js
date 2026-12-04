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
    tidy_desk_table: { room: 'living', d: 2, m: 5, e: 1, en: '5-min desk & table tidy', ko: '책상·테이블 5분 정리' },
    vacuum_living_floor: { room: 'living', d: 4, m: 10, e: 2, en: 'Vacuum living room floor', ko: '거실 바닥 청소기 돌리기' },
    wipe_tv_shelves: { room: 'living', d: 7, m: 5, e: 1, en: 'Dust TV stand & shelves', ko: 'TV 장식장·선반 먼지 닦기' },
    air_out_living: { room: 'living', d: 2, m: 3, e: 1, en: 'Open windows & air out room', ko: '거실 창문 열어 환기하기' },
    fluff_sofa_cushions: { room: 'living', d: 5, m: 4, e: 1, en: 'Tidy sofa & cushions', ko: '소파·쿠션 정돈하기' },
    mop_living_floor: { room: 'living', d: 7, m: 15, e: 3, en: 'Mop living room floor', ko: '거실 바닥 물걸레질' },
    wash_dishes_sink: { room: 'kitchen', d: 1, m: 5, e: 1, en: 'Wash dishes & rinse sink', ko: '설거지 & 싱크대 헹구기' },
    wipe_kitchen_counter: { room: 'kitchen', d: 2, m: 5, e: 1, en: 'Wipe kitchen counters', ko: '주방 조리대 닦기' },
    empty_kitchen_trash: { room: 'kitchen', d: 3, m: 4, e: 1, en: 'Empty trash & recycling', ko: '쓰레기·분리수거 비우기' },
    wipe_stovetop: { room: 'kitchen', d: 5, m: 8, e: 2, en: 'Wipe stovetop & splashback', ko: '가스레인지·인덕션 닦기' },
    clean_microwave: { room: 'kitchen', d: 10, m: 6, e: 2, en: 'Wipe inside microwave', ko: '전자레인지 내부 닦기' },
    wipe_fridge_handles: { room: 'kitchen', d: 7, m: 4, e: 1, en: 'Wipe fridge door & handles', ko: '냉장고 문·손잡이 닦기' },
    mop_kitchen_floor: { room: 'kitchen', d: 7, m: 10, e: 2, en: 'Mop kitchen floor', ko: '주방 바닥 물걸레질' },
    clean_sink_drain: { room: 'kitchen', d: 7, m: 6, e: 2, en: 'Clean kitchen sink drain', ko: '싱크대 배수구 세척' },
    wipe_bathroom_mirror: { room: 'bathroom', d: 5, m: 4, e: 1, en: 'Wipe mirror & shelf', ko: '욕실 거울·선반 물기 제거' },
    scrub_toilet: { room: 'bathroom', d: 5, m: 6, e: 2, en: 'Scrub toilet bowl', ko: '변기 솔질 청소' },
    clean_bathroom_sink: { room: 'bathroom', d: 4, m: 5, e: 1, en: 'Wipe bathroom sink & faucet', ko: '세면대·수전 물때 닦기' },
    rinse_shower_floor: { room: 'bathroom', d: 7, m: 8, e: 2, en: 'Scrub shower floor & drain', ko: '샤워 바닥·배수구 헹구기' },
    swap_bath_towels: { room: 'bathroom', d: 4, m: 4, e: 1, en: 'Swap fresh bath towels', ko: '욕실 수건 새것으로 교체' },
    scrub_shower_glass: { room: 'bathroom', d: 10, m: 10, e: 3, en: 'Clean shower glass & tiles', ko: '샤워부스 유리·타일 닦기' },
    organize_shoes: { room: 'entryway', d: 4, m: 4, e: 1, en: 'Line up entryway shoes', ko: '현관 신발 가지런히 정리' },
    sweep_entryway: { room: 'entryway', d: 5, m: 5, e: 1, en: 'Sweep entryway floor', ko: '현관 바닥 쓸고 닦기' },
    wipe_door_handles: { room: 'entryway', d: 7, m: 3, e: 1, en: 'Wipe door handles & switches', ko: '문손잡이·스위치 닦기' },
    sort_mail_packages: { room: 'entryway', d: 4, m: 4, e: 1, en: 'Sort mail & parcel boxes', ko: '우편물·택배 박스 정리' },
    make_bed_tidy: { room: 'bedroom', d: 1, m: 3, e: 1, en: 'Make bed & smooth duvet', ko: '이불 정돈 & 침구 펴기' },
    change_bed_sheets: { room: 'bedroom', d: 10, m: 10, e: 2, en: 'Change bed sheets & pillowcases', ko: '침대 시트·베개 커버 교체' },
    dust_nightstands: { room: 'bedroom', d: 7, m: 4, e: 1, en: 'Dust nightstands & lamps', ko: '협탁·조명 먼지 닦기' },
    vacuum_bedroom_floor: { room: 'bedroom', d: 5, m: 8, e: 2, en: 'Vacuum bedroom floor', ko: '침실 바닥 청소기 돌리기' },
    tidy_wardrobe_chair: { room: 'bedroom', d: 4, m: 5, e: 1, en: 'Clear clothes chair', ko: '의자 위 옷 정리하기' },
    air_out_bedding: { room: 'bedroom', d: 7, m: 5, e: 1, en: 'Air out pillows & blankets', ko: '이불·베개 햇볕 환기' },
    run_regular_laundry: { room: 'laundry', d: 3, m: 10, e: 2, en: 'Run regular laundry load', ko: '일반 빨래 돌리기' },
    fold_put_away_clothes: { room: 'laundry', d: 4, m: 10, e: 2, en: 'Fold & put away laundry', ko: '마른 빨래 개서 수납하기' },
    clean_lint_filter: { room: 'laundry', d: 5, m: 3, e: 1, en: 'Clean dryer lint filter', ko: '건조기 먼지 필터 비우기' },
    wipe_washer_door: { room: 'laundry', d: 7, m: 4, e: 1, en: 'Wipe washer gasket & door', ko: '세탁기 고무패킹·문 닦기' },
    sort_laundry_hamper: { room: 'laundry', d: 3, m: 4, e: 1, en: 'Sort laundry hamper', ko: '빨래 바구니 분류하기' },
    clear_workspace_desk: { room: 'workspace', d: 2, m: 5, e: 1, en: 'Clear & wipe work desk', ko: '작업 책상 비우고 닦기' },
    wipe_keyboard_screen: { room: 'workspace', d: 7, m: 4, e: 1, en: 'Clean keyboard & monitor', ko: '키보드·모니터 먼지 닦기' },
    organize_cables_papers: { room: 'workspace', d: 10, m: 6, e: 2, en: 'Tidy cables & loose papers', ko: '케이블·서류 정돈하기' },
    empty_desk_bin: { room: 'workspace', d: 4, m: 3, e: 1, en: 'Empty desk wastebasket', ko: '책상 휴지통 비우기' },
    dust_bookshelves: { room: 'workspace', d: 14, m: 8, e: 2, en: 'Dust bookshelves', ko: '책장 먼지 닦기' },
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
    living: { en: 'Living Room', ko: '거실' },
    kitchen: { en: 'Kitchen', ko: '주방' },
    bathroom: { en: 'Bathroom', ko: '욕실' },
    entryway: { en: 'Entryway', ko: '현관' },
    bedroom: { en: 'Bedroom', ko: '침실' },
    laundry: { en: 'Laundry', ko: '세탁실' },
    workspace: { en: 'Workspace', ko: '서재' },
    balcony: { en: 'Balcony', ko: '베란다' },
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
