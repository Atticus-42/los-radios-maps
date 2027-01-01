import { createRequire as __losCreateRequire } from "node:module";
const require = __losCreateRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err2) => function __init() {
  if (err2) throw err2[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err2 = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/constants.ts
var MAX, MIN, DIM, fdim, toInt, PI, SQRT2, a_0__meter, a_9000__meter, THIRD, MODE__P2P, SINGLE_MESSAGE_MODE, ACCIDENTAL_MODE, MOBILE_MODE, POLARIZATION__HORIZONTAL, POLARIZATION__VERTICAL, CLIMATE__EQUATORIAL, CLIMATE__CONTINENTAL_SUBTROPICAL, CLIMATE__MARITIME_SUBTROPICAL, CLIMATE__DESERT, CLIMATE__CONTINENTAL_TEMPERATE, CLIMATE__MARITIME_TEMPERATE_OVER_LAND, CLIMATE__MARITIME_TEMPERATE_OVER_SEA, MODE__NOT_SET, MODE__LINE_OF_SIGHT, MODE__DIFFRACTION, MODE__TROPOSCATTER, SUCCESS, NO_WARNINGS, SUCCESS_WITH_WARNINGS, ERROR__TX_TERMINAL_HEIGHT, ERROR__RX_TERMINAL_HEIGHT, ERROR__INVALID_RADIO_CLIMATE, ERROR__INVALID_TIME, ERROR__INVALID_LOCATION, ERROR__INVALID_SITUATION, ERROR__REFRACTIVITY, ERROR__FREQUENCY, ERROR__POLARIZATION, ERROR__EPSILON, ERROR__SIGMA, ERROR__GROUND_IMPEDANCE, ERROR__MDVAR, ERROR__EFFECTIVE_EARTH, ERROR__SURFACE_REFRACTIVITY_SMALL, ERROR__SURFACE_REFRACTIVITY_LARGE, WARN__TX_TERMINAL_HEIGHT, WARN__RX_TERMINAL_HEIGHT, WARN__FREQUENCY, WARN__PATH_DISTANCE_TOO_BIG_1, WARN__PATH_DISTANCE_TOO_BIG_2, WARN__PATH_DISTANCE_TOO_SMALL_1, WARN__PATH_DISTANCE_TOO_SMALL_2, WARN__TX_HORIZON_ANGLE, WARN__RX_HORIZON_ANGLE, WARN__TX_HORIZON_DISTANCE_1, WARN__RX_HORIZON_DISTANCE_1, WARN__TX_HORIZON_DISTANCE_2, WARN__RX_HORIZON_DISTANCE_2, WARN__EXTREME_VARIABILITIES, WARN__SURFACE_REFRACTIVITY, ITM_RANGE_WARNINGS;
var init_constants = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/constants.ts"() {
    MAX = (x, y) => x > y ? x : y;
    MIN = (x, y) => x < y ? x : y;
    DIM = (x, y) => x > y ? x - y : 0;
    fdim = (x, y) => {
      if (Number.isNaN(x) || Number.isNaN(y)) return NaN;
      return x > y ? x - y : 0;
    };
    toInt = (x) => Math.trunc(x);
    PI = 3.141592653589793;
    SQRT2 = Math.sqrt(2);
    a_0__meter = 637e4;
    a_9000__meter = 9e6;
    THIRD = 1 / 3;
    MODE__P2P = 0;
    SINGLE_MESSAGE_MODE = 0;
    ACCIDENTAL_MODE = 1;
    MOBILE_MODE = 2;
    POLARIZATION__HORIZONTAL = 0;
    POLARIZATION__VERTICAL = 1;
    CLIMATE__EQUATORIAL = 1;
    CLIMATE__CONTINENTAL_SUBTROPICAL = 2;
    CLIMATE__MARITIME_SUBTROPICAL = 3;
    CLIMATE__DESERT = 4;
    CLIMATE__CONTINENTAL_TEMPERATE = 5;
    CLIMATE__MARITIME_TEMPERATE_OVER_LAND = 6;
    CLIMATE__MARITIME_TEMPERATE_OVER_SEA = 7;
    MODE__NOT_SET = 0;
    MODE__LINE_OF_SIGHT = 1;
    MODE__DIFFRACTION = 2;
    MODE__TROPOSCATTER = 3;
    SUCCESS = 0;
    NO_WARNINGS = 0;
    SUCCESS_WITH_WARNINGS = 1;
    ERROR__TX_TERMINAL_HEIGHT = 1e3;
    ERROR__RX_TERMINAL_HEIGHT = 1001;
    ERROR__INVALID_RADIO_CLIMATE = 1002;
    ERROR__INVALID_TIME = 1003;
    ERROR__INVALID_LOCATION = 1004;
    ERROR__INVALID_SITUATION = 1005;
    ERROR__REFRACTIVITY = 1008;
    ERROR__FREQUENCY = 1009;
    ERROR__POLARIZATION = 1010;
    ERROR__EPSILON = 1011;
    ERROR__SIGMA = 1012;
    ERROR__GROUND_IMPEDANCE = 1013;
    ERROR__MDVAR = 1014;
    ERROR__EFFECTIVE_EARTH = 1016;
    ERROR__SURFACE_REFRACTIVITY_SMALL = 1021;
    ERROR__SURFACE_REFRACTIVITY_LARGE = 1022;
    WARN__TX_TERMINAL_HEIGHT = 1;
    WARN__RX_TERMINAL_HEIGHT = 2;
    WARN__FREQUENCY = 4;
    WARN__PATH_DISTANCE_TOO_BIG_1 = 8;
    WARN__PATH_DISTANCE_TOO_BIG_2 = 16;
    WARN__PATH_DISTANCE_TOO_SMALL_1 = 32;
    WARN__PATH_DISTANCE_TOO_SMALL_2 = 64;
    WARN__TX_HORIZON_ANGLE = 128;
    WARN__RX_HORIZON_ANGLE = 256;
    WARN__TX_HORIZON_DISTANCE_1 = 512;
    WARN__RX_HORIZON_DISTANCE_1 = 1024;
    WARN__TX_HORIZON_DISTANCE_2 = 2048;
    WARN__RX_HORIZON_DISTANCE_2 = 4096;
    WARN__EXTREME_VARIABILITIES = 8192;
    WARN__SURFACE_REFRACTIVITY = 16384;
    ITM_RANGE_WARNINGS = WARN__TX_TERMINAL_HEIGHT | WARN__RX_TERMINAL_HEIGHT | WARN__FREQUENCY | WARN__PATH_DISTANCE_TOO_BIG_1 | WARN__PATH_DISTANCE_TOO_BIG_2 | WARN__PATH_DISTANCE_TOO_SMALL_1 | WARN__PATH_DISTANCE_TOO_SMALL_2;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/validateInputs.ts
function validateInputs(h_tx__meter, h_rx__meter, climate, time, location, situation, N_0, f__mhz, pol, epsilon, sigma, mdvar, warnings) {
  if (h_tx__meter < 1 || h_tx__meter > 1e3)
    warnings.value |= WARN__TX_TERMINAL_HEIGHT;
  if (h_tx__meter < 0.5 || h_tx__meter > 3e3)
    return ERROR__TX_TERMINAL_HEIGHT;
  if (h_rx__meter < 1 || h_rx__meter > 1e3)
    warnings.value |= WARN__RX_TERMINAL_HEIGHT;
  if (h_rx__meter < 0.5 || h_rx__meter > 3e3)
    return ERROR__RX_TERMINAL_HEIGHT;
  if (climate !== CLIMATE__EQUATORIAL && climate !== CLIMATE__CONTINENTAL_SUBTROPICAL && climate !== CLIMATE__MARITIME_SUBTROPICAL && climate !== CLIMATE__DESERT && climate !== CLIMATE__CONTINENTAL_TEMPERATE && climate !== CLIMATE__MARITIME_TEMPERATE_OVER_LAND && climate !== CLIMATE__MARITIME_TEMPERATE_OVER_SEA)
    return ERROR__INVALID_RADIO_CLIMATE;
  if (N_0 < 250 || N_0 > 400)
    return ERROR__REFRACTIVITY;
  if (f__mhz < 40 || f__mhz > 1e4)
    warnings.value |= WARN__FREQUENCY;
  if (f__mhz < 20 || f__mhz > 2e4)
    return ERROR__FREQUENCY;
  if (pol !== POLARIZATION__HORIZONTAL && pol !== POLARIZATION__VERTICAL)
    return ERROR__POLARIZATION;
  if (epsilon < 1)
    return ERROR__EPSILON;
  if (sigma <= 0)
    return ERROR__SIGMA;
  if (mdvar < 0 || mdvar > 3 && mdvar < 10 || mdvar > 13 && mdvar < 20 || mdvar > 23 && mdvar < 30 || mdvar > 33)
    return ERROR__MDVAR;
  if (situation <= 0 || situation >= 100)
    return ERROR__INVALID_SITUATION;
  if (time <= 0 || time >= 100)
    return ERROR__INVALID_TIME;
  if (location <= 0 || location >= 100)
    return ERROR__INVALID_LOCATION;
  return SUCCESS;
}
var init_validateInputs = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/validateInputs.ts"() {
    init_constants();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/complex.ts
var cx, cadd, csub, cscale, cdiv, cabs, csqrt;
var init_complex = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/complex.ts"() {
    cx = (re, im = 0) => ({ re, im });
    cadd = (a, b) => ({ re: a.re + b.re, im: a.im + b.im });
    csub = (a, b) => ({ re: a.re - b.re, im: a.im - b.im });
    cscale = (a, s) => ({ re: a.re * s, im: a.im * s });
    cdiv = (a, b) => {
      if (Math.abs(b.re) >= Math.abs(b.im)) {
        const r2 = b.im / b.re;
        const den2 = b.re + b.im * r2;
        return { re: (a.re + a.im * r2) / den2, im: (a.im - a.re * r2) / den2 };
      }
      const r = b.re / b.im;
      const den = b.re * r + b.im;
      return { re: (a.re * r + a.im) / den, im: (a.im * r - a.re) / den };
    };
    cabs = (a) => Math.hypot(a.re, a.im);
    csqrt = (a) => {
      const x = a.re, y = a.im;
      if (x === 0 && y === 0) return { re: 0, im: y };
      const r = Math.hypot(x, y);
      if (x >= 0) {
        const t2 = Math.sqrt((r + x) / 2);
        return { re: t2, im: y / (2 * t2) };
      }
      const t = Math.sqrt((r - x) / 2);
      return { re: Math.abs(y) / (2 * t), im: y < 0 || Object.is(y, -0) ? -t : t };
    };
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/initializePointToPoint.ts
function initializePointToPoint(f__mhz, h_sys__meter, N_0, pol, epsilon, sigma) {
  const gamma_a = 157e-9;
  let N_s;
  if (h_sys__meter === 0)
    N_s = N_0;
  else
    N_s = N_0 * Math.exp(-h_sys__meter / 9460);
  const gamma_e = gamma_a * (1 - 0.04665 * Math.exp(N_s / 179.3));
  const ep_r = cx(epsilon, 18e3 * sigma / f__mhz);
  let Z_g = csqrt(csub(ep_r, cx(1)));
  if (pol === POLARIZATION__VERTICAL)
    Z_g = cdiv(Z_g, ep_r);
  return { Z_g, gamma_e, N_s };
}
var init_initializePointToPoint = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/initializePointToPoint.ts"() {
    init_constants();
    init_complex();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/findHorizons.ts
function findHorizons(pfl, a_e__meter, h__meter, theta_hzn, d_hzn__meter) {
  const np = toInt(pfl[0]);
  const xi = pfl[1];
  const d__meter = pfl[0] * pfl[1];
  const z_tx__meter = pfl[2] + h__meter[0];
  const z_rx__meter = pfl[np + 2] + h__meter[1];
  theta_hzn[0] = (z_rx__meter - z_tx__meter) / d__meter - d__meter / (2 * a_e__meter);
  theta_hzn[1] = -(z_rx__meter - z_tx__meter) / d__meter - d__meter / (2 * a_e__meter);
  d_hzn__meter[0] = d__meter;
  d_hzn__meter[1] = d__meter;
  let d_tx__meter = 0;
  let d_rx__meter = d__meter;
  let theta_tx, theta_rx;
  for (let i = 1; i < np; i++) {
    d_tx__meter = d_tx__meter + xi;
    d_rx__meter = d_rx__meter - xi;
    theta_tx = (pfl[i + 2] - z_tx__meter) / d_tx__meter - d_tx__meter / (2 * a_e__meter);
    theta_rx = -(z_rx__meter - pfl[i + 2]) / d_rx__meter - d_rx__meter / (2 * a_e__meter);
    if (theta_tx > theta_hzn[0]) {
      theta_hzn[0] = theta_tx;
      d_hzn__meter[0] = d_tx__meter;
    }
    if (theta_rx > theta_hzn[1]) {
      theta_hzn[1] = theta_rx;
      d_hzn__meter[1] = d_rx__meter;
    }
  }
}
var init_findHorizons = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/findHorizons.ts"() {
    init_constants();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/linearLeastSquaresFit.ts
function linearLeastSquaresFit(pfl, d_start, d_end) {
  const np = toInt(pfl[0]);
  let i_start = toInt(fdim(d_start / pfl[1], 0));
  let i_end = np - toInt(fdim(np, d_end / pfl[1]));
  if (i_end <= i_start) {
    i_start = toInt(fdim(i_start, 1));
    i_end = np - toInt(fdim(np, i_end + 1));
  }
  const x_length = i_end - i_start;
  let mid_shifted_index = -0.5 * x_length;
  const mid_shifted_end = i_end + mid_shifted_index;
  let sum_y = 0.5 * (pfl[i_start + 2] + pfl[i_end + 2]);
  let scaled_sum_y = 0.5 * (pfl[i_start + 2] - pfl[i_end + 2]) * mid_shifted_index;
  for (let i = 2; i <= x_length; i++) {
    i_start++;
    mid_shifted_index++;
    sum_y += pfl[i_start + 2];
    scaled_sum_y += pfl[i_start + 2] * mid_shifted_index;
  }
  sum_y = sum_y / x_length;
  scaled_sum_y = scaled_sum_y * 12 / ((x_length * x_length + 2) * x_length);
  const fit_y1 = sum_y - scaled_sum_y * mid_shifted_end;
  const fit_y2 = sum_y + scaled_sum_y * (np - mid_shifted_end);
  return { fit_y1, fit_y2 };
}
var init_linearLeastSquaresFit = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/linearLeastSquaresFit.ts"() {
    init_constants();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/computeDeltaH.ts
function computeDeltaH(pfl, d_start__meter, d_end__meter) {
  const s = new Float64Array(247);
  const np = toInt(pfl[0]);
  let x_start = d_start__meter / pfl[1];
  let x_end = d_end__meter / pfl[1];
  if (x_end - x_start < 2)
    return 0;
  let p10 = toInt(0.1 * (x_end - x_start + 8));
  p10 = MIN(MAX(4, p10), 25);
  const n = 10 * p10 - 5;
  const p90 = n - p10;
  const np_s = n - 1;
  s[0] = np_s;
  s[1] = 1;
  x_end = (x_end - x_start) / np_s;
  let i = toInt(x_start);
  x_start -= Math.fround(i + 1);
  for (let j = 0; j < n; j++) {
    while (x_start > 0 && i + 1 < np) {
      x_start--;
      i++;
    }
    s[j + 2] = pfl[i + 3] + (pfl[i + 3] - pfl[i + 2]) * x_start;
    x_start += x_end;
  }
  const fit = linearLeastSquaresFit(s, 0, np_s);
  let fit_y1 = fit.fit_y1;
  let fit_y2 = fit.fit_y2;
  fit_y2 = (fit_y2 - fit_y1) / np_s;
  const diffs = new Float64Array(n);
  for (let j = 0; j < n; j++) {
    diffs[j] = s[j + 2] - fit_y1;
    fit_y1 += fit_y2;
  }
  diffs.sort();
  const q10 = diffs[n - p10];
  const q90 = diffs[n - 1 - p90];
  const delta_h_d__meter = q10 - q90;
  const delta_h__meter = delta_h_d__meter / (1 - 0.8 * Math.exp(-(d_end__meter - d_start__meter) / 5e4));
  return delta_h__meter;
}
var init_computeDeltaH = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/computeDeltaH.ts"() {
    init_constants();
    init_linearLeastSquaresFit();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/quickPfl.ts
function quickPfl(pfl, gamma_e, h__meter, theta_hzn, d_hzn__meter, h_e__meter) {
  let fit_tx, fit_rx, q;
  let d_start__meter;
  let d_end__meter;
  const d__meter = pfl[0] * pfl[1];
  const np = toInt(pfl[0]);
  const a_e__meter = 1 / gamma_e;
  findHorizons(pfl, a_e__meter, h__meter, theta_hzn, d_hzn__meter);
  d_start__meter = MIN(15 * h__meter[0], 0.1 * d_hzn__meter[0]);
  d_end__meter = d__meter - MIN(15 * h__meter[1], 0.1 * d_hzn__meter[1]);
  const delta_h__meter = computeDeltaH(pfl, d_start__meter, d_end__meter);
  if (d_hzn__meter[0] + d_hzn__meter[1] > 1.5 * d__meter) {
    const fit = linearLeastSquaresFit(pfl, d_start__meter, d_end__meter);
    fit_tx = fit.fit_y1;
    fit_rx = fit.fit_y2;
    h_e__meter[0] = h__meter[0] + fdim(pfl[2], fit_tx);
    h_e__meter[1] = h__meter[1] + fdim(pfl[np + 2], fit_rx);
    for (let i = 0; i < 2; i++)
      d_hzn__meter[i] = Math.sqrt(2 * h_e__meter[i] * a_e__meter) * Math.exp(-0.07 * Math.sqrt(delta_h__meter / MAX(h_e__meter[i], 5)));
    const combined_horizons__meter = d_hzn__meter[0] + d_hzn__meter[1];
    if (combined_horizons__meter <= d__meter) {
      q = Math.pow(d__meter / combined_horizons__meter, 2);
      for (let i = 0; i < 2; i++) {
        h_e__meter[i] = h_e__meter[i] * q;
        d_hzn__meter[i] = Math.sqrt(2 * h_e__meter[i] * a_e__meter) * Math.exp(-0.07 * Math.sqrt(delta_h__meter / MAX(h_e__meter[i], 5)));
      }
    }
    for (let i = 0; i < 2; i++) {
      q = Math.sqrt(2 * h_e__meter[i] * a_e__meter);
      theta_hzn[i] = (0.65 * delta_h__meter * (q / d_hzn__meter[i] - 1) - 2 * h_e__meter[i]) / q;
    }
  } else {
    fit_tx = linearLeastSquaresFit(pfl, d_start__meter, 0.9 * d_hzn__meter[0]).fit_y1;
    h_e__meter[0] = h__meter[0] + fdim(pfl[2], fit_tx);
    fit_rx = linearLeastSquaresFit(pfl, d__meter - 0.9 * d_hzn__meter[1], d_end__meter).fit_y2;
    h_e__meter[1] = h__meter[1] + fdim(pfl[np + 2], fit_rx);
  }
  return { delta_h__meter, d__meter };
}
var init_quickPfl = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/quickPfl.ts"() {
    init_constants();
    init_findHorizons();
    init_computeDeltaH();
    init_linearLeastSquaresFit();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/fresnelIntegral.ts
function fresnelIntegral(v2) {
  if (v2 < 5.76)
    return 6.02 + 9.11 * Math.sqrt(v2) - 1.27 * v2;
  else
    return 12.953 + 10 * Math.log10(v2);
}
var init_fresnelIntegral = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/fresnelIntegral.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/knifeEdgeDiffraction.ts
function knifeEdgeDiffraction(d__meter, f__mhz, a_e__meter, theta_los, d_hzn__meter) {
  const d_ML__meter = d_hzn__meter[0] + d_hzn__meter[1];
  const theta_nlos = d__meter / a_e__meter - theta_los;
  const d_nlos__meter = d__meter - d_ML__meter;
  const v_1 = 0.0795775 * (f__mhz / 47.7) * Math.pow(theta_nlos, 2) * d_hzn__meter[0] * d_nlos__meter / (d_nlos__meter + d_hzn__meter[0]);
  const v_2 = 0.0795775 * (f__mhz / 47.7) * Math.pow(theta_nlos, 2) * d_hzn__meter[1] * d_nlos__meter / (d_nlos__meter + d_hzn__meter[1]);
  const A_k__db = fresnelIntegral(v_1) + fresnelIntegral(v_2);
  return A_k__db;
}
var init_knifeEdgeDiffraction = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/knifeEdgeDiffraction.ts"() {
    init_fresnelIntegral();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/smoothEarthDiffraction.ts
function smoothEarthDiffraction(d__meter, f__mhz, a_e__meter, theta_los, d_hzn__meter, h_e__meter, Z_g) {
  const a__meter = [0, 0, 0];
  const d__km = [0, 0, 0];
  const F_x__db = [0, 0];
  const K = [0, 0, 0];
  const B_0 = [0, 0, 0];
  const x__km = [0, 0, 0];
  const C_0 = [0, 0, 0];
  const theta_nlos = d__meter / a_e__meter - theta_los;
  const d_ML__meter = d_hzn__meter[0] + d_hzn__meter[1];
  a__meter[0] = (d__meter - d_ML__meter) / (d__meter / a_e__meter - theta_los);
  a__meter[1] = 0.5 * Math.pow(d_hzn__meter[0], 2) / h_e__meter[0];
  a__meter[2] = 0.5 * Math.pow(d_hzn__meter[1], 2) / h_e__meter[1];
  d__km[0] = a__meter[0] * theta_nlos / 1e3;
  d__km[1] = d_hzn__meter[0] / 1e3;
  d__km[2] = d_hzn__meter[1] / 1e3;
  for (let i = 0; i < 3; i++) {
    C_0[i] = Math.pow(4 / 3 * a_0__meter / a__meter[i], THIRD);
    K[i] = 0.017778 * C_0[i] * Math.pow(f__mhz, -1 / 3) / cabs(Z_g);
    B_0[i] = 1.607 - K[i];
  }
  x__km[1] = B_0[1] * Math.pow(C_0[1], 2) * Math.pow(f__mhz, THIRD) * d__km[1];
  x__km[2] = B_0[2] * Math.pow(C_0[2], 2) * Math.pow(f__mhz, THIRD) * d__km[2];
  x__km[0] = B_0[0] * Math.pow(C_0[0], 2) * Math.pow(f__mhz, THIRD) * d__km[0] + x__km[1] + x__km[2];
  F_x__db[0] = heightFunction(x__km[1], K[1]);
  F_x__db[1] = heightFunction(x__km[2], K[2]);
  const G_x__db = 0.05751 * x__km[0] - 10 * Math.log10(x__km[0]);
  return G_x__db - F_x__db[0] - F_x__db[1] - 20;
}
function heightFunction(x__km, K) {
  let w;
  let result;
  if (x__km < 200) {
    w = -Math.log(K);
    if (K < 1e-5 || x__km * Math.pow(w, 3) > 5495) {
      result = -117;
      if (x__km > 1)
        result = 17.372 * Math.log(x__km) + result;
    } else
      result = 25e-6 * Math.pow(x__km, 2) / K - 8.686 * w - 15;
  } else {
    result = 0.05751 * x__km - 4.343 * Math.log(x__km);
    if (x__km < 2e3) {
      w = 0.0134 * x__km * Math.exp(-5e-3 * x__km);
      result = (1 - w) * result + w * (17.372 * Math.log(x__km) - 117);
    }
  }
  return result;
}
var init_smoothEarthDiffraction = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/smoothEarthDiffraction.ts"() {
    init_constants();
    init_complex();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/terrainRoughness.ts
function terrainRoughness(d__meter, delta_h__meter) {
  return delta_h__meter * (1 - 0.8 * Math.exp(-d__meter / 5e4));
}
var init_terrainRoughness = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/terrainRoughness.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/sigmaHFunction.ts
function sigmaHFunction(delta_h__meter) {
  return 0.78 * delta_h__meter * Math.exp(-0.5 * Math.pow(delta_h__meter, 0.25));
}
var init_sigmaHFunction = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/sigmaHFunction.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/diffractionLoss.ts
function diffractionLoss(d__meter, d_hzn__meter, h_e__meter, Z_g, a_e__meter, delta_h__meter, h__meter, mode, theta_los, d_sML__meter, f__mhz) {
  const A_k__db = knifeEdgeDiffraction(d__meter, f__mhz, a_e__meter, theta_los, d_hzn__meter);
  const A_se__db = smoothEarthDiffraction(d__meter, f__mhz, a_e__meter, theta_los, d_hzn__meter, h_e__meter, Z_g);
  const delta_h_dsML__meter = terrainRoughness(d_sML__meter, delta_h__meter);
  const sigma_h_d__meter = sigmaHFunction(delta_h_dsML__meter);
  const A_fo__db = MIN(15, 5 * Math.log10(1 + 1e-5 * h__meter[0] * h__meter[1] * f__mhz * sigma_h_d__meter));
  const delta_h_d__meter = terrainRoughness(d__meter, delta_h__meter);
  let q = h__meter[0] * h__meter[1];
  const qk = h_e__meter[0] * h_e__meter[1] - q;
  if (mode === MODE__P2P)
    q += 10;
  const term1 = Math.sqrt(1 + qk / q);
  const d_ML__meter = d_hzn__meter[0] + d_hzn__meter[1];
  q = (term1 + (-theta_los * a_e__meter + d_ML__meter) / d__meter) * MIN(delta_h_d__meter * f__mhz / 47.7, 6283.2);
  const w = 25.1 / (25.1 + Math.sqrt(q));
  const A_d__db = w * A_se__db + (1 - w) * A_k__db + A_fo__db;
  return A_d__db;
}
var init_diffractionLoss = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/diffractionLoss.ts"() {
    init_constants();
    init_knifeEdgeDiffraction();
    init_smoothEarthDiffraction();
    init_terrainRoughness();
    init_sigmaHFunction();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/lineOfSightLoss.ts
function lineOfSightLoss(d__meter, h_e__meter, Z_g, delta_h__meter, M_d, A_d0, d_sML__meter, f__mhz) {
  const delta_h_d__meter = terrainRoughness(d__meter, delta_h__meter);
  const sigma_h_d__meter = sigmaHFunction(delta_h_d__meter);
  const wn = f__mhz / 47.7;
  const sin_psi = (h_e__meter[0] + h_e__meter[1]) / Math.sqrt(Math.pow(d__meter, 2) + Math.pow(h_e__meter[0] + h_e__meter[1], 2));
  let R_e = cscale(
    cdiv(csub(cx(sin_psi), Z_g), cadd(cx(sin_psi), Z_g)),
    Math.exp(-MIN(10, wn * sigma_h_d__meter * sin_psi))
  );
  const q = Math.pow(R_e.re, 2) + Math.pow(R_e.im, 2);
  if (q < 0.25 || q < sin_psi)
    R_e = cscale(R_e, Math.sqrt(sin_psi / q));
  let delta_phi = wn * 2 * h_e__meter[0] * h_e__meter[1] / d__meter;
  if (delta_phi > PI / 2)
    delta_phi = PI - Math.pow(PI / 2, 2) / delta_phi;
  const rr = cadd(cx(Math.cos(delta_phi), -Math.sin(delta_phi)), R_e);
  const A_t__db = -10 * Math.log10(Math.pow(rr.re, 2) + Math.pow(rr.im, 2));
  const A_d__db = M_d * d__meter + A_d0;
  const w = 1 / (1 + f__mhz * delta_h__meter / MAX(1e4, d_sML__meter));
  const A_los__db = w * A_t__db + (1 - w) * A_d__db;
  return A_los__db;
}
var init_lineOfSightLoss = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/lineOfSightLoss.ts"() {
    init_constants();
    init_complex();
    init_terrainRoughness();
    init_sigmaHFunction();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/h0Function.ts
function h0Curve(j, r) {
  const a = [25, 80, 177, 395, 705];
  const b = [24, 45, 68, 80, 105];
  return 10 * Math.log10(1 + a[j] * Math.pow(1 / r, 4) + b[j] * Math.pow(1 / r, 2));
}
function h0Function(r, eta_s) {
  eta_s = MIN(MAX(eta_s, 1), 5);
  const i = toInt(eta_s);
  const q = eta_s - i;
  let result = h0Curve(i - 1, r);
  if (q !== 0)
    result = (1 - q) * result + q * h0Curve(i, r);
  return result;
}
var init_h0Function = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/h0Function.ts"() {
    init_constants();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/troposcatterLoss.ts
function fFunction(td) {
  const a = [133.4, 104.6, 71.8];
  const b = [332e-6, 212e-6, 157e-6];
  const c = [-10, -2.5, 5];
  let i;
  if (td <= 1e4)
    i = 0;
  else if (td <= 7e4)
    i = 1;
  else
    i = 2;
  const F_0 = a[i] + b[i] * td + c[i] * Math.log10(td);
  return F_0;
}
function troposcatterLoss(d__meter, theta_hzn, d_hzn__meter, h_e__meter, a_e__meter, N_s, f__mhz, theta_los, h0) {
  let H_0;
  const wn = f__mhz / 47.7;
  if (h0.value > 15)
    H_0 = h0.value;
  else {
    let ad = d_hzn__meter[0] - d_hzn__meter[1];
    let rr = h_e__meter[1] / h_e__meter[0];
    if (ad < 0) {
      ad = -ad;
      rr = 1 / rr;
    }
    const theta = theta_hzn[0] + theta_hzn[1] + d__meter / a_e__meter;
    const r_1 = 2 * wn * theta * h_e__meter[0];
    const r_2 = 2 * wn * theta * h_e__meter[1];
    if (r_1 < 0.2 && r_2 < 0.2)
      return 1001;
    let s = (d__meter - ad) / (d__meter + ad);
    const q = MIN(MAX(0.1, rr / s), 10);
    s = MAX(0.1, s);
    const h_0__meter = (d__meter - ad) * (d__meter + ad) * theta * 0.25 / d__meter;
    const Z_0__meter = 1755.6;
    const Z_1__meter = 8e3;
    const eta_s = h_0__meter / Z_0__meter * (1 + (0.031 - N_s * 232e-5 + Math.pow(N_s, 2) * 567e-8) * Math.exp(-Math.pow(MIN(1.7, h_0__meter / Z_1__meter), 6)));
    const H_00 = (h0Function(r_1, eta_s) + h0Function(r_2, eta_s)) / 2;
    const Delta_H_0 = MIN(H_00, 6 * (0.6 - Math.log10(MAX(eta_s, 1))) * Math.log10(s) * Math.log10(q));
    H_0 = H_00 + Delta_H_0;
    H_0 = MAX(H_0, 0);
    if (eta_s < 1)
      H_0 = eta_s * H_0 + (1 - eta_s) * 10 * Math.log10(Math.pow((1 + SQRT2 / r_1) * (1 + SQRT2 / r_2), 2) * (r_1 + r_2) / (r_1 + r_2 + 2 * SQRT2));
    if (H_0 > 15 && h0.value >= 0)
      H_0 = h0.value;
  }
  h0.value = H_0;
  const th = d__meter / a_e__meter - theta_los;
  const D_0__meter = 4e4;
  const H__meter = 47.7;
  return fFunction(th * d__meter) + 10 * Math.log10(wn * H__meter * Math.pow(th, 4)) - 0.1 * (N_s - 301) * Math.exp(-th * d__meter / D_0__meter) + H_0;
}
var init_troposcatterLoss = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/troposcatterLoss.ts"() {
    init_constants();
    init_h0Function();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/longleyRice.ts
function longleyRice(theta_hzn, f__mhz, Z_g, d_hzn__meter, h_e__meter, gamma_e, N_s, delta_h__meter, h__meter, d__meter, mode, warnings) {
  let A_ref__db = 0;
  let propmode = 0;
  const a_e__meter = 1 / gamma_e;
  const d_hzn_s__meter = [0, 0];
  for (let i = 0; i < 2; i++)
    d_hzn_s__meter[i] = Math.sqrt(2 * h_e__meter[i] * a_e__meter);
  const d_sML__meter = d_hzn_s__meter[0] + d_hzn_s__meter[1];
  const d_ML__meter = d_hzn__meter[0] + d_hzn__meter[1];
  const theta_los = -MAX(theta_hzn[0] + theta_hzn[1], -d_ML__meter / a_e__meter);
  if (Math.abs(theta_hzn[0]) > 0.2)
    warnings.value |= WARN__TX_HORIZON_ANGLE;
  if (Math.abs(theta_hzn[1]) > 0.2)
    warnings.value |= WARN__RX_HORIZON_ANGLE;
  if (d_hzn__meter[0] < 0.1 * d_hzn_s__meter[0])
    warnings.value |= WARN__TX_HORIZON_DISTANCE_1;
  if (d_hzn__meter[1] < 0.1 * d_hzn_s__meter[1])
    warnings.value |= WARN__RX_HORIZON_DISTANCE_1;
  if (d_hzn__meter[0] > 3 * d_hzn_s__meter[0])
    warnings.value |= WARN__TX_HORIZON_DISTANCE_2;
  if (d_hzn__meter[1] > 3 * d_hzn_s__meter[1])
    warnings.value |= WARN__RX_HORIZON_DISTANCE_2;
  if (N_s < 150)
    return { rtn: ERROR__SURFACE_REFRACTIVITY_SMALL, A_ref__db, propmode };
  if (N_s > 400)
    return { rtn: ERROR__SURFACE_REFRACTIVITY_LARGE, A_ref__db, propmode };
  if (N_s < 250)
    warnings.value |= WARN__SURFACE_REFRACTIVITY;
  if (a_e__meter < 4e6 || a_e__meter > 13333333)
    return { rtn: ERROR__EFFECTIVE_EARTH, A_ref__db, propmode };
  if (Z_g.re <= Math.abs(Z_g.im))
    return { rtn: ERROR__GROUND_IMPEDANCE, A_ref__db, propmode };
  const d_3__meter = MAX(d_sML__meter, d_ML__meter + 5 * Math.pow(Math.pow(a_e__meter, 2) / f__mhz, 1 / 3));
  const d_4__meter = d_3__meter + 10 * Math.pow(Math.pow(a_e__meter, 2) / f__mhz, 1 / 3);
  const A_3__db = diffractionLoss(d_3__meter, d_hzn__meter, h_e__meter, Z_g, a_e__meter, delta_h__meter, h__meter, mode, theta_los, d_sML__meter, f__mhz);
  const A_4__db = diffractionLoss(d_4__meter, d_hzn__meter, h_e__meter, Z_g, a_e__meter, delta_h__meter, h__meter, mode, theta_los, d_sML__meter, f__mhz);
  const M_d = (A_4__db - A_3__db) / (d_4__meter - d_3__meter);
  const A_d0__db = A_3__db - M_d * d_3__meter;
  const d_min__meter = Math.abs(h_e__meter[0] - h_e__meter[1]) / 0.2;
  if (d__meter < d_min__meter)
    warnings.value |= WARN__PATH_DISTANCE_TOO_SMALL_1;
  if (d__meter < 1e3)
    warnings.value |= WARN__PATH_DISTANCE_TOO_SMALL_2;
  if (d__meter > 1e6)
    warnings.value |= WARN__PATH_DISTANCE_TOO_BIG_1;
  if (d__meter > 2e6)
    warnings.value |= WARN__PATH_DISTANCE_TOO_BIG_2;
  if (d__meter < d_sML__meter) {
    const A_sML__db = d_sML__meter * M_d + A_d0__db;
    let d_0__meter = 0.04 * f__mhz * h_e__meter[0] * h_e__meter[1];
    let d_1__meter;
    if (A_d0__db >= 0) {
      d_0__meter = MIN(d_0__meter, 0.5 * d_ML__meter);
      d_1__meter = d_0__meter + 0.25 * (d_ML__meter - d_0__meter);
    } else
      d_1__meter = MAX(-A_d0__db / M_d, 0.25 * d_ML__meter);
    const A_1__db = lineOfSightLoss(d_1__meter, h_e__meter, Z_g, delta_h__meter, M_d, A_d0__db, d_sML__meter, f__mhz);
    let flag = false;
    let kHat_1__db_per_meter = 0;
    let kHat_2__db_per_meter = 0;
    if (d_0__meter < d_1__meter) {
      const A_0__db = lineOfSightLoss(d_0__meter, h_e__meter, Z_g, delta_h__meter, M_d, A_d0__db, d_sML__meter, f__mhz);
      const q = Math.log(d_sML__meter / d_0__meter);
      kHat_2__db_per_meter = MAX(0, ((d_sML__meter - d_0__meter) * (A_1__db - A_0__db) - (d_1__meter - d_0__meter) * (A_sML__db - A_0__db)) / ((d_sML__meter - d_0__meter) * Math.log(d_1__meter / d_0__meter) - (d_1__meter - d_0__meter) * q));
      flag = A_d0__db > 0 || kHat_2__db_per_meter > 0;
      if (flag) {
        kHat_1__db_per_meter = (A_sML__db - A_0__db - kHat_2__db_per_meter * q) / (d_sML__meter - d_0__meter);
        if (kHat_1__db_per_meter < 0) {
          kHat_1__db_per_meter = 0;
          kHat_2__db_per_meter = DIM(A_sML__db, A_0__db) / q;
          if (kHat_2__db_per_meter === 0)
            kHat_1__db_per_meter = M_d;
        }
      }
    }
    if (!flag) {
      kHat_1__db_per_meter = DIM(A_sML__db, A_1__db) / (d_sML__meter - d_1__meter);
      kHat_2__db_per_meter = 0;
      if (kHat_1__db_per_meter === 0)
        kHat_1__db_per_meter = M_d;
    }
    const A_o__db = A_sML__db - kHat_1__db_per_meter * d_sML__meter - kHat_2__db_per_meter * Math.log(d_sML__meter);
    A_ref__db = A_o__db + kHat_1__db_per_meter * d__meter + kHat_2__db_per_meter * Math.log(d__meter);
    propmode = MODE__LINE_OF_SIGHT;
  } else {
    const d_5__meter = d_ML__meter + 2e5;
    const d_6__meter = d_ML__meter + 4e5;
    const h0 = { value: -1 };
    const A_6__db = troposcatterLoss(d_6__meter, theta_hzn, d_hzn__meter, h_e__meter, a_e__meter, N_s, f__mhz, theta_los, h0);
    const A_5__db = troposcatterLoss(d_5__meter, theta_hzn, d_hzn__meter, h_e__meter, a_e__meter, N_s, f__mhz, theta_los, h0);
    let M_s, A_s0__db, d_x__meter;
    if (A_5__db < 1e3) {
      M_s = (A_6__db - A_5__db) / 2e5;
      d_x__meter = MAX(MAX(d_sML__meter, d_ML__meter + 1.088 * Math.pow(Math.pow(a_e__meter, 2) / f__mhz, 1 / 3) * Math.log(f__mhz)), (A_5__db - A_d0__db - M_s * d_5__meter) / (M_d - M_s));
      A_s0__db = (M_d - M_s) * d_x__meter + A_d0__db;
    } else {
      M_s = M_d;
      A_s0__db = A_d0__db;
      d_x__meter = 1e7;
    }
    if (d__meter > d_x__meter) {
      A_ref__db = M_s * d__meter + A_s0__db;
      propmode = MODE__TROPOSCATTER;
    } else {
      A_ref__db = M_d * d__meter + A_d0__db;
      propmode = MODE__DIFFRACTION;
    }
  }
  A_ref__db = MAX(A_ref__db, 0);
  return { rtn: SUCCESS, A_ref__db, propmode };
}
var init_longleyRice = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/longleyRice.ts"() {
    init_constants();
    init_diffractionLoss();
    init_lineOfSightLoss();
    init_troposcatterLoss();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/freeSpaceLoss.ts
function freeSpaceLoss(d__meter, f__mhz) {
  return 32.45 + 20 * Math.log10(f__mhz) + 20 * Math.log10(d__meter / 1e3);
}
var init_freeSpaceLoss = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/freeSpaceLoss.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/inverseComplementaryCumulativeDistributionFunction.ts
function inverseComplementaryCumulativeDistributionFunction(q) {
  const C_0 = 2.515516;
  const C_1 = 0.802853;
  const C_2 = 0.010328;
  const D_1 = 1.432788;
  const D_2 = 0.189269;
  const D_3 = 1308e-6;
  let x = q;
  if (q > 0.5)
    x = 1 - x;
  const T_x = Math.sqrt(-2 * Math.log(x));
  const zeta_x = ((C_2 * T_x + C_1) * T_x + C_0) / (((D_3 * T_x + D_2) * T_x + D_1) * T_x + 1);
  let Q_q = T_x - zeta_x;
  if (q > 0.5)
    Q_q = -Q_q;
  return Q_q;
}
var init_inverseComplementaryCumulativeDistributionFunction = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/inverseComplementaryCumulativeDistributionFunction.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/variability.ts
function curve(c1, c2, x1, x2, x3, d_e__meter) {
  return (c1 + c2 / (1 + Math.pow((d_e__meter - x2) / x3, 2))) * Math.pow(d_e__meter / x1, 2) / (1 + Math.pow(d_e__meter / x1, 2));
}
function variability(time, location, situation, h_e__meter, delta_h__meter, f__mhz, d__meter, A_ref__db, climate, mdvar, warnings) {
  let z_T = inverseComplementaryCumulativeDistributionFunction(time / 100);
  let z_L = inverseComplementaryCumulativeDistributionFunction(location / 100);
  const z_S = inverseComplementaryCumulativeDistributionFunction(situation / 100);
  let climate_idx = climate;
  climate_idx--;
  const wn = f__mhz / 47.7;
  const d_ex__meter = Math.sqrt(2 * a_9000__meter * h_e__meter[0]) + Math.sqrt(2 * a_9000__meter * h_e__meter[1]) + Math.pow(5757e11 / wn, THIRD);
  let d_e__meter;
  if (d__meter < d_ex__meter)
    d_e__meter = 13e4 * d__meter / d_ex__meter;
  else
    d_e__meter = 13e4 + d__meter - d_ex__meter;
  let mdvar_internal = mdvar;
  const plus20 = mdvar_internal >= 20;
  if (plus20)
    mdvar_internal -= 20;
  let sigma_S;
  if (plus20)
    sigma_S = 0;
  else {
    const D__meter = 1e5;
    sigma_S = 5 + 3 * Math.exp(-d_e__meter / D__meter);
  }
  const plus10 = mdvar_internal >= 10;
  if (plus10)
    mdvar_internal -= 10;
  const V_med__db = curve(all_year[0][climate_idx], all_year[1][climate_idx], all_year[2][climate_idx], all_year[3][climate_idx], all_year[4][climate_idx], d_e__meter);
  if (mdvar_internal === SINGLE_MESSAGE_MODE) {
    z_T = z_S;
    z_L = z_S;
  } else if (mdvar_internal === ACCIDENTAL_MODE)
    z_L = z_S;
  else if (mdvar_internal === MOBILE_MODE)
    z_L = z_T;
  if (Math.abs(z_T) > 3.1 || Math.abs(z_L) > 3.1 || Math.abs(z_S) > 3.1)
    warnings.value |= WARN__EXTREME_VARIABILITIES;
  let sigma_L;
  if (plus10)
    sigma_L = 0;
  else {
    const delta_h_d__meter = terrainRoughness(d__meter, delta_h__meter);
    sigma_L = 10 * wn * delta_h_d__meter / (wn * delta_h_d__meter + 13);
  }
  const Y_L = sigma_L * z_L;
  const q = Math.log(0.133 * wn);
  const g_minus = bfm1[climate_idx] + bfm2[climate_idx] / (Math.pow(bfm3[climate_idx] * q, 2) + 1);
  const g_plus = bfp1[climate_idx] + bfp2[climate_idx] / (Math.pow(bfp3[climate_idx] * q, 2) + 1);
  const sigma_T_minus = curve(bsm1[climate_idx], bsm2[climate_idx], xsm1[climate_idx], xsm2[climate_idx], xsm3[climate_idx], d_e__meter) * g_minus;
  const sigma_T_plus = curve(bsp1[climate_idx], bsp2[climate_idx], xsp1[climate_idx], xsp2[climate_idx], xsp3[climate_idx], d_e__meter) * g_plus;
  const sigma_TD = C_D[climate_idx] * sigma_T_plus;
  const tgtd = (sigma_T_plus - sigma_TD) * z_D[climate_idx];
  let sigma_T;
  if (z_T < 0)
    sigma_T = sigma_T_minus;
  else if (z_T <= z_D[climate_idx])
    sigma_T = sigma_T_plus;
  else
    sigma_T = sigma_TD + tgtd / z_T;
  const Y_T = sigma_T * z_T;
  const Y_S_temp = Math.pow(sigma_S, 2) + Math.pow(Y_T, 2) / (7.8 + Math.pow(z_S, 2)) + Math.pow(Y_L, 2) / (24 + Math.pow(z_S, 2));
  let Y_R, Y_S;
  if (mdvar_internal === SINGLE_MESSAGE_MODE) {
    Y_R = 0;
    Y_S = Math.sqrt(Math.pow(sigma_T, 2) + Math.pow(sigma_L, 2) + Y_S_temp) * z_S;
  } else if (mdvar_internal === ACCIDENTAL_MODE) {
    Y_R = Y_T;
    Y_S = Math.sqrt(Math.pow(sigma_L, 2) + Y_S_temp) * z_S;
  } else if (mdvar_internal === MOBILE_MODE) {
    Y_R = Math.sqrt(Math.pow(sigma_T, 2) + Math.pow(sigma_L, 2)) * z_T;
    Y_S = Math.sqrt(Y_S_temp) * z_S;
  } else {
    Y_R = Y_T + Y_L;
    Y_S = Math.sqrt(Y_S_temp) * z_S;
  }
  let result = A_ref__db - V_med__db - Y_R - Y_S;
  if (result < 0)
    result = result * (29 - result) / (29 - 10 * result);
  return result;
}
var all_year, bsm1, bsm2, xsm1, xsm2, xsm3, bsp1, bsp2, xsp1, xsp2, xsp3, C_D, z_D, bfm1, bfm2, bfm3, bfp1, bfp2, bfp3;
var init_variability = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/variability.ts"() {
    init_constants();
    init_inverseComplementaryCumulativeDistributionFunction();
    init_terrainRoughness();
    all_year = [
      [-9.67, -0.62, 1.26, -9.21, -0.62, -0.39, 3.15],
      [12.7, 9.19, 15.5, 9.05, 9.19, 2.86, 857.9],
      [144900, 228900, 262600, 84100, 228900, 141700, 2222e3],
      [190300, 205200, 185200, 101100, 205200, 315900, 164800],
      [133800, 143600, 99800, 98600, 143600, 167400, 116300]
    ];
    bsm1 = [2.13, 2.66, 6.11, 1.98, 2.68, 6.86, 8.51];
    bsm2 = [159.5, 7.67, 6.65, 13.11, 7.16, 10.38, 169.8];
    xsm1 = [762200, 100400, 138200, 139100, 93700, 187800, 609800];
    xsm2 = [123600, 172500, 242200, 132700, 186800, 169600, 119900];
    xsm3 = [94500, 136400, 178600, 193500, 133500, 108900, 106600];
    bsp1 = [2.11, 6.87, 10.08, 3.68, 4.75, 8.58, 8.43];
    bsp2 = [102.3, 15.53, 9.6, 159.3, 8.12, 13.97, 8.19];
    xsp1 = [636900, 138700, 165300, 464400, 93200, 216e3, 136200];
    xsp2 = [134800, 143700, 225700, 93100, 135900, 152e3, 188500];
    xsp3 = [95600, 98600, 129700, 94200, 113400, 122700, 122900];
    C_D = [1.224, 0.801, 1.38, 1, 1.224, 1.518, 1.518];
    z_D = [1.282, 2.161, 1.282, 20, 1.282, 1.282, 1.282];
    bfm1 = [1, 1, 1, 1, 0.92, 1, 1];
    bfm2 = [0, 0, 0, 0, 0.25, 0, 0];
    bfm3 = [0, 0, 0, 0, 1.77, 0, 0];
    bfp1 = [1, 0.93, 1, 0.93, 0.93, 1, 1];
    bfp2 = [0, 0.31, 0, 0.19, 0.31, 0, 0];
    bfp3 = [0, 2, 0, 1.79, 2, 0, 0];
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/itm_p2p.ts
function itmP2pTlsEx(h_tx__meter, h_rx__meter, pfl, climate, N_0, f__mhz, pol, epsilon, sigma, mdvar, time, location, situation) {
  const interValues = {
    theta_hzn: [0, 0],
    d_hzn__meter: [0, 0],
    h_e__meter: [0, 0],
    N_s: 0,
    delta_h__meter: 0,
    A_ref__db: 0,
    A_fs__db: 0,
    d__km: 0,
    mode: MODE__NOT_SET
  };
  const theta_hzn = [0, 0];
  const d_hzn__meter = [0, 0];
  const h_e__meter = [0, 0];
  const warnings = { value: NO_WARNINGS };
  let A__db = 0;
  const out = (rtn2) => ({ rtn: rtn2, A__db, warnings: warnings.value, mode: interValues.mode, interValues });
  let rtn = validateInputs(h_tx__meter, h_rx__meter, climate, time, location, situation, N_0, f__mhz, pol, epsilon, sigma, mdvar, warnings);
  if (rtn !== SUCCESS)
    return out(rtn);
  interValues.d__km = pfl[0] * pfl[1] / 1e3;
  const np = toInt(pfl[0]);
  const p10 = toInt(0.1 * np);
  let h_sys__meter = 0;
  for (let i = p10; i <= np - p10; i++)
    h_sys__meter += pfl[i + 2];
  h_sys__meter = h_sys__meter / (np - 2 * p10 + 1);
  const { Z_g, gamma_e, N_s } = initializePointToPoint(f__mhz, h_sys__meter, N_0, pol, epsilon, sigma);
  const h__meter = [h_tx__meter, h_rx__meter];
  const { delta_h__meter, d__meter } = quickPfl(pfl, gamma_e, h__meter, theta_hzn, d_hzn__meter, h_e__meter);
  const lr = longleyRice(theta_hzn, f__mhz, Z_g, d_hzn__meter, h_e__meter, gamma_e, N_s, delta_h__meter, h__meter, d__meter, MODE__P2P, warnings);
  rtn = lr.rtn;
  if (rtn !== SUCCESS)
    return out(rtn);
  const A_ref__db = lr.A_ref__db;
  const propmode = lr.propmode;
  const A_fs__db = freeSpaceLoss(d__meter, f__mhz);
  A__db = variability(time, location, situation, h_e__meter, delta_h__meter, f__mhz, d__meter, A_ref__db, climate, mdvar, warnings) + A_fs__db;
  interValues.A_ref__db = A_ref__db;
  interValues.A_fs__db = A_fs__db;
  interValues.delta_h__meter = delta_h__meter;
  interValues.d_hzn__meter[0] = d_hzn__meter[0];
  interValues.d_hzn__meter[1] = d_hzn__meter[1];
  interValues.h_e__meter[0] = h_e__meter[0];
  interValues.h_e__meter[1] = h_e__meter[1];
  interValues.N_s = N_s;
  interValues.theta_hzn[0] = theta_hzn[0];
  interValues.theta_hzn[1] = theta_hzn[1];
  interValues.mode = propmode;
  if (warnings.value !== NO_WARNINGS)
    return out(SUCCESS_WITH_WARNINGS);
  return out(SUCCESS);
}
var init_itm_p2p = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/itm_p2p.ts"() {
    init_constants();
    init_validateInputs();
    init_initializePointToPoint();
    init_quickPfl();
    init_longleyRice();
    init_freeSpaceLoss();
    init_variability();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/types.ts
var init_types = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/types.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/itm/index.ts
function isItmError(code) {
  return code >= 1e3;
}
function itmP2P(i) {
  const bad = { lossDb: 0, mode: 0, warnings: 0, errorCode: ITM_ERROR_BAD_PROFILE };
  if (!(Number.isFinite(i.stepM) && i.stepM > 0) || i.elevM.length < 2) return bad;
  for (let k = 0; k < i.elevM.length; k++) if (!Number.isFinite(i.elevM[k])) return bad;
  const pfl = new Float64Array(i.elevM.length + 2);
  pfl[0] = i.elevM.length - 1;
  pfl[1] = i.stepM;
  pfl.set(i.elevM, 2);
  const mdvar = Math.trunc(i.mdvar);
  const r = itmP2pTlsEx(i.txHeightM, i.rxHeightM, pfl, i.climate, i.nsUnits, i.freqMHz, i.polarization, i.epsilon, i.sigma, mdvar, i.time, i.location, i.situation);
  return { lossDb: r.A__db, mode: r.mode, warnings: r.warnings, errorCode: r.rtn };
}
var ITM_DEFAULTS, ITM_ERROR_BAD_PROFILE;
var init_itm = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/itm/index.ts"() {
    init_itm_p2p();
    init_types();
    ITM_DEFAULTS = { polarization: 1, climate: 1, nsUnits: 301, epsilon: 15, sigma: 5e-3, mdvar: 12, time: 50, location: 50, situation: 70 };
    ITM_ERROR_BAD_PROFILE = 2e3;
  }
});

// .claude/worktrees/tower-ridge/app/src/catalog/radios.json
var radios_default;
var init_radios = __esm({
  ".claude/worktrees/tower-ridge/app/src/catalog/radios.json"() {
    radios_default = [
      { id: "harris-rf-7800v-hh", maker: "L3Harris", model: "Falcon III RF-7800V-HH", class: "tactical", form: "handheld", bands: [{ minMHz: 30, maxMHz: 108 }], powerW: [0.25, 1, 2, 5, 10], sensitivityDbm: -116, modes: ["fm", "harris-quicklook-eccm", "harris-tnw", "fsk-melp", "fsk-cvsd", "sincgars-optional", "arrow-optional"], encryption: ["citadel-128", "citadel-256", "aes256", "cam"], channelKHz: [25, 75], tones: { ctcss: false, dcs: false }, hopping: true, relayCapable: false, antennas: ["whip-vhf-low", "tape-vhf-low", "mast-com201b", "wire-ground-plane", "wire-hanging"], defaultAntenna: "whip-vhf-low", verified: true, source: "https://www.l3harris.com/sites/default/files/2024-02/l3harris-rf-7800v-hh-handheld-vhf-tactical-combat-networking-radio-datasheet-cs-tcom.pdf", confidence: "high", sources: ["https://www.l3harris.com/sites/default/files/2024-02/l3harris-rf-7800v-hh-handheld-vhf-tactical-combat-networking-radio-datasheet-cs-tcom.pdf"], sensitivityBasis: "FM, dBm @ 12 dB SINAD (as stated by datasheet)", notes: 'tones undocumented. relay undocumented. 10 W is "High + Power-out" boost mode (+1/-2 dB); 75 kHz TNW is a software option (SW002). Squelch selectable off/noise/tone/digital; CTCSS/DCS counts not stated. Relay/retransmit not stated in datasheet (TNW is a networking waveform). SINCGARS optional with Pavilion encryption.', antennaConnector: "TNC" },
      { id: "l3harris-rf-7800v-v51x", maker: "L3Harris", model: "Falcon III RF-7800V-V51X", class: "tactical", form: "vehicle", bands: [{ minMHz: 30, maxMHz: 108 }], powerW: [5, 20, 50], sensitivityDbm: -112, modes: ["fm", "harris-quicklook-eccm", "harris-tnw", "fsk-melp", "fsk-cvsd", "sincgars-optional", "arrow-optional"], encryption: ["citadel-128", "citadel-256", "aes256", "cam"], channelKHz: [25, 75], tones: { ctcss: false, dcs: false }, hopping: true, relayCapable: false, antennas: ["whip-vehicle-vhf-low", "mast-com201b", "wire-ground-plane", "wire-hanging", "rf3187-low"], defaultAntenna: "whip-vehicle-vhf-low", verified: true, source: "https://www.l3harris.com/sites/default/files/2024-02/l3harris-rf-7800v-v51x-vhf-networking-vehicular-radio-datasheet-cs-tcom.pdf", confidence: "high", sources: ["https://www.l3harris.com/sites/default/files/2024-02/l3harris-rf-7800v-v51x-vhf-networking-vehicular-radio-datasheet-cs-tcom.pdf"], sensitivityBasis: "FM, dBm @ 12 dB SINAD (datasheet; 4 dB worse than the HH datasheet figure)", notes: "tones undocumented. relay undocumented. Vehicular/base 50 W. 20-32 VDC, max 450 W. Relay not stated. 75 kHz is a software option. Antenna port BNC read from a column-misaligned datasheet table (medium confidence).", antennaConnector: "BNC" },
      { id: "l3harris-rf-7800m-mp", maker: "L3Harris", model: "Falcon III RF-7800M-MP", class: "tactical", form: "manpack", bands: [{ minMHz: 30, maxMHz: 2e3 }], powerW: [20], sensitivityDbm: -116, modes: ["fm", "harris-quicklook-eccm", "harris-anw2c", "harris-m-tnw"], encryption: ["citadel", "aes256"], channelKHz: [25], tones: { ctcss: false, dcs: false }, hopping: true, relayCapable: true, antennas: ["whip-manpack-wide", "mast-com201b", "wire-ground-plane", "wire-hanging", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-manpack-wide", verified: false, source: "https://www.yumpu.com/en/document/view/31251274/rf-7800m-mp-multiband-networking-radio-harris-corporation", confidence: "medium", sources: ["https://www.yumpu.com/en/document/view/31251274/rf-7800m-mp-multiband-networking-radio-harris-corporation", "https://www.l3harris.com/all-capabilities/falcon-iii-rf-7800m-mp-multiband-networking-manpack-radio-mnbr"], notes: "estimated: sensitivityDbm. tones undocumented. Narrowband 30-512 MHz, wideband 225-2000 MHz; 20 W is the stated max (individual steps and per-band power not found). Sensitivity not found in any accessible source (current datasheet PDF not retrievable). Narrowband <=25 kHz, wideband >25 kHz (exact widths not captured). Relay: ANW2 ad-hoc networking with automatic relay (older Harris brochure). Encryption conflict: older brochure says AES+Citadel 256-bit key; current L3Harris page says Acropolis II Type 3.", antennaConnector: "TNC" },
      { id: "harris-rf-5800v-hh", maker: "Harris", model: "Falcon II RF-5800V-HH", class: "tactical", form: "handheld", bands: [{ minMHz: 30, maxMHz: 108 }], powerW: [0.25, 2, 5], sensitivityDbm: -116, modes: ["fm", "fsk-cvsd", "harris-quicklook-1a"], encryption: ["citadel"], channelKHz: [25], tones: { ctcss: false, dcs: false }, hopping: true, relayCapable: false, antennas: ["whip-vhf-low", "tape-vhf-low", "mast-com201b", "wire-ground-plane", "wire-hanging"], defaultAntenna: "whip-vhf-low", verified: true, source: "http://www.railce.com/cw/casc/harris/RF-5800V-HH.pdf", confidence: "medium", sources: ["http://www.railce.com/cw/casc/harris/RF-5800V-HH.pdf"], sensitivityBasis: "FM, dBm @ 12 dB SINAD (datasheet)", notes: "channel widths undocumented in research. tones undocumented. relay undocumented. 2008 datasheet DS-275H (third-party mirror). Channel spacing not stated. Encryption conflict inside datasheet: text says Citadel II or AES, spec table says Citadel I. 25 net presets. Squelch off/noise/tone/digital." },
      { id: "harris-smvrs-rf-5800v-hh", maker: "Harris", model: "SMVRS (two RF-5800V-HH)", class: "repeater", form: "handheld", bands: [{ minMHz: 30, maxMHz: 108 }], powerW: [0.25, 2, 5], sensitivityDbm: -116, modes: ["fm", "fsk-cvsd"], encryption: ["none"], channelKHz: [25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["whip-vhf-low", "tape-vhf-low"], defaultAntenna: "whip-vhf-low", defaultHeightM: 1.5, verified: false, source: "http://www.railce.com/cw/casc/harris/RF-5800V-HH.pdf", confidence: "medium", sources: ["http://www.railce.com/cw/casc/harris/RF-5800V-HH.pdf"], sensitivityBasis: "FM, dBm @ 12 dB SINAD (RF-5800V-HH datasheet)", notes: "Secure Mode VHF Repeater System: two RF-5800V-HH radios joined by a retransmission cable, one receiving and one sending on another frequency. Figures are the RF-5800V-HH datasheet; the pairing is how the system is fielded. Keep the two radios a full cable length apart and their frequencies well apart (more than 20 percent, not harmonics). The datasheet says only that the radio supports encryption; secure traffic through the pair is not claimed here." },
      { id: "harris-rf-5800-ru", maker: "Harris", model: "RF-5800-RU Tactical Retransmission Unit", class: "repeater", form: "repeater", bands: [{ minMHz: 30, maxMHz: 50 }, { minMHz: 65, maxMHz: 108 }], powerW: [0.2, 1.5, 4], sensitivityDbm: -114, modes: ["fm", "fsk-cvsd"], encryption: ["none"], channelKHz: [25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["whip-vhf-low", "tape-vhf-low"], defaultAntenna: "whip-vhf-low", defaultHeightM: 1.5, verified: true, source: "https://dtsheet.com/model/3170925", confidence: "medium", sources: ["https://dtsheet.com/model/3170925"], sensitivityBasis: "FM, dBm @ 12 dB SINAD (datasheet DS-310B, 02/2008)", notes: "Datasheet DS-310B (third-party mirror). One case holding two VHF radios; built-in filters split the band, so it tunes 30 to 50 and 65 to 108 MHz only. It repeats encrypted traffic without holding keys. The channel width is not stated; 25 kHz is listed. Antennas are chosen per site; only the stock whip and tape are modelled." },
      { id: "harris-retrans-rf-7800v-hh", maker: "L3Harris", model: "Retransmission pair (two RF-7800V-HH)", class: "repeater", form: "handheld", bands: [{ minMHz: 30, maxMHz: 108 }], powerW: [0.25, 1, 2, 5, 10], sensitivityDbm: -116, modes: ["fm", "fsk-cvsd"], encryption: ["none"], channelKHz: [25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["whip-vhf-low", "tape-vhf-low"], defaultAntenna: "whip-vhf-low", defaultHeightM: 1.5, verified: false, source: "https://www.l3harris.com/sites/default/files/2024-02/l3harris-rf-7800v-hh-handheld-vhf-tactical-combat-networking-radio-datasheet-cs-tcom.pdf", confidence: "medium", sources: ["https://www.l3harris.com/sites/default/files/2024-02/l3harris-rf-7800v-hh-handheld-vhf-tactical-combat-networking-radio-datasheet-cs-tcom.pdf"], sensitivityBasis: "FM, dBm @ 12 dB SINAD (RF-7800V-HH datasheet)", notes: "Two RF-7800V-HH radios joined by the retransmission cable listed as an accessory on the datasheet. Figures are the RF-7800V-HH datasheet. The two radios use different frequencies. Counted as handhelds, body loss included, so the pair is never better than one radio. Secure traffic through the pair is not claimed here.", antennaConnector: "TNC" },
      { id: "elbit-e-lynx-hh", maker: "Elbit Systems", model: "E-LynX HH (handheld)", class: "tactical", form: "handheld", bands: [{ minMHz: 30, maxMHz: 512 }], powerW: [0.25, 1, 5], sensitivityDbm: -116, modes: ["manet-elynx", "fm", "stanag-4204", "stanag-4205"], encryption: ["aes128", "aes256"], channelKHz: [25, 50, 1e3], tones: { ctcss: false, dcs: false }, hopping: true, relayCapable: true, antennas: ["whip-tactical-wide", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-tactical-wide", verified: true, source: "https://www.elbitsystems.com/sites/default/files/2026-06/e-lynx_family_2025_8.pdf", confidence: "high", sources: ["https://www.elbitsystems.com/sites/default/files/2026-06/e-lynx_family_2025_8.pdf", "https://www.elbitsystems-uk.com/what-we-do/land/c4isr/communications/e-lynxtm-handheld.pdf"], sensitivityBasis: "FM, dBm @ 12 dB SINAD", notes: "tones undocumented. Multi-hop MANET (up to 4 narrowband / 8 wideband hops). 5W/50W vehicular adapters. 2018 datasheet says AES256 and 25/50 kHz/1/4 MHz bandwidth; 2025 family sheet used here. Not the PNR-1000A (see elbit-e-lynx-pnr-1000)." },
      { id: "elbit-e-lynx-pnr-1000", maker: "Elbit Systems", model: "E-LynX PNR-1000", class: "tactical", form: "handheld", bands: [{ minMHz: 225, maxMHz: 512 }], powerW: [0.5, 1, 2], sensitivityDbm: -107, modes: ["manet-elynx"], encryption: ["aes256"], channelKHz: [100, 200], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["whip-tactical-wide"], defaultAntenna: "whip-tactical-wide", verified: true, source: "https://www.elbitsystems.com/sites/default/files/2025-03/e-lynx_pnr_8.pdf", confidence: "high", sources: ["https://www.elbitsystems.com/sites/default/files/2025-03/e-lynx_pnr_8.pdf"], sensitivityBasis: "dBm @ 10 dB SINAD (datasheet; NOT 12 dB SINAD)", notes: 'tones undocumented. hopping undocumented. Soldier Radio MANET waveform, multi-hop up to 3 hops, up to 45 members. UHF only. 20 W vehicular adapter option. Frequency hopping not stated for this model. Analog voice via external interface. "PNR-1000A" suffix not found in datasheet; this is the current PNR-1000.' },
      { id: "elbit-e-lynx-mp", maker: "Elbit Systems", model: "E-LynX MP / MP-D (manpack)", class: "tactical", form: "manpack", bands: [{ minMHz: 30, maxMHz: 512 }], powerW: [0.25, 5, 10], sensitivityDbm: -116, modes: ["manet-elynx", "fm", "stanag-4204", "stanag-4205"], encryption: ["aes128", "aes256"], channelKHz: [25, 50, 1e3], tones: { ctcss: false, dcs: false }, hopping: true, relayCapable: true, antennas: ["whip-manpack-wide", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-manpack-wide", verified: true, source: "https://www.elbitsystems.com/sites/default/files/2026-06/e-lynx_family_2025_8.pdf", confidence: "high", sources: ["https://www.elbitsystems.com/sites/default/files/2026-06/e-lynx_family_2025_8.pdf"], sensitivityBasis: "dBm @ 12 dB SINAD", notes: "tones undocumented. 50 W vehicular adapter option." },
      { id: "elbit-e-lynx-vs-50h", maker: "Elbit Systems", model: "E-LynX VS-50H (vehicular)", class: "tactical", form: "vehicle", bands: [{ minMHz: 30, maxMHz: 512 }, { minMHz: 960, maxMHz: 1800 }], powerW: [0.25, 5, 50], sensitivityDbm: -116, modes: ["manet-elynx", "fm", "stanag-4204", "stanag-4205"], encryption: ["aes128", "aes256"], channelKHz: [25, 50, 1e3], tones: { ctcss: false, dcs: false }, hopping: true, relayCapable: true, antennas: ["whip-vehicle-wide", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.elbitsystems.com/sites/default/files/2026-06/e-lynx_family_2025_8.pdf", confidence: "high", sources: ["https://www.elbitsystems.com/sites/default/files/2026-06/e-lynx_family_2025_8.pdf"], sensitivityBasis: "dBm @ 12 dB SINAD", powerByBand: [{ minMHz: 30, maxMHz: 512, powerW: [0.25, 5, 50] }, { minMHz: 960, maxMHz: 1800, powerW: [0.25, 5, 10] }], notes: "tones undocumented. L-band (960-1800) optional. Other vehicular variants VD-15M/VS-50M/VD-55M exist in the same brochure. Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess." },
      { id: "us-an-prc-77", maker: "US Army (Magnavox/Motorola etc.)", model: "AN/PRC-77", class: "tactical", form: "manpack", bands: [{ minMHz: 30, maxMHz: 75.95 }], powerW: [1.3], sensitivityDbm: -113, modes: ["fm"], encryption: ["external-ky-38"], channelKHz: [50], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-manpack-vhf-low"], defaultAntenna: "whip-manpack-vhf-low", verified: false, source: "https://www.cryptomuseum.com/radio/prc77/", confidence: "medium", sources: ["https://www.cryptomuseum.com/radio/prc77/"], sensitivityBasis: "0.5 uV; measurement condition NOT stated by source (converted with the 12 dB SINAD formula for catalog use only; treat as approximate)", notes: "estimated: powerW. sources conflict on power (1.3-4 W vs 1.5-2 W); the lower 1.3 W is used. tones undocumented. Two bands 30.00-52.95 and 53.00-75.95 MHz, 920 channels. European 25 kHz variant exists. Bandwidth 12 kHz. Legacy analog; KY-38 NESTOR via external connection." },
      { id: "us-an-prc-126", maker: "US Army (Motorola)", model: "AN/PRC-126", class: "tactical", form: "handheld", bands: [{ minMHz: 30, maxMHz: 87.975 }], powerW: [1], sensitivityDbm: -117.5, modes: ["fm"], encryption: ["external-kyv-2a"], channelKHz: [25, 12.5], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vhf-low", "tape-vhf-low"], defaultAntenna: "whip-vhf-low", verified: true, source: "https://www.prc68.com/I/PRC126.shtml", confidence: "medium", sources: ["https://www.prc68.com/I/PRC126.shtml"], sensitivityBasis: "0.3 uV @ 10 dB SINAD (prc68.com; NOT 12 dB SINAD, so a 12 dB figure would be slightly worse)", notes: "tones undocumented. 2,320 channels at 25 kHz, 10 presets. Squelch tone 148-152 Hz (not the standard CTCSS table). Conflict: another snippet quoted 0.5 uV / 10 dB NF. 12.5 kHz only via computer loading. KYV-2A VINSON-compatible module." },
      { id: "motorola-gp328-lb1", maker: "Motorola", model: "GP328", variantOf: "motorola-gp328", variant: "Low band 29.7\u201342 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 29.7, maxMHz: 42 }], powerW: [6], sensitivityDbm: -117.5, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vhf-low", "tape-vhf-low"], defaultAntenna: "whip-vhf-low", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "Low band 29.7\u201342 MHz unit of the GP328. 16 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp328-lb2", maker: "Motorola", model: "GP328", variantOf: "motorola-gp328", variant: "Low band 35\u201350 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 35, maxMHz: 50 }], powerW: [6], sensitivityDbm: -117.5, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vhf-low", "tape-vhf-low"], defaultAntenna: "whip-vhf-low", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "Low band 35\u201350 MHz unit of the GP328. 16 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp328-vhf", maker: "Motorola", model: "GP328", variantOf: "motorola-gp328", variant: "VHF 136\u2013174 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [5], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vhf-high", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "VHF 136\u2013174 MHz unit of the GP328. 16 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp328-uhf0", maker: "Motorola", model: "GP328", variantOf: "motorola-gp328", variant: "UHF 330\u2013400 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 330, maxMHz: 400 }], powerW: [4], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-low"], defaultAntenna: "whip-uhf-low", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "UHF 330\u2013400 MHz unit of the GP328. 16 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp328-uhf1", maker: "Motorola", model: "GP328", variantOf: "motorola-gp328", variant: "UHF 403\u2013470 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [4], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "UHF 403\u2013470 MHz unit of the GP328. 16 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp328-uhf2", maker: "Motorola", model: "GP328", variantOf: "motorola-gp328", variant: "UHF 450\u2013527 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 450, maxMHz: 527 }], powerW: [4], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP328.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "UHF 450\u2013527 MHz unit of the GP328. 16 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp338-lb1", maker: "Motorola", model: "GP338", variantOf: "motorola-gp338", variant: "Low band 29.7\u201342 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 29.7, maxMHz: 42 }], powerW: [6], sensitivityDbm: -117.5, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vhf-low", "tape-vhf-low"], defaultAntenna: "whip-vhf-low", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "Low band 29.7\u201342 MHz unit of the GP338. 128 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp338-lb2", maker: "Motorola", model: "GP338", variantOf: "motorola-gp338", variant: "Low band 35\u201350 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 35, maxMHz: 50 }], powerW: [6], sensitivityDbm: -117.5, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vhf-low", "tape-vhf-low"], defaultAntenna: "whip-vhf-low", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "Low band 35\u201350 MHz unit of the GP338. 128 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp338-vhf", maker: "Motorola", model: "GP338", variantOf: "motorola-gp338", variant: "VHF 136\u2013174 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [5], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vhf-high", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "VHF 136\u2013174 MHz unit of the GP338. 128 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp338-uhf0", maker: "Motorola", model: "GP338", variantOf: "motorola-gp338", variant: "UHF 330\u2013400 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 330, maxMHz: 400 }], powerW: [4], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-low"], defaultAntenna: "whip-uhf-low", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "UHF 330\u2013400 MHz unit of the GP338. 128 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp338-uhf1", maker: "Motorola", model: "GP338", variantOf: "motorola-gp338", variant: "UHF 403\u2013470 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [4], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "UHF 403\u2013470 MHz unit of the GP338. 128 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gp338-uhf2", maker: "Motorola", model: "GP338", variantOf: "motorola-gp338", variant: "UHF 450\u2013527 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 450, maxMHz: 527 }], powerW: [4], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: true, source: "https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf", confidence: "medium", sources: ["https://www.teknikkom.com/pdf/Motorola/Analogue/Portable/Motorola_GP338.pdf"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (VHF/UHF EIA); low band 0.30 uV = -117.5 dBm. powerW shown is VHF high power.", notes: "UHF 450\u2013527 MHz unit of the GP338. 128 channels. Six band-splits: low band 29.7-42/35-50 (6 W, 0.30 uV), VHF 136-174 (5 W), UHF 330-400/403-470/450-527 (4 W); 0.25 uV for VHF/UHF. Low-power step value not stated. Spec sheet lists PL/DPL; no scrambler/encryption listed." },
      { id: "motorola-gm338-vhf", maker: "Motorola", model: "GM338", variantOf: "motorola-gm338", variant: "VHF 136\u2013174 MHz, 1\u201325 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 5, 10, 25], sensitivityDbm: -117.5, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.radiomanual.info/schemi/Surplus_Civil/Motorola_GM-338_GM-398_basic_serv_2002.pdf", confidence: "high", sources: ["https://www.radiomanual.info/schemi/Surplus_Civil/Motorola_GM-338_GM-398_basic_serv_2002.pdf", "https://www.motorolasolutions.com/content/dam/msi/docs/business/products/_documents/apac/brochures/_staticfiles/gm338_398_brochure.pdf"], sensitivityBasis: "Rated 0.30 uV @ 12 dB SINAD = -117.5 dBm (typical 0.22 uV not used)", notes: "1-25 W hardware of the GM338; check the model plate, since 1-25 W and higher-power sets are different hardware. Service manual 6804112J17-D. 128 channels, PL/DPL. Steps shown are planning settings inside the adjustable range. The manual also lists 20 kHz channels. Antenna gain is an estimate." },
      { id: "motorola-gm338-vhf-hp", maker: "Motorola", model: "GM338", variantOf: "motorola-gm338", variant: "VHF 136\u2013174 MHz, 25\u201345 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [25, 45], sensitivityDbm: -117.5, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.radiomanual.info/schemi/Surplus_Civil/Motorola_GM-338_GM-398_basic_serv_2002.pdf", confidence: "high", sources: ["https://www.radiomanual.info/schemi/Surplus_Civil/Motorola_GM-338_GM-398_basic_serv_2002.pdf", "https://www.motorolasolutions.com/content/dam/msi/docs/business/products/_documents/apac/brochures/_staticfiles/gm338_398_brochure.pdf"], sensitivityBasis: "Rated 0.30 uV @ 12 dB SINAD = -117.5 dBm (typical 0.22 uV not used)", notes: "25-45 W hardware of the GM338; check the model plate, since 1-25 W and higher-power sets are different hardware. Service manual 6804112J17-D. 128 channels, PL/DPL. The manual also lists 20 kHz channels. Antenna gain is an estimate." },
      { id: "motorola-gm338-uhf1", maker: "Motorola", model: "GM338", variantOf: "motorola-gm338", variant: "UHF 403\u2013470 MHz, 1\u201325 W", class: "commercial", form: "base", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [1, 5, 10, 25], sensitivityDbm: -117.5, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.radiomanual.info/schemi/Surplus_Civil/Motorola_GM-338_GM-398_basic_serv_2002.pdf", confidence: "high", sources: ["https://www.radiomanual.info/schemi/Surplus_Civil/Motorola_GM-338_GM-398_basic_serv_2002.pdf", "https://www.motorolasolutions.com/content/dam/msi/docs/business/products/_documents/apac/brochures/_staticfiles/gm338_398_brochure.pdf"], sensitivityBasis: "Rated 0.30 uV @ 12 dB SINAD = -117.5 dBm (typical 0.22 uV not used)", notes: "1-25 W hardware of the GM338; check the model plate, since 1-25 W and higher-power sets are different hardware. Service manual 6804112J17-D. 128 channels, PL/DPL. Steps shown are planning settings inside the adjustable range. The manual also lists 20 kHz channels. Antenna gain is an estimate." },
      { id: "motorola-gm338-uhf1-hp", maker: "Motorola", model: "GM338", variantOf: "motorola-gm338", variant: "UHF 403\u2013470 MHz, 25\u201340 W", class: "commercial", form: "base", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [25, 40], sensitivityDbm: -117.5, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.radiomanual.info/schemi/Surplus_Civil/Motorola_GM-338_GM-398_basic_serv_2002.pdf", confidence: "high", sources: ["https://www.radiomanual.info/schemi/Surplus_Civil/Motorola_GM-338_GM-398_basic_serv_2002.pdf", "https://www.motorolasolutions.com/content/dam/msi/docs/business/products/_documents/apac/brochures/_staticfiles/gm338_398_brochure.pdf"], sensitivityBasis: "Rated 0.30 uV @ 12 dB SINAD = -117.5 dBm (typical 0.22 uV not used)", notes: "25-40 W hardware of the GM338; check the model plate, since 1-25 W and higher-power sets are different hardware. Service manual 6804112J17-D. 128 channels, PL/DPL. The manual also lists 20 kHz channels. Antenna gain is an estimate." },
      { id: "motorola-cp1660-vhf", maker: "Motorola", model: "CP1660", variantOf: "motorola-cp1660", variant: "VHF 136\u2013174 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 5], sensitivityDbm: -119, modes: ["fm"], encryption: ["scrambler"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.motorolasolutions.com/web/Business/Products/Two-way%20Radios/Portable%20Radios/Commercial%20Series/CP%20Series/CP1660/_Documents/_staticFiles/CP1660_A4_SS_AC3-04-032REV.1.pdf?pLibItem=1", confidence: "high", sources: ["https://www.motorolasolutions.com/web/Business/Products/Two-way%20Radios/Portable%20Radios/Commercial%20Series/CP%20Series/CP1660/_Documents/_staticFiles/CP1660_A4_SS_AC3-04-032REV.1.pdf?pLibItem=1"], sensitivityBasis: "<-119 dBm (0.25 uV) @ 12 dB SINAD, stated in dBm by datasheet", notes: "VHF 136\u2013174 MHz unit of the CP1660. tones undocumented. 99 channels, simple voice scrambling, DTMF/VOX. CTCSS/DCS not listed in the sheet text (likely PL/DPL but unverified). Sheet lists UHF 350-390, 403-438/403-446, 435-480 splits." },
      { id: "motorola-cp1660-uhf350", maker: "Motorola", model: "CP1660", variantOf: "motorola-cp1660", variant: "UHF 350\u2013390 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 350, maxMHz: 390 }], powerW: [1, 4], sensitivityDbm: -119, modes: ["fm"], encryption: ["scrambler"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-uhf-low"], defaultAntenna: "whip-uhf-low", verified: true, source: "https://www.motorolasolutions.com/web/Business/Products/Two-way%20Radios/Portable%20Radios/Commercial%20Series/CP%20Series/CP1660/_Documents/_staticFiles/CP1660_A4_SS_AC3-04-032REV.1.pdf?pLibItem=1", confidence: "high", sources: ["https://www.motorolasolutions.com/web/Business/Products/Two-way%20Radios/Portable%20Radios/Commercial%20Series/CP%20Series/CP1660/_Documents/_staticFiles/CP1660_A4_SS_AC3-04-032REV.1.pdf?pLibItem=1"], sensitivityBasis: "<-119 dBm (0.25 uV) @ 12 dB SINAD, stated in dBm by datasheet", notes: "UHF 350\u2013390 MHz unit of the CP1660. tones undocumented. 99 channels, simple voice scrambling, DTMF/VOX. CTCSS/DCS not listed in the sheet text (likely PL/DPL but unverified). Sheet lists UHF 350-390, 403-438/403-446, 435-480 splits." },
      { id: "motorola-cp1660-uhf1", maker: "Motorola", model: "CP1660", variantOf: "motorola-cp1660", variant: "UHF 403\u2013438 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 403, maxMHz: 438 }], powerW: [1, 4], sensitivityDbm: -119, modes: ["fm"], encryption: ["scrambler"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.motorolasolutions.com/web/Business/Products/Two-way%20Radios/Portable%20Radios/Commercial%20Series/CP%20Series/CP1660/_Documents/_staticFiles/CP1660_A4_SS_AC3-04-032REV.1.pdf?pLibItem=1", confidence: "medium", sources: ["https://www.motorolasolutions.com/web/Business/Products/Two-way%20Radios/Portable%20Radios/Commercial%20Series/CP%20Series/CP1660/_Documents/_staticFiles/CP1660_A4_SS_AC3-04-032REV.1.pdf?pLibItem=1"], sensitivityBasis: "<-119 dBm (0.25 uV) @ 12 dB SINAD, stated in dBm by datasheet", notes: "UHF 403\u2013438 MHz unit of the CP1660. Modelled as the narrower 403-438 split: the sheet also lists a 403-446 version, not modelled separately, so this record never claims 438-446 MHz a unit may lack. tones undocumented. 99 channels, simple voice scrambling, DTMF/VOX. CTCSS/DCS not listed in the sheet text (likely PL/DPL but unverified). Sheet lists UHF 350-390, 403-438/403-446, 435-480 splits." },
      { id: "motorola-cp1660-uhf2", maker: "Motorola", model: "CP1660", variantOf: "motorola-cp1660", variant: "UHF 435\u2013480 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 435, maxMHz: 480 }], powerW: [1, 4], sensitivityDbm: -119, modes: ["fm"], encryption: ["scrambler"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.motorolasolutions.com/web/Business/Products/Two-way%20Radios/Portable%20Radios/Commercial%20Series/CP%20Series/CP1660/_Documents/_staticFiles/CP1660_A4_SS_AC3-04-032REV.1.pdf?pLibItem=1", confidence: "high", sources: ["https://www.motorolasolutions.com/web/Business/Products/Two-way%20Radios/Portable%20Radios/Commercial%20Series/CP%20Series/CP1660/_Documents/_staticFiles/CP1660_A4_SS_AC3-04-032REV.1.pdf?pLibItem=1"], sensitivityBasis: "<-119 dBm (0.25 uV) @ 12 dB SINAD, stated in dBm by datasheet", notes: "UHF 435\u2013480 MHz unit of the CP1660. tones undocumented. 99 channels, simple voice scrambling, DTMF/VOX. CTCSS/DCS not listed in the sheet text (likely PL/DPL but unverified). Sheet lists UHF 350-390, 403-438/403-446, 435-480 splits." },
      { id: "motorola-xir-p3688-vhf", maker: "Motorola", model: "MOTOTRBO XiR P3688", variantOf: "motorola-xir-p3688", variant: "VHF 136\u2013174 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 5], sensitivityDbm: -117.5, modes: ["fm", "dmr"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.tripleaccess.com.my/wp-content/uploads/2019/04/xir_p3688_spec_sheet.pdf", confidence: "medium", sources: ["https://www.tripleaccess.com.my/wp-content/uploads/2019/04/xir_p3688_spec_sheet.pdf"], sensitivityBasis: "analog 0.3 uV @ 12 dB SINAD (0.19 uV typical); digital 5% BER row listed but column not cleanly extracted", notes: "VHF 136\u2013174 MHz unit of the MOTOTRBO XiR P3688. tones undocumented. DMR Tier II, 16 channels. Encryption options and CTCSS/DCS not stated in spec sheet text. (A search summary labelled it dPMR; the sheet says DMR.)" },
      { id: "motorola-xir-p3688-uhf350", maker: "Motorola", model: "MOTOTRBO XiR P3688", variantOf: "motorola-xir-p3688", variant: "UHF 350\u2013400 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 350, maxMHz: 400 }], powerW: [1, 4], sensitivityDbm: -117.5, modes: ["fm", "dmr"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-uhf-low"], defaultAntenna: "whip-uhf-low", verified: true, source: "https://www.tripleaccess.com.my/wp-content/uploads/2019/04/xir_p3688_spec_sheet.pdf", confidence: "medium", sources: ["https://www.tripleaccess.com.my/wp-content/uploads/2019/04/xir_p3688_spec_sheet.pdf"], sensitivityBasis: "analog 0.3 uV @ 12 dB SINAD (0.19 uV typical); digital 5% BER row listed but column not cleanly extracted", notes: "UHF 350\u2013400 MHz unit of the MOTOTRBO XiR P3688. tones undocumented. DMR Tier II, 16 channels. Encryption options and CTCSS/DCS not stated in spec sheet text. (A search summary labelled it dPMR; the sheet says DMR.)" },
      { id: "motorola-xir-p3688-uhf1", maker: "Motorola", model: "MOTOTRBO XiR P3688", variantOf: "motorola-xir-p3688", variant: "UHF 403\u2013470 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [1, 4], sensitivityDbm: -117.5, modes: ["fm", "dmr"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.tripleaccess.com.my/wp-content/uploads/2019/04/xir_p3688_spec_sheet.pdf", confidence: "medium", sources: ["https://www.tripleaccess.com.my/wp-content/uploads/2019/04/xir_p3688_spec_sheet.pdf"], sensitivityBasis: "analog 0.3 uV @ 12 dB SINAD (0.19 uV typical); digital 5% BER row listed but column not cleanly extracted", notes: "UHF 403\u2013470 MHz unit of the MOTOTRBO XiR P3688. tones undocumented. DMR Tier II, 16 channels. Encryption options and CTCSS/DCS not stated in spec sheet text. (A search summary labelled it dPMR; the sheet says DMR.)" },
      { id: "motorola-xir-p8668i-vhf", maker: "Motorola", model: "MOTOTRBO XiR P8668i (data from XiR P8600 series sheet)", variantOf: "motorola-xir-p8668i", variant: "VHF 136\u2013174 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 5], sensitivityDbm: -119, modes: ["fm", "dmr"], encryption: ["basic-privacy", "enhanced-privacy-arc4"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: true, source: "https://sheetalwireless.net/wp-content/uploads/2025/01/Motorola-xir-p8668.pdf", confidence: "medium", sources: ["https://sheetalwireless.net/wp-content/uploads/2025/01/Motorola-xir-p8668.pdf"], sensitivityBasis: "digital: 0.25 uV (0.19 typ) assumed 5% BER from row order; analog 0.3 uV (0.22 typ) @ 12 dB SINAD = -117.5 dBm. Row order from PDF text extraction; verify against sheet.", sensitivityAnalogDbm: -117.5, notes: "VHF 136\u2013174 MHz unit of the MOTOTRBO XiR P8668i (data from XiR P8600 series sheet). tones undocumented. The sheet retrieved is the XiR P8660/P8668 (non-i) series; a P8668i-specific sheet was not retrieved. Sheet states basic and advanced privacy scrambling; a retailer claims an AES-256 option (low confidence, not on sheet). GPS, Bluetooth, IP Site Connect/Capacity Plus. ETSI TS 102 361-1/2/3." },
      { id: "motorola-xir-p8668i-uhf", maker: "Motorola", model: "MOTOTRBO XiR P8668i (data from XiR P8600 series sheet)", variantOf: "motorola-xir-p8668i", variant: "UHF 403\u2013527 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 403, maxMHz: 527 }], powerW: [1, 4], sensitivityDbm: -119, modes: ["fm", "dmr"], encryption: ["basic-privacy", "enhanced-privacy-arc4"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", verified: true, source: "https://sheetalwireless.net/wp-content/uploads/2025/01/Motorola-xir-p8668.pdf", confidence: "medium", sources: ["https://sheetalwireless.net/wp-content/uploads/2025/01/Motorola-xir-p8668.pdf"], sensitivityBasis: "digital: 0.25 uV (0.19 typ) assumed 5% BER from row order; analog 0.3 uV (0.22 typ) @ 12 dB SINAD = -117.5 dBm. Row order from PDF text extraction; verify against sheet.", sensitivityAnalogDbm: -117.5, notes: "UHF 403\u2013527 MHz unit of the MOTOTRBO XiR P8668i (data from XiR P8600 series sheet). tones undocumented. The sheet retrieved is the XiR P8660/P8668 (non-i) series; a P8668i-specific sheet was not retrieved. Sheet states basic and advanced privacy scrambling; a retailer claims an AES-256 option (low confidence, not on sheet). GPS, Bluetooth, IP Site Connect/Capacity Plus. ETSI TS 102 361-1/2/3." },
      { id: "motorola-slr5500-vhf", maker: "Motorola", model: "MOTOTRBO SLR 5500", variantOf: "motorola-slr5500", variant: "VHF 136\u2013174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 50], sensitivityDbm: -120.2, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/SLR5500_datasheet_ENG.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/SLR5500_datasheet_ENG.pdf"], sensitivityBasis: "0.22 uV @ 12 dB SINAD and 0.22 uV @ 5% BER (UHF column; VHF/300 MHz columns not cleanly extracted)", notes: "VHF 136\u2013174 MHz unit of the MOTOTRBO SLR 5500. tones undocumented. RF output 1-50 W adjustable (100% duty). 64 channels. IP Site Connect, Capacity Plus, Capacity Max, MPT1327. Repeater datasheet lists no encryption.", antennaConnector: "N-F" },
      { id: "motorola-slr5500-uhf300", maker: "Motorola", model: "MOTOTRBO SLR 5500", variantOf: "motorola-slr5500", variant: "UHF 300\u2013360 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 300, maxMHz: 360 }], powerW: [1, 50], sensitivityDbm: -120.2, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/SLR5500_datasheet_ENG.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/SLR5500_datasheet_ENG.pdf"], sensitivityBasis: "0.22 uV @ 12 dB SINAD and 0.22 uV @ 5% BER (UHF column; VHF/300 MHz columns not cleanly extracted)", notes: "UHF 300\u2013360 MHz unit of the MOTOTRBO SLR 5500. tones undocumented. RF output 1-50 W adjustable (100% duty). 64 channels. IP Site Connect, Capacity Plus, Capacity Max, MPT1327. Repeater datasheet lists no encryption.", antennaConnector: "N-F" },
      { id: "motorola-slr5500-uhf350", maker: "Motorola", model: "MOTOTRBO SLR 5500", variantOf: "motorola-slr5500", variant: "UHF 350\u2013400 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 350, maxMHz: 400 }], powerW: [1, 50], sensitivityDbm: -120.2, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/SLR5500_datasheet_ENG.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/SLR5500_datasheet_ENG.pdf"], sensitivityBasis: "0.22 uV @ 12 dB SINAD and 0.22 uV @ 5% BER (UHF column; VHF/300 MHz columns not cleanly extracted)", notes: "UHF 350\u2013400 MHz unit of the MOTOTRBO SLR 5500. tones undocumented. RF output 1-50 W adjustable (100% duty). 64 channels. IP Site Connect, Capacity Plus, Capacity Max, MPT1327. Repeater datasheet lists no encryption.", antennaConnector: "N-F" },
      { id: "motorola-slr5500-uhf1", maker: "Motorola", model: "MOTOTRBO SLR 5500", variantOf: "motorola-slr5500", variant: "UHF 403\u2013470 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [1, 5, 10, 25, 50], sensitivityDbm: -120.2, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/SLR5500_datasheet_ENG.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/SLR5500_datasheet_ENG.pdf"], sensitivityBasis: "0.22 uV @ 12 dB SINAD and 0.22 uV @ 5% BER (UHF column; VHF/300 MHz columns not cleanly extracted)", notes: "UHF 403\u2013470 MHz unit of the MOTOTRBO SLR 5500. tones undocumented. RF output 1-50 W adjustable (100% duty). 64 channels. IP Site Connect, Capacity Plus, Capacity Max, MPT1327. Repeater datasheet lists no encryption. Power steps are settings within the datasheet's 1-50 W adjustable range.", antennaConnector: "N-F" },
      { id: "motorola-slr5500-uhf2", maker: "Motorola", model: "MOTOTRBO SLR 5500", variantOf: "motorola-slr5500", variant: "UHF 450\u2013527 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 450, maxMHz: 527 }], powerW: [1, 5, 10, 25, 50], sensitivityDbm: -120.2, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/SLR5500_datasheet_ENG.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/SLR5500_datasheet_ENG.pdf"], sensitivityBasis: "0.22 uV @ 12 dB SINAD and 0.22 uV @ 5% BER (UHF column; VHF/300 MHz columns not cleanly extracted)", notes: "UHF 450\u2013527 MHz unit of the MOTOTRBO SLR 5500. tones undocumented. RF output 1-50 W adjustable (100% duty). 64 channels. IP Site Connect, Capacity Plus, Capacity Max, MPT1327. Repeater datasheet lists no encryption. Power steps are settings within the datasheet's 1-50 W adjustable range. Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess.", antennaConnector: "N-F" },
      { id: "motorola-apx-900-vhf", maker: "Motorola", model: "APX 900 (P25 portable)", variantOf: "motorola-apx-900", variant: "VHF 136\u2013174 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 5], sensitivityDbm: -120.3, modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/products/two-way-radios/apx/apx-900/apx_900_spec_sheet.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/products/two-way-radios/apx/apx-900/apx_900_spec_sheet.pdf"], sensitivityBasis: "analog 0.216 uV @ 12 dB SINAD (VHF; sheet lists several values per band, first taken). Digital 1%/5% BER values garbled in extraction, not used.", notes: "VHF 136\u2013174 MHz unit of the APX 900 (P25 portable). Rated RF 1-5 W (steps not stated). Also 700/800/900 MHz versions (TX bands not captured). Sheet text lists ASTRO 25 / P25." },
      { id: "motorola-apx-900-uhf1", maker: "Motorola", model: "APX 900 (P25 portable)", variantOf: "motorola-apx-900", variant: "UHF 380\u2013480 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 380, maxMHz: 480 }], powerW: [1, 5], sensitivityDbm: -120.3, modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/products/two-way-radios/apx/apx-900/apx_900_spec_sheet.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/products/two-way-radios/apx/apx-900/apx_900_spec_sheet.pdf"], sensitivityBasis: "analog 0.216 uV @ 12 dB SINAD (VHF; sheet lists several values per band, first taken). Digital 1%/5% BER values garbled in extraction, not used.", notes: "UHF 380\u2013480 MHz unit of the APX 900 (P25 portable). Rated RF 1-5 W (steps not stated). Also 700/800/900 MHz versions (TX bands not captured). Sheet text lists ASTRO 25 / P25." },
      { id: "motorola-apx-900-uhf2", maker: "Motorola", model: "APX 900 (P25 portable)", variantOf: "motorola-apx-900", variant: "UHF 450\u2013520 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 450, maxMHz: 520 }], powerW: [1, 5], sensitivityDbm: -120.3, modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/products/two-way-radios/apx/apx-900/apx_900_spec_sheet.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/products/two-way-radios/apx/apx-900/apx_900_spec_sheet.pdf"], sensitivityBasis: "analog 0.216 uV @ 12 dB SINAD (VHF; sheet lists several values per band, first taken). Digital 1%/5% BER values garbled in extraction, not used.", notes: "UHF 450\u2013520 MHz unit of the APX 900 (P25 portable). Rated RF 1-5 W (steps not stated). Also 700/800/900 MHz versions (TX bands not captured). Sheet text lists ASTRO 25 / P25." },
      { id: "motorola-srx2200-vhf", maker: "Motorola", model: "SRX 2200 (P25 portable)", variantOf: "motorola-srx2200", variant: "VHF 136\u2013174 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 2, 4, 6], sensitivityDbm: -123.5, sensitivityAnalogDbm: -122.4, modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: true, source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/products/apx/SRX_2200_Product_Datasheet.pdf", confidence: "medium", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/products/apx/SRX_2200_Product_Datasheet.pdf"], sensitivityBasis: "VHF column: analog 0.17 uV @ 12 dB SINAD; digital 0.15 uV @ 5% BER (typical performance specifications).", notes: "VHF 136\u2013174 MHz unit of the SRX 2200 (single-band ruggedized P25 portable). Rated RF output 1-6 W adjustable. Power steps are settings within that adjustable range. Datasheet values are typical; channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step) and 6.25 kHz equivalent digital. P25 Phase 1 FDMA and Phase 2 TDMA trunking, conventional, analog MDC 1200. Encryption ADP, AES-256, DES, DES-XL, DES-OFB." },
      { id: "motorola-srx2200-uhf1", maker: "Motorola", model: "SRX 2200 (P25 portable)", variantOf: "motorola-srx2200", variant: "UHF R1 380\u2013470 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 380, maxMHz: 470 }], powerW: [0.25, 1, 2, 4, 5], sensitivityDbm: -121, sensitivityAnalogDbm: -120, modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", verified: true, source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/products/apx/SRX_2200_Product_Datasheet.pdf", confidence: "medium", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/products/apx/SRX_2200_Product_Datasheet.pdf"], sensitivityBasis: "UHF R1 column: analog 0.224 uV @ 12 dB SINAD; digital 0.200 uV @ 5% BER (typical performance specifications).", notes: "UHF R1 380\u2013470 MHz unit of the SRX 2200 (single-band ruggedized P25 portable). Rated RF output 0.25-5 W adjustable. Power steps are settings within that adjustable range. Datasheet values are typical; channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step) and 6.25 kHz equivalent digital. P25 Phase 1 FDMA and Phase 2 TDMA trunking, conventional, analog MDC 1200. Encryption ADP, AES-256, DES, DES-XL, DES-OFB." },
      { id: "motorola-srx2200-700-800", maker: "Motorola", model: "SRX 2200 (P25 portable)", variantOf: "motorola-srx2200", variant: "700/800 MHz 763\u2013776, 851\u2013870 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 763, maxMHz: 776 }, { minMHz: 851, maxMHz: 870 }], powerW: [0.25, 1, 2, 2.5], sensitivityDbm: -119.4, sensitivityAnalogDbm: -119, modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-700-800"], defaultAntenna: "stubby-700-800", verified: true, source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/products/apx/SRX_2200_Product_Datasheet.pdf", confidence: "medium", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/products/apx/SRX_2200_Product_Datasheet.pdf"], sensitivityBasis: "700/800 column: analog 0.250 uV @ 12 dB SINAD; digital 0.24 uV @ 5% BER (typical performance specifications). The 1% BER figure (0.375 uV, 800 MHz) is a different criterion and is not used.", powerByBand: [{ minMHz: 763, maxMHz: 776, powerW: [0.25, 1, 2, 2.5] }, { minMHz: 851, maxMHz: 870, powerW: [0.25, 1, 2, 3] }], notes: "700/800 MHz unit of the SRX 2200 (single-band ruggedized P25 portable, housing 763\u2013870 MHz). Bands listed are the ranges the datasheet gives for BOTH receive and transmit (receive 763\u2013776 and 851\u2013870 MHz); the transmit-only 793\u2013806 and 806\u2013824 MHz ranges are left out because a one-frequency link needs both. Rated RF output 0.25-2.5 W on 700 MHz and 0.25-3 W on 800 MHz, adjustable. Power steps are settings within those ranges. Datasheet values are typical; channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step) and 6.25 kHz equivalent digital. The datasheet lists no 900 MHz or UHF Range 2 unit. P25 Phase 1 FDMA and Phase 2 TDMA trunking, conventional, analog MDC 1200. Encryption ADP, AES-256, DES, DES-XL, DES-OFB." },
      { id: "motorola-gtr8000-uhf1", maker: "Motorola", model: "GTR 8000 (ASTRO 25 base radio)", variantOf: "motorola-gtr8000", variant: "UHF R1 380\u2013435 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 380, maxMHz: 435 }], powerW: [2, 10, 25, 50, 110], sensitivityDbm: -117, sensitivityAnalogDbm: -118, modes: ["p25", "fm"], encryption: ["none"], channelKHz: [12.5], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: false, source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/XL-ES/serie_g_astro25_es.pdf", confidence: "low", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/XL-ES/serie_g_astro25_es.pdf"], sensitivityBasis: "Base radio table, UHF Range 1 / Range 2 column: analog -118 dBm @ 12 dB SINAD; digital C4FM -117 dBm @ 5% BER (H-CPM -118 dBm). Row alignment in the PDF table is slightly ambiguous; check the sheet.", notes: "UHF R1 380\u2013435 MHz of the GTR 8000 (ASTRO 25 P25 Phase 1 and 2 base radio/repeater), standing in for the battalion's Motorola P25 UHF repeater (model not confirmed). Datasheet gives one combined UHF R1/R2 column (380-435 and 435-524 MHz). Output C4FM/FM 2-110 W adjustable; steps are settings within that range. The sheet read (Spanish-language G-series sheet with English specifications) lists no channel spacing or encryption; 12.5 kHz is the P25 Phase 1 channel (TIA-102). Verify against an English datasheet." },
      { id: "motorola-gtr8000-uhf2", maker: "Motorola", model: "GTR 8000 (ASTRO 25 base radio)", variantOf: "motorola-gtr8000", variant: "UHF R2 435\u2013524 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 435, maxMHz: 524 }], powerW: [2, 10, 25, 50, 110], sensitivityDbm: -117, sensitivityAnalogDbm: -118, modes: ["p25", "fm"], encryption: ["none"], channelKHz: [12.5], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: false, source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/XL-ES/serie_g_astro25_es.pdf", confidence: "low", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/XL-ES/serie_g_astro25_es.pdf"], sensitivityBasis: "Base radio table, UHF Range 1 / Range 2 column: analog -118 dBm @ 12 dB SINAD; digital C4FM -117 dBm @ 5% BER (H-CPM -118 dBm). Row alignment in the PDF table is slightly ambiguous; check the sheet.", notes: "UHF R2 435\u2013524 MHz of the GTR 8000 (ASTRO 25 P25 Phase 1 and 2 base radio/repeater), standing in for the battalion's Motorola P25 UHF repeater (model not confirmed). Datasheet gives one combined UHF R1/R2 column (380-435 and 435-524 MHz). Output C4FM/FM 2-110 W adjustable; steps are settings within that range. The sheet read (Spanish-language G-series sheet with English specifications) lists no channel spacing or encryption; 12.5 kHz is the P25 Phase 1 channel (TIA-102). Verify against an English datasheet. Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess." },
      { id: "kenwood-tk-2000", maker: "Kenwood", model: "TK-2000", class: "commercial", form: "handheld", bands: [{ minMHz: 144, maxMHz: 174 }], powerW: [1, 5], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vhf-high", verified: true, source: "https://www.kenwood.com/au/com/lmr/tk-2000_3000/spec.html", confidence: "high", sources: ["https://www.kenwood.com/au/com/lmr/tk-2000_3000/spec.html", "https://www.smelt.eu/downloads/SMELT-Kenwood-TK_2000E_3000E.pdf"], sensitivityBasis: "0.25 uV wide / 0.28 uV narrow @ 12 dB SINAD (kenwood.com). Older brochure says 0.28 / 0.35 uV: conflict.", notes: "16 channels. QT/DQT supported. Scrambler not listed in sources." },
      { id: "kenwood-tk-3000-type1", maker: "Kenwood", model: "TK-3000", variantOf: "kenwood-tk-3000", variant: "Type 1 \xB7 UHF 440\u2013480 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 440, maxMHz: 480 }], powerW: [1, 4], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: true, source: "https://www.kenwood.com/au/com/lmr/tk-2000_3000/spec.html", confidence: "high", sources: ["https://www.kenwood.com/au/com/lmr/tk-2000_3000/spec.html"], sensitivityBasis: "0.25 uV wide / 0.28 uV narrow @ 12 dB SINAD (kenwood.com); older brochure 0.28/0.35 uV conflict", notes: "Type 1 \xB7 UHF 440\u2013480 MHz unit of the TK-3000. 16 channels. Type 1 440-480, Type 2 400-430 (kenwood.com); brochure says 440-470." },
      { id: "kenwood-tk-3000-type2", maker: "Kenwood", model: "TK-3000", variantOf: "kenwood-tk-3000", variant: "Type 2 \xB7 UHF 400\u2013430 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 400, maxMHz: 430 }], powerW: [1, 4], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: true, source: "https://www.kenwood.com/au/com/lmr/tk-2000_3000/spec.html", confidence: "high", sources: ["https://www.kenwood.com/au/com/lmr/tk-2000_3000/spec.html"], sensitivityBasis: "0.25 uV wide / 0.28 uV narrow @ 12 dB SINAD (kenwood.com); older brochure 0.28/0.35 uV conflict", notes: "Type 2 \xB7 UHF 400\u2013430 MHz unit of the TK-3000. 16 channels. Type 1 440-480, Type 2 400-430 (kenwood.com); brochure says 440-470." },
      { id: "kenwood-tk-2207", maker: "Kenwood", model: "TK-2207", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 5], sensitivityDbm: -119, modes: ["fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vhf-high", verified: true, source: "https://www.manasrekha.com/pdf/TK-2207-3207.pdf", confidence: "medium", sources: ["https://www.manasrekha.com/pdf/TK-2207-3207.pdf"], sensitivityBasis: "0.25 uV wide / 0.28 uV narrow @ 12 dB SINAD", notes: "16 channels, QT/DQT/DTMF. Channel step 5/6.25 kHz." },
      { id: "kenwood-tk-3207", maker: "Kenwood", model: "TK-3207", class: "commercial", form: "handheld", bands: [{ minMHz: 450, maxMHz: 490 }], powerW: [1, 4], sensitivityDbm: -119, modes: ["fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: true, source: "https://www.manasrekha.com/pdf/TK-2207-3207.pdf", confidence: "medium", sources: ["https://www.manasrekha.com/pdf/TK-2207-3207.pdf", "https://www.kenwood.com/au/com/srbr/tk-3207g/spec.html"], sensitivityBasis: "0.25 uV wide / 0.28 uV narrow @ 12 dB SINAD", notes: "Sheet Type 1 UHF is 450-490 MHz; retailers sell 400-470 / 400-480 types; kenwood.com TK-3207G lists a 350-370 MHz variant. 16 channels." },
      { id: "kenwood-nx-1200", maker: "Kenwood", model: "NX-1200", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 4, 5], sensitivityDbm: -121.9, modes: ["fm", "nxdn", "dmr"], encryption: ["voice-inversion-scrambler", "arc4-optional"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vhf-high", verified: true, source: "https://www.kenwood.com/ca/com/lmr/nx-1200_1300/spec.html", confidence: "high", sources: ["https://www.kenwood.com/ca/com/lmr/nx-1200_1300/spec.html", "https://kasc.kenwood.com/files/prod/3429/14/NX-1200_NX-1300-Series.pdf"], sensitivityBasis: "digital DMR 12.5 kHz 5% BER 0.18 uV (kenwood.com; Spanish brochure shows 0.19 uV: minor conflict). NXDN 3% BER 0.22 uV @12.5k / 0.18 uV @6.25k. Analog 0.24 uV @12.5k / 0.20 uV @25k (12 dB SINAD) = -119.4 dBm", sensitivityAnalogDbm: -119.4, notes: "Kenwood.com lists 5 W / 4 W / 1 W. Up to 260 channels (64 on no-LCD). Enhanced encryption (ARC4) optional per brochure; AES/DES availability not confirmed. Analog widths 30/25/15/12.5, digital 12.5/6.25." },
      { id: "kenwood-nx-1300", maker: "Kenwood", model: "NX-1300", class: "commercial", form: "handheld", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [0.25, 1, 4, 5], sensitivityDbm: -121.9, modes: ["fm", "nxdn", "dmr"], encryption: ["voice-inversion-scrambler", "arc4-optional"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: true, source: "https://www.kenwood.com/ca/com/lmr/nx-1200_1300/spec.html", confidence: "high", sources: ["https://www.kenwood.com/ca/com/lmr/nx-1200_1300/spec.html", "https://kasc.kenwood.com/files/prod/3429/14/NX-1200_NX-1300-Series.pdf"], sensitivityBasis: "digital DMR 12.5 kHz 5% BER 0.18 uV (kenwood.com; Spanish brochure shows 0.19 uV: minor conflict). NXDN 3% BER 0.22 uV @12.5k / 0.18 uV @6.25k. Analog 0.24 uV @12.5k / 0.20 uV @25k (12 dB SINAD) = -119.4 dBm", sensitivityAnalogDbm: -119.4, notes: "Kenwood.com lists 5 W / 4 W / 1 W / 0.25 W for NX-1300; brochure says 5 W for both bands. Up to 260 channels (64 on no-LCD). Enhanced encryption (ARC4) optional per brochure; AES/DES availability not confirmed. Analog widths 30/25/15/12.5, digital 12.5/6.25." },
      { id: "kenwood-tm-281a", maker: "Kenwood", model: "TM-281A", class: "commercial", form: "vehicle", bands: [{ minMHz: 144, maxMHz: 148 }], powerW: [25, 65], sensitivityDbm: -121.9, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.kenwood.com/usa/com/amateur/tm-281a/spec.html", confidence: "high", sources: ["https://www.kenwood.com/usa/com/amateur/tm-281a/spec.html", "https://www.rigpix.com/kenwood/tm281a.htm"], sensitivityBasis: "<0.18 uV FM / <0.22 uV narrow @ 12 dB SINAD (upper bound)", notes: "TX 144-148 (amateur-band as sold; RX 136-174). Kenwood spec page lists 65/25 W; some reviews claim 4 levels (65/25/10/5): unverified conflict. 200 memories." },
      { id: "icom-ic-v82", maker: "Icom", model: "IC-V82", class: "amateur", form: "handheld", bands: [{ minMHz: 144, maxMHz: 148 }], powerW: [0.5, 4, 7], sensitivityDbm: -122.9, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vhf-high", verified: true, source: "https://www.universal-radio.com/catalog/ht/0882spec.html", confidence: "medium", sources: ["https://www.universal-radio.com/catalog/ht/0882spec.html"], sensitivityBasis: "0.16 uV typ @ 12 dB SINAD", notes: "channel widths undocumented in research. tones undocumented. RX 136-174 (USA). CTCSS/DCS and step sizes not in retrieved spec." },
      { id: "icom-ic-f1000", maker: "Icom", model: "IC-F1000 (VHF)", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 2, 5], sensitivityDbm: -119, modes: ["fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vhf-high", verified: true, source: "https://www.ninehundred.co.uk/wp-content/uploads/products/pdf/two-way-radios/icom/ic-f1000_2000_series_datasheet.pdf", confidence: "medium", sources: ["https://www.ninehundred.co.uk/wp-content/uploads/products/pdf/two-way-radios/icom/ic-f1000_2000_series_datasheet.pdf"], sensitivityBasis: "0.25 uV typ @ 12 dB SINAD", notes: "Datasheet is the Icom Japan brochure (mirror). 128 ch/8 zones (display) or 16 ch. 16-code inversion scrambler, CTCSS/DTCS, 2/5-tone. 1500 mW audio." },
      { id: "icom-ic-f2000-uhf335", maker: "Icom", model: "IC-F2000 (UHF)", variantOf: "icom-ic-f2000", variant: "UHF 335\u2013380 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 335, maxMHz: 380 }], powerW: [1, 2, 4], sensitivityDbm: -119, modes: ["fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-low"], defaultAntenna: "whip-uhf-low", verified: true, source: "https://www.ninehundred.co.uk/wp-content/uploads/products/pdf/two-way-radios/icom/ic-f1000_2000_series_datasheet.pdf", confidence: "medium", sources: ["https://www.ninehundred.co.uk/wp-content/uploads/products/pdf/two-way-radios/icom/ic-f1000_2000_series_datasheet.pdf"], sensitivityBasis: "0.25 uV typ @ 12 dB SINAD", notes: "UHF 335\u2013380 MHz unit of the IC-F2000 (UHF). Datasheet is the Icom Japan brochure (mirror). 128 ch/8 zones (display) or 16 ch. 16-code inversion scrambler, CTCSS/DTCS, 2/5-tone. 1500 mW audio. Versions: 335-380 (EXP), 400-470, 450-512 (USA), 450-520 (EXP)." },
      { id: "icom-ic-f2000-uhf1", maker: "Icom", model: "IC-F2000 (UHF)", variantOf: "icom-ic-f2000", variant: "UHF 400\u2013470 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [1, 2, 4], sensitivityDbm: -119, modes: ["fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: true, source: "https://www.ninehundred.co.uk/wp-content/uploads/products/pdf/two-way-radios/icom/ic-f1000_2000_series_datasheet.pdf", confidence: "medium", sources: ["https://www.ninehundred.co.uk/wp-content/uploads/products/pdf/two-way-radios/icom/ic-f1000_2000_series_datasheet.pdf"], sensitivityBasis: "0.25 uV typ @ 12 dB SINAD", notes: "UHF 400\u2013470 MHz unit of the IC-F2000 (UHF). Datasheet is the Icom Japan brochure (mirror). 128 ch/8 zones (display) or 16 ch. 16-code inversion scrambler, CTCSS/DTCS, 2/5-tone. 1500 mW audio. Versions: 335-380 (EXP), 400-470, 450-512 (USA), 450-520 (EXP)." },
      { id: "icom-ic-f2000-uhf2", maker: "Icom", model: "IC-F2000 (UHF)", variantOf: "icom-ic-f2000", variant: "UHF 450\u2013512 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 450, maxMHz: 512 }], powerW: [1, 2, 4], sensitivityDbm: -119, modes: ["fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: true, source: "https://www.ninehundred.co.uk/wp-content/uploads/products/pdf/two-way-radios/icom/ic-f1000_2000_series_datasheet.pdf", confidence: "medium", sources: ["https://www.ninehundred.co.uk/wp-content/uploads/products/pdf/two-way-radios/icom/ic-f1000_2000_series_datasheet.pdf"], sensitivityBasis: "0.25 uV typ @ 12 dB SINAD", notes: "UHF 450\u2013512 MHz unit of the IC-F2000 (UHF). Modelled as the narrower USA 450-512 version: the 450-520 (EXP) version is not modelled separately, so this record never claims 512-520 MHz a unit may lack. Datasheet is the Icom Japan brochure (mirror). 128 ch/8 zones (display) or 16 ch. 16-code inversion scrambler, CTCSS/DTCS, 2/5-tone. 1500 mW audio. Versions: 335-380 (EXP), 400-470, 450-512 (USA), 450-520 (EXP)." },
      { id: "icom-ic-v3500", maker: "Icom", model: "IC-V3500", class: "commercial", form: "vehicle", bands: [{ minMHz: 144, maxMHz: 148 }], powerW: [5, 10, 25, 65], sensitivityDbm: -121.9, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "sg7900a-2m", "sg7500a-2m", "comet-sbb5-2m", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.icomamerica.com/lineup/products/IC-V3500-ama-Black-Edition/", confidence: "high", sources: ["https://www.icomamerica.com/lineup/products/IC-V3500-ama-Black-Edition/"], sensitivityBasis: "<0.18 uV @ 12 dB SINAD (upper bound)", notes: "channel widths undocumented in research. RX 136-174. Built-in CTCSS/DTCS. Step sizes not stated on retrieved page.", antennaConnector: "SO-239" },
      { id: "hytera-bd502i-vhf", maker: "Hytera", model: "BD502i", variantOf: "hytera-bd502i", variant: "VHF 136\u2013174 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 5], sensitivityDbm: -120.2, modes: ["fm", "dmr"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.hytera.us/products/bd502i-dmr-two-way-radios/", confidence: "high", sources: ["https://www.hytera.us/products/bd502i-dmr-two-way-radios/"], sensitivityBasis: "digital 0.22 uV @ 5% BER; analog 0.22 uV typ @ 12 dB SINAD (0.4 uV @ 20 dB SINAD)", sensitivityAnalogDbm: -120.2, notes: 'VHF 136\u2013174 MHz unit of the BD502i. tones undocumented. 48 channels. hytera.us shows VHF as "146-174" (likely 136-174; typo suspected). Encryption and CTCSS/DCS not listed on retrieved page.' },
      { id: "hytera-bd502i-uhf", maker: "Hytera", model: "BD502i", variantOf: "hytera-bd502i", variant: "UHF 400\u2013470 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [1, 4], sensitivityDbm: -120.2, modes: ["fm", "dmr"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.hytera.us/products/bd502i-dmr-two-way-radios/", confidence: "high", sources: ["https://www.hytera.us/products/bd502i-dmr-two-way-radios/"], sensitivityBasis: "digital 0.22 uV @ 5% BER; analog 0.22 uV typ @ 12 dB SINAD (0.4 uV @ 20 dB SINAD)", sensitivityAnalogDbm: -120.2, notes: 'UHF 400\u2013470 MHz unit of the BD502i. tones undocumented. 48 channels. hytera.us shows VHF as "146-174" (likely 136-174; typo suspected). Encryption and CTCSS/DCS not listed on retrieved page.' },
      { id: "hytera-pd562i-vhf", maker: "Hytera", model: "PD562i", variantOf: "hytera-pd562i", variant: "VHF 136\u2013174 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 5], sensitivityDbm: -120.2, modes: ["fm", "dmr"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: false, source: "https://twowaydirect.com/products/hytera-pd562i-dmr-portable-uhf-4-watt-radio/", confidence: "low", sources: ["https://twowaydirect.com/products/hytera-pd562i-dmr-portable-uhf-4-watt-radio/", "https://www.atlanticradiocorp.com/products/pd562i-hytera"], sensitivityBasis: "digital 0.22 uV @ 5% BER; analog 0.22 uV typ @ 12 dB SINAD (distributor listings)", sensitivityAnalogDbm: -120.2, notes: "VHF 136\u2013174 MHz unit of the PD562i. channel widths undocumented in research. tones undocumented. 512 channels. Data from distributor listings (Two Way Direct / Atlantic Radio); no Hytera datasheet retrieved. UL913 intrinsically-safe variant exists. Encryption not found." },
      { id: "hytera-pd562i-uhf", maker: "Hytera", model: "PD562i", variantOf: "hytera-pd562i", variant: "UHF 400\u2013470 MHz", class: "commercial", form: "handheld", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [1, 4], sensitivityDbm: -120.2, modes: ["fm", "dmr"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", verified: false, source: "https://twowaydirect.com/products/hytera-pd562i-dmr-portable-uhf-4-watt-radio/", confidence: "low", sources: ["https://twowaydirect.com/products/hytera-pd562i-dmr-portable-uhf-4-watt-radio/", "https://www.atlanticradiocorp.com/products/pd562i-hytera"], sensitivityBasis: "digital 0.22 uV @ 5% BER; analog 0.22 uV typ @ 12 dB SINAD (distributor listings)", sensitivityAnalogDbm: -120.2, notes: "UHF 400\u2013470 MHz unit of the PD562i. channel widths undocumented in research. tones undocumented. 512 channels. Data from distributor listings (Two Way Direct / Atlantic Radio); no Hytera datasheet retrieved. UL913 intrinsically-safe variant exists. Encryption not found." },
      { id: "hytera-rd982-vhf", maker: "Hytera", model: "RD982 / RD982i", variantOf: "hytera-rd982", variant: "VHF 136\u2013174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [5, 50], sensitivityDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://www.hytera.com/products/rd982", confidence: "medium", sources: ["https://www.hytera.com/products/rd982", "https://www.hitechwireless.com/hytera-rd982i"], sensitivityBasis: "analog 0.3 uV @ 12 dB SINAD (RD982i; from distributor listing, not manufacturer page)", notes: "VHF 136\u2013174 MHz unit of the RD982 / RD982i. channel widths undocumented in research. tones undocumented. RF power 5-50 W adjustable; 1024 channels; 100% duty. Manufacturer page lacks sensitivity/channel spacing/encryption; these need the owner manual." },
      { id: "hytera-rd982-uhf350", maker: "Hytera", model: "RD982 / RD982i", variantOf: "hytera-rd982", variant: "UHF 350\u2013400 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 350, maxMHz: 400 }], powerW: [5, 50], sensitivityDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.hytera.com/products/rd982", confidence: "medium", sources: ["https://www.hytera.com/products/rd982", "https://www.hitechwireless.com/hytera-rd982i"], sensitivityBasis: "analog 0.3 uV @ 12 dB SINAD (RD982i; from distributor listing, not manufacturer page)", notes: "UHF 350\u2013400 MHz unit of the RD982 / RD982i. channel widths undocumented in research. tones undocumented. RF power 5-50 W adjustable; 1024 channels; 100% duty. Manufacturer page lacks sensitivity/channel spacing/encryption; these need the owner manual." },
      { id: "hytera-rd982-uhf1", maker: "Hytera", model: "RD982 / RD982i", variantOf: "hytera-rd982", variant: "UHF 400\u2013470 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [5, 50], sensitivityDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.hytera.com/products/rd982", confidence: "medium", sources: ["https://www.hytera.com/products/rd982", "https://www.hitechwireless.com/hytera-rd982i"], sensitivityBasis: "analog 0.3 uV @ 12 dB SINAD (RD982i; from distributor listing, not manufacturer page)", notes: "UHF 400\u2013470 MHz unit of the RD982 / RD982i. channel widths undocumented in research. tones undocumented. RF power 5-50 W adjustable; 1024 channels; 100% duty. Manufacturer page lacks sensitivity/channel spacing/encryption; these need the owner manual." },
      { id: "hytera-rd982-uhf2", maker: "Hytera", model: "RD982 / RD982i", variantOf: "hytera-rd982", variant: "UHF 450\u2013520 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 450, maxMHz: 520 }], powerW: [5, 50], sensitivityDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.hytera.com/products/rd982", confidence: "medium", sources: ["https://www.hytera.com/products/rd982", "https://www.hitechwireless.com/hytera-rd982i"], sensitivityBasis: "analog 0.3 uV @ 12 dB SINAD (RD982i; from distributor listing, not manufacturer page)", notes: "UHF 450\u2013520 MHz unit of the RD982 / RD982i. channel widths undocumented in research. tones undocumented. RF power 5-50 W adjustable; 1024 channels; 100% duty. Manufacturer page lacks sensitivity/channel spacing/encryption; these need the owner manual. Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess." },
      { id: "baofeng-uv-5r", maker: "Baofeng", model: "UV-5R", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 400, maxMHz: 520 }], powerW: [1, 5], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: true, source: "https://baofengtech.com/product/uv-5r/", confidence: "high", sources: ["https://baofengtech.com/product/uv-5r/"], sensitivityBasis: "<=0.25 uV wide / <=0.35 uV narrow (condition not stated, presumed 12 dB SINAD)", notes: "50 CTCSS / 104 DCS. 128 ch. Older third-party sheets quote 0.2 uV. Independent reviews measure real output below rated; rated figures used. RX also 65-108 FM.", antennaConnector: "SMA-F" },
      { id: "baofeng-uv-82", maker: "Baofeng", model: "UV-82", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 400, maxMHz: 520 }], powerW: [1, 5], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: true, source: "https://baofengtech.com/product/uv82/", confidence: "high", sources: ["https://baofengtech.com/product/uv82/"], sensitivityBasis: "<=0.25 uV wide / <=0.35 uV narrow (condition not stated, presumed 12 dB SINAD)", notes: "Dual PTT. 50 CTCSS / 104 DCS, 128 ch, stability +/-2.5 ppm. Some retailer variants claim 8 W (UV-82HP): unverified.", antennaConnector: "SMA-F" },
      { id: "baofeng-bf-888s", maker: "Baofeng", model: "BF-888S", class: "amateur", form: "handheld", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [5], sensitivityDbm: -122, modes: ["fm"], encryption: ["none"], channelKHz: [25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: false, source: "https://baofengtech.com/wp-content/uploads/2020/09/BF888s_Manual.pdf", confidence: "low", sources: ["https://baofengtech.com/wp-content/uploads/2020/09/BF888s_Manual.pdf", "https://www.baofengradio.com/products/bf-888s-6-pack-5w-uhf-radio"], notes: "estimated: sensitivityDbm. Rated <=5 W (retail listings; reviews measure ~1.2-2 W). 16 channels, 50 CTCSS / 105 DCS. Receive sensitivity not published in any retrieved source. Manufacturer manual PDF retrieved but has no spec table. Narrowband not confirmed." },
      { id: "baofeng-uv-9r-plus", maker: "Baofeng", model: "UV-9R Plus", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 400, maxMHz: 520 }], powerW: [1, 4, 8], sensitivityDbm: -121, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: false, source: "https://baofengradio.co.uk/baofeng-uv-9r-plus-ip67-waterproof-uhf-vhf-walkie-talkie-8w-two-way-radio-earpiece/", confidence: "low", sources: ["https://baofengradio.co.uk/baofeng-uv-9r-plus-ip67-waterproof-uhf-vhf-walkie-talkie-8w-two-way-radio-earpiece/", "https://www.mobitex.org/baofeng-uv-9r-plus/"], sensitivityBasis: "approx 0.2 uV (retail listing, condition not stated)", notes: "tones undocumented. IP67, 128 ch, stability +/-1.5 ppm. Retail/blog data only; CTCSS/DCS not extracted." },
      { id: "baofeng-uv-5rm", maker: "Baofeng", model: "UV-5RM (Plus)", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 220, maxMHz: 260 }, { minMHz: 400, maxMHz: 480 }], powerW: [1, 5, 10], sensitivityDbm: -119, modes: ["fm", "am-rx-airband"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: false, source: "https://www.baofengradio.com/products/uv-5rm-plus-8w-multi-band-radio", confidence: "low", sources: ["https://www.baofengradio.com/products/uv-5rm-plus-8w-multi-band-radio", "https://www.radioddity.com/products/baofeng-uv-5rm-plus"], sensitivityBasis: "0.25 uV @ 12 dB SINAD (retail listing)", notes: "channel widths undocumented in research. tones undocumented. Retail listing: 10 W max, adjustable 1/5/10 W. Also RX 108-136 AM air band, 350-390, 400-520 (VFO-only). Plain UV-5RM (non-Plus) may be rated lower; not distinguished." },
      { id: "cignus-v85", maker: "Cignus (PH brand, rebadged)", model: "V85", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 400, maxMHz: 470 }], powerW: [5], sensitivityDbm: -122, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: false, source: "https://faxcable.com.ph/products/cignus-uv-85", confidence: "low", sources: ["https://faxcable.com.ph/products/cignus-uv-85", "https://www.manualslib.com/manual/3994468/Cignus-V-85.html", "https://www.cignus.com.ph/product-page/cignus-uv-85"], sensitivityBasis: "-122 dBm @ 12 dB SINAD as stated in retailer listings (about 0.18 uV; not checked against a datasheet)", notes: 'channel widths undocumented in research. tones undocumented. Philippine-market UV-5R-class radio (128 ch, 2.5 ppm). Tri-power "UV85+HP" variant exists. Low-power step not stated. V85 and UV-85 specs appear identical in listings; V85 manual page not opened. Dual-band in one unit per the retailer listings (UV-5R class); not checked against the manual.' },
      { id: "cignus-uv-85", maker: "Cignus (PH brand, rebadged)", model: "UV-85", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 400, maxMHz: 470 }], powerW: [5], sensitivityDbm: -122, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: false, source: "https://faxcable.com.ph/products/cignus-uv-85", confidence: "low", sources: ["https://faxcable.com.ph/products/cignus-uv-85", "https://faxcable.com.ph/products/cignus-uv-85", "https://www.cignus.com.ph/product-page/cignus-uv-85"], sensitivityBasis: "-122 dBm @ 12 dB SINAD as stated in retailer listings (about 0.18 uV; not checked against a datasheet)", notes: 'channel widths undocumented in research. tones undocumented. Philippine-market UV-5R-class radio (128 ch, 2.5 ppm). Tri-power "UV85+HP" variant exists. Low-power step not stated. V85 and UV-85 specs appear identical in listings; V85 manual page not opened.' },
      { id: "quansheng-uv-k5", maker: "Quansheng", model: "UV-K5", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 400, maxMHz: 470 }], powerW: [5], sensitivityDbm: -123, modes: ["fm", "am-rx-airband"], encryption: ["voice-inversion-scrambler-10-group"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: true, source: "https://quanshengradios.com/quansheng-uv-k5-specifications/", confidence: "medium", sources: ["https://quanshengradios.com/quansheng-uv-k5-specifications/", "https://www.rigpix.com/mischam/quansheng_uvk5.htm"], sensitivityBasis: "FM -123 dBm @ 12 dB SINAD (136-174, 350-470 MHz); -121 dBm at 50-76 and 470-600 MHz; stated in dBm", notes: "RX 50-600 MHz continuous; <=5 W (one retailer: 5 W VHF / 4 W UHF); low/mid/high steps exist, values not stated. 200 ch. Firmware mods widen RX/TX; ignored." },
      { id: "quansheng-uv-k6", maker: "Quansheng", model: "UV-K6", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 400, maxMHz: 470 }], powerW: [5], sensitivityDbm: -123, modes: ["fm", "am-rx-airband"], encryption: ["voice-inversion-scrambler-10-group"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: false, source: "https://www.onesdr.com/quansheng-uv-k6-specifications/", confidence: "low", sources: ["https://www.onesdr.com/quansheng-uv-k6-specifications/", "https://manuals.plus/asin/B0CBRZRKXS"], sensitivityBasis: "FM -123 dBm @ 12 dB SINAD (136-174, 350-470 MHz); -121 dBm at 50-76 and 470-600 MHz; stated in dBm", notes: "RX 50-600 MHz continuous; <=5 W (one retailer: 5 W VHF / 4 W UHF); low/mid/high steps exist, values not stated. 200 ch. Firmware mods widen RX/TX; ignored." },
      { id: "quansheng-tg-uv2-plus", maker: "Quansheng", model: "TG-UV2 Plus", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 350, maxMHz: 390 }, { minMHz: 400, maxMHz: 470 }], powerW: [10], sensitivityDbm: -122, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: false, source: "https://hamtwowayradio.com/product/quansheng-tg-uv2-plus/", confidence: "low", sources: ["https://hamtwowayradio.com/product/quansheng-tg-uv2-plus/", "https://manuals.plus/ae/1005010225653574"], notes: "estimated: sensitivityDbm. tones undocumented. Rated 10 W (retail). RX also 88-108 FM, 470-520. 200 ch, 2.5 ppm. Manual reportedly says actual range 136-174/400-470. Sensitivity not published in retrieved sources (manual page blocked, 403)." },
      { id: "radtel-rt-470", maker: "Radtel", model: "RT-470 (several variants)", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 180 }, { minMHz: 200, maxMHz: 260 }, { minMHz: 350, maxMHz: 400 }, { minMHz: 400, maxMHz: 520 }], powerW: [10], sensitivityDbm: -122, modes: ["fm", "am-rx-airband"], encryption: ["voice-encryption-unspecified"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: false, source: "https://www.radtels.com/products/radtel-rt-470-6-bands-amateur-ham-two-way-radio-station-256ch-10w-air-band-walkie-talkie-noaa-lcd-color-police-scanner-aviation", confidence: "low", sources: ["https://www.radtels.com/products/radtel-rt-470-6-bands-amateur-ham-two-way-radio-station-256ch-10w-air-band-walkie-talkie-noaa-lcd-color-police-scanner-aviation"], notes: 'estimated: sensitivityDbm. Variants differ: 6-band listing (above); 10 W tri-band 144-148/222-225/420-450; RT-470L 5 W. "10 W on some bands only". Sensitivity not published in retrieved sources. 256 ch.' },
      { id: "retevis-rt22", maker: "Retevis", model: "RT22", class: "amateur", form: "handheld", bands: [{ minMHz: 400, maxMHz: 480 }], powerW: [1, 2], sensitivityDbm: -122.9, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-uhf-high"], defaultAntenna: "whip-uhf-high", verified: false, source: "https://www.mobitex.org/retevis-rt22-specifications-features-and-what-customers-think/", confidence: "low", sources: ["https://www.mobitex.org/retevis-rt22-specifications-features-and-what-customers-think/", "https://manuals.plus/retroid/retevis-rt22-walkie-talkies-rechargeable-hands-free-2-way-radios-complete-features-user-instructions"], sensitivityBasis: "<=0.16 uV @ 12 dB SINAD (retail/manual listing)", notes: "channel widths undocumented in research. Licence-free-class 2 W UHF, 16 ch. Retail data only." },
      { id: "tyt-md-380-vhf", maker: "TYT (Tytera)", model: "MD-380", variantOf: "tyt-md-380", variant: "VHF 136\u2013174 MHz", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 5], sensitivityDbm: -117.4, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: false, source: "https://www.radioddity.com/products/tyt-md-380-uhf-dmr-two-way-radio", confidence: "low", sources: ["https://www.radioddity.com/products/tyt-md-380-uhf-dmr-two-way-radio", "https://www.miklor.com/COM/Review_MD380.php"], sensitivityBasis: "digital 0.3 uV @ 5% BER (listing states -117.4 dBm, consistent with formula); 0.22 uV @ 1% BER", notes: "VHF 136\u2013174 MHz unit of the MD-380. tones undocumented. VHF and UHF versions (not dual band). 1000 ch. ETSI TS102 361 Tier I/II. Retail data; encryption options not verified." },
      { id: "tyt-md-380-uhf", maker: "TYT (Tytera)", model: "MD-380", variantOf: "tyt-md-380", variant: "UHF 400\u2013480 MHz", class: "amateur", form: "handheld", bands: [{ minMHz: 400, maxMHz: 480 }], powerW: [1, 5], sensitivityDbm: -117.4, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", verified: false, source: "https://www.radioddity.com/products/tyt-md-380-uhf-dmr-two-way-radio", confidence: "low", sources: ["https://www.radioddity.com/products/tyt-md-380-uhf-dmr-two-way-radio", "https://www.miklor.com/COM/Review_MD380.php"], sensitivityBasis: "digital 0.3 uV @ 5% BER (listing states -117.4 dBm, consistent with formula); 0.22 uV @ 1% BER", notes: "UHF 400\u2013480 MHz unit of the MD-380. tones undocumented. VHF and UHF versions (not dual band). 1000 ch. ETSI TS102 361 Tier I/II. Retail data; encryption options not verified." },
      { id: "anytone-at-d878uv", maker: "AnyTone", model: "AT-D878UV", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 400, maxMHz: 480 }], powerW: [1, 2.5, 5, 7], sensitivityDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: false, source: "https://www.rigpix.com/anytone/atd878uv.htm", confidence: "low", sources: ["https://www.rigpix.com/anytone/atd878uv.htm", "https://www.radiomasterlist.com/en/anytone-at-d878-uv.html"], sensitivityBasis: "digital 0.3 uV @ 5% BER; analog 0.25 uV wide / 0.35 uV narrow @ 12 dB SINAD", sensitivityAnalogDbm: -119, powerByBand: [{ minMHz: 136, maxMHz: 174, powerW: [1, 2.5, 5, 7] }, { minMHz: 400, maxMHz: 480, powerW: [1, 2.5, 5, 6] }], notes: "GPS/APRS/Bluetooth. Figures from aggregator search results (RigPix / Radio Master List), not the AnyTone manual. Encryption options not verified." },
      { id: "wouxun-kg-uv9d", maker: "Wouxun", model: "KG-UV9D (data for KG-UV9D Plus)", class: "amateur", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }, { minMHz: 400, maxMHz: 512 }], powerW: [1, 2, 5], sensitivityDbm: -119, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["stubby-dual", "long-whip-dual", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", verified: true, source: "https://www.rigpix.com/wouxun/kguv9dplus.htm", confidence: "medium", sources: ["https://www.rigpix.com/wouxun/kguv9dplus.htm"], sensitivityBasis: "FM 0.25 uV @ 12 dB SINAD (136-180, 230-250, 350-512 MHz); worse on 700-986 MHz (3.55 uV)", powerByBand: [{ minMHz: 136, maxMHz: 174, powerW: [1, 2, 5] }, { minMHz: 400, maxMHz: 512, powerW: [1, 2, 4] }], notes: "tones undocumented. Data is for the UV9D Plus (RigPix listing); plain KG-UV9D not separately checked. Cross-band repeater mode advertised. RX 76-108, 108-136 AM, 136-180, 230-250, 350-512, 700-985." },
      { id: "motorola-apx6000-vhf", maker: "Motorola", model: "APX 6000 (P25 portable)", variantOf: "motorola-apx6000", variant: "VHF 136\u2013174 MHz", class: "commercial", modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, verified: true, confidence: "high", form: "handheld", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 2, 5, 6], sensitivityDbm: -121.5, sensitivityAnalogDbm: -120.3, antennas: ["stubby-dual", "long-whip-dual", "whip-vhf-high", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "stubby-dual", source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6000_SpecSheet_EA_ENG.pdf", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6000_SpecSheet_EA_ENG.pdf"], sensitivityBasis: "Typical performance specifications, receiver table: VHF column, analog 0.216 uV @ 12 dB SINAD, digital 0.188 uV @ 5% BER (1% BER 0.277 uV is a different criterion, not used).", notes: "VHF unit of the APX 6000. Rated RF output 1-6 W adjustable; steps are settings inside that range. Channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step), 6.25 kHz equivalent digital. P25 Phase 1 and Phase 2 TDMA capable, conventional and trunked, analog MDC 1200. Encryption ADP, AES, DES, DES-XL, DES-OFB, DVP-XL (AES and ADP listed). Antenna gain is an estimate, no maker figure." },
      { id: "motorola-apx6000-uhf1", maker: "Motorola", model: "APX 6000 (P25 portable)", variantOf: "motorola-apx6000", variant: "UHF R1 380\u2013470 MHz", class: "commercial", modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, verified: true, confidence: "high", form: "handheld", bands: [{ minMHz: 380, maxMHz: 470 }], powerW: [1, 2, 3, 5], sensitivityDbm: -120.7, sensitivityAnalogDbm: -119.6, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6000_SpecSheet_EA_ENG.pdf", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6000_SpecSheet_EA_ENG.pdf"], sensitivityBasis: "Typical performance specifications, receiver table: UHF Range 1 column, analog 0.234 uV @ 12 dB SINAD, digital 0.207 uV @ 5% BER (1% BER 0.307 uV not used).", notes: "UHF Range 1 unit of the APX 6000. Rated RF output 1-5 W adjustable; steps are settings inside that range. Channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step), 6.25 kHz equivalent digital. P25 Phase 1 and Phase 2 TDMA capable, conventional and trunked, analog MDC 1200. Encryption ADP, AES, DES, DES-XL, DES-OFB, DVP-XL (AES and ADP listed). Antenna gain is an estimate, no maker figure." },
      { id: "motorola-apx6000-uhf2", maker: "Motorola", model: "APX 6000 (P25 portable)", variantOf: "motorola-apx6000", variant: "UHF R2 450\u2013520 MHz", class: "commercial", modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, verified: true, confidence: "high", form: "handheld", bands: [{ minMHz: 450, maxMHz: 520 }], powerW: [1, 2, 3, 5], sensitivityDbm: -120.7, sensitivityAnalogDbm: -119.6, antennas: ["stubby-dual", "long-whip-dual", "whip-uhf-high"], defaultAntenna: "stubby-dual", source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6000_SpecSheet_EA_ENG.pdf", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6000_SpecSheet_EA_ENG.pdf"], sensitivityBasis: "Typical performance specifications, receiver table: UHF Range 2 column, analog 0.234 uV @ 12 dB SINAD, digital 0.207 uV @ 5% BER (1% BER 0.307 uV not used).", notes: "UHF Range 2 unit of the APX 6000. Rated RF output 1-5 W adjustable; steps are settings inside that range. Audio output 1000 mW. Channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step), 6.25 kHz equivalent digital. P25 Phase 1 and Phase 2 TDMA capable, conventional and trunked, analog MDC 1200. Encryption ADP, AES, DES, DES-XL, DES-OFB, DVP-XL (AES and ADP listed). Antenna gain is an estimate, no maker figure." },
      { id: "motorola-apx6000-700-800", maker: "Motorola", model: "APX 6000 (P25 portable)", variantOf: "motorola-apx6000", variant: "700/800 MHz 763\u2013776, 851\u2013870 MHz", class: "commercial", modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, verified: true, confidence: "high", form: "handheld", bands: [{ minMHz: 763, maxMHz: 776 }, { minMHz: 851, maxMHz: 870 }], powerW: [1, 2, 3], sensitivityDbm: -119, sensitivityAnalogDbm: -119, antennas: ["stubby-700-800"], defaultAntenna: "stubby-700-800", source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6000_SpecSheet_EA_ENG.pdf", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6000_SpecSheet_EA_ENG.pdf"], sensitivityBasis: "Typical performance specifications, receiver table: 700/800 column, analog 0.250 uV @ 12 dB SINAD, digital 0.251 uV @ 5% BER (1% BER 0.347 uV, 0.333 uV at 800 MHz, not used). One column covers both sub-bands.", notes: "700/800 MHz unit of the APX 6000. Bands listed are the ranges the datasheet gives for both receive (763-776, 851-870 MHz) and transmit; the transmit-only 793-806 and 806-824 MHz ranges are left out because a one-frequency link needs both. Rated RF output 1-3 W adjustable; steps are settings inside that range. Channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step), 6.25 kHz equivalent digital. P25 Phase 1 and Phase 2 TDMA capable, conventional and trunked, analog MDC 1200. Encryption ADP, AES, DES, DES-XL, DES-OFB, DVP-XL (AES and ADP listed). Antenna gain is an estimate, no maker figure." },
      { id: "motorola-apx6500-vhf", maker: "Motorola", model: "APX 6500 (P25 mobile)", variantOf: "motorola-apx6500", variant: "VHF 136\u2013174 MHz, 10\u201350 W", class: "commercial", modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, verified: true, confidence: "high", form: "vehicle", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [10, 25, 50], sensitivityDbm: -119, sensitivityAnalogDbm: -119, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf"], sensitivityBasis: "Receiver table (typical performance specifications): VHF column, standard receiver analog -119 dBm @ 12 dB SINAD and digital -119 dBm @ 5% BER; the pre-amp figure (-123 dBm) is not used.", notes: "Mid-power VHF unit of the APX 6500. Rated RF output 10-50 W adjustable; steps are settings inside that range. Channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step), 6.25 kHz equivalent digital. P25 Phase 1 and Phase 2 TDMA capable. Encryption ADP, AES, DES, DES-XL, DES-OFB, DVP-XL. Mobile antenna gain is an estimate, no maker figure." },
      { id: "motorola-apx6500-vhf-hp", maker: "Motorola", model: "APX 6500 (P25 mobile)", variantOf: "motorola-apx6500", variant: "VHF 136\u2013174 MHz, 25\u2013110 W", class: "commercial", modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, verified: true, confidence: "high", form: "vehicle", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [25, 50, 110], sensitivityDbm: -119, sensitivityAnalogDbm: -119, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf"], sensitivityBasis: "Receiver table (typical performance specifications): VHF column, standard receiver analog -119 dBm @ 12 dB SINAD and digital -119 dBm @ 5% BER; the pre-amp figure (-123 dBm) is not used.", notes: "High-power VHF unit of the APX 6500 (separate hardware, check the model plate). Rated RF output 25-110 W adjustable; steps are settings inside that range. Channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step), 6.25 kHz equivalent digital. P25 Phase 1 and Phase 2 TDMA capable. Encryption ADP, AES, DES, DES-XL, DES-OFB, DVP-XL. Mobile antenna gain is an estimate, no maker figure." },
      { id: "motorola-apx6500-uhf1", maker: "Motorola", model: "APX 6500 (P25 mobile)", variantOf: "motorola-apx6500", variant: "UHF R1 380\u2013470 MHz, 10\u201340 W", class: "commercial", modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, verified: true, confidence: "high", form: "vehicle", bands: [{ minMHz: 380, maxMHz: 470 }], powerW: [10, 25, 40], sensitivityDbm: -119, sensitivityAnalogDbm: -119, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf"], sensitivityBasis: "Receiver table (typical performance specifications): UHF Range 1 column, standard receiver analog -119 dBm @ 12 dB SINAD and digital -119 dBm @ 5% BER; the pre-amp figure (-123 dBm) is not used.", notes: "Mid-power UHF Range 1 unit of the APX 6500. Rated RF output 10-40 W adjustable; steps are settings inside that range. Channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step), 6.25 kHz equivalent digital. P25 Phase 1 and Phase 2 TDMA capable. Encryption ADP, AES, DES, DES-XL, DES-OFB, DVP-XL. Mobile antenna gain is an estimate, no maker figure." },
      { id: "motorola-apx6500-uhf1-hp", maker: "Motorola", model: "APX 6500 (P25 mobile)", variantOf: "motorola-apx6500", variant: "UHF R1 380\u2013470 MHz, 25\u2013110 W", class: "commercial", modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, verified: true, confidence: "high", form: "vehicle", bands: [{ minMHz: 380, maxMHz: 470 }], powerW: [25, 50, 110], sensitivityDbm: -119, sensitivityAnalogDbm: -119, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf"], sensitivityBasis: "Receiver table (typical performance specifications): UHF Range 1 column, standard receiver analog -119 dBm @ 12 dB SINAD and digital -119 dBm @ 5% BER; the pre-amp figure (-123 dBm) is not used.", notes: "High-power UHF Range 1 unit of the APX 6500 (separate hardware, check the model plate). Rated RF output 25-110 W adjustable; steps are settings inside that range. Channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step), 6.25 kHz equivalent digital. P25 Phase 1 and Phase 2 TDMA capable. Encryption ADP, AES, DES, DES-XL, DES-OFB, DVP-XL. Mobile antenna gain is an estimate, no maker figure." },
      { id: "motorola-apx6500-uhf2", maker: "Motorola", model: "APX 6500 (P25 mobile)", variantOf: "motorola-apx6500", variant: "UHF R2 450\u2013520 MHz", class: "commercial", modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, verified: true, confidence: "high", form: "vehicle", bands: [{ minMHz: 450, maxMHz: 520 }], powerW: [10, 25, 45], sensitivityDbm: -119, sensitivityAnalogDbm: -119, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf"], sensitivityBasis: "Receiver table (typical performance specifications): UHF Range 2 column, standard receiver analog -119 dBm @ 12 dB SINAD and digital -119 dBm @ 5% BER; the pre-amp figure (-123 dBm) is not used.", notes: "UHF Range 2 unit of the APX 6500. Rated RF output 10-45 W at 450-485 MHz, 10-40 W at 485-512 MHz and 10-25 W at 512-520 MHz; steps are settings inside the ranges. Channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step), 6.25 kHz equivalent digital. P25 Phase 1 and Phase 2 TDMA capable. Encryption ADP, AES, DES, DES-XL, DES-OFB, DVP-XL. Mobile antenna gain is an estimate, no maker figure. Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess.", powerByBand: [{ minMHz: 450, maxMHz: 485, powerW: [10, 25, 45] }, { minMHz: 485, maxMHz: 512, powerW: [10, 25, 40] }, { minMHz: 512, maxMHz: 520, powerW: [10, 25] }] },
      { id: "motorola-apx6500-700-800", maker: "Motorola", model: "APX 6500 (P25 mobile)", variantOf: "motorola-apx6500", variant: "700/800 MHz 764\u2013776, 851\u2013870 MHz", class: "commercial", modes: ["p25", "fm", "mdc1200"], encryption: ["adp", "aes256"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, verified: true, confidence: "high", form: "vehicle", bands: [{ minMHz: 764, maxMHz: 776 }, { minMHz: 851, maxMHz: 870 }], powerW: [10, 25, 30], sensitivityDbm: -121.5, sensitivityAnalogDbm: -121, antennas: ["whip-vehicle-700-800"], defaultAntenna: "whip-vehicle-700-800", source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/APX6500_SpecSheet_EA_ENG.pdf"], sensitivityBasis: "Receiver table (typical performance specifications): 700 and 800 MHz columns, analog -121 dBm @ 12 dB SINAD, digital -121.5 dBm @ 5% BER (both columns the same).", notes: "700/800 MHz unit of the APX 6500. Bands listed are the ranges the datasheet gives for both receive (764-776, 851-870 MHz) and transmit (700: 764-776, 794-806; 800: 806-824, 851-870); the transmit-only 794-806 and 806-824 MHz ranges are left out because a one-frequency link needs both. Rated RF output 10-30 W on 700 MHz and 10-35 W on 800 MHz; steps are settings inside the ranges. Channel spacing 25/20/12.5 kHz (20 kHz is not a catalog step), 6.25 kHz equivalent digital. P25 Phase 1 and Phase 2 TDMA capable. Encryption ADP, AES, DES, DES-XL, DES-OFB, DVP-XL. Mobile antenna gain is an estimate, no maker figure.", powerByBand: [{ minMHz: 764, maxMHz: 776, powerW: [10, 25, 30] }, { minMHz: 851, maxMHz: 870, powerW: [10, 25, 35] }] },
      { id: "motorola-xir-m8668i-vhf", maker: "Motorola", model: "MOTOTRBO XiR M8668i", variantOf: "motorola-xir-m8668i", variant: "VHF 136-174 MHz, 1-25 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 25], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none", "aes256-optional"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf"], sensitivityBasis: "Receiver table (whole M8600i series): analogue 12 dB SINAD 0.3 uV (0.22 typical) = -117.5 dBm; digital 5% BER 0.25 uV (0.19 typical) = -119.0 dBm. Rated figures used, typical not used.", notes: "XiR M8668i alphanumeric model (also covers the M8660i; the M8628i/M8620i numeric models share the RF data). Mobile used as a base station; 12 V supply. Tones (PL/DPL) and channel-level analogue signalling are not stated in the data sheet, so tones are set false. AES 256 is listed as an optional feature. Specifications are typical values per the sheet. Low-power hardware." },
      { id: "motorola-xir-m8668i-vhf-hp", maker: "Motorola", model: "MOTOTRBO XiR M8668i", variantOf: "motorola-xir-m8668i", variant: "VHF 136-174 MHz, 25-45 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [25, 45], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none", "aes256-optional"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf"], sensitivityBasis: "Receiver table (whole M8600i series): analogue 12 dB SINAD 0.3 uV (0.22 typical) = -117.5 dBm; digital 5% BER 0.25 uV (0.19 typical) = -119.0 dBm. Rated figures used, typical not used.", notes: "XiR M8668i alphanumeric model (also covers the M8660i; the M8628i/M8620i numeric models share the RF data). Mobile used as a base station; 12 V supply. Tones (PL/DPL) and channel-level analogue signalling are not stated in the data sheet, so tones are set false. AES 256 is listed as an optional feature. Specifications are typical values per the sheet. High-power hardware; check the model plate, the 1-25 W set is different hardware." },
      { id: "motorola-xir-m8668i-uhf1", maker: "Motorola", model: "MOTOTRBO XiR M8668i", variantOf: "motorola-xir-m8668i", variant: "UHF Band 1 403-470 MHz, 1-25 W", class: "commercial", form: "base", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [1, 25], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none", "aes256-optional"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf"], sensitivityBasis: "Receiver table (whole M8600i series): analogue 12 dB SINAD 0.3 uV (0.22 typical) = -117.5 dBm; digital 5% BER 0.25 uV (0.19 typical) = -119.0 dBm. Rated figures used, typical not used.", notes: "XiR M8668i alphanumeric model (also covers the M8660i; the M8628i/M8620i numeric models share the RF data). Mobile used as a base station; 12 V supply. Tones (PL/DPL) and channel-level analogue signalling are not stated in the data sheet, so tones are set false. AES 256 is listed as an optional feature. Specifications are typical values per the sheet. Low-power hardware." },
      { id: "motorola-xir-m8668i-uhf1-hp", maker: "Motorola", model: "MOTOTRBO XiR M8668i", variantOf: "motorola-xir-m8668i", variant: "UHF Band 1 403-470 MHz, 25-40 W", class: "commercial", form: "base", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [25, 40], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none", "aes256-optional"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf"], sensitivityBasis: "Receiver table (whole M8600i series): analogue 12 dB SINAD 0.3 uV (0.22 typical) = -117.5 dBm; digital 5% BER 0.25 uV (0.19 typical) = -119.0 dBm. Rated figures used, typical not used.", notes: "XiR M8668i alphanumeric model (also covers the M8660i; the M8628i/M8620i numeric models share the RF data). Mobile used as a base station; 12 V supply. Tones (PL/DPL) and channel-level analogue signalling are not stated in the data sheet, so tones are set false. AES 256 is listed as an optional feature. Specifications are typical values per the sheet. High-power hardware; check the model plate." },
      { id: "motorola-xir-m8668i-uhf2-hp", maker: "Motorola", model: "MOTOTRBO XiR M8668i", variantOf: "motorola-xir-m8668i", variant: "UHF Band 2 450-527 MHz, 1-40 W", class: "commercial", form: "base", bands: [{ minMHz: 450, maxMHz: 527 }], powerW: [1, 40], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none", "aes256-optional"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf"], sensitivityBasis: "Receiver table (whole M8600i series): analogue 12 dB SINAD 0.3 uV (0.22 typical) = -117.5 dBm; digital 5% BER 0.25 uV (0.19 typical) = -119.0 dBm. Rated figures used, typical not used.", notes: "XiR M8668i alphanumeric model (also covers the M8660i; the M8628i/M8620i numeric models share the RF data). Mobile used as a base station; 12 V supply. Tones (PL/DPL) and channel-level analogue signalling are not stated in the data sheet, so tones are set false. AES 256 is listed as an optional feature. Specifications are typical values per the sheet. Only the M8668i has this band. The vehicle whip in the catalog covers up to 512 MHz; 512-527 MHz has no matching antenna, so treat 512-527 MHz as unmodelled. Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess." },
      { id: "motorola-xir-m8668i-350-hp", maker: "Motorola", model: "MOTOTRBO XiR M8668i", variantOf: "motorola-xir-m8668i", variant: "350 MHz 350-400 MHz, 1-40 W", class: "commercial", form: "base", bands: [{ minMHz: 350, maxMHz: 400 }], powerW: [1, 40], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none", "aes256-optional"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/XiR_M8600i_DS_AP_280519-fi.pdf"], sensitivityBasis: "Receiver table (whole M8600i series): analogue 12 dB SINAD 0.3 uV (0.22 typical) = -117.5 dBm; digital 5% BER 0.25 uV (0.19 typical) = -119.0 dBm. Rated figures used, typical not used.", notes: "XiR M8668i alphanumeric model (also covers the M8660i; the M8628i/M8620i numeric models share the RF data). Mobile used as a base station; 12 V supply. Tones (PL/DPL) and channel-level analogue signalling are not stated in the data sheet, so tones are set false. AES 256 is listed as an optional feature. Specifications are typical values per the sheet. High-power hardware. The vehicle whip in the catalog is rated 30-512 MHz." },
      { id: "motorola-xir-m3688-vhf", maker: "Motorola", model: "MOTOTRBO XiR M3688", variantOf: "motorola-xir-m3688", variant: "VHF 136-174 MHz, 1-25 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 25], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/business/product_lines/mototrbo/mobiles/_documents/_static_files/xir_m3188_3688_tahiti_ss_3007_2013.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/business/product_lines/mototrbo/mobiles/_documents/_static_files/xir_m3188_3688_tahiti_ss_3007_2013.pdf", "https://motorolasolutions.com/en_xp/products/mototrbo/mobiles/xir-m3000-series/xir-m3688.html"], sensitivityBasis: "Receiver table: analogue 12 dB SINAD typical 0.3 uV (0.22 typical) = -117.5 dBm; digital 5% BER 0.25 uV (0.19 typical) = -119.0 dBm. Rated figures used.", notes: "XiR M3688 (160 channels, alphanumeric display); the M3188 shares the RF data. Mobile used as a base station; 12 V supply. Tones, encryption and the PL/DPL features are not stated in the spec sheet, so tones false and encryption none. The sheet gives UHF as '403-438 MHz / 403-470 MHz' (two hardware options); this record uses 403-470 MHz, so check the model plate: the 403-438 MHz set cannot tune above 438 MHz. " },
      { id: "motorola-xir-m3688-vhf-hp", maker: "Motorola", model: "MOTOTRBO XiR M3688", variantOf: "motorola-xir-m3688", variant: "VHF 136-174 MHz, 25-45 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [25, 45], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/business/product_lines/mototrbo/mobiles/_documents/_static_files/xir_m3188_3688_tahiti_ss_3007_2013.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/business/product_lines/mototrbo/mobiles/_documents/_static_files/xir_m3188_3688_tahiti_ss_3007_2013.pdf", "https://motorolasolutions.com/en_xp/products/mototrbo/mobiles/xir-m3000-series/xir-m3688.html"], sensitivityBasis: "Receiver table: analogue 12 dB SINAD typical 0.3 uV (0.22 typical) = -117.5 dBm; digital 5% BER 0.25 uV (0.19 typical) = -119.0 dBm. Rated figures used.", notes: "XiR M3688 (160 channels, alphanumeric display); the M3188 shares the RF data. Mobile used as a base station; 12 V supply. Tones, encryption and the PL/DPL features are not stated in the spec sheet, so tones false and encryption none. The sheet gives UHF as '403-438 MHz / 403-470 MHz' (two hardware options); this record uses 403-470 MHz, so check the model plate: the 403-438 MHz set cannot tune above 438 MHz. " },
      { id: "motorola-xir-m3688-uhf", maker: "Motorola", model: "MOTOTRBO XiR M3688", variantOf: "motorola-xir-m3688", variant: "UHF 403-470 MHz, 1-25 W", class: "commercial", form: "base", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [1, 25], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/business/product_lines/mototrbo/mobiles/_documents/_static_files/xir_m3188_3688_tahiti_ss_3007_2013.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/business/product_lines/mototrbo/mobiles/_documents/_static_files/xir_m3188_3688_tahiti_ss_3007_2013.pdf", "https://motorolasolutions.com/en_xp/products/mototrbo/mobiles/xir-m3000-series/xir-m3688.html"], sensitivityBasis: "Receiver table: analogue 12 dB SINAD typical 0.3 uV (0.22 typical) = -117.5 dBm; digital 5% BER 0.25 uV (0.19 typical) = -119.0 dBm. Rated figures used.", notes: "XiR M3688 (160 channels, alphanumeric display); the M3188 shares the RF data. Mobile used as a base station; 12 V supply. Tones, encryption and the PL/DPL features are not stated in the spec sheet, so tones false and encryption none. The sheet gives UHF as '403-438 MHz / 403-470 MHz' (two hardware options); this record uses 403-470 MHz, so check the model plate: the 403-438 MHz set cannot tune above 438 MHz. " },
      { id: "motorola-xir-m3688-uhf-hp", maker: "Motorola", model: "MOTOTRBO XiR M3688", variantOf: "motorola-xir-m3688", variant: "UHF 403-470 MHz, 25-40 W", class: "commercial", form: "base", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [25, 40], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/business/product_lines/mototrbo/mobiles/_documents/_static_files/xir_m3188_3688_tahiti_ss_3007_2013.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/business/product_lines/mototrbo/mobiles/_documents/_static_files/xir_m3188_3688_tahiti_ss_3007_2013.pdf", "https://motorolasolutions.com/en_xp/products/mototrbo/mobiles/xir-m3000-series/xir-m3688.html"], sensitivityBasis: "Receiver table: analogue 12 dB SINAD typical 0.3 uV (0.22 typical) = -117.5 dBm; digital 5% BER 0.25 uV (0.19 typical) = -119.0 dBm. Rated figures used.", notes: "XiR M3688 (160 channels, alphanumeric display); the M3188 shares the RF data. Mobile used as a base station; 12 V supply. Tones, encryption and the PL/DPL features are not stated in the spec sheet, so tones false and encryption none. The sheet gives UHF as '403-438 MHz / 403-470 MHz' (two hardware options); this record uses 403-470 MHz, so check the model plate: the 403-438 MHz set cannot tune above 438 MHz. " },
      { id: "kenwood-nx-3720-vhf", maker: "Kenwood", model: "NX-3720", variantOf: "kenwood-nx-3720", variant: "VHF 136-174 MHz, 5-50 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [5, 30, 50], sensitivityDbm: -117.5, sensitivityAnalogDbm: -119, modes: ["nxdn", "dmr", "fm"], encryption: ["none"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.kenwood.com/ca/com/lmr/nx-3720hg_3820hg/spec.html", confidence: "high", sources: ["https://www.kenwood.com/ca/com/lmr/nx-3720hg_3820hg/spec.html", "https://www.manuals.repeater-builder.com/Kenwood/nx/NX-3720-3820/NX-3720_RA054_B5B-7268-00.pdf"], sensitivityBasis: "DMR 12.5 kHz digital 5% BER 0.30 uV = -117.5 dBm (used as the digital figure; NXDN 3% BER 0.25 uV and 0.20 uV 6.25 kHz are a looser criterion, DMR 1% BER 0.45 uV not used). Analog 12 dB SINAD 0.25 uV = -119.0 dBm.", notes: "Mobile used as a base station; 13.6 V DC. Analog 15/30 kHz and 25 kHz variants (25/30 kHz not on US models) are not listed as channel steps; 6.25 kHz is NXDN digital only. Tones and encryption are not stated on the spec page, so tones false and encryption none (optional scrambler/AES boards exist for the NX-3000 series but are not on this sheet). Specifications are typical. RF power H/M/L settings." },
      { id: "kenwood-nx-3820-uhf", maker: "Kenwood", model: "NX-3820", variantOf: "kenwood-nx-3820", variant: "UHF 400-470 MHz, 5-45 W", class: "commercial", form: "base", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [5, 30, 45], sensitivityDbm: -117.5, sensitivityAnalogDbm: -119, modes: ["nxdn", "dmr", "fm"], encryption: ["none"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.kenwood.com/ca/com/lmr/nx-3720hg_3820hg/spec.html", confidence: "high", sources: ["https://www.kenwood.com/ca/com/lmr/nx-3720hg_3820hg/spec.html", "https://www.manuals.repeater-builder.com/Kenwood/nx/NX-3720-3820/NX-3720_RA054_B5B-7268-00.pdf"], sensitivityBasis: "DMR 12.5 kHz digital 5% BER 0.30 uV = -117.5 dBm (used as the digital figure; NXDN 3% BER 0.25 uV and 0.20 uV 6.25 kHz are a looser criterion, DMR 1% BER 0.45 uV not used). Analog 12 dB SINAD 0.25 uV = -119.0 dBm.", notes: "Mobile used as a base station; 13.6 V DC. Analog 15/30 kHz and 25 kHz variants (25/30 kHz not on US models) are not listed as channel steps; 6.25 kHz is NXDN digital only. Tones and encryption are not stated on the spec page, so tones false and encryption none (optional scrambler/AES boards exist for the NX-3000 series but are not on this sheet). Specifications are typical. RF power H/M/L settings. The Kenwood Europe sheet also lists NX-3820 as 400-470 MHz." },
      { id: "kenwood-tk-7302-vhf", maker: "Kenwood", model: "TK-7302", variantOf: "kenwood-tk-7302", variant: "VHF 136-174 MHz, 5-25 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [5, 25], sensitivityDbm: -116.1, sensitivityAnalogDbm: -116.1, modes: ["fm", "mdc1200"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", confidence: "high", sources: ["https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", "https://www.kenwood.com/india/com/lmr/tk-7302_8302/spec.html"], sensitivityBasis: "12 dB SINAD, Narrow 0.35 uV = -116.1 dBm (Wide 0.28 uV = -118.1 dBm; the less sensitive narrow figure used). Analog only, no digital figure, so sensitivityDbm = analog.", notes: "Kenwood TK-7302/8302 brochure (Kenwood Corporation sheet CL654M-E-2, hosted by the Australian distributor JRD). Mobile used as a base station; 13.6 V DC. Analog FM only; QT/DQT, MDC-1200 and FleetSync signalling per brochure; programmable voice inversion scrambler (not available in some countries). Type 2 (400-470 MHz) and Type-1 (450-520 MHz) are different hardware. " },
      { id: "kenwood-tk-7302h-vhf", maker: "Kenwood", model: "TK-7302H", variantOf: "kenwood-tk-7302", variant: "VHF 136-174 MHz, 5-50 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [5, 50], sensitivityDbm: -116.1, sensitivityAnalogDbm: -116.1, modes: ["fm", "mdc1200"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", confidence: "high", sources: ["https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", "https://www.kenwood.com/india/com/lmr/tk-7302_8302/spec.html"], sensitivityBasis: "12 dB SINAD, Narrow 0.35 uV = -116.1 dBm (Wide 0.28 uV = -118.1 dBm; the less sensitive narrow figure used). Analog only, no digital figure, so sensitivityDbm = analog.", notes: "Kenwood TK-7302/8302 brochure (Kenwood Corporation sheet CL654M-E-2, hosted by the Australian distributor JRD). Mobile used as a base station; 13.6 V DC. Analog FM only; QT/DQT, MDC-1200 and FleetSync signalling per brochure; programmable voice inversion scrambler (not available in some countries). Type 2 (400-470 MHz) and Type-1 (450-520 MHz) are different hardware. " },
      { id: "kenwood-tk-8302-uhf1", maker: "Kenwood", model: "TK-8302", variantOf: "kenwood-tk-8302", variant: "UHF Type 2 400-470 MHz, 5-25 W", class: "commercial", form: "base", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [5, 25], sensitivityDbm: -116.1, sensitivityAnalogDbm: -116.1, modes: ["fm", "mdc1200"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", confidence: "high", sources: ["https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", "https://www.kenwood.com/india/com/lmr/tk-7302_8302/spec.html"], sensitivityBasis: "12 dB SINAD, Narrow 0.35 uV = -116.1 dBm (Wide 0.28 uV = -118.1 dBm; the less sensitive narrow figure used). Analog only, no digital figure, so sensitivityDbm = analog.", notes: "Kenwood TK-7302/8302 brochure (Kenwood Corporation sheet CL654M-E-2, hosted by the Australian distributor JRD). Mobile used as a base station; 13.6 V DC. Analog FM only; QT/DQT, MDC-1200 and FleetSync signalling per brochure; programmable voice inversion scrambler (not available in some countries). Type 2 (400-470 MHz) and Type-1 (450-520 MHz) are different hardware. " },
      { id: "kenwood-tk-8302h-uhf1", maker: "Kenwood", model: "TK-8302H", variantOf: "kenwood-tk-8302", variant: "UHF Type 2 400-470 MHz, 5-45 W", class: "commercial", form: "base", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [5, 45], sensitivityDbm: -116.1, sensitivityAnalogDbm: -116.1, modes: ["fm", "mdc1200"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", confidence: "high", sources: ["https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", "https://www.kenwood.com/india/com/lmr/tk-7302_8302/spec.html"], sensitivityBasis: "12 dB SINAD, Narrow 0.35 uV = -116.1 dBm (Wide 0.28 uV = -118.1 dBm; the less sensitive narrow figure used). Analog only, no digital figure, so sensitivityDbm = analog.", notes: "Kenwood TK-7302/8302 brochure (Kenwood Corporation sheet CL654M-E-2, hosted by the Australian distributor JRD). Mobile used as a base station; 13.6 V DC. Analog FM only; QT/DQT, MDC-1200 and FleetSync signalling per brochure; programmable voice inversion scrambler (not available in some countries). Type 2 (400-470 MHz) and Type-1 (450-520 MHz) are different hardware. " },
      { id: "kenwood-tk-8302-uhf2", maker: "Kenwood", model: "TK-8302", variantOf: "kenwood-tk-8302", variant: "UHF Type 1 450-520 MHz, 5-25 W", class: "commercial", form: "base", bands: [{ minMHz: 450, maxMHz: 520 }], powerW: [5, 25], sensitivityDbm: -116.1, sensitivityAnalogDbm: -116.1, modes: ["fm", "mdc1200"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", confidence: "high", sources: ["https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", "https://www.kenwood.com/india/com/lmr/tk-7302_8302/spec.html"], sensitivityBasis: "12 dB SINAD, Narrow 0.35 uV = -116.1 dBm (Wide 0.28 uV = -118.1 dBm; the less sensitive narrow figure used). Analog only, no digital figure, so sensitivityDbm = analog.", notes: "Kenwood TK-7302/8302 brochure (Kenwood Corporation sheet CL654M-E-2, hosted by the Australian distributor JRD). Mobile used as a base station; 13.6 V DC. Analog FM only; QT/DQT, MDC-1200 and FleetSync signalling per brochure; programmable voice inversion scrambler (not available in some countries). Type 2 (400-470 MHz) and Type-1 (450-520 MHz) are different hardware. 512-520 MHz is above the catalog vehicle whip rating (512 MHz), so treat that slice as unmodelled.  Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess." },
      { id: "kenwood-tk-8302h-uhf2", maker: "Kenwood", model: "TK-8302H", variantOf: "kenwood-tk-8302", variant: "UHF Type 1 450-520 MHz, 5-45 W", class: "commercial", form: "base", bands: [{ minMHz: 450, maxMHz: 520 }], powerW: [5, 45], powerByBand: [{ minMHz: 450, maxMHz: 490, powerW: [5, 45] }, { minMHz: 490, maxMHz: 512, powerW: [5, 40] }, { minMHz: 512, maxMHz: 520, powerW: [5, 35] }], sensitivityDbm: -116.1, sensitivityAnalogDbm: -116.1, modes: ["fm", "mdc1200"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", confidence: "high", sources: ["https://www.jrd.com.au/images/downloads/TK-%207302_8302.pdf", "https://www.kenwood.com/india/com/lmr/tk-7302_8302/spec.html"], sensitivityBasis: "12 dB SINAD, Narrow 0.35 uV = -116.1 dBm (Wide 0.28 uV = -118.1 dBm; the less sensitive narrow figure used). Analog only, no digital figure, so sensitivityDbm = analog.", notes: "Kenwood TK-7302/8302 brochure (Kenwood Corporation sheet CL654M-E-2, hosted by the Australian distributor JRD). Mobile used as a base station; 13.6 V DC. Analog FM only; QT/DQT, MDC-1200 and FleetSync signalling per brochure; programmable voice inversion scrambler (not available in some countries). Type 2 (400-470 MHz) and Type-1 (450-520 MHz) are different hardware. Footnote *1: 490-512 MHz 5-40 W, 512-520 MHz 5-35 W. 512-520 MHz is above the catalog vehicle whip rating (512 MHz), so treat that slice as unmodelled.  Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess." },
      { id: "icom-ic-f5061-vhf", maker: "Icom", model: "IC-F5061", variantOf: "icom-ic-f5061", variant: "VHF 136-174 MHz, 50 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [50], sensitivityDbm: -119, sensitivityAnalogDbm: -119, modes: ["fm", "mdc1200"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://www.icomamerica.com/lineup/products/IC-F5061/", confidence: "medium", sources: ["https://www.icomamerica.com/lineup/products/IC-F5061/", "https://bsai.com.mx/cdn/shop/files/IC_F5061_6061.pdf"], sensitivityBasis: "Icom spec: Sensitivity FM 0.25 uV typ at 12 dB SINAD = -119.0 dBm (only analog figure used; digital 0.20 uV typ at 5% BER = -121.0 dBm applies only with UT-126H/D version, not used). Typical value only, no guaranteed figure published.", notes: "Mobile used as a base station; 13.6 V DC; analog FM with MDC-1200 PTT ID/selcall. The 'D' versions (IC-F5061D/F6061D) and the UT-126H option add IDAS/NXDN and are different hardware, not modelled here. 6.25 kHz is an option and 15/30 kHz steps are not catalog values, so only 12.5/25 kHz are listed. Built-in inversion scrambler. Tones (CTCSS/DCS) are not stated on the brochure spec table, so tones false. Power is stated as approx. 50 W (VHF) / 45 W (UHF), no adjustable range given. Brochure PDF is a reseller copy of the Icom brochure; the Icom America PDF returned 403 to automated download, but the Icom America product page shows the same figures. " },
      { id: "icom-ic-f6061-uhf1", maker: "Icom", model: "IC-F6061", variantOf: "icom-ic-f6061", variant: "UHF 400-470 MHz, 45 W", class: "commercial", form: "base", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [45], sensitivityDbm: -119, sensitivityAnalogDbm: -119, modes: ["fm", "mdc1200"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.icomamerica.com/lineup/products/IC-F5061/", confidence: "medium", sources: ["https://www.icomamerica.com/lineup/products/IC-F5061/", "https://bsai.com.mx/cdn/shop/files/IC_F5061_6061.pdf"], sensitivityBasis: "Icom spec: Sensitivity FM 0.25 uV typ at 12 dB SINAD = -119.0 dBm (only analog figure used; digital 0.20 uV typ at 5% BER = -121.0 dBm applies only with UT-126H/D version, not used). Typical value only, no guaranteed figure published.", notes: "Mobile used as a base station; 13.6 V DC; analog FM with MDC-1200 PTT ID/selcall. The 'D' versions (IC-F5061D/F6061D) and the UT-126H option add IDAS/NXDN and are different hardware, not modelled here. 6.25 kHz is an option and 15/30 kHz steps are not catalog values, so only 12.5/25 kHz are listed. Built-in inversion scrambler. Tones (CTCSS/DCS) are not stated on the brochure spec table, so tones false. Power is stated as approx. 50 W (VHF) / 45 W (UHF), no adjustable range given. Brochure PDF is a reseller copy of the Icom brochure; the Icom America PDF returned 403 to automated download, but the Icom America product page shows the same figures. " },
      { id: "icom-ic-f6061-uhf2", maker: "Icom", model: "IC-F6061", variantOf: "icom-ic-f6061", variant: "UHF 450-512 MHz, 45 W", class: "commercial", form: "base", bands: [{ minMHz: 450, maxMHz: 512 }], powerW: [45], sensitivityDbm: -119, sensitivityAnalogDbm: -119, modes: ["fm", "mdc1200"], encryption: ["voice-inversion-scrambler"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://www.icomamerica.com/lineup/products/IC-F5061/", confidence: "medium", sources: ["https://www.icomamerica.com/lineup/products/IC-F5061/", "https://bsai.com.mx/cdn/shop/files/IC_F5061_6061.pdf"], sensitivityBasis: "Icom spec: Sensitivity FM 0.25 uV typ at 12 dB SINAD = -119.0 dBm (only analog figure used; digital 0.20 uV typ at 5% BER = -121.0 dBm applies only with UT-126H/D version, not used). Typical value only, no guaranteed figure published.", notes: "Mobile used as a base station; 13.6 V DC; analog FM with MDC-1200 PTT ID/selcall. The 'D' versions (IC-F5061D/F6061D) and the UT-126H option add IDAS/NXDN and are different hardware, not modelled here. 6.25 kHz is an option and 15/30 kHz steps are not catalog values, so only 12.5/25 kHz are listed. Built-in inversion scrambler. Tones (CTCSS/DCS) are not stated on the brochure spec table, so tones false. Power is stated as approx. 50 W (VHF) / 45 W (UHF), no adjustable range given. Brochure PDF is a reseller copy of the Icom brochure; the Icom America PDF returned 403 to automated download, but the Icom America product page shows the same figures. " },
      { id: "hytera-md785i-vhf", maker: "Hytera", model: "MD785i", variantOf: "hytera-md785i", variant: "VHF 136-174 MHz, 1-25 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 25], sensitivityDbm: -120.2, sensitivityAnalogDbm: -120.2, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://twowayaccessories.com/wp-content/uploads/2020/12/products_16845_md785i-series-advanced-dmr-mobile-radio-datasheet_0.pdf", confidence: "medium", sources: ["https://twowayaccessories.com/wp-content/uploads/2020/12/products_16845_md785i-series-advanced-dmr-mobile-radio-datasheet_0.pdf", "https://www.hytera.com/eu/products/dmr-radio/md785i"], sensitivityBasis: "Receiver table: Sensitivity (analog) 0.22 uV (12 dB SINAD) (0.18 uV typical) = -120.2 dBm; Sensitivity (digital) 0.22 uV / BER 5% = -120.2 dBm. The less sensitive 0.22 uV used.", notes: "Hytera MD785i (Hytera Mobilfunk GmbH datasheet ref 90MD785i_TD_ENG_v02, 2018, hosted by a reseller; the Hytera EU product page confirms bands and power but publishes no sensitivity, and says the model was discontinued 2024-03-31). Mobile used as a base station; 13.6 V DC. Analog also supports 20 kHz (not a catalog channel value, omitted) and MPT 1327. The Hytera web page also lists UHF 450-520 MHz and 350-400 MHz variants that are not in the datasheet, so they are not modelled. CTCSS/DCS and encryption are not stated in the datasheet (encryption features optional), so tones false and encryption none. " },
      { id: "hytera-md785i-vhf-hp", maker: "Hytera", model: "MD785i", variantOf: "hytera-md785i", variant: "VHF 136-174 MHz, 1-50 W", class: "commercial", form: "base", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 50], sensitivityDbm: -120.2, sensitivityAnalogDbm: -120.2, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-vhf", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-vehicle-vhf", verified: true, source: "https://twowayaccessories.com/wp-content/uploads/2020/12/products_16845_md785i-series-advanced-dmr-mobile-radio-datasheet_0.pdf", confidence: "medium", sources: ["https://twowayaccessories.com/wp-content/uploads/2020/12/products_16845_md785i-series-advanced-dmr-mobile-radio-datasheet_0.pdf", "https://www.hytera.com/eu/products/dmr-radio/md785i"], sensitivityBasis: "Receiver table: Sensitivity (analog) 0.22 uV (12 dB SINAD) (0.18 uV typical) = -120.2 dBm; Sensitivity (digital) 0.22 uV / BER 5% = -120.2 dBm. The less sensitive 0.22 uV used.", notes: "Hytera MD785i (Hytera Mobilfunk GmbH datasheet ref 90MD785i_TD_ENG_v02, 2018, hosted by a reseller; the Hytera EU product page confirms bands and power but publishes no sensitivity, and says the model was discontinued 2024-03-31). Mobile used as a base station; 13.6 V DC. Analog also supports 20 kHz (not a catalog channel value, omitted) and MPT 1327. The Hytera web page also lists UHF 450-520 MHz and 350-400 MHz variants that are not in the datasheet, so they are not modelled. CTCSS/DCS and encryption are not stated in the datasheet (encryption features optional), so tones false and encryption none. " },
      { id: "hytera-md785i-uhf1", maker: "Hytera", model: "MD785i", variantOf: "hytera-md785i", variant: "UHF 400-470 MHz, 1-25 W", class: "commercial", form: "base", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [1, 25], sensitivityDbm: -120.2, sensitivityAnalogDbm: -120.2, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://twowayaccessories.com/wp-content/uploads/2020/12/products_16845_md785i-series-advanced-dmr-mobile-radio-datasheet_0.pdf", confidence: "medium", sources: ["https://twowayaccessories.com/wp-content/uploads/2020/12/products_16845_md785i-series-advanced-dmr-mobile-radio-datasheet_0.pdf", "https://www.hytera.com/eu/products/dmr-radio/md785i"], sensitivityBasis: "Receiver table: Sensitivity (analog) 0.22 uV (12 dB SINAD) (0.18 uV typical) = -120.2 dBm; Sensitivity (digital) 0.22 uV / BER 5% = -120.2 dBm. The less sensitive 0.22 uV used.", notes: "Hytera MD785i (Hytera Mobilfunk GmbH datasheet ref 90MD785i_TD_ENG_v02, 2018, hosted by a reseller; the Hytera EU product page confirms bands and power but publishes no sensitivity, and says the model was discontinued 2024-03-31). Mobile used as a base station; 13.6 V DC. Analog also supports 20 kHz (not a catalog channel value, omitted) and MPT 1327. The Hytera web page also lists UHF 450-520 MHz and 350-400 MHz variants that are not in the datasheet, so they are not modelled. CTCSS/DCS and encryption are not stated in the datasheet (encryption features optional), so tones false and encryption none. " },
      { id: "hytera-md785i-uhf1-hp", maker: "Hytera", model: "MD785i", variantOf: "hytera-md785i", variant: "UHF 400-470 MHz, 1-45 W", class: "commercial", form: "base", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [1, 45], sensitivityDbm: -120.2, sensitivityAnalogDbm: -120.2, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: false, antennas: ["whip-vehicle-wide"], defaultAntenna: "whip-vehicle-wide", verified: true, source: "https://twowayaccessories.com/wp-content/uploads/2020/12/products_16845_md785i-series-advanced-dmr-mobile-radio-datasheet_0.pdf", confidence: "medium", sources: ["https://twowayaccessories.com/wp-content/uploads/2020/12/products_16845_md785i-series-advanced-dmr-mobile-radio-datasheet_0.pdf", "https://www.hytera.com/eu/products/dmr-radio/md785i"], sensitivityBasis: "Receiver table: Sensitivity (analog) 0.22 uV (12 dB SINAD) (0.18 uV typical) = -120.2 dBm; Sensitivity (digital) 0.22 uV / BER 5% = -120.2 dBm. The less sensitive 0.22 uV used.", notes: "Hytera MD785i (Hytera Mobilfunk GmbH datasheet ref 90MD785i_TD_ENG_v02, 2018, hosted by a reseller; the Hytera EU product page confirms bands and power but publishes no sensitivity, and says the model was discontinued 2024-03-31). Mobile used as a base station; 13.6 V DC. Analog also supports 20 kHz (not a catalog channel value, omitted) and MPT 1327. The Hytera web page also lists UHF 450-520 MHz and 350-400 MHz variants that are not in the datasheet, so they are not modelled. CTCSS/DCS and encryption are not stated in the datasheet (encryption features optional), so tones false and encryption none. " },
      { id: "motorola-slr1000-vhf", maker: "Motorola", model: "MOTOTRBO SLR 1000", variantOf: "motorola-slr1000", variant: "VHF 136-174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 5, 10], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/slr1000_datasheet_eng_lo.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/slr1000_datasheet_eng_lo.pdf"], sensitivityBasis: "12 dB SINAD 0.3 uV (0.22 uV typical) = -117.5 dBm; 5% BER 0.25 uV (0.18 uV typical) = -119.0 dBm; guaranteed figures used, typical figures not used.", notes: "Left out: nothing (RX and TX ranges are identical on the sheet). Power steps are settings inside the 1-10 W adjustable range; 20 kHz spacing is not a catalog step. Sensitivity row is centred across the VHF and UHF columns, so it applies to both. Datasheet gives no tone, encryption or duplexer limits; the sheet lists no encryption. Duplexer and antenna accessories cover only sub-ranges of the band.", antennaConnector: "N-F" },
      { id: "motorola-slr1000-uhf", maker: "Motorola", model: "MOTOTRBO SLR 1000", variantOf: "motorola-slr1000", variant: "UHF 400-527 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 400, maxMHz: 527 }], powerW: [1, 5, 10], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/slr1000_datasheet_eng_lo.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/EA_Collaterals/ENGLISH/MOTOTRBO/Repeaters/slr1000_datasheet_eng_lo.pdf"], sensitivityBasis: "12 dB SINAD 0.3 uV (0.22 uV typical) = -117.5 dBm; 5% BER 0.25 uV (0.18 uV typical) = -119.0 dBm; guaranteed figures used, typical figures not used.", notes: "Left out: nothing (RX and TX ranges are identical on the sheet). Power steps are settings inside the 1-10 W adjustable range; 20 kHz spacing is not a catalog step. Sensitivity row is centred across the VHF and UHF columns, so it applies to both. Datasheet gives no tone, encryption or duplexer limits; the sheet lists no encryption. Duplexer and antenna accessories cover only sub-ranges of the band. Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess.", antennaConnector: "N-F" },
      { id: "motorola-slr8000-vhf", maker: "Motorola", model: "MOTOTRBO SLR 8000", variantOf: "motorola-slr8000", variant: "VHF 136-174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 10, 25, 50, 100], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/en-xl/MOTL_SLR8000_DS_EN.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/en-xl/MOTL_SLR8000_DS_EN.pdf"], sensitivityBasis: "12 dB SINAD 0.3 uV (0.18 uV typical) = -117.5 dBm; 5% BER 0.25 uV (0.18 uV typical) = -119.0 dBm (VHF/UHF shared row).", notes: "Left out: the 800 (RX 806-825, TX 851-870 MHz) and 900 (RX 896-902, TX 935-941 MHz) versions, because their receive and transmit ranges do not overlap and no existing antenna covers them. Rated output is 1-100 W on DC 24 V or AC supply and 1-50 W on DC 12 V; the 100 W end is used because the sheet's headline rating is 100 W continuous, so a 12 V DC installation reaches less. Steps are settings inside that range. 25 kHz channels are not available in the US. Sensitivity row is centred across the VHF and UHF columns. Sheet says all specifications guaranteed unless stated; first figure used, typical not used.", antennaConnector: "N-F" },
      { id: "motorola-slr8000-uhf", maker: "Motorola", model: "MOTOTRBO SLR 8000", variantOf: "motorola-slr8000", variant: "UHF 400-470 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [1, 10, 25, 50, 100], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/en-xl/MOTL_SLR8000_DS_EN.pdf", confidence: "high", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/en-xl/MOTL_SLR8000_DS_EN.pdf"], sensitivityBasis: "12 dB SINAD 0.3 uV (0.18 uV typical) = -117.5 dBm; 5% BER 0.25 uV (0.18 uV typical) = -119.0 dBm (VHF/UHF shared row).", notes: "Left out: the 800 (RX 806-825, TX 851-870 MHz) and 900 (RX 896-902, TX 935-941 MHz) versions, because their receive and transmit ranges do not overlap and no existing antenna covers them. Rated output is 1-100 W on DC 24 V or AC supply and 1-50 W on DC 12 V; the 100 W end is used because the sheet's headline rating is 100 W continuous, so a 12 V DC installation reaches less. Steps are settings inside that range. 25 kHz channels are not available in the US. Sensitivity row is centred across the VHF and UHF columns. Sheet says all specifications guaranteed unless stated; first figure used, typical not used.", antennaConnector: "N-F" },
      { id: "motorola-mtr3000-vhf", maker: "Motorola", model: "MTR3000 (MOTOTRBO base station / repeater)", variantOf: "motorola-mtr3000", variant: "VHF 136-174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [8, 25, 50, 100], sensitivityDbm: -117.5, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/products/two-way-radios/mototrbo/dr3000-mtr3000-specifications.pdf", confidence: "high", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/products/two-way-radios/mototrbo/dr3000-mtr3000-specifications.pdf"], sensitivityBasis: "Analogue 12 dB SINAD 0.30 uV (0.22 uV typical) = -117.5 dBm; digital 5% BER 0.30 uV (0.20 uV typical) = -117.5 dBm; guaranteed figures used. Rows are centred across the VHF and UHF columns.", notes: "Rated 8-100 W continuous duty; steps are settings inside that range. Channel spacing 12.5/25 kHz. Datasheet lists no tones or encryption. Receive and transmit ranges are the same on the sheet.", antennaConnector: "N-F" },
      { id: "motorola-mtr3000-uhf1", maker: "Motorola", model: "MTR3000 (MOTOTRBO base station / repeater)", variantOf: "motorola-mtr3000", variant: "UHF R1 403-470 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 403, maxMHz: 470 }], powerW: [8, 25, 50, 100], sensitivityDbm: -117.5, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/products/two-way-radios/mototrbo/dr3000-mtr3000-specifications.pdf", confidence: "high", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/products/two-way-radios/mototrbo/dr3000-mtr3000-specifications.pdf", "https://www.motorolasolutions.com/content/dam/msi/docs/MOT_MTR3000_Base_Station_Repeater_UHF_Spec_Sheet_PT_072413.pdf"], sensitivityBasis: "Analogue 12 dB SINAD 0.30 uV (0.22 uV typical) = -117.5 dBm; digital 5% BER 0.30 uV (0.20 uV typical) = -117.5 dBm; guaranteed figures used. Rows are centred across the VHF and UHF columns.", notes: "Rated 8-100 W continuous duty; steps are settings inside that range. Channel spacing 12.5/25 kHz. Datasheet lists no tones or encryption. English sheet gives 403-470 MHz for both receive and transmit; the Portuguese-language sheet's regulatory table lists the T3000A transmitter from 406.1 MHz, so the bottom 3 MHz may not be transmit-capable.", antennaConnector: "N-F" },
      { id: "motorola-mtr3000-uhf2", maker: "Motorola", model: "MTR3000 (MOTOTRBO base station / repeater)", variantOf: "motorola-mtr3000", variant: "UHF R2 470-524 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 470, maxMHz: 524 }], powerW: [8, 25, 50, 100], sensitivityDbm: -117.5, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.motorolasolutions.com/content/dam/msi/docs/MOT_MTR3000_Base_Station_Repeater_UHF_Spec_Sheet_PT_072413.pdf", confidence: "medium", sources: ["https://www.motorolasolutions.com/content/dam/msi/docs/MOT_MTR3000_Base_Station_Repeater_UHF_Spec_Sheet_PT_072413.pdf"], sensitivityBasis: "Analogue 12 dB SINAD 0.30 uV (0.22 uV typical) = -117.5 dBm; digital 5% BER 0.30 uV (0.20 uV typical) = -117.5 dBm; guaranteed figures used. Rows are centred across the VHF and UHF columns.", notes: "Rated 8-100 W continuous duty; steps are settings inside that range. Channel spacing 12.5/25 kHz. Datasheet lists no tones or encryption. From the 2010 Portuguese-language spec sheet: transmitter 470-524 MHz, receiver 450-524 MHz; only the overlap 470-524 MHz is listed (450-470 MHz receive-only left out). Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess.", antennaConnector: "N-F" },
      { id: "motorola-gtr8000-vhf", maker: "Motorola", model: "GTR 8000 (ASTRO 25 base radio)", variantOf: "motorola-gtr8000", variant: "VHF 136-174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [2, 10, 25, 50, 100], sensitivityDbm: -117, sensitivityAnalogDbm: -118, modes: ["p25", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/XL-ES/serie_g_astro25_es.pdf", confidence: "medium", sources: ["https://aem-cloud-prod-cdn.motorolasolutions.com/content/dam/msi/docs/XL-ES/serie_g_astro25_es.pdf"], sensitivityBasis: "Receiver table, VHF column (word positions read, x 438-454): analog 12 dB SINAD -119 dBm at 12.5 kHz and -118 dBm at 25 kHz; digital 5% BER C4FM -119 dBm, H-CPM -117 dBm. Less sensitive figures used: analog -118, digital H-CPM -117.", notes: "VHF 136-174 MHz of the GTR 8000 (ASTRO 25 P25 Phase 1 and 2 base radio/repeater). Transmitter C4FM/FM 2-100 W adjustable (H-DQPSK/LSM 2-60 W). Steps are settings inside that range. Channel spacing 12.5/25 kHz. The sheet is the Spanish-language G-series sheet with English specification tables; it lists no encryption or tones. Confidence medium: no English-language GTR 8000 sheet was found." },
      { id: "kenwood-nxr710-vhf", maker: "Kenwood", model: "NXR-710 (NEXEDGE repeater / base)", variantOf: "kenwood-nxr710", variant: "VHF 136-174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [25, 50], sensitivityDbm: -118.1, sensitivityAnalogDbm: -118.1, modes: ["nxdn", "fm"], encryption: ["scrambler"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://www.kenwood.it/files/catalog/it/Brochure-NXR-710_810.pdf", confidence: "medium", sources: ["https://www.kenwood.it/files/catalog/it/Brochure-NXR-710_810.pdf", "https://kenwoodcommunications.co.uk/files/file/comms/uk/brochures/nx/nxr710_810_webcat1.pdf"], sensitivityBasis: "EIA 12 dB SINAD 0.28 uV = -118.1 dBm (analog, centred across both models); digital 3% BER 0.28 uV at 12.5 kHz = -118.1 dBm (0.22 uV at 6.25 kHz not used); a 1% BER row of 0.32 uV is a different criterion and not used. Typical values.", notes: "Output 25-50 W (VHF) / 25-40 W (UHF) taken from the North American brochure; the European sheet lists 5-50 / 5-40 W. 100% duty only at 25 W. Channels: analog 12.5/20/25 kHz, digital 6.25/12.5 kHz; 20 kHz is not a catalog step. Built-in NXDN scrambler and 16 QT/DQT repeater control. A 450-520 MHz NXR-810 is marked future availability and left out. " },
      { id: "kenwood-nxr810-uhf", maker: "Kenwood", model: "NXR-810 (NEXEDGE repeater / base)", variantOf: "kenwood-nxr810", variant: "UHF 400-470 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [25, 40], sensitivityDbm: -118.1, sensitivityAnalogDbm: -118.1, modes: ["nxdn", "fm"], encryption: ["scrambler"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.kenwood.it/files/catalog/it/Brochure-NXR-710_810.pdf", confidence: "medium", sources: ["https://www.kenwood.it/files/catalog/it/Brochure-NXR-710_810.pdf", "https://kenwoodcommunications.co.uk/files/file/comms/uk/brochures/nx/nxr710_810_webcat1.pdf"], sensitivityBasis: "EIA 12 dB SINAD 0.28 uV = -118.1 dBm (analog, centred across both models); digital 3% BER 0.28 uV at 12.5 kHz = -118.1 dBm (0.22 uV at 6.25 kHz not used); a 1% BER row of 0.32 uV is a different criterion and not used. Typical values.", notes: "Output 25-50 W (VHF) / 25-40 W (UHF) taken from the North American brochure; the European sheet lists 5-50 / 5-40 W. 100% duty only at 25 W. Channels: analog 12.5/20/25 kHz, digital 6.25/12.5 kHz; 20 kHz is not a catalog step. Built-in NXDN scrambler and 16 QT/DQT repeater control. A 450-520 MHz NXR-810 is marked future availability and left out. " },
      { id: "kenwood-tkr750-vhf1", maker: "Kenwood", model: "TKR-750 (VHF FM repeater-base)", variantOf: "kenwood-tkr750", variant: "VHF Type 1 146-174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 146, maxMHz: 174 }], powerW: [25, 50], sensitivityDbm: -116.1, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://www.repeater-builder.com/kenwood/pdfs/tkr-750-850-product-brochure.pdf", confidence: "high", sources: ["https://www.repeater-builder.com/kenwood/pdfs/tkr-750-850-product-brochure.pdf", "https://www.kenwood.com/au/com/lmr/tkr-750_850/spec.html"], sensitivityBasis: "Analog-only repeater: 12 dB SINAD 0.35 uV = -116.1 dBm (one row for both models and both types; 20 dB quieting 0.45 uV not used). Stored as sensitivityDbm because no digital figure exists.", notes: "FM repeater-base, 16 channels, 100% duty at 25 W only. Power is 50/40 W at 50% duty adjustable down to 25 W. 30/15 kHz channel widths (TKR-750) are not catalog steps and left out. QT/DQT multi-decode built in. No encryption listed. Brochure is on a third-party mirror (repeater-builder.com) of Kenwood's product brochure; Kenwood's own spec page (kenwood.com/au) gives the same ranges, power and sensitivity." },
      { id: "kenwood-tkr750-vhf2", maker: "Kenwood", model: "TKR-750 (VHF FM repeater-base)", variantOf: "kenwood-tkr750", variant: "VHF Type 2 136-150 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 150 }], powerW: [25, 50], sensitivityDbm: -116.1, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://www.repeater-builder.com/kenwood/pdfs/tkr-750-850-product-brochure.pdf", confidence: "high", sources: ["https://www.repeater-builder.com/kenwood/pdfs/tkr-750-850-product-brochure.pdf", "https://www.kenwood.com/au/com/lmr/tkr-750_850/spec.html"], sensitivityBasis: "Analog-only repeater: 12 dB SINAD 0.35 uV = -116.1 dBm (one row for both models and both types; 20 dB quieting 0.45 uV not used). Stored as sensitivityDbm because no digital figure exists.", notes: "FM repeater-base, 16 channels, 100% duty at 25 W only. Power is 50/40 W at 50% duty adjustable down to 25 W. 30/15 kHz channel widths (TKR-750) are not catalog steps and left out. QT/DQT multi-decode built in. No encryption listed. Brochure is on a third-party mirror (repeater-builder.com) of Kenwood's product brochure; Kenwood's own spec page (kenwood.com/au) gives the same ranges, power and sensitivity." },
      { id: "kenwood-tkr850-uhf1", maker: "Kenwood", model: "TKR-850 (UHF FM repeater-base)", variantOf: "kenwood-tkr850", variant: "UHF Type 1 450-480 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 450, maxMHz: 480 }], powerW: [25, 40], sensitivityDbm: -116.1, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.repeater-builder.com/kenwood/pdfs/tkr-750-850-product-brochure.pdf", confidence: "high", sources: ["https://www.repeater-builder.com/kenwood/pdfs/tkr-750-850-product-brochure.pdf", "https://www.kenwood.com/au/com/lmr/tkr-750_850/spec.html"], sensitivityBasis: "Analog-only repeater: 12 dB SINAD 0.35 uV = -116.1 dBm (one row for both models and both types; 20 dB quieting 0.45 uV not used). Stored as sensitivityDbm because no digital figure exists.", notes: "FM repeater-base, 16 channels, 100% duty at 25 W only. Power is 50/40 W at 50% duty adjustable down to 25 W. 30/15 kHz channel widths (TKR-750) are not catalog steps and left out. QT/DQT multi-decode built in. No encryption listed. Brochure is on a third-party mirror (repeater-builder.com) of Kenwood's product brochure; Kenwood's own spec page (kenwood.com/au) gives the same ranges, power and sensitivity." },
      { id: "kenwood-tkr850-uhf2", maker: "Kenwood", model: "TKR-850 (UHF FM repeater-base)", variantOf: "kenwood-tkr850", variant: "UHF Type 2 480-512 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 480, maxMHz: 512 }], powerW: [25, 40], sensitivityDbm: -116.1, modes: ["fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.repeater-builder.com/kenwood/pdfs/tkr-750-850-product-brochure.pdf", confidence: "high", sources: ["https://www.repeater-builder.com/kenwood/pdfs/tkr-750-850-product-brochure.pdf", "https://www.kenwood.com/au/com/lmr/tkr-750_850/spec.html"], sensitivityBasis: "Analog-only repeater: 12 dB SINAD 0.35 uV = -116.1 dBm (one row for both models and both types; 20 dB quieting 0.45 uV not used). Stored as sensitivityDbm because no digital figure exists.", notes: "FM repeater-base, 16 channels, 100% duty at 25 W only. Power is 50/40 W at 50% duty adjustable down to 25 W. 30/15 kHz channel widths (TKR-750) are not catalog steps and left out. QT/DQT multi-decode built in. No encryption listed. Brochure is on a third-party mirror (repeater-builder.com) of Kenwood's product brochure; Kenwood's own spec page (kenwood.com/au) gives the same ranges, power and sensitivity." },
      { id: "hytera-rd625-vhf", maker: "Hytera", model: "RD625 (DMR repeater, discontinued)", variantOf: "hytera-rd625", variant: "VHF 136-174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [1, 10, 25], sensitivityDbm: -117.5, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://www.hytera.com/eu/products/dmr-system/rd625", confidence: "medium", sources: ["https://www.hytera.com/eu/products/dmr-system/rd625", "https://hytera-europe.com/media/RD625_EN_019E_131117.pdf", "https://integra-pro.dev.nologostudio.ru/storage/app/uploads/public/67d/c23/879/67dc238794d2f351973325.pdf"], sensitivityBasis: "Receiver: analog 12 dB SINAD 0.3 uV (0.22 uV typical, 0.4 uV at 20 dB SINAD) = -117.5 dBm; digital 0.3 uV at 5% BER = -117.5 dBm.", notes: "Technical Data flyer (Hytera Mobilfunk, Ref 90RD625_Fly_ENG_v04) read from a mirror copy because hytera-europe.com refused automated download; frequency ranges match Hytera's product page. TX power 1-25 W adjustable; steps are settings inside it. Channel spacing 12.5/20/25 kHz (20 kHz is not a catalog step). Product discontinued 2024-03-31 (successor HR655). Tones and encryption not stated." },
      { id: "hytera-rd625-uhf", maker: "Hytera", model: "RD625 (DMR repeater, discontinued)", variantOf: "hytera-rd625", variant: "UHF 400-470 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [1, 10, 25], sensitivityDbm: -117.5, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: false, dcs: false }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.hytera.com/eu/products/dmr-system/rd625", confidence: "medium", sources: ["https://www.hytera.com/eu/products/dmr-system/rd625", "https://hytera-europe.com/media/RD625_EN_019E_131117.pdf", "https://integra-pro.dev.nologostudio.ru/storage/app/uploads/public/67d/c23/879/67dc238794d2f351973325.pdf"], sensitivityBasis: "Receiver: analog 12 dB SINAD 0.3 uV (0.22 uV typical, 0.4 uV at 20 dB SINAD) = -117.5 dBm; digital 0.3 uV at 5% BER = -117.5 dBm.", notes: "Technical Data flyer (Hytera Mobilfunk, Ref 90RD625_Fly_ENG_v04) read from a mirror copy because hytera-europe.com refused automated download; frequency ranges match Hytera's product page. TX power 1-25 W adjustable; steps are settings inside it. Channel spacing 12.5/20/25 kHz (20 kHz is not a catalog step). Product discontinued 2024-03-31 (successor HR655). Tones and encryption not stated." },
      { id: "hytera-rd985-vhf", maker: "Hytera", model: "RD985 (DMR repeater)", variantOf: "hytera-rd985", variant: "VHF 136-174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [5, 10, 25, 50], sensitivityDbm: -117.5, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://www.hytera.com/eu/products/dmr-system/rd985", confidence: "medium", sources: ["https://www.hytera.com/eu/products/dmr-system/rd985", "https://hytera-europe.com/media/RD985_EN_003E_260620.pdf", "https://cdn.shopify.com/s/files/1/1148/2692/files/RD985.pdf"], sensitivityBasis: "Receiver: analog 0.3 uV (12 dB SINAD) (0.22 uV typical) = -117.5 dBm; digital 0.3 uV at BER 5% = -117.5 dBm. One row for all bands.", notes: "Frequency ranges and 5-50 W read from Hytera's RD985 product page; sensitivity and spacing from the RD98X datasheet (hytera-europe.com refused automated download, so a mirror copy of the same datasheet was read). Steps are settings inside 5-50 W. Spacing 12.5/20/25 kHz (20 kHz is not a catalog step). Analog CTCSS/CDCSS decode on 16 channels; a 128-bit digital encryption option is mentioned on a mirror copy but is not on the page, so encryption is left as none. 100 W RD985S is a separate model, not included." },
      { id: "hytera-rd985-uhf350", maker: "Hytera", model: "RD985 (DMR repeater)", variantOf: "hytera-rd985", variant: "UHF3 350-400 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 350, maxMHz: 400 }], powerW: [5, 10, 25, 50], sensitivityDbm: -117.5, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.hytera.com/eu/products/dmr-system/rd985", confidence: "medium", sources: ["https://www.hytera.com/eu/products/dmr-system/rd985", "https://hytera-europe.com/media/RD985_EN_003E_260620.pdf", "https://cdn.shopify.com/s/files/1/1148/2692/files/RD985.pdf"], sensitivityBasis: "Receiver: analog 0.3 uV (12 dB SINAD) (0.22 uV typical) = -117.5 dBm; digital 0.3 uV at BER 5% = -117.5 dBm. One row for all bands.", notes: "Frequency ranges and 5-50 W read from Hytera's RD985 product page; sensitivity and spacing from the RD98X datasheet (hytera-europe.com refused automated download, so a mirror copy of the same datasheet was read). Steps are settings inside 5-50 W. Spacing 12.5/20/25 kHz (20 kHz is not a catalog step). Analog CTCSS/CDCSS decode on 16 channels; a 128-bit digital encryption option is mentioned on a mirror copy but is not on the page, so encryption is left as none. 100 W RD985S is a separate model, not included." },
      { id: "hytera-rd985-uhf1", maker: "Hytera", model: "RD985 (DMR repeater)", variantOf: "hytera-rd985", variant: "UHF1 400-470 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [5, 10, 25, 50], sensitivityDbm: -117.5, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.hytera.com/eu/products/dmr-system/rd985", confidence: "medium", sources: ["https://www.hytera.com/eu/products/dmr-system/rd985", "https://hytera-europe.com/media/RD985_EN_003E_260620.pdf", "https://cdn.shopify.com/s/files/1/1148/2692/files/RD985.pdf"], sensitivityBasis: "Receiver: analog 0.3 uV (12 dB SINAD) (0.22 uV typical) = -117.5 dBm; digital 0.3 uV at BER 5% = -117.5 dBm. One row for all bands.", notes: "Frequency ranges and 5-50 W read from Hytera's RD985 product page; sensitivity and spacing from the RD98X datasheet (hytera-europe.com refused automated download, so a mirror copy of the same datasheet was read). Steps are settings inside 5-50 W. Spacing 12.5/20/25 kHz (20 kHz is not a catalog step). Analog CTCSS/CDCSS decode on 16 channels; a 128-bit digital encryption option is mentioned on a mirror copy but is not on the page, so encryption is left as none. 100 W RD985S is a separate model, not included." },
      { id: "hytera-rd985-uhf2", maker: "Hytera", model: "RD985 (DMR repeater)", variantOf: "hytera-rd985", variant: "UHF2 450-520 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 450, maxMHz: 520 }], powerW: [5, 10, 25, 50], sensitivityDbm: -117.5, sensitivityAnalogDbm: -117.5, modes: ["dmr", "fm"], encryption: ["none"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.hytera.com/eu/products/dmr-system/rd985", confidence: "medium", sources: ["https://www.hytera.com/eu/products/dmr-system/rd985", "https://hytera-europe.com/media/RD985_EN_003E_260620.pdf", "https://cdn.shopify.com/s/files/1/1148/2692/files/RD985.pdf"], sensitivityBasis: "Receiver: analog 0.3 uV (12 dB SINAD) (0.22 uV typical) = -117.5 dBm; digital 0.3 uV at BER 5% = -117.5 dBm. One row for all bands.", notes: "Frequency ranges and 5-50 W read from Hytera's RD985 product page; sensitivity and spacing from the RD98X datasheet (hytera-europe.com refused automated download, so a mirror copy of the same datasheet was read). Steps are settings inside 5-50 W. Spacing 12.5/20/25 kHz (20 kHz is not a catalog step). Analog CTCSS/CDCSS decode on 16 channels; a 128-bit digital encryption option is mentioned on a mirror copy but is not on the page, so encryption is left as none. 100 W RD985S is a separate model, not included. Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess." },
      { id: "icom-fr5000-vhf", maker: "Icom", model: "IC-FR5000 (IDAS repeater)", variantOf: "icom-fr5000", variant: "VHF 136-174 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 136, maxMHz: 174 }], powerW: [5, 10, 25, 50], sensitivityDbm: -119, sensitivityAnalogDbm: -117.5, modes: ["nxdn", "fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-vhf"], defaultAntenna: "repeater-collinear-vhf", verified: true, source: "https://www.repeater-builder.com/icom/pdfs/fr5000-fr6000-product-brochure-04-25-18.pdf", confidence: "medium", sources: ["https://www.repeater-builder.com/icom/pdfs/fr5000-fr6000-product-brochure-04-25-18.pdf", "https://icomamerica.com/lineup/products/IC-FR5000_NXDN"], sensitivityBasis: "Typical values: 12 dB SINAD 0.30 uV = -117.5 dBm; 5% BER 0.25 uV = -119.0 dBm. No guaranteed figure published.", notes: "Icom brochure (third-party mirror at repeater-builder.com) lists typical values only. Output 50 W adjustable to 5 W; 100% duty only at 25 W (50 W / 100% duty with optional UR-PA power amplifier is not included). IDAS (NXDN) digital plus analog FM; channel spacing 6.25/12.5/25 kHz (7.5/15/30 kHz widths are not catalog steps). Built-in inversion voice scrambler; 25 kHz not available on US FCC Part 90 versions. ", antennaConnector: "N" },
      { id: "icom-fr6000-uhf1", maker: "Icom", model: "IC-FR6000 (IDAS repeater)", variantOf: "icom-fr6000", variant: "UHF 400-470 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 400, maxMHz: 470 }], powerW: [5, 10, 25, 50], sensitivityDbm: -119, sensitivityAnalogDbm: -119, modes: ["nxdn", "fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.repeater-builder.com/icom/pdfs/fr5000-fr6000-product-brochure-04-25-18.pdf", confidence: "medium", sources: ["https://www.repeater-builder.com/icom/pdfs/fr5000-fr6000-product-brochure-04-25-18.pdf", "https://icomamerica.com/lineup/products/IC-FR5000_NXDN"], sensitivityBasis: "Typical values: 12 dB SINAD 0.25 uV = -119.0 dBm; 5% BER 0.25 uV = -119.0 dBm. No guaranteed figure published.", notes: "Icom brochure (third-party mirror at repeater-builder.com) lists typical values only. Output 50 W adjustable to 5 W; 100% duty only at 25 W (50 W / 100% duty with optional UR-PA power amplifier is not included). IDAS (NXDN) digital plus analog FM; channel spacing 6.25/12.5/25 kHz (7.5/15/30 kHz widths are not catalog steps). Built-in inversion voice scrambler; 25 kHz not available on US FCC Part 90 versions. Sheet lists four hardware coverage versions for the FR6000; each is its own record.", antennaConnector: "N" },
      { id: "icom-fr6000-uhf450-512", maker: "Icom", model: "IC-FR6000 (IDAS repeater)", variantOf: "icom-fr6000", variant: "UHF 450-512 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 450, maxMHz: 512 }], powerW: [5, 10, 25, 50], sensitivityDbm: -119, sensitivityAnalogDbm: -119, modes: ["nxdn", "fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.repeater-builder.com/icom/pdfs/fr5000-fr6000-product-brochure-04-25-18.pdf", confidence: "medium", sources: ["https://www.repeater-builder.com/icom/pdfs/fr5000-fr6000-product-brochure-04-25-18.pdf", "https://icomamerica.com/lineup/products/IC-FR5000_NXDN"], sensitivityBasis: "Typical values: 12 dB SINAD 0.25 uV = -119.0 dBm; 5% BER 0.25 uV = -119.0 dBm. No guaranteed figure published.", notes: "Icom brochure (third-party mirror at repeater-builder.com) lists typical values only. Output 50 W adjustable to 5 W; 100% duty only at 25 W (50 W / 100% duty with optional UR-PA power amplifier is not included). IDAS (NXDN) digital plus analog FM; channel spacing 6.25/12.5/25 kHz (7.5/15/30 kHz widths are not catalog steps). Built-in inversion voice scrambler; 25 kHz not available on US FCC Part 90 versions. Sheet lists four hardware coverage versions for the FR6000; each is its own record.", antennaConnector: "N" },
      { id: "icom-fr6000-uhf450-520", maker: "Icom", model: "IC-FR6000 (IDAS repeater)", variantOf: "icom-fr6000", variant: "UHF 450-520 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 450, maxMHz: 520 }], powerW: [5, 10, 25, 50], sensitivityDbm: -119, sensitivityAnalogDbm: -119, modes: ["nxdn", "fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.repeater-builder.com/icom/pdfs/fr5000-fr6000-product-brochure-04-25-18.pdf", confidence: "medium", sources: ["https://www.repeater-builder.com/icom/pdfs/fr5000-fr6000-product-brochure-04-25-18.pdf", "https://icomamerica.com/lineup/products/IC-FR5000_NXDN"], sensitivityBasis: "Typical values: 12 dB SINAD 0.25 uV = -119.0 dBm; 5% BER 0.25 uV = -119.0 dBm. No guaranteed figure published.", notes: "Icom brochure (third-party mirror at repeater-builder.com) lists typical values only. Output 50 W adjustable to 5 W; 100% duty only at 25 W (50 W / 100% duty with optional UR-PA power amplifier is not included). IDAS (NXDN) digital plus analog FM; channel spacing 6.25/12.5/25 kHz (7.5/15/30 kHz widths are not catalog steps). Built-in inversion voice scrambler; 25 kHz not available on US FCC Part 90 versions. Sheet lists four hardware coverage versions for the FR6000; each is its own record. Top slice above 512 MHz: no mobile or base antenna with a maker datasheet covers it (the listed UHF antennas are rated to 512 MHz or are estimates), so the link there is a planning guess.", antennaConnector: "N" },
      { id: "icom-fr6000-uhf350", maker: "Icom", model: "IC-FR6000 (IDAS repeater)", variantOf: "icom-fr6000", variant: "UHF 350-400 MHz", class: "repeater", form: "repeater", bands: [{ minMHz: 350, maxMHz: 400 }], powerW: [5, 10, 25, 50], sensitivityDbm: -119, sensitivityAnalogDbm: -119, modes: ["nxdn", "fm"], encryption: ["voice-inversion-scrambler"], channelKHz: [6.25, 12.5, 25], tones: { ctcss: true, dcs: true }, hopping: false, relayCapable: true, antennas: ["repeater-collinear-uhf"], defaultAntenna: "repeater-collinear-uhf", verified: true, source: "https://www.repeater-builder.com/icom/pdfs/fr5000-fr6000-product-brochure-04-25-18.pdf", confidence: "medium", sources: ["https://www.repeater-builder.com/icom/pdfs/fr5000-fr6000-product-brochure-04-25-18.pdf", "https://icomamerica.com/lineup/products/IC-FR5000_NXDN"], sensitivityBasis: "Typical values: 12 dB SINAD 0.25 uV = -119.0 dBm; 5% BER 0.25 uV = -119.0 dBm. No guaranteed figure published.", notes: "Icom brochure (third-party mirror at repeater-builder.com) lists typical values only. Output 50 W adjustable to 5 W; 100% duty only at 25 W (50 W / 100% duty with optional UR-PA power amplifier is not included). IDAS (NXDN) digital plus analog FM; channel spacing 6.25/12.5/25 kHz (7.5/15/30 kHz widths are not catalog steps). Built-in inversion voice scrambler; 25 kHz not available on US FCC Part 90 versions. Sheet lists four hardware coverage versions for the FR6000; each is its own record. The 350-400 MHz version is non-FCC (marked on the sheet).", antennaConnector: "N" },
      { id: "l3harris-an-prc-152a-vhf", maker: "L3Harris", model: "Falcon III AN/PRC-152A (also AN/PRC-152)", variantOf: "l3harris-an-prc-152a", variant: "30-152 MHz", class: "tactical", form: "handheld", bands: [{ minMHz: 30, maxMHz: 152 }], powerW: [0.25, 5], sensitivityDbm: -116, sensitivityAnalogDbm: -116, modes: ["fm", "harris-anw2c"], encryption: ["voice-encryption-unspecified"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: true, relayCapable: false, antennas: ["whip-tactical-wide", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-tactical-wide", verified: true, source: "https://www.l3harris.com/sites/default/files/2020-07/cs_tc_datasheet_falcon-iii-an-prc-152a-wideband-networking-handheld-radio.pdf", sources: ["https://www.l3harris.com/sites/default/files/2020-07/cs_tc_datasheet_falcon-iii-an-prc-152a-wideband-networking-handheld-radio.pdf", "https://tcpremier.l3harris.com/pdf/datasheets/AN-PRC-152.pdf"], confidence: "high", sensitivityBasis: "LOS FM 30-152 MHz: -116 dBm @ 12 dB SINAD (DS475L, Receiver/Sensitivity)", notes: "Band edge 152 MHz is where the maker's FM sensitivity figure ends. SATCOM (RX 243-270, TX 291-318 MHz), HF-and-below (under 30 MHz) not applicable. The legacy AN/PRC-152 sheet (DS-321M) gives -119 dBm typical; the less sensitive 152A guaranteed-style figure -116 is used for both. Power steps not published, only 250 mW to 5 W range. Encryption is Sierra II Type-1 (NSA, not an AES profile in the catalog vocabulary). Modes also include SINCGARS, HAVEQUICK I/II, AM, P25 (optional). Tones: datasheet says selectable tone/CDCSS/CTCSS squelch, counts not stated. Channel spacing from datasheet: 8.33/12.5/25 kHz AM, 12.5/25 kHz FM (8.33 not in schema).", antennaConnector: "TNC-F" },
      { id: "l3harris-an-prc-152a-uhf", maker: "L3Harris", model: "Falcon III AN/PRC-152A (also AN/PRC-152)", variantOf: "l3harris-an-prc-152a", variant: "152-512 MHz (less SATCOM sub-bands)", class: "tactical", form: "handheld", bands: [{ minMHz: 152, maxMHz: 243 }, { minMHz: 270, maxMHz: 291 }, { minMHz: 318, maxMHz: 512 }], powerW: [0.25, 5], sensitivityDbm: -101.5, modes: ["fm", "harris-anw2c"], encryption: ["voice-encryption-unspecified"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: true, relayCapable: false, antennas: ["whip-tactical-wide", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high"], defaultAntenna: "whip-tactical-wide", verified: true, source: "https://www.l3harris.com/sites/default/files/2020-07/cs_tc_datasheet_falcon-iii-an-prc-152a-wideband-networking-handheld-radio.pdf", sources: ["https://www.l3harris.com/sites/default/files/2020-07/cs_tc_datasheet_falcon-iii-an-prc-152a-wideband-networking-handheld-radio.pdf", "https://tcpremier.l3harris.com/pdf/datasheets/AN-PRC-152.pdf"], confidence: "medium", sensitivityBasis: "LOS AM 90-512 MHz: -103.5 dBm @ 10 dB SINAD, 30% modulation (DS475L). No FM figure is published above 152 MHz. Maker figure -103.5 dBm is at 10 dB SINAD, worsened by 2 dB to 12 dB SINAD basis: -101.5 dBm.", notes: "FM sensitivity above 152 MHz is not published, so the AM figure at 10 dB SINAD (less sensitive than FM at 12 dB SINAD would normally be) is used as a conservative value; sensitivityAnalogDbm omitted because it is not a 12 dB SINAD figure. Excluded: legacy SATCOM sub-bands 243-270 (RX) and 291-318 MHz (TX). 225-450 MHz wideband ANW2C/SRW and HAVEQUICK not modelled. 512-520 and 762-870 MHz high band (VULOS/P25) left out: no sensitivity published, would also need an antenna above 512 MHz. Encryption is Sierra II Type-1 (NSA, not an AES profile in the catalog vocabulary). Modes also include SINCGARS, HAVEQUICK I/II, AM, P25 (optional). Tones: datasheet says selectable tone/CDCSS/CTCSS squelch, counts not stated. Channel spacing from datasheet: 8.33/12.5/25 kHz AM, 12.5/25 kHz FM (8.33 not in schema).", antennaConnector: "TNC-F" },
      { id: "l3harris-an-prc-117g-vhf", maker: "L3Harris", model: "Falcon III AN/PRC-117G(V)1(C)", variantOf: "l3harris-an-prc-117g", variant: "30-152 MHz", class: "tactical", form: "manpack", bands: [{ minMHz: 30, maxMHz: 152 }], powerW: [10], sensitivityDbm: -116, modes: ["fm", "harris-anw2c"], encryption: ["voice-encryption-unspecified"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: true, relayCapable: false, antennas: ["whip-manpack-wide", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-manpack-wide", verified: false, source: "https://www.zsis.hr/UserDocsImages/Sigurnost/pdfs/AN_PRC-117G.pdf", sources: ["https://www.zsis.hr/UserDocsImages/Sigurnost/pdfs/AN_PRC-117G.pdf", "https://www.l3harris.com/sites/default/files/2026-08/l3harris-an-prc-117g-multiband-networking-manpack-radio-datasheet-csd-dod.pdf"], confidence: "medium", sensitivityBasis: "LOS FM 30-152 MHz: -118 dBm, sensitivity table headed 'for 10 dB SINAD' (DS357R) Maker figure -118 dBm is at 10 dB SINAD, worsened by 2 dB to 12 dB SINAD basis: -116 dBm.", notes: "Datasheet states sensitivity at 10 dB SINAD, not 12 dB (12 dB figure is slightly worse; not published), so the figure is worsened by 2 dB to the 12 dB SINAD basis. Narrowband transmit power given as 10 W only. Excluded: SATCOM and MUOS (243-270 RX, 292-318 TX, MUOS 300-320 and 360-380 MHz). Wideband UHF/L-band 225-2000 MHz waveforms (SRW, ANW2C) not modelled. Values read from the L3Harris datasheet DS357R (10/2019) PDF as mirrored by zsis.hr; the current 2026 maker URL returned an HTML page to curl, so it could not be cross-checked (verified=false). Encryption is Sierra II Type-1. Selectable tone/CDCSS/CTCSS squelch, counts not stated. Hopping via SINCGARS/HAVEQUICK.", antennaConnector: "TNC" },
      { id: "l3harris-an-prc-117g-uhf", maker: "L3Harris", model: "Falcon III AN/PRC-117G(V)1(C)", variantOf: "l3harris-an-prc-117g", variant: "152-512 MHz (less SATCOM and MUOS sub-bands)", class: "tactical", form: "manpack", bands: [{ minMHz: 152, maxMHz: 243 }, { minMHz: 270, maxMHz: 292 }, { minMHz: 320, maxMHz: 360 }, { minMHz: 380, maxMHz: 512 }], powerW: [10], sensitivityDbm: -108, modes: ["fm", "harris-anw2c"], encryption: ["voice-encryption-unspecified"], channelKHz: [12.5, 25], tones: { ctcss: true, dcs: true }, hopping: true, relayCapable: false, antennas: ["whip-manpack-wide", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high"], defaultAntenna: "whip-manpack-wide", verified: false, source: "https://www.zsis.hr/UserDocsImages/Sigurnost/pdfs/AN_PRC-117G.pdf", sources: ["https://www.zsis.hr/UserDocsImages/Sigurnost/pdfs/AN_PRC-117G.pdf", "https://www.l3harris.com/sites/default/files/2026-08/l3harris-an-prc-117g-multiband-networking-manpack-radio-datasheet-csd-dod.pdf"], confidence: "medium", sensitivityBasis: "LOS AM 90-512 MHz: -110 dBm with 70% modulation, 10 dB SINAD table (DS357R). No FM figure above 152 MHz. Maker figure -110 dBm is at 10 dB SINAD, worsened by 2 dB to 12 dB SINAD basis: -108 dBm.", notes: "FM sensitivity above 152 MHz is not published, so the AM figure at 10 dB SINAD is used; sensitivityAnalogDbm omitted (not 12 dB SINAD). Excluded sub-bands: 243-270, 292-318, 300-320 (merged 292-320) and 360-380 MHz (SATCOM and MUOS). The 225-2000 MHz wideband/L-band mode (20 W peak, 5 W average) has no published sensitivity and needs an antenna above 512 MHz, so it is left out. Values read from the L3Harris datasheet DS357R (10/2019) PDF as mirrored by zsis.hr; the current 2026 maker URL returned an HTML page to curl, so it could not be cross-checked (verified=false). Encryption is Sierra II Type-1. Selectable tone/CDCSS/CTCSS squelch, counts not stated. Hopping via SINCGARS/HAVEQUICK.", antennaConnector: "TNC" },
      { id: "thales-an-prc-148-mbitr-vhf", maker: "Thales", model: "AN/PRC-148 MBITR", variantOf: "thales-an-prc-148-mbitr", variant: "30-152 MHz", class: "tactical", form: "handheld", bands: [{ minMHz: 30, maxMHz: 152 }], powerW: [0.1, 0.5, 1, 3, 5], sensitivityDbm: -116, sensitivityAnalogDbm: -116, modes: ["fm"], encryption: ["voice-encryption-unspecified"], channelKHz: [25], tones: { ctcss: true, dcs: true }, hopping: true, relayCapable: false, antennas: ["whip-tactical-wide", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high", "comet-gp3-2m", "comet-gp6-2m", "comet-gp9m-2m"], defaultAntenna: "whip-tactical-wide", verified: true, source: "https://web.archive.org/web/20061115192009/https://secure.thalescomminc.com/datasheets/MBITR0606.pdf", sources: ["https://web.archive.org/web/20061115192009/https://secure.thalescomminc.com/datasheets/MBITR0606.pdf"], confidence: "medium", sensitivityBasis: "FM: -116 dBm 12 dB SINAD (Thales MBITR datasheet, Receive Sensitivity)", notes: "The sheet gives the FM figure for the whole 30-512 MHz range without a band limit. Because comparable L3Harris radios publish FM sensitivity only up to 152 MHz, the FM figure is applied only to 30-152 here. Source is a 2006 archived copy of the Thales sheet MBITR0606.pdf (older release). Channel width not stated (5 and 6.25 kHz are tuning step sizes), 25 kHz taken as. SATCOM not listed on this sheet. Powers: AM only 1 and 5 W, FM list used. Modes also AM, HAVEQUICK I/II, SINCGARS (ESIP), ANDVT. Encryption US Type-1. CTCSS/DCS not stated on the sheet. Extended-power AM/FM 20 W amplifier system not modelled." },
      { id: "thales-an-prc-148-mbitr-uhf", maker: "Thales", model: "AN/PRC-148 MBITR", variantOf: "thales-an-prc-148-mbitr", variant: "152-512 MHz", class: "tactical", form: "handheld", bands: [{ minMHz: 152, maxMHz: 512 }], powerW: [0.1, 0.5, 1, 3, 5], sensitivityDbm: -101.5, modes: ["fm"], encryption: ["voice-encryption-unspecified"], channelKHz: [25], tones: { ctcss: true, dcs: true }, hopping: true, relayCapable: false, antennas: ["whip-tactical-wide", "wire-ground-plane-vhf-high", "wire-hanging-vhf-high"], defaultAntenna: "whip-tactical-wide", verified: true, source: "https://web.archive.org/web/20061115192009/https://secure.thalescomminc.com/datasheets/MBITR0606.pdf", sources: ["https://web.archive.org/web/20061115192009/https://secure.thalescomminc.com/datasheets/MBITR0606.pdf"], confidence: "medium", sensitivityBasis: "AM: < 1.5 uV @ 10 dB SINAD = -103.5 dBm (20*log10(1.5)-107) Maker figure -103.5 dBm is at 10 dB SINAD, worsened by 2 dB to 12 dB SINAD basis: -101.5 dBm.", notes: "Conservative: the AM 10 dB SINAD figure is used for 152-512 MHz although the sheet states FM -116 dBm for the whole range. sensitivityAnalogDbm omitted (AM 10 dB SINAD). 'Less than' (<1.5 uV) is a bound, so real sensitivity is the same or better. Source is a 2006 archived copy of the Thales sheet MBITR0606.pdf (older release). Channel width not stated (5 and 6.25 kHz are tuning step sizes), 25 kHz taken as. SATCOM not listed on this sheet. Powers: AM only 1 and 5 W, FM list used. Modes also AM, HAVEQUICK I/II, SINCGARS (ESIP), ANDVT. Encryption US Type-1. CTCSS/DCS not stated on the sheet. Extended-power AM/FM 20 W amplifier system not modelled." }
    ];
  }
});

// .claude/worktrees/tower-ridge/app/src/catalog/antennas.json
var antennas_default;
var init_antennas = __esm({
  ".claude/worktrees/tower-ridge/app/src/catalog/antennas.json"() {
    antennas_default = [
      { id: "whip-vhf-low", name: "Stock whip (30\u2013108 MHz)", gainDbi: -6, cableLossDb: 0, note: "existing M1 estimate" },
      { id: "tape-vhf-low", name: "Tape antenna (30\u2013108 MHz)", gainDbi: -3, cableLossDb: 0, note: "existing M1 estimate" },
      { id: "stubby-dual", name: "Stock stubby (VHF/UHF)", gainDbi: -4, cableLossDb: 0, note: "existing M1 estimate" },
      { id: "long-whip-dual", name: "Long whip, e.g. NA-771 (VHF/UHF)", gainDbi: 0, cableLossDb: 0, note: "existing M1 estimate" },
      { id: "whip-vhf-high", name: "Stock whip (136\u2013174 MHz)", gainDbi: -2, cableLossDb: 0, note: "existing M1 estimate" },
      { id: "whip-uhf-high", name: "Stock whip (400\u2013520 MHz)", gainDbi: -1, cableLossDb: 0, note: "Estimate: handheld stock UHF whip/helical, -6..0 dBi range" },
      { id: "whip-uhf-low", name: "Stock whip (300\u2013400 MHz)", gainDbi: -1, cableLossDb: 0, note: "Estimate: handheld stock whip for the 300\u2013400 MHz splits, same as the UHF whip" },
      { id: "stubby-700-800", name: "Stock stubby, ESTIMATE (763\u2013870 MHz)", gainDbi: -4, cableLossDb: 0, verified: false, note: "Estimate: handheld 700/800 MHz stock stubby; no Motorola gain figure published, same cautious -4 dBi as the dual-band stubby (range -6..0 dBi)" },
      { id: "whip-tactical-wide", name: "Handheld tactical whip (30\u2013512 MHz)", gainDbi: -5, cableLossDb: 0, note: "Estimate: broadband handheld whip, -6..0 dBi range" },
      { id: "whip-manpack-vhf-low", name: "Manpack whip, e.g. 3 m (30\u2013108 MHz)", gainDbi: -2, cableLossDb: 0, note: "Estimate: electrically short manpack whip (AT-892 class); no datasheet gain" },
      { id: "whip-manpack-wide", name: "Manpack broadband whip (30\u2013512+ MHz)", gainDbi: -2, cableLossDb: 0, note: "Estimate: broadband manpack whip; no datasheet gain" },
      { id: "whip-vehicle-vhf-low", name: "ESTIMATE Vehicle whip (30\u2013108 MHz)", gainDbi: -4, cableLossDb: 0.5, note: "Estimate: vehicle whip -4 dBi; 0.5 dB coax loss" },
      { id: "whip-vehicle-vhf", name: "Vehicle/mobile whip (136\u2013174 MHz)", gainDbi: 3, cableLossDb: 0.5, note: "Estimate: vehicle whip 0-3 dBi; 0.5 dB coax loss" },
      { id: "whip-vehicle-wide", name: "ESTIMATE Vehicle broadband whip (30\u2013512 MHz)", gainDbi: -4, cableLossDb: 0.5, note: "Estimate: vehicle whip -4 dBi; 0.5 dB coax loss" },
      { id: "repeater-collinear-vhf", name: "Base collinear (VHF)", gainDbi: 6, cableLossDb: 1, note: "Estimate: repeater/base collinear 6 dBi; 1 dB feedline loss" },
      { id: "repeater-collinear-uhf", name: "Base collinear (UHF)", gainDbi: 6, cableLossDb: 1, note: "Estimate: repeater/base collinear 6 dBi; 1 dB feedline loss" },
      { id: "mast-com201b", name: "COM-201B mast, 20 m coax", gainDbi: 0, cableLossDb: 3, verified: false, bands: [{ minMHz: 30, maxMHz: 88 }], note: "Maker's typical gain 0 dBi (TSE COM201B sheet); 20 m RG-58 at its worst loss in the band, rounded up" },
      { id: "wire-ground-plane", name: "Ground plane wire, 20 m coax, ESTIMATE (30\u2013108 MHz)", gainDbi: 0, cableLossDb: 3, verified: false, bands: [{ minMHz: 30, maxMHz: 108 }], note: "Estimate: wire ground plane cut for the net frequency; below the textbook quarter-wave figure; 20 m RG-58 at its worst loss in the band, rounded up" },
      { id: "wire-hanging", name: "Hanging wire, 20 m coax, ESTIMATE (30\u2013108 MHz)", gainDbi: -3, cableLossDb: 3, verified: false, bands: [{ minMHz: 30, maxMHz: 108 }], note: "Estimate: quarter-wave wire with no ground plane, set low on purpose; 20 m RG-58 at its worst loss in the band, rounded up" },
      { id: "wire-ground-plane-vhf-high", name: "Ground plane wire, 20 m coax, ESTIMATE (136\u2013174 MHz)", gainDbi: 0, cableLossDb: 4, verified: false, bands: [{ minMHz: 136, maxMHz: 174 }], note: "Estimate: wire ground plane cut for the net frequency, same cautious figure as the 30\u2013108 MHz wire; 20 m RG-58 at its worst loss in the band, rounded up" },
      { id: "wire-hanging-vhf-high", name: "Hanging wire, 20 m coax, ESTIMATE (136\u2013174 MHz)", gainDbi: -3, cableLossDb: 4, verified: false, bands: [{ minMHz: 136, maxMHz: 174 }], note: "Estimate: quarter-wave wire with no ground plane, set low on purpose; 20 m RG-58 at its worst loss in the band, rounded up" },
      { id: "whip-vehicle-700-800", name: "Vehicle whip, ESTIMATE (764\u2013870 MHz)", gainDbi: 0, cableLossDb: 1.5, verified: false, note: "Estimate: vehicle 700/800 MHz whip 0 dBi (cautious, short of typical 0-3 dBi unity-gain whips); 1.5 dB coax loss at 800 MHz; no Motorola figure published" },
      { id: "sg7900a-2m", name: "Diamond SG7900A mobile whip (144\u2013148 MHz)", gainDbi: 5, cableLossDb: 0.5, verified: false, bands: [{ minMHz: 144, maxMHz: 148 }], mount: "vehicle", connector: "PL-259", sourceUrl: "https://www.diamondantenna.net/static/pdfdocs/diamond-antenna-product-catalog.pdf", note: "Diamond catalog table, Gain/dBi column, 2 m. Row alignment read from PDF text, so held as estimated. 0.5 dB coax loss is the catalog's vehicle-whip convention, not a Diamond figure." },
      { id: "sg7900a-70cm", name: "Diamond SG7900A mobile whip (430\u2013450 MHz)", gainDbi: 7.6, cableLossDb: 0.5, verified: false, bands: [{ minMHz: 430, maxMHz: 450 }], mount: "vehicle", connector: "PL-259", sourceUrl: "https://www.diamondantenna.net/static/pdfdocs/diamond-antenna-product-catalog.pdf", note: "Diamond catalog table, Gain/dBi column, 70 cm. Row alignment read from PDF text, so held as estimated." },
      { id: "sg7500a-2m", name: "Diamond SG7500A mobile whip (144\u2013148 MHz)", gainDbi: 3.5, cableLossDb: 0.5, verified: false, bands: [{ minMHz: 144, maxMHz: 148 }], mount: "vehicle", connector: "PL-259", sourceUrl: "https://www.diamondantenna.net/static/pdfdocs/diamond-antenna-product-catalog.pdf", note: "Diamond catalog table, Gain/dBi column, 2 m. Row alignment read from PDF text, so held as estimated." },
      { id: "sg7500a-70cm", name: "Diamond SG7500A mobile whip (430\u2013450 MHz)", gainDbi: 6, cableLossDb: 0.5, verified: false, bands: [{ minMHz: 430, maxMHz: 450 }], mount: "vehicle", connector: "PL-259", sourceUrl: "https://www.diamondantenna.net/static/pdfdocs/diamond-antenna-product-catalog.pdf", note: "Diamond catalog table, Gain/dBi column, 70 cm. Row alignment read from PDF text, so held as estimated." },
      { id: "comet-sbb5-2m", name: "Comet SBB-5 mobile whip (144\u2013148 MHz)", gainDbi: 3, cableLossDb: 0.5, bands: [{ minMHz: 144, maxMHz: 148 }], mount: "vehicle", connector: "PL-259", sourceUrl: "https://www.cometantenna.com/product/comet-sbb-5-2m-70cm-mobile-antenna-black/", note: "Comet product page: 2 m 3.0 dBi, 1/2 wave; 0.97 m; 120 W. 0.5 dB coax loss is the catalog's vehicle-whip convention." },
      { id: "comet-sbb5-70cm", name: "Comet SBB-5 mobile whip (430\u2013450 MHz)", gainDbi: 5.5, cableLossDb: 0.5, bands: [{ minMHz: 430, maxMHz: 450 }], mount: "vehicle", connector: "PL-259", sourceUrl: "https://www.cometantenna.com/product/comet-sbb-5-2m-70cm-mobile-antenna-black/", note: "Comet product page: 70 cm 5.5 dBi, 2 x 5/8 wave; 0.97 m; 120 W." },
      { id: "rf3187-low", name: "L3Harris RF-3187-AT32X vehicular whip (30\u201388 MHz)", gainDbi: -8, cableLossDb: 0.5, bands: [{ minMHz: 30, maxMHz: 88 }], mount: "vehicle", connector: "BNC", sourceUrl: "https://www.l3harris.com/sites/default/files/2020-12/cs-tcom-rf-3187-at32x-vehicular-multiband-whip-antenna-spec-sheet.pdf", note: "L3Harris sheet: greater than -8 dBi at 30-88 MHz (the floor is used). 2.16 m, BNC female, 100 W CW." },
      { id: "rf3187-wide", name: "L3Harris RF-3187-AT32X vehicular whip (108\u2013512 MHz)", gainDbi: -1, cableLossDb: 0.5, bands: [{ minMHz: 108, maxMHz: 512 }], mount: "vehicle", connector: "BNC", sourceUrl: "https://www.l3harris.com/sites/default/files/2020-12/cs-tcom-rf-3187-at32x-vehicular-multiband-whip-antenna-spec-sheet.pdf", note: "L3Harris sheet: greater than -1 dBi at 108-512 MHz (the floor is used). 2.16 m, BNC female." },
      { id: "rf3143tb-uhf", name: "L3Harris RF-3143TB-AT32X vehicular whip (225\u2013450 MHz)", gainDbi: -1, cableLossDb: 0.5, bands: [{ minMHz: 225, maxMHz: 450 }], mount: "vehicle", connector: "BNC", sourceUrl: "https://www.l3harris.com/sites/default/files/2020-12/cs-tcom-rf-3143tb-at32x-tri-band-vehicular-antenna-spec-sheet.pdf", note: "L3Harris sheet: greater than -1 dBi at 220-450 MHz (the floor is used, band narrowed to 225-450). 1.515 m, BNC female or N female, 75 W." },
      { id: "comet-psc841nmo-uhf", name: "Comet PSC841NMO mobile whip (430\u2013512 MHz)", gainDbi: 5, cableLossDb: 0.5, verified: false, bands: [{ minMHz: 430, maxMHz: 512 }], mount: "vehicle", connector: "NMO", sourceUrl: "https://www.cometantenna.com/product/comet-psc841nmo/", note: "Comet page: UHF 5 dBi. Band read from the page; held as estimated. Does not reach 527 MHz." },
      { id: "comet-psc841nmo-800", name: "Comet PSC841NMO mobile whip (750\u2013865 MHz)", gainDbi: 4.2, cableLossDb: 0.5, verified: false, bands: [{ minMHz: 750, maxMHz: 865 }], mount: "vehicle", connector: "NMO", sourceUrl: "https://www.cometantenna.com/product/comet-psc841nmo/", note: "Comet page: 800 band 4.2 dBi; held as estimated." },
      { id: "comet-gp3-2m", name: "Comet GP-3 base, 20 m coax (144\u2013148 MHz)", gainDbi: 4.5, cableLossDb: 4, bands: [{ minMHz: 144, maxMHz: 148 }], mount: "base", connector: "SO-239", sourceUrl: "https://www.cometantenna.com/?p=1190", viaCable: true, note: "Comet page: 2 m 4.5 dBi (5/8 wave, centre phased); 1.8 m; 200 W SSB. 20 m RG-58 at its worst VHF loss, rounded up, as the VHF wire records." },
      { id: "comet-gp6-2m", name: "Comet GP-6 base, 20 m coax (144\u2013148 MHz)", gainDbi: 6.5, cableLossDb: 4, bands: [{ minMHz: 144, maxMHz: 148 }], mount: "base", connector: "SO-239", sourceUrl: "https://www.cometantenna.com/product/comet-gp-6/", viaCable: true, note: "Comet page: 2 m 6.5 dBi (2 x 5/8 wave); 3.1 m. 20 m RG-58 at its worst VHF loss, rounded up, as the VHF wire records." },
      { id: "comet-gp9m-2m", name: "Comet GP-9M base, 20 m coax (144\u2013148 MHz)", gainDbi: 8.5, cableLossDb: 4, bands: [{ minMHz: 144, maxMHz: 148 }], mount: "base", connector: "SO-239", sourceUrl: "https://www.cometantenna.com/product/comet-gp-9m/", viaCable: true, note: "Comet page: 2 m 8.5 dBi (3 x 5/8 wave); 5.11 m. 20 m RG-58 at its worst VHF loss, rounded up, as the VHF wire records." }
    ];
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/catalog/schema.ts
var init_schema = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/catalog/schema.ts"() {
  }
});

// .claude/worktrees/tower-ridge/tools/los-ai/src/shims/svelte-store.ts
function writable(value, start = noop) {
  let stop = null;
  const subs = /* @__PURE__ */ new Set();
  function set(next) {
    if (!changed(value, next)) return;
    value = next;
    if (!stop) return;
    const flush = !queue.length;
    for (const s of subs) {
      s[1]();
      queue.push(s, value);
    }
    if (flush) {
      for (let i = 0; i < queue.length; i += 2) queue[i][0](queue[i + 1]);
      queue.length = 0;
    }
  }
  const update = (fn) => set(fn(value));
  function subscribe(run, invalidate = noop) {
    const s = [run, invalidate];
    subs.add(s);
    if (subs.size === 1) stop = start(set, update) || noop;
    run(value);
    return () => {
      subs.delete(s);
      if (!subs.size && stop) {
        stop();
        stop = null;
      }
    };
  }
  return { set, update, subscribe };
}
var noop, changed, queue;
var init_svelte_store = __esm({
  ".claude/worktrees/tower-ridge/tools/los-ai/src/shims/svelte-store.ts"() {
    "use strict";
    noop = () => {
    };
    changed = (a, b) => a != a ? b == b : a !== b || a !== null && typeof a === "object" || typeof a === "function";
    queue = [];
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/catalog/catalog.ts
var BR, BA, ALIAS, catalogRevision;
var init_catalog = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/catalog/catalog.ts"() {
    init_radios();
    init_antennas();
    init_schema();
    init_svelte_store();
    BR = new Map(radios_default.map((r) => [r.id, r]));
    BA = new Map(antennas_default.map((a) => [a.id, a]));
    ALIAS = (() => {
      const m = /* @__PURE__ */ new Map();
      const isVhf = (id) => /^VHF/.test(id && BR.get(id)?.variant || "");
      for (const r of BR.values()) if (r.variantOf && (!m.has(r.variantOf) || !isVhf(m.get(r.variantOf)) && isVhf(r.id))) m.set(r.variantOf, r.id);
      return m;
    })();
    catalogRevision = writable(0);
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/linkbudget.ts
var weissbergerDb, fsplDb;
var init_linkbudget = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/linkbudget.ts"() {
    init_catalog();
    weissbergerDb = (fMHz, dM) => dM <= 0 ? 0 : dM < 14 ? 0.45 * (fMHz / 1e3) ** 0.284 * dM : 1.33 * (fMHz / 1e3) ** 0.284 * Math.min(400, dM) ** 0.588;
    fsplDb = (dM, fMHz) => 20 * Math.log10(Math.max(dM, 1) / 1e3) + 20 * Math.log10(fMHz) + 32.44;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/clutter.ts
function J(nu) {
  if (nu <= -0.78) return 0;
  return 6.9 + 20 * Math.log10(Math.sqrt((nu - 0.1) ** 2 + 1) + nu - 0.1);
}
function p2108UrbanLossDb(freqMHz, heightM) {
  if (!Number.isFinite(freqMHz) || !Number.isFinite(heightM)) return 0;
  if (freqMHz < 30) return 0;
  const h = Math.max(heightM, 0);
  if (h >= CLUTTER_R_M) return 0;
  const fGHz = Math.min(freqMHz, 3e3) / 1e3;
  const hdif = CLUTTER_R_M - h;
  const theta = Math.atan(hdif / CLUTTER_WS_M) * 180 / Math.PI;
  const knu = 0.342 * Math.sqrt(fGHz);
  const nu = knu * Math.sqrt(hdif * theta);
  return Math.max(0, J(nu) - 6.03);
}
var BUILT_UP_CLASS, CLUTTER_R_M, CLUTTER_WS_M;
var init_clutter = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/clutter.ts"() {
    BUILT_UP_CLASS = 50;
    CLUTTER_R_M = 15;
    CLUTTER_WS_M = 27;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/geo/geodesy.ts
function distanceM(a, b) {
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}
function bearingDeg(a, b) {
  const y = Math.sin(rad(b.lon - a.lon)) * Math.cos(rad(b.lat));
  const x = Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) - Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lon - a.lon));
  return (deg(Math.atan2(y, x)) + 360) % 360;
}
function destination(a, brg, distM) {
  const d = distM / R, t = rad(brg), p1 = rad(a.lat), l1 = rad(a.lon);
  const p2 = Math.asin(Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(t));
  const l2 = l1 + Math.atan2(Math.sin(t) * Math.sin(d) * Math.cos(p1), Math.cos(d) - Math.sin(p1) * Math.sin(p2));
  return { lat: deg(p2), lon: (deg(l2) + 540) % 360 - 180 };
}
function interpolate(a, b, f) {
  const d = distanceM(a, b);
  return d === 0 ? { ...a } : destination(a, bearingDeg(a, b), d * f);
}
var R, rad, deg;
var init_geodesy = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/geo/geodesy.ts"() {
    R = 63710088e-1;
    rad = (d) => d * Math.PI / 180;
    deg = (r) => r * 180 / Math.PI;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/tier.ts
var TIERS, tierStore;
var init_tier = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/tier.ts"() {
    init_svelte_store();
    TIERS = {
      low: { radiusM: 1e4, radials: 360, stepM: 90, gridPx: 256, cacheMB: 64 },
      high: { radiusM: 1e4, radials: 720, stepM: 30, gridPx: 512, cacheMB: 192 }
    };
    tierStore = writable(null);
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/coverage-settings.ts
var COVERAGE_LIMITS, samplesPerRadial;
var init_coverage_settings = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/coverage-settings.ts"() {
    init_tier();
    COVERAGE_LIMITS = {
      maxRadiusM: 15e4,
      minRadials: 1,
      maxRadials: 720,
      minGridPx: 2,
      maxGridPx: 512,
      minStepM: 30,
      maxSamplesPerRadial: 5002,
      maxTotalSamples: 4e6,
      maxTiles: 64,
      maxRetainedBytes: 128 * 1024 * 1024,
      minLat: -80,
      maxLat: 84
    };
    samplesPerRadial = (radiusM, stepM) => Math.max(2, Math.ceil(radiusM / stepM) + 1);
  }
});

// .claude/worktrees/node_modules/fzstd/esm/index.mjs
function decompress(dat, buf) {
  var bufs = [], nb = +!buf;
  var bt = 0, ol = 0;
  for (; dat.length; ) {
    var st = rzfh(dat, nb || buf);
    if (typeof st == "object") {
      if (nb) {
        buf = null;
        if (st.w.length == st.u) {
          bufs.push(buf = st.w);
          ol += st.u;
        }
      } else {
        bufs.push(buf);
        st.e = 0;
      }
      for (; !st.l; ) {
        var blk = rzb(dat, st, buf);
        if (!blk)
          err(5);
        if (buf)
          st.e = st.y;
        else {
          bufs.push(blk);
          ol += blk.length;
          cpw(st.w, 0, blk.length);
          st.w.set(blk, st.w.length - blk.length);
        }
      }
      bt = st.b + st.c * 4;
    } else
      bt = st;
    dat = dat.subarray(bt);
  }
  return cct(bufs, ol);
}
var ab, u8, u16, i16, i32, slc, fill, cpw, ec, err, rb, b4, rzfh, msb, rfse, rhu, dllt, dmlt, doct, b2bl, llb, llbl, mlb, mlbl, dhu, dhu4, rzb, cct;
var init_esm = __esm({
  ".claude/worktrees/node_modules/fzstd/esm/index.mjs"() {
    ab = ArrayBuffer;
    u8 = Uint8Array;
    u16 = Uint16Array;
    i16 = Int16Array;
    i32 = Int32Array;
    slc = function(v, s, e) {
      if (u8.prototype.slice)
        return u8.prototype.slice.call(v, s, e);
      if (s == null || s < 0)
        s = 0;
      if (e == null || e > v.length)
        e = v.length;
      var n = new u8(e - s);
      n.set(v.subarray(s, e));
      return n;
    };
    fill = function(v, n, s, e) {
      if (u8.prototype.fill)
        return u8.prototype.fill.call(v, n, s, e);
      if (s == null || s < 0)
        s = 0;
      if (e == null || e > v.length)
        e = v.length;
      for (; s < e; ++s)
        v[s] = n;
      return v;
    };
    cpw = function(v, t, s, e) {
      if (u8.prototype.copyWithin)
        return u8.prototype.copyWithin.call(v, t, s, e);
      if (s == null || s < 0)
        s = 0;
      if (e == null || e > v.length)
        e = v.length;
      while (s < e) {
        v[t++] = v[s++];
      }
    };
    ec = [
      "invalid zstd data",
      "window size too large (>2046MB)",
      "invalid block type",
      "FSE accuracy too high",
      "match distance too far back",
      "unexpected EOF"
    ];
    err = function(ind, msg, nt) {
      var e = new Error(msg || ec[ind]);
      e.code = ind;
      if (Error.captureStackTrace)
        Error.captureStackTrace(e, err);
      if (!nt)
        throw e;
      return e;
    };
    rb = function(d, b, n) {
      var i = 0, o = 0;
      for (; i < n; ++i)
        o |= d[b++] << (i << 3);
      return o;
    };
    b4 = function(d, b) {
      return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
    };
    rzfh = function(dat, w) {
      var n3 = dat[0] | dat[1] << 8 | dat[2] << 16;
      if (n3 == 3126568 && dat[3] == 253) {
        var flg = dat[4];
        var ss = flg >> 5 & 1, cc = flg >> 2 & 1, df = flg & 3, fcf = flg >> 6;
        if (flg & 8)
          err(0);
        var bt = 6 - ss;
        var db = df == 3 ? 4 : df;
        var di = rb(dat, bt, db);
        bt += db;
        var fsb = fcf ? 1 << fcf : ss;
        var fss = rb(dat, bt, fsb) + (fcf == 1 && 256);
        var ws = fss;
        if (!ss) {
          var wb = 1 << 10 + (dat[5] >> 3);
          ws = wb + (wb >> 3) * (dat[5] & 7);
        }
        if (ws > 2145386496)
          err(1);
        var buf = new u8((w == 1 ? fss || ws : w ? 0 : ws) + 12);
        buf[0] = 1, buf[4] = 4, buf[8] = 8;
        return {
          b: bt + fsb,
          y: 0,
          l: 0,
          d: di,
          w: w && w != 1 ? w : buf.subarray(12),
          e: ws,
          o: new i32(buf.buffer, 0, 3),
          u: fss,
          c: cc,
          m: Math.min(131072, ws)
        };
      } else if ((n3 >> 4 | dat[3] << 20) == 25481893) {
        return b4(dat, 4) + 8;
      }
      err(0);
    };
    msb = function(val) {
      var bits = 0;
      for (; 1 << bits <= val; ++bits)
        ;
      return bits - 1;
    };
    rfse = function(dat, bt, mal) {
      var tpos = (bt << 3) + 4;
      var al = (dat[bt] & 15) + 5;
      if (al > mal)
        err(3);
      var sz = 1 << al;
      var probs = sz, sym = -1, re = -1, i = -1, ht = sz;
      var buf = new ab(512 + (sz << 2));
      var freq = new i16(buf, 0, 256);
      var dstate = new u16(buf, 0, 256);
      var nstate = new u16(buf, 512, sz);
      var bb1 = 512 + (sz << 1);
      var syms = new u8(buf, bb1, sz);
      var nbits = new u8(buf, bb1 + sz);
      while (sym < 255 && probs > 0) {
        var bits = msb(probs + 1);
        var cbt = tpos >> 3;
        var msk = (1 << bits + 1) - 1;
        var val = (dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (tpos & 7) & msk;
        var msk1fb = (1 << bits) - 1;
        var msv = msk - probs - 1;
        var sval = val & msk1fb;
        if (sval < msv)
          tpos += bits, val = sval;
        else {
          tpos += bits + 1;
          if (val > msk1fb)
            val -= msv;
        }
        freq[++sym] = --val;
        if (val == -1) {
          probs += val;
          syms[--ht] = sym;
        } else
          probs -= val;
        if (!val) {
          do {
            var rbt = tpos >> 3;
            re = (dat[rbt] | dat[rbt + 1] << 8) >> (tpos & 7) & 3;
            tpos += 2;
            sym += re;
          } while (re == 3);
        }
      }
      if (sym > 255 || probs)
        err(0);
      var sympos = 0;
      var sstep = (sz >> 1) + (sz >> 3) + 3;
      var smask = sz - 1;
      for (var s = 0; s <= sym; ++s) {
        var sf = freq[s];
        if (sf < 1) {
          dstate[s] = -sf;
          continue;
        }
        for (i = 0; i < sf; ++i) {
          syms[sympos] = s;
          do {
            sympos = sympos + sstep & smask;
          } while (sympos >= ht);
        }
      }
      if (sympos)
        err(0);
      for (i = 0; i < sz; ++i) {
        var ns = dstate[syms[i]]++;
        var nb = nbits[i] = al - msb(ns);
        nstate[i] = (ns << nb) - sz;
      }
      return [tpos + 7 >> 3, {
        b: al,
        s: syms,
        n: nbits,
        t: nstate
      }];
    };
    rhu = function(dat, bt) {
      var i = 0, wc = -1;
      var buf = new u8(292), hb = dat[bt];
      var hw = buf.subarray(0, 256);
      var rc = buf.subarray(256, 268);
      var ri = new u16(buf.buffer, 268);
      if (hb < 128) {
        var _a = rfse(dat, bt + 1, 6), ebt = _a[0], fdt = _a[1];
        bt += hb;
        var epos = ebt << 3;
        var lb = dat[bt];
        if (!lb)
          err(0);
        var st1 = 0, st2 = 0, btr1 = fdt.b, btr2 = btr1;
        var fpos = (++bt << 3) - 8 + msb(lb);
        for (; ; ) {
          fpos -= btr1;
          if (fpos < epos)
            break;
          var cbt = fpos >> 3;
          st1 += (dat[cbt] | dat[cbt + 1] << 8) >> (fpos & 7) & (1 << btr1) - 1;
          hw[++wc] = fdt.s[st1];
          fpos -= btr2;
          if (fpos < epos)
            break;
          cbt = fpos >> 3;
          st2 += (dat[cbt] | dat[cbt + 1] << 8) >> (fpos & 7) & (1 << btr2) - 1;
          hw[++wc] = fdt.s[st2];
          btr1 = fdt.n[st1];
          st1 = fdt.t[st1];
          btr2 = fdt.n[st2];
          st2 = fdt.t[st2];
        }
        if (++wc > 255)
          err(0);
      } else {
        wc = hb - 127;
        for (; i < wc; i += 2) {
          var byte = dat[++bt];
          hw[i] = byte >> 4;
          hw[i + 1] = byte & 15;
        }
        ++bt;
      }
      var wes = 0;
      for (i = 0; i < wc; ++i) {
        var wt = hw[i];
        if (wt > 11)
          err(0);
        wes += wt && 1 << wt - 1;
      }
      var mb = msb(wes) + 1;
      var ts = 1 << mb;
      var rem = ts - wes;
      if (rem & rem - 1)
        err(0);
      hw[wc++] = msb(rem) + 1;
      for (i = 0; i < wc; ++i) {
        var wt = hw[i];
        ++rc[hw[i] = wt && mb + 1 - wt];
      }
      var hbuf = new u8(ts << 1);
      var syms = hbuf.subarray(0, ts), nb = hbuf.subarray(ts);
      ri[mb] = 0;
      for (i = mb; i > 0; --i) {
        var pv = ri[i];
        fill(nb, i, pv, ri[i - 1] = pv + rc[i] * (1 << mb - i));
      }
      if (ri[0] != ts)
        err(0);
      for (i = 0; i < wc; ++i) {
        var bits = hw[i];
        if (bits) {
          var code = ri[bits];
          fill(syms, i, code, ri[bits] = code + (1 << mb - bits));
        }
      }
      return [bt, {
        n: nb,
        b: mb,
        s: syms
      }];
    };
    dllt = rfse(/* @__PURE__ */ new u8([
      81,
      16,
      99,
      140,
      49,
      198,
      24,
      99,
      12,
      33,
      196,
      24,
      99,
      102,
      102,
      134,
      70,
      146,
      4
    ]), 0, 6)[1];
    dmlt = rfse(/* @__PURE__ */ new u8([
      33,
      20,
      196,
      24,
      99,
      140,
      33,
      132,
      16,
      66,
      8,
      33,
      132,
      16,
      66,
      8,
      33,
      68,
      68,
      68,
      68,
      68,
      68,
      68,
      68,
      36,
      9
    ]), 0, 6)[1];
    doct = rfse(/* @__PURE__ */ new u8([
      32,
      132,
      16,
      66,
      102,
      70,
      68,
      68,
      68,
      68,
      36,
      73,
      2
    ]), 0, 5)[1];
    b2bl = function(b, s) {
      var len = b.length, bl = new i32(len);
      for (var i = 0; i < len; ++i) {
        bl[i] = s;
        s += 1 << b[i];
      }
      return bl;
    };
    llb = /* @__PURE__ */ new u8((/* @__PURE__ */ new i32([
      0,
      0,
      0,
      0,
      16843009,
      50528770,
      134678020,
      202050057,
      269422093
    ])).buffer, 0, 36);
    llbl = /* @__PURE__ */ b2bl(llb, 0);
    mlb = /* @__PURE__ */ new u8((/* @__PURE__ */ new i32([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      16843009,
      50528770,
      117769220,
      185207048,
      252579084,
      16
    ])).buffer, 0, 53);
    mlbl = /* @__PURE__ */ b2bl(mlb, 3);
    dhu = function(dat, out, hu) {
      var len = dat.length, ss = out.length, lb = dat[len - 1], msk = (1 << hu.b) - 1, eb = -hu.b;
      if (!lb)
        err(0);
      var st = 0, btr = hu.b, pos = (len << 3) - 8 + msb(lb) - btr, i = -1;
      for (; pos > eb && i < ss; ) {
        var cbt = pos >> 3;
        var val = (dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (pos & 7);
        st = (st << btr | val) & msk;
        out[++i] = hu.s[st];
        pos -= btr = hu.n[st];
      }
      if (pos != eb || i + 1 != ss)
        err(0);
    };
    dhu4 = function(dat, out, hu) {
      var bt = 6;
      var ss = out.length, sz1 = ss + 3 >> 2, sz2 = sz1 << 1, sz3 = sz1 + sz2;
      dhu(dat.subarray(bt, bt += dat[0] | dat[1] << 8), out.subarray(0, sz1), hu);
      dhu(dat.subarray(bt, bt += dat[2] | dat[3] << 8), out.subarray(sz1, sz2), hu);
      dhu(dat.subarray(bt, bt += dat[4] | dat[5] << 8), out.subarray(sz2, sz3), hu);
      dhu(dat.subarray(bt), out.subarray(sz3), hu);
    };
    rzb = function(dat, st, out) {
      var _a;
      var bt = st.b;
      var b0 = dat[bt], btype = b0 >> 1 & 3;
      st.l = b0 & 1;
      var sz = b0 >> 3 | dat[bt + 1] << 5 | dat[bt + 2] << 13;
      var ebt = (bt += 3) + sz;
      if (btype == 1) {
        if (bt >= dat.length)
          return;
        st.b = bt + 1;
        if (out) {
          fill(out, dat[bt], st.y, st.y += sz);
          return out;
        }
        return fill(new u8(sz), dat[bt]);
      }
      if (ebt > dat.length)
        return;
      if (btype == 0) {
        st.b = ebt;
        if (out) {
          out.set(dat.subarray(bt, ebt), st.y);
          st.y += sz;
          return out;
        }
        return slc(dat, bt, ebt);
      }
      if (btype == 2) {
        var b3 = dat[bt], lbt = b3 & 3, sf = b3 >> 2 & 3;
        var lss = b3 >> 4, lcs = 0, s4 = 0;
        if (lbt < 2) {
          if (sf & 1)
            lss |= dat[++bt] << 4 | (sf & 2 && dat[++bt] << 12);
          else
            lss = b3 >> 3;
        } else {
          s4 = sf;
          if (sf < 2)
            lss |= (dat[++bt] & 63) << 4, lcs = dat[bt] >> 6 | dat[++bt] << 2;
          else if (sf == 2)
            lss |= dat[++bt] << 4 | (dat[++bt] & 3) << 12, lcs = dat[bt] >> 2 | dat[++bt] << 6;
          else
            lss |= dat[++bt] << 4 | (dat[++bt] & 63) << 12, lcs = dat[bt] >> 6 | dat[++bt] << 2 | dat[++bt] << 10;
        }
        ++bt;
        var buf = out ? out.subarray(st.y, st.y + st.m) : new u8(st.m);
        var spl = buf.length - lss;
        if (lbt == 0)
          buf.set(dat.subarray(bt, bt += lss), spl);
        else if (lbt == 1)
          fill(buf, dat[bt++], spl);
        else {
          var hu = st.h;
          if (lbt == 2) {
            var hud = rhu(dat, bt);
            lcs += bt - (bt = hud[0]);
            st.h = hu = hud[1];
          } else if (!hu)
            err(0);
          (s4 ? dhu4 : dhu)(dat.subarray(bt, bt += lcs), buf.subarray(spl), hu);
        }
        var ns = dat[bt++];
        if (ns) {
          if (ns == 255)
            ns = (dat[bt++] | dat[bt++] << 8) + 32512;
          else if (ns > 127)
            ns = ns - 128 << 8 | dat[bt++];
          var scm = dat[bt++];
          if (scm & 3)
            err(0);
          var dts = [dmlt, doct, dllt];
          for (var i = 2; i > -1; --i) {
            var md = scm >> (i << 1) + 2 & 3;
            if (md == 1) {
              var rbuf = new u8([0, 0, dat[bt++]]);
              dts[i] = {
                s: rbuf.subarray(2, 3),
                n: rbuf.subarray(0, 1),
                t: new u16(rbuf.buffer, 0, 1),
                b: 0
              };
            } else if (md == 2) {
              _a = rfse(dat, bt, 9 - (i & 1)), bt = _a[0], dts[i] = _a[1];
            } else if (md == 3) {
              if (!st.t)
                err(0);
              dts[i] = st.t[i];
            }
          }
          var _b = st.t = dts, mlt = _b[0], oct = _b[1], llt = _b[2];
          var lb = dat[ebt - 1];
          if (!lb)
            err(0);
          var spos = (ebt << 3) - 8 + msb(lb) - llt.b, cbt = spos >> 3, oubt = 0;
          var lst = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << llt.b) - 1;
          cbt = (spos -= oct.b) >> 3;
          var ost = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << oct.b) - 1;
          cbt = (spos -= mlt.b) >> 3;
          var mst = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << mlt.b) - 1;
          for (++ns; --ns; ) {
            var llc = llt.s[lst];
            var lbtr = llt.n[lst];
            var mlc = mlt.s[mst];
            var mbtr = mlt.n[mst];
            var ofc = oct.s[ost];
            var obtr = oct.n[ost];
            cbt = (spos -= ofc) >> 3;
            var ofp = 1 << ofc;
            var off = ofp + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16 | dat[cbt + 3] << 24) >>> (spos & 7) & ofp - 1);
            cbt = (spos -= mlb[mlc]) >> 3;
            var ml = mlbl[mlc] + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (spos & 7) & (1 << mlb[mlc]) - 1);
            cbt = (spos -= llb[llc]) >> 3;
            var ll = llbl[llc] + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (spos & 7) & (1 << llb[llc]) - 1);
            cbt = (spos -= lbtr) >> 3;
            lst = llt.t[lst] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << lbtr) - 1);
            cbt = (spos -= mbtr) >> 3;
            mst = mlt.t[mst] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << mbtr) - 1);
            cbt = (spos -= obtr) >> 3;
            ost = oct.t[ost] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << obtr) - 1);
            if (off > 3) {
              st.o[2] = st.o[1];
              st.o[1] = st.o[0];
              st.o[0] = off -= 3;
            } else {
              var idx = off - (ll != 0);
              if (idx) {
                off = idx == 3 ? st.o[0] - 1 : st.o[idx];
                if (idx > 1)
                  st.o[2] = st.o[1];
                st.o[1] = st.o[0];
                st.o[0] = off;
              } else
                off = st.o[0];
            }
            for (var i = 0; i < ll; ++i) {
              buf[oubt + i] = buf[spl + i];
            }
            oubt += ll, spl += ll;
            var stin = oubt - off;
            if (stin < 0) {
              var len = -stin;
              var bs = st.e + stin;
              if (len > ml)
                len = ml;
              for (var i = 0; i < len; ++i) {
                buf[oubt + i] = st.w[bs + i];
              }
              oubt += len, ml -= len, stin = 0;
            }
            for (var i = 0; i < ml; ++i) {
              buf[oubt + i] = buf[stin + i];
            }
            oubt += ml;
          }
          if (oubt != spl) {
            while (spl < buf.length) {
              buf[oubt++] = buf[spl++];
            }
          } else
            oubt = buf.length;
          if (out)
            st.y += oubt;
          else
            buf = slc(buf, 0, oubt);
        } else if (out) {
          st.y += lss;
          if (spl) {
            for (var i = 0; i < lss; ++i) {
              buf[i] = buf[spl + i];
            }
          }
        } else if (spl)
          buf = slc(buf, spl);
        st.b = ebt;
        return buf;
      }
      err(2);
    };
    cct = function(bufs, ol) {
      if (bufs.length == 1)
        return bufs[0];
      var buf = new u8(ol);
      for (var i = 0, b = 0; i < bufs.length; ++i) {
        var chk = bufs[i];
        buf.set(chk, b);
        b += chk.length;
      }
      return buf;
    };
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/terrain/tile.ts
function tileKey(lat, lon) {
  const la = Math.floor(lat), lo = Math.floor(lon);
  const ns = la >= 0 ? "N" : "S", ew = lo >= 0 ? "E" : "W";
  return `${ns}${String(Math.abs(la)).padStart(2, "0")}${ew}${String(Math.abs(lo)).padStart(3, "0")}`;
}
function encodeTilePayload(t) {
  const buf = new ArrayBuffer(16 + t.data.length * 2), v = new DataView(buf);
  "LRT1".split("").forEach((ch, i) => v.setUint8(i, ch.charCodeAt(0)));
  v.setInt16(4, t.latSW, true);
  v.setInt16(6, t.lonSW, true);
  v.setUint16(8, t.size, true);
  new Int16Array(buf, 16).set(t.data);
  return new Uint8Array(buf);
}
function decodeTile(compressed) {
  const raw = decompress(compressed);
  const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  if (String.fromCharCode(raw[0], raw[1], raw[2], raw[3]) !== "LRT1") throw new Error("Not an LRT1 tile");
  const size = v.getUint16(8, true);
  if (size < 2) throw new Error("Invalid LRT1 size");
  const expectedLen = 16 + size * size * 2;
  if (raw.length < expectedLen) throw new Error("Truncated LRT1 tile");
  let data;
  const dataOffset = raw.byteOffset + 16;
  if (isLittleEndian && dataOffset % 2 === 0) {
    data = new Int16Array(raw.buffer, dataOffset, size * size);
  } else {
    data = new Int16Array(size * size);
    for (let i = 0; i < data.length; i++) data[i] = v.getInt16(16 + i * 2, true);
  }
  return { latSW: v.getInt16(4, true), lonSW: v.getInt16(6, true), size, data };
}
function at(t, r, c) {
  return post(t.data[r * t.size + c]);
}
function sampleTile(t, lat, lon) {
  const n = t.size - 1;
  const fr = (t.latSW + 1 - lat) * n, fc = (lon - t.lonSW) * n;
  const r0 = Math.max(0, Math.min(n - 1, Math.floor(fr))), c0 = Math.max(0, Math.min(n - 1, Math.floor(fc)));
  const dr = Math.min(1, Math.max(0, fr - r0)), dc = Math.min(1, Math.max(0, fc - c0));
  const top = at(t, r0, c0) * (1 - dc) + at(t, r0, c0 + 1) * dc;
  const bot = at(t, r0 + 1, c0) * (1 - dc) + at(t, r0 + 1, c0 + 1) * dc;
  return top * (1 - dr) + bot * dr;
}
function cutWindow(t, box) {
  const n = t.size - 1;
  const clamp = (v) => Math.max(0, Math.min(n, v));
  const row0 = clamp(Math.floor((t.latSW + 1 - box.north) * n) - 1), row1 = clamp(Math.ceil((t.latSW + 1 - box.south) * n) + 1);
  const col0 = clamp(Math.floor((box.west - t.lonSW) * n) - 1), col1 = clamp(Math.ceil((box.east - t.lonSW) * n) + 1);
  const rows = row1 - row0 + 1, cols = col1 - col0 + 1, data = new Int16Array(rows * cols);
  for (let r = 0; r < rows; r++) data.set(t.data.subarray((row0 + r) * t.size + col0, (row0 + r) * t.size + col0 + cols), r * cols);
  return { latSW: t.latSW, lonSW: t.lonSW, size: t.size, row0, col0, rows, cols, data };
}
function atW(w, r, c) {
  const rr = r - w.row0, cc = c - w.col0;
  if (rr < 0 || rr >= w.rows || cc < 0 || cc >= w.cols) return NaN;
  return post(w.data[rr * w.cols + cc]);
}
function sampleWindow(w, lat, lon) {
  const n = w.size - 1;
  const fr = (w.latSW + 1 - lat) * n, fc = (lon - w.lonSW) * n;
  const r0 = Math.max(0, Math.min(n - 1, Math.floor(fr))), c0 = Math.max(0, Math.min(n - 1, Math.floor(fc)));
  const dr = Math.min(1, Math.max(0, fr - r0)), dc = Math.min(1, Math.max(0, fc - c0));
  const top = atW(w, r0, c0) * (1 - dc) + atW(w, r0, c0 + 1) * dc;
  const bot = atW(w, r0 + 1, c0) * (1 - dc) + atW(w, r0 + 1, c0 + 1) * dc;
  return top * (1 - dr) + bot * dr;
}
var NODATA, isLittleEndian, post;
var init_tile = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/terrain/tile.ts"() {
    init_esm();
    NODATA = -32768;
    isLittleEndian = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
    post = (h) => h === NODATA ? NaN : h < 0 ? 0 : h;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/terrain/reader.ts
function profilePoints(a, b, stepM, split = 1) {
  const totalM = distanceM(a, b);
  const n = (Math.max(2, Math.ceil(totalM / stepM) + 1) - 1) * split + 1;
  const points = [];
  for (let i = 0; i < n; i++) points.push(interpolate(a, b, i / (n - 1)));
  return { totalM, stepM: totalM / (n - 1), points };
}
var TerrainReader;
var init_reader = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/terrain/reader.ts"() {
    init_tile();
    init_geodesy();
    TerrainReader = class {
      constructor(src, cacheBytes, opts = {}) {
        this.src = src;
        this.cacheBytes = cacheBytes;
        this.missTtlMs = opts.missTtlMs ?? 6e4;
        this.now = opts.now ?? Date.now;
      }
      src;
      cacheBytes;
      cache = /* @__PURE__ */ new Map();
      inFlight = /* @__PURE__ */ new Map();
      bytes = 0;
      /** key -> expiry time (ms) of a negative-cache entry; only definite misses (source returned null), never errors. */
      misses = /* @__PURE__ */ new Map();
      missTtlMs;
      now;
      async tile(key) {
        if (this.cache.has(key)) {
          const t = this.cache.get(key);
          this.cache.delete(key);
          this.cache.set(key, t);
          return t;
        }
        const missUntil = this.misses.get(key);
        if (missUntil !== void 0) {
          if (this.now() < missUntil) return null;
          this.misses.delete(key);
        }
        if (this.inFlight.has(key)) return this.inFlight.get(key);
        const promise = (async () => {
          try {
            const raw = await this.src.get(key);
            const t = raw ? decodeTile(raw) : null;
            if (t) {
              if (this.cache.has(key)) this.bytes -= this.cache.get(key).data.byteLength;
              this.cache.set(key, t);
              this.bytes += t.data.byteLength;
              while (this.bytes > this.cacheBytes && this.cache.size > 1) {
                const [k, v] = this.cache.entries().next().value;
                this.cache.delete(k);
                this.bytes -= v.data.byteLength;
              }
            } else this.misses.set(key, this.now() + this.missTtlMs);
            return t;
          } finally {
            this.inFlight.delete(key);
          }
        })();
        this.inFlight.set(key, promise);
        return promise;
      }
      async hasTile(key) {
        return await this.tile(key) !== null;
      }
      async elevation(p) {
        const t = await this.tile(tileKey(p.lat, p.lon));
        return t ? sampleTile(t, p.lat, p.lon) : null;
      }
      /**
       * The posts of tile `key` covering `box` (plus one post), copied out of the decoded tile. A tile not already
       * cached is fetched and decoded once and enters the cache only if that evicts nothing, so a sweep needing more tiles than the cache
       * holds never evicts and re-decodes. null = definite miss (negative-cached like tile()); source errors reject.
       */
      async tileWindow(key, box) {
        const cached = this.cache.get(key);
        if (cached) return cutWindow(cached, box);
        const missUntil = this.misses.get(key);
        if (missUntil !== void 0) {
          if (this.now() < missUntil) return null;
          this.misses.delete(key);
        }
        const pending = this.inFlight.get(key);
        if (pending) {
          const t2 = await pending;
          return t2 ? cutWindow(t2, box) : null;
        }
        const raw = await this.src.get(key);
        if (!raw) {
          this.misses.set(key, this.now() + this.missTtlMs);
          return null;
        }
        const t = decodeTile(raw);
        if (!this.cache.has(key) && this.bytes + t.data.byteLength <= this.cacheBytes) {
          this.cache.set(key, t);
          this.bytes += t.data.byteLength;
        }
        return cutWindow(t, box);
      }
      async profile(a, b, stepM = 30) {
        const { totalM, stepM: step, points } = profilePoints(a, b, stepM);
        const n = points.length;
        const keys = [...new Set(points.map((p) => tileKey(p.lat, p.lon)))];
        const tiles = /* @__PURE__ */ new Map();
        for (const k of keys) tiles.set(k, await this.tile(k));
        const missing2 = keys.filter((k) => !tiles.get(k));
        if (missing2.length) return { ok: false, missing: missing2 };
        const elevM = new Float32Array(n);
        for (let i = 0; i < n; i++) {
          const p = points[i], key = tileKey(p.lat, p.lon), h = sampleTile(tiles.get(key), p.lat, p.lon);
          if (!Number.isFinite(h)) return { ok: false, missing: [], voids: [key] };
          elevM[i] = h;
        }
        return { ok: true, profile: { stepM: step, totalM, elevM, points } };
      }
    };
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/landcover/lcv.ts
function decodeLcv(compressed) {
  const raw = decompress(compressed);
  if (raw.length < 16 || String.fromCharCode(raw[0], raw[1], raw[2], raw[3]) !== "LCV1") throw new Error("Not an LCV1 tile");
  const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const size = v.getUint16(8, true);
  if (size < 2) throw new Error("Invalid LCV1 size");
  if (raw.length < 16 + size * size) throw new Error("Truncated LCV1 tile");
  return { latSW: v.getInt16(4, true), lonSW: v.getInt16(6, true), size, data: raw.slice(16, 16 + size * size) };
}
function classAt(t, lat, lon) {
  const n = t.size - 1;
  const r = Math.max(0, Math.min(n, Math.round((t.latSW + 1 - lat) * n)));
  const c = Math.max(0, Math.min(n, Math.round((lon - t.lonSW) * n)));
  const k = t.data[r * t.size + c];
  return k === 0 ? null : k;
}
var init_lcv = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/landcover/lcv.ts"() {
    init_esm();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/engine-errors.ts
var init_engine_errors = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/engine-errors.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/copy/ground.ts
var init_ground = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/copy/ground.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/forest.ts
var FOREST_CLASS;
var init_forest = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/forest.ts"() {
    init_clutter();
    init_engine_errors();
    init_ground();
    init_clutter();
    FOREST_CLASS = 10;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/coverage-area.ts
function analysisAreaProblem(area) {
  const a = area;
  if (!a || typeof a !== "object" || !EDGES.every((k) => typeof a[k] === "number" && Number.isFinite(a[k]))) return "the analysis area needs finite west, south, east and north edges";
  const { west, south, east, north } = a;
  if (west < -180 || east > 180 || west > east && west > 0 && east < 0) return "the analysis area cannot cross the date line";
  if (!(west < east) || !(south < north)) return "the analysis area is empty: its west edge must be west of its east edge and its south edge south of its north edge";
  if (south < COVERAGE_LIMITS.minLat || north > COVERAGE_LIMITS.maxLat) return "analysis areas only work between 80\xB0 S and 84\xB0 N";
  return null;
}
function areaContainsSite(area, site) {
  return site.lon >= area.west && site.lon <= area.east && site.lat >= area.south && site.lat <= area.north;
}
function analysisRadiusM(site, area) {
  const problem = analysisAreaProblem(area);
  if (problem) throw new RangeError(problem);
  if (!site || !Number.isFinite(site.lat) || !Number.isFinite(site.lon)) throw new RangeError("the coverage site has no usable position");
  if (!areaContainsSite(area, site)) throw new RangeError("the analysis area must contain the site, so include the site or move it");
  const corners = [{ lat: area.north, lon: area.west }, { lat: area.north, lon: area.east }, { lat: area.south, lon: area.east }, { lat: area.south, lon: area.west }];
  const farthest = Math.max(...corners.map((c) => distanceM(site, c)));
  const boxLat = Math.max(area.north - site.lat, site.lat - area.south) * M_PER_DEG;
  const boxLon = Math.max(area.east - site.lon, site.lon - area.west) * M_PER_DEG * Math.cos(site.lat * Math.PI / 180);
  const r = Math.ceil(Math.max(farthest, boxLat, boxLon)) + 1;
  if (r > COVERAGE_LIMITS.maxRadiusM) throw new RangeError("this analysis area reaches more than 150 km from the site, so choose a smaller area");
  return r;
}
var M_PER_DEG, EDGES;
var init_coverage_area = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/coverage-area.ts"() {
    init_geodesy();
    init_coverage_settings();
    M_PER_DEG = 63710088e-1 * Math.PI / 180;
    EDGES = ["west", "south", "east", "north"];
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/terrain/drop.ts
function decodeDrop(compressed) {
  const raw = decompress(compressed);
  if (raw.length < 16 || String.fromCharCode(...raw.subarray(0, 4)) !== "DRP1") throw new Error("Invalid DRP1 header");
  const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const latSW = v.getInt16(4, true), lonSW = v.getInt16(6, true), size = v.getUint16(8, true);
  if (latSW < -90 || latSW >= 90 || lonSW < -180 || lonSW >= 180 || raw.subarray(10, 16).some((x) => x !== 0)) throw new Error("Invalid DRP1 header");
  if (size < 2 || size > 3601) throw new Error("Invalid DRP1 size");
  if (raw.length !== 16 + size * size) throw new Error("Invalid DRP1 length");
  return { latSW, lonSW, size, data: raw.slice(16) };
}
function sampleDrop(t, lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < t.latSW || lat > t.latSW + 1 || lon < t.lonSW || lon > t.lonSW + 1) return null;
  const n = t.size - 1, fr = (t.latSW + 1 - lat) * n, fc = (lon - t.lonSW) * n;
  const r = Math.max(0, Math.min(n - 1, Math.floor(fr))), c = Math.max(0, Math.min(n - 1, Math.floor(fc)));
  const dr = Math.max(0, Math.min(1, fr - r)), dc = Math.max(0, Math.min(1, fc - c));
  const nw = t.data[r * t.size + c], ne = t.data[r * t.size + c + 1];
  const sw = t.data[(r + 1) * t.size + c], se = t.data[(r + 1) * t.size + c + 1];
  if ([nw, ne, sw, se].some((x) => x === 255 || x === void 0)) return null;
  return (nw * (1 - dc) + ne * dc) * (1 - dr) + (sw * (1 - dc) + se * dc) * dr;
}
function cutDropWindow(t, box) {
  const n = t.size - 1, clamp = (v) => Math.max(0, Math.min(n, v));
  const row0 = clamp(Math.floor((t.latSW + 1 - box.north) * n) - 1), row1 = clamp(Math.ceil((t.latSW + 1 - box.south) * n) + 1);
  const col0 = clamp(Math.floor((box.west - t.lonSW) * n) - 1), col1 = clamp(Math.ceil((box.east - t.lonSW) * n) + 1);
  const rows = row1 - row0 + 1, cols = col1 - col0 + 1, data = new Uint8Array(rows * cols);
  for (let r = 0; r < rows; r++) data.set(t.data.subarray((row0 + r) * t.size + col0, (row0 + r) * t.size + col0 + cols), r * cols);
  return { latSW: t.latSW, lonSW: t.lonSW, size: t.size, row0, col0, rows, cols, data };
}
function sampleDropWindow(w, lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < w.latSW || lat > w.latSW + 1 || lon < w.lonSW || lon > w.lonSW + 1) return null;
  const n = w.size - 1, fr = (w.latSW + 1 - lat) * n, fc = (lon - w.lonSW) * n;
  const r = Math.max(0, Math.min(n - 1, Math.floor(fr))), c = Math.max(0, Math.min(n - 1, Math.floor(fc)));
  const dr = Math.max(0, Math.min(1, fr - r)), dc = Math.max(0, Math.min(1, fc - c)), rr = r - w.row0, cc = c - w.col0;
  if (rr < 0 || cc < 0 || rr + 1 >= w.rows || cc + 1 >= w.cols) return null;
  const nw = w.data[rr * w.cols + cc], ne = w.data[rr * w.cols + cc + 1], sw = w.data[(rr + 1) * w.cols + cc], se = w.data[(rr + 1) * w.cols + cc + 1];
  if (nw === 255 || ne === 255 || sw === 255 || se === 255) return null;
  return (nw * (1 - dc) + ne * dc) * (1 - dr) + (sw * (1 - dc) + se * dc) * dr;
}
var DropReader;
var init_drop = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/terrain/drop.ts"() {
    init_esm();
    init_tile();
    DropReader = class {
      constructor(src, cacheBytes, opts = {}, decode = decodeDrop) {
        this.src = src;
        this.cacheBytes = cacheBytes;
        this.decode = decode;
        this.missTtlMs = opts.missTtlMs ?? 6e4;
        this.now = opts.now ?? Date.now;
      }
      src;
      cacheBytes;
      decode;
      cache = /* @__PURE__ */ new Map();
      inFlight = /* @__PURE__ */ new Map();
      misses = /* @__PURE__ */ new Map();
      bytes = 0;
      missTtlMs;
      now;
      async tile(key) {
        const hit = this.cache.get(key);
        if (hit) {
          this.cache.delete(key);
          this.cache.set(key, hit);
          return hit;
        }
        const until = this.misses.get(key);
        if (until !== void 0) {
          if (this.now() < until) return null;
          this.misses.delete(key);
        }
        const pending = this.inFlight.get(key);
        if (pending) return pending;
        const promise = (async () => {
          try {
            const raw = await Promise.resolve().then(() => this.src.get(key)), tile = raw ? this.decode(raw) : null;
            if (tile) {
              this.cache.set(key, tile);
              this.bytes += tile.data.byteLength;
              while (this.bytes > this.cacheBytes && this.cache.size > 1) {
                const [k, t] = this.cache.entries().next().value;
                this.cache.delete(k);
                this.bytes -= t.data.byteLength;
              }
            } else this.misses.set(key, this.now() + this.missTtlMs);
            return tile;
          } catch (error) {
            this.misses.set(key, this.now() + this.missTtlMs);
            throw error;
          } finally {
            this.inFlight.delete(key);
          }
        })();
        this.inFlight.set(key, promise);
        return promise;
      }
      async dropAt(p) {
        if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon)) return null;
        const t = await this.tile(tileKey(p.lat, p.lon));
        return t ? sampleDrop(t, p.lat, p.lon) : null;
      }
    };
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/fresnel.ts
var init_fresnel = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/fresnel.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/verdict.ts
var init_verdict = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/verdict.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/budget.ts
var init_budget = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/budget.ts"() {
    init_itm();
    init_fresnel();
    init_verdict();
    init_catalog();
    init_clutter();
    init_linkbudget();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/ground.ts
function endDrops(a, b, profile2, samples) {
  const n = profile2.elevM.length, drops = [];
  const add = (e, own, adjacent, s) => {
    if (!e.inForest) return;
    drops.push({ index: own, metres: s.own });
    if (s.adjacentClass === FOREST_CLASS) drops.push({ index: adjacent, metres: s.adjacent });
  };
  if (n >= 2) {
    add(a, 0, 1, samples.a);
    add(b, n - 1, n - 2, samples.b);
  }
  return drops;
}
var init_ground2 = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/ground.ts"() {
    init_forest();
    init_budget();
    init_verdict();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/catalog/crypto.ts
var init_crypto = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/catalog/crypto.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/catalog/label.ts
var init_label = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/catalog/label.ts"() {
    init_catalog();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/interop.ts
var ANALOG, FIXED_FREQ;
var init_interop = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/interop.ts"() {
    init_catalog();
    init_crypto();
    init_label();
    ANALOG = /* @__PURE__ */ new Set(["fm", "am", "stanag-4204", "stanag-4205"]);
    FIXED_FREQ = /* @__PURE__ */ new Set([...ANALOG, "fsk-cvsd", "fsk-melp"]);
  }
});

// stub:not-included
var no, validateJammers;
var init_not_included = __esm({
  "stub:not-included"() {
    no = () => {
      throw new Error("Not included in the map builder.");
    };
    validateJammers = no;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/sweep-progress.ts
var SWEEP_TELL_MS;
var init_sweep_progress = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/sweep-progress.ts"() {
    SWEEP_TELL_MS = 200;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/coverage.ts
function sweepBox(site, radiusM) {
  const dLat = radiusM / M_PER_DEG, dLon = radiusM / (M_PER_DEG * Math.cos(site.lat * Math.PI / 180));
  const pad = 1.01;
  return { dLat, dLon, box: { south: site.lat - dLat * pad, north: site.lat + dLat * pad, west: site.lon - dLon * pad, east: site.lon + dLon * pad } };
}
function validateCoverageRequest(req) {
  const fail = (message) => {
    throw new RangeError(message);
  };
  if (!req || typeof req !== "object") fail("the coverage request is incomplete");
  const { radiusM, radials, stepM, gridPx } = req;
  if (!(typeof radiusM === "number" && Number.isFinite(radiusM) && radiusM > 0 && radiusM <= COVERAGE_LIMITS.maxRadiusM)) fail("the coverage radius must be more than 0 and at most 150 km");
  if (!(Number.isInteger(radials) && radials >= COVERAGE_LIMITS.minRadials && radials <= COVERAGE_LIMITS.maxRadials)) fail("the coverage needs a whole number of radials from 1 to 720");
  if (!(Number.isInteger(gridPx) && gridPx >= COVERAGE_LIMITS.minGridPx && gridPx <= COVERAGE_LIMITS.maxGridPx)) fail("the coverage grid must be a whole number from 2 to 512 pixels");
  if (!(typeof stepM === "number" && Number.isFinite(stepM) && stepM >= COVERAGE_LIMITS.minStepM)) fail("the terrain sample spacing must be at least 30 m");
  const perRadial = samplesPerRadial(radiusM, stepM);
  if (perRadial > COVERAGE_LIMITS.maxSamplesPerRadial || perRadial * radials > COVERAGE_LIMITS.maxTotalSamples) fail("this coverage needs too many terrain samples, so use a smaller radius");
  const pos = req.site?.pos;
  if (!pos || !Number.isFinite(pos.lat) || !Number.isFinite(pos.lon) || Math.abs(pos.lat) > 90 || Math.abs(pos.lon) > 180) fail("the coverage site has no usable position");
  const { box } = sweepBox(pos, radiusM);
  if (box.south < COVERAGE_LIMITS.minLat || box.north > COVERAGE_LIMITS.maxLat) fail("coverage only works between 80\xB0 S and 84\xB0 N");
  if (box.west < -180 || box.east > 180) fail("coverage cannot cross the date line");
  const tiles = (Math.floor(box.north) - Math.floor(box.south) + 1) * (Math.floor(box.east) - Math.floor(box.west) + 1);
  if (tiles > COVERAGE_LIMITS.maxTiles) fail("this coverage area covers too many terrain tiles, so use a smaller radius");
  if (req.analysisArea !== void 0) {
    const needed = analysisRadiusM(pos, req.analysisArea);
    if (radiusM < needed) fail("the coverage radius does not reach every corner of the analysis area");
  }
  if (req.jammers?.length) {
    validateJammers(req.jammers);
    for (const j of req.jammers) if (distanceM(pos, j.pos) > radiusM + JAM_REACH_M) fail("a jammer must be within 150 km of the coverage area");
    const u = jamBox(box, req.jammers);
    if (u.south < COVERAGE_LIMITS.minLat || u.north > COVERAGE_LIMITS.maxLat) fail("coverage only works between 80\xB0 S and 84\xB0 N");
    if (u.west < -180 || u.east > 180) fail("coverage cannot cross the date line");
    const uTiles = (Math.floor(u.north) - Math.floor(u.south) + 1) * (Math.floor(u.east) - Math.floor(u.west) + 1);
    if (uTiles > COVERAGE_LIMITS.maxTiles) fail("the jammers and this coverage area cover too many terrain tiles, so use a smaller radius");
  }
}
function jamBox(box, jammers) {
  const pad = 0.05;
  let { south, north, west, east } = box;
  for (const j of jammers) {
    south = Math.min(south, j.pos.lat - pad);
    north = Math.max(north, j.pos.lat + pad);
    west = Math.min(west, j.pos.lon - pad);
    east = Math.max(east, j.pos.lon + pad);
  }
  return { south, north, west, east };
}
function eventYielder() {
  if (typeof MessageChannel === "undefined") return { next: () => new Promise((r) => setTimeout(r, 0)), close() {
  } };
  const ch = new MessageChannel();
  let waiting = null;
  ch.port1.onmessage = () => {
    const w = waiting;
    waiting = null;
    w?.();
  };
  return { next: () => new Promise((r) => {
    waiting = r;
    ch.port2.postMessage(null);
  }), close() {
    ch.port1.close();
    ch.port2.close();
  } };
}
function postsPerStep(radiusM, stepM) {
  const steps = samplesPerRadial(radiusM, stepM) - 1;
  return Math.max(1, Math.ceil(Math.min(stepM, radiusM / steps) / GROUND_STEP_M - 1e-9));
}
function worstPinnedBytes(box, intervals = TERRAIN_INTERVALS_MAX, withDrops = false) {
  const n = intervals, clamp = (v) => Math.max(0, Math.min(n, v));
  let bytes = 0;
  for (let la = Math.floor(box.south); la <= Math.floor(box.north); la++) for (let lo = Math.floor(box.west); lo <= Math.floor(box.east); lo++) {
    const rows = clamp(Math.ceil((la + 1 - box.south) * n) + 1) - clamp(Math.floor((la + 1 - box.north) * n) - 1) + 1;
    const cols = clamp(Math.ceil((box.east - lo) * n) + 1) - clamp(Math.floor((box.west - lo) * n) - 1) + 1;
    bytes += rows * cols * (withDrops ? 3 : 2) + LANDCOVER_TILE_BYTES_MAX;
  }
  return bytes;
}
async function pinTerrain(reader, box, signal, landCover, budgetMessage, drops, onWork) {
  let retained = 0;
  const retain = (bytes) => {
    retained += bytes;
    if (retained > COVERAGE_LIMITS.maxRetainedBytes) throw new RangeError(budgetMessage);
  };
  const windows = /* @__PURE__ */ new Map();
  const unreadable = /* @__PURE__ */ new Set();
  const total = (Math.floor(box.north) - Math.floor(box.south) + 1) * (Math.floor(box.east) - Math.floor(box.west) + 1);
  const report = (phase, done) => {
    if (!signal?.cancelled) onWork?.({ phase, done, total });
  };
  report("terrain", 0);
  for (let la = Math.floor(box.south); la <= Math.floor(box.north); la++) for (let lo = Math.floor(box.west); lo <= Math.floor(box.east); lo++) {
    if (signal?.cancelled) return { cancelled: true };
    const key = tileKey(la, lo);
    let w;
    try {
      w = await reader.tileWindow(key, box);
    } catch {
      w = null;
      unreadable.add(key);
    }
    if (w) retain(w.data.byteLength);
    windows.set(key, w);
    report("terrain", windows.size);
  }
  const lcTiles = /* @__PURE__ */ new Map(), lcMissing = /* @__PURE__ */ new Set();
  if (landCover) {
    report("land-cover", 0);
    for (let la = Math.floor(box.south); la <= Math.floor(box.north); la++) for (let lo = Math.floor(box.west); lo <= Math.floor(box.east); lo++) {
      if (signal?.cancelled) return { cancelled: true };
      const key = tileKey(la, lo);
      let t;
      try {
        t = await landCover.tile(key);
      } catch {
        t = null;
      }
      if (t) retain(t.data.byteLength);
      else lcMissing.add(key);
      lcTiles.set(key, t);
      report("land-cover", lcTiles.size);
    }
  }
  const dropTiles = drops ? /* @__PURE__ */ new Map() : void 0;
  let groundBytes = 0, groundFits = true;
  if (drops && dropTiles) {
    report("ground-height", 0);
    for (let la = Math.floor(box.south); la <= Math.floor(box.north); la++) for (let lo = Math.floor(box.west); lo <= Math.floor(box.east); lo++) {
      if (signal?.cancelled) return { cancelled: true };
      const key = tileKey(la, lo);
      let w = null;
      if (groundFits) {
        try {
          const t = await drops.tile(key);
          w = t ? cutDropWindow(t, box) : null;
        } catch {
          w = null;
        }
        groundBytes += w?.data.byteLength ?? 0;
        if (retained + groundBytes > COVERAGE_LIMITS.maxRetainedBytes) {
          groundFits = false;
          w = null;
          for (const k of dropTiles.keys()) dropTiles.set(k, null);
        }
      }
      dropTiles.set(key, w);
      report("ground-height", dropTiles.size);
    }
  }
  return { windows, unreadable, lcTiles, lcMissing, ...dropTiles ? { dropTiles } : {}, missing: /* @__PURE__ */ new Set() };
}
function hasTerrainAt(t, p) {
  const w = t.windows.get(tileKey(p.lat, p.lon));
  return !!w && Number.isFinite(sampleWindow(w, p.lat, p.lon));
}
function landCoverForest(t, p) {
  const lc = t.lcTiles.get(tileKey(p.lat, p.lon));
  return !!lc && classAt(lc, p.lat, p.lon) === FOREST_CLASS;
}
function forestAround(t, p, radiusM) {
  return classAround(t, p, radiusM, FOREST_CLASS);
}
function builtAround(t, p, radiusM) {
  return classAround(t, p, radiusM, BUILT_UP_CLASS);
}
function classAround(t, p, radiusM, cls) {
  const dLat = radiusM / 111195, dLon = radiusM / (111195 * Math.max(0.01, Math.cos(p.lat * Math.PI / 180)));
  let valid = 0, trees = 0;
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
    const lat = p.lat + i / 2 * dLat, lon = p.lon + j / 2 * dLon;
    const lc = t.lcTiles.get(tileKey(lat, lon));
    const k = lc ? classAt(lc, lat, lon) : null;
    if (k === null) continue;
    valid++;
    if (k === cls) trees++;
  }
  return valid > 0 && trees * 2 >= valid;
}
function radialProfile(t, from, to, stepM, within, split = 1) {
  const prof = profilePoints(from, to, stepM, split);
  const { points } = prof;
  if (points.length > MAX_POSTS_PER_RADIAL) throw new RangeError("this coverage needs too many terrain samples, so use a smaller radius");
  const elevM = new Float32Array(points.length);
  let avail = 0;
  for (; avail < points.length; avail++) {
    const p = points[avail];
    if (within && (p.lat < within.south || p.lat > within.north || p.lon < within.west || p.lon > within.east)) break;
    const key = tileKey(p.lat, p.lon), w = t.windows.get(key);
    const h = w ? sampleWindow(w, p.lat, p.lon) : NaN;
    if (!Number.isFinite(h)) {
      if (!w && !t.unreadable.has(key)) t.missing.add(key);
      break;
    }
    elevM[avail] = h;
  }
  return { stepM: prof.stepM, points, elevM, avail };
}
function radialGround(t, points, elevM, avail, siteForest, rxForest) {
  const posts = new Array(avail);
  const post2 = (i) => {
    if (i < 0) return { forest: false, drop: null };
    const known = posts[i];
    if (known) return known;
    const p = points[i], tile = t.dropTiles?.get(tileKey(p.lat, p.lon));
    return posts[i] = { forest: landCoverForest(t, p), drop: tile ? sampleDropWindow(tile, p.lat, p.lon) : null };
  };
  const missing2 = (own, adjacent) => post2(own).drop === null || post2(adjacent).forest && post2(adjacent).drop === null;
  return {
    forest: (i) => rxForest || post2(i).forest,
    missing: missing2,
    at: (i) => endDrops({ inForest: siteForest }, { inForest: rxForest || post2(i).forest }, { elevM: elevM.subarray(0, i + 1) }, {
      a: { own: post2(0).drop, adjacent: post2(1).drop, adjacentClass: post2(1).forest ? FOREST_CLASS : null },
      b: { own: post2(i).drop, adjacent: post2(i - 1).drop, adjacentClass: post2(i - 1).forest ? FOREST_CLASS : null }
    })
  };
}
function guardedPrefixLoss(input, elevM, i, stepM, f, drops, baselineLoss) {
  if (i * stepM < 30) return fsplDb(i * stepM, f);
  input.stepM = stepM;
  input.elevM = elevM.subarray(0, i + 1);
  let baseline = baselineLoss;
  if (baseline === void 0) {
    const base = itmP2P(input);
    baseline = isItmError(base.errorCode) ? NaN : base.lossDb;
  }
  const largest = /* @__PURE__ */ new Map();
  for (const d of drops ?? []) if (d.index >= 0 && d.index <= i && Number.isInteger(d.index) && d.metres !== null && Number.isFinite(d.metres) && d.metres > 0)
    largest.set(d.index, Math.max(largest.get(d.index) ?? 0, d.metres));
  if (!largest.size) return baseline;
  const original = [];
  try {
    for (const [index, metres] of largest) {
      original.push([index, elevM[index]]);
      elevM[index] -= metres;
    }
    const changed2 = itmP2P(input);
    return isItmError(changed2.errorCode) || !Number.isFinite(changed2.lossDb) ? NaN : Math.max(baseline, changed2.lossDb);
  } catch {
    return NaN;
  } finally {
    for (const [index, height] of original) elevM[index] = height;
  }
}
function sweepPacer(signal, split = 1, onYield) {
  const yieldEvery = Math.max(1, Math.ceil(YIELD_EVALS / split));
  const yielder = signal || onYield ? eventYielder() : null;
  let yieldedAt = performance.now();
  const superseded = async () => {
    if (!signal?.cancelled) onYield?.();
    await yielder.next();
    yieldedAt = performance.now();
    return !!signal?.cancelled;
  };
  let work = 0;
  return {
    yielder,
    superseded,
    pace: yielder ? (async () => (++work % yieldEvery === 0 || performance.now() - yieldedAt >= SWEEP_TELL_MS) && await superseded()) : null,
    close: () => yielder?.close()
  };
}
var YIELD_EVALS, JAM_REACH_M, GROUND_STEP_M, MAX_POSTS_PER_RADIAL, TERRAIN_INTERVALS_MAX, LANDCOVER_TILE_BYTES_MAX, groundEndM;
var init_coverage = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/coverage.ts"() {
    init_reader();
    init_tile();
    init_itm();
    init_linkbudget();
    init_geodesy();
    init_lcv();
    init_forest();
    init_clutter();
    init_catalog();
    init_coverage_settings();
    init_coverage_area();
    init_drop();
    init_ground2();
    init_interop();
    init_not_included();
    init_catalog();
    init_sweep_progress();
    YIELD_EVALS = 32;
    JAM_REACH_M = 15e4;
    GROUND_STEP_M = 30;
    MAX_POSTS_PER_RADIAL = 2 * COVERAGE_LIMITS.maxSamplesPerRadial;
    TERRAIN_INTERVALS_MAX = 3600;
    LANDCOVER_TILE_BYTES_MAX = 1201 * 1201;
    groundEndM = (r) => r.avail === r.points.length ? Infinity : (r.avail - 1) * r.stepM;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/f1336.ts
function sectorTheta3(g0, phi3) {
  return 31e3 * 10 ** (-0.1 * g0) / phi3;
}
function f1336GainDb(offAzDeg, elevDeg, p) {
  const { g0, phi3, tiltDeg: beta, ka, kp, kh, kv } = p;
  if (![offAzDeg, elevDeg, g0, phi3, beta, ka, kp, kh, kv].every(Number.isFinite) || phi3 <= 0 || Math.abs(beta) >= 90) return Number.NaN;
  const theta3 = sectorTheta3(g0, phi3);
  if (!(theta3 > 0) || !(theta3 < MAX_THETA3_DEG)) return Number.NaN;
  const g180 = -12 + 10 * log10(1 + 8 * ka) - 15 * log10(180 / theta3);
  const lambdaKh = 3 * (1 - 0.5 ** -kh);
  const ghr = (x) => Math.max(g180, x <= 0.5 ? -12 * x * x : -12 * x ** (2 - kh) - lambdaKh);
  const xk = Math.sqrt(1 - 0.36 * kv);
  const c = 10 * log10((180 / theta3) ** 1.5 * (4 ** -1.5 + kv) / (1 + 8 * kp)) / log10(22.5 / theta3);
  const lambdaKv = 12 - c * log10(4) - 10 * log10(4 ** -1.5 + kv);
  const gvr = (x) => x < xk ? -12 * x * x : x < 4 ? -12 + 10 * log10(x ** -1.5 + kv) : x < 90 / theta3 ? -lambdaKv - c * log10(x) : g180;
  const az = Math.abs(((offAzDeg + 180) % 360 + 360) % 360 - 180);
  const theta = Math.max(-90, Math.min(90, elevDeg));
  const t = theta + beta;
  const thetaE = t >= 0 ? 90 * t / (90 + beta) : 90 * t / (90 - beta);
  const xh = az / phi3;
  const back = ghr(180 / phi3);
  const r = (ghr(xh) - back) / (ghr(0) - back);
  return g0 + ghr(xh) + r * gvr(Math.abs(thetaE) / theta3);
}
function unknownAzimuthGainDb(g0, phi3, tiltDeg, elevDeg) {
  return f1336GainDb(UNKNOWN_AZIMUTH_OFF_DEG, elevDeg, { g0, phi3, tiltDeg, ...M2292_K });
}
var M2292_K, UNKNOWN_AZIMUTH_OFF_DEG, log10, MAX_THETA3_DEG;
var init_f1336 = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/f1336.ts"() {
    M2292_K = Object.freeze({ ka: 0.7, kp: 0.7, kh: 0.7, kv: 0.3 });
    UNKNOWN_AZIMUTH_OFF_DEG = 60;
    log10 = Math.log10;
    MAX_THETA3_DEG = 20;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/cell-budget.ts
function nrScsKHz(band, bandwidthMHz) {
  const n = bandNumber(band);
  if (n !== null && NR_FDD_15KHZ.has(n)) return 15;
  if (n !== null && NR_TDD_30KHZ.has(n)) return 30;
  return NR_RB_15KHZ[bandwidthMHz] !== void 0 ? 15 : 30;
}
function rePowerDbm(powerDbm, bandwidthMHz, tech, band = null) {
  if (tech === "GSM") return powerDbm;
  const table = tech === "LTE" ? LTE_RB : tech === "NR" ? nrScsKHz(band, bandwidthMHz) === 15 ? NR_RB_15KHZ : NR_RB_30KHZ : null;
  if (!table) throw new Error(`${tech} has no RSRP to model.`);
  const nRb = Number.isFinite(bandwidthMHz) ? table[bandwidthMHz] : void 0;
  if (nRb === void 0) throw new Error(`No ${tech} resource-block count for a ${bandwidthMHz} MHz channel.`);
  return powerDbm - 10 * Math.log10(12 * nRb);
}
function modelledRsrpClass(dbm, tech = "LTE") {
  if (!Number.isFinite(dbm)) return "no data";
  if (dbm < usableSignalMinDbm(tech)) return "no usable signal";
  if (dbm >= (tech === "GSM" ? -75 : -85)) return "strong";
  if (dbm >= (tech === "GSM" ? -88 : -105)) return "fair";
  return "weak";
}
function offAzimuthDeg(site, bearingDeg2) {
  const dirs = site.sectorsDeg?.length ? site.sectorsDeg : site.azimuthDeg !== null ? [site.azimuthDeg] : null;
  if (!dirs) return null;
  let best = Infinity;
  for (const a of dirs) best = Math.min(best, Math.abs(((bearingDeg2 - a + 180) % 360 + 360) % 360 - 180));
  return best;
}
function predictRsrp(site, phone, pathLossDb, elevDeg, offAzDeg) {
  if (!Number.isFinite(pathLossDb)) return Number.NaN;
  const gain = !directionKnown(site) ? unknownAzimuthGainDb(site.gainDbi, SECTOR_BEAMWIDTH_DEG, site.tiltDeg, elevDeg) : f1336GainDb(offAzDeg, elevDeg, { g0: site.gainDbi, phi3: SECTOR_BEAMWIDTH_DEG, tiltDeg: site.tiltDeg, ...M2292_K });
  const rsrp = rePowerDbm(site.powerDbm, site.bandwidthMHz, site.tech, site.band) + gain - site.feederDb - pathLossDb - phone.bodyLossDb + phone.gainDbi + site.offsetDb;
  return Number.isFinite(rsrp) ? rsrp : Number.NaN;
}
var SECTOR_BEAMWIDTH_DEG, LTE_RB, NR_RB_15KHZ, NR_RB_30KHZ, NR_FDD_15KHZ, NR_TDD_30KHZ, bandNumber, USABLE_RSRP_MIN_DBM, USABLE_RXLEV_MIN_DBM, usableSignalMinDbm, directionKnown;
var init_cell_budget = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/cell-budget.ts"() {
    init_f1336();
    SECTOR_BEAMWIDTH_DEG = 65;
    LTE_RB = Object.freeze({ 1.4: 6, 3: 15, 5: 25, 10: 50, 15: 75, 20: 100 });
    NR_RB_15KHZ = Object.freeze({
      5: 25,
      10: 52,
      15: 79,
      20: 106,
      25: 133,
      30: 160,
      35: 188,
      40: 216,
      45: 242,
      50: 270
    });
    NR_RB_30KHZ = Object.freeze({
      5: 11,
      10: 24,
      15: 38,
      20: 51,
      25: 65,
      30: 78,
      35: 92,
      40: 106,
      45: 119,
      50: 133,
      60: 162,
      70: 189,
      80: 217,
      90: 245,
      100: 273
    });
    NR_FDD_15KHZ = /* @__PURE__ */ new Set([1, 3, 5, 8, 28]);
    NR_TDD_30KHZ = /* @__PURE__ */ new Set([40, 41, 78]);
    bandNumber = (band) => {
      const m = band === null || band === void 0 ? null : /^[Bn]?(\d{1,3})$/.exec(String(band).trim());
      return m ? Number(m[1]) : null;
    };
    USABLE_RSRP_MIN_DBM = -115;
    USABLE_RXLEV_MIN_DBM = -98;
    usableSignalMinDbm = (tech = "LTE") => tech === "GSM" ? USABLE_RXLEV_MIN_DBM : USABLE_RSRP_MIN_DBM;
    directionKnown = (site) => site.azimuthDeg !== null || !!site.sectorsDeg?.length;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/cell/profiles.ts
function profileForBand(band) {
  if (band === null || band === void 0) return null;
  const s = String(band).trim();
  const gsm = GSM_PROFILES.find((p) => p.bands.includes(s));
  if (gsm) return gsm;
  const keys = /^\d{1,3}$/.test(s) ? [`B${s}`, `n${s}`] : /^[Bn]\d{1,3}$/.test(s) ? [s] : [];
  return CELL_PROFILES.find((p) => keys.some((k) => p.bands.includes(k))) ?? null;
}
function typicalPowerDbm(p, bandwidthMHz) {
  if (!fin(bandwidthMHz) || bandwidthMHz <= 0) throw new Error("Channel bandwidth must be a positive number of MHz.");
  const rows = Object.entries(p.powerByBandwidth).map(([b, w]) => [Number(b), w]);
  const listed = rows.find(([b]) => b === bandwidthMHz);
  if (listed) return listed[1];
  const density = Math.min(...rows.map(([b, w]) => w - 10 * Math.log10(b)));
  return Math.min(Math.max(...rows.map(([, w]) => w)), density + 10 * Math.log10(bandwidthMHz));
}
function siteFromProfile(p, s) {
  const bandwidthMHz = s.bandwidthMHz ?? p.refBandwidthMHz;
  return {
    id: s.id,
    pos: { lat: s.pos.lat, lon: s.pos.lon },
    tech: s.tech,
    band: s.band,
    freqMHz: s.freqMHz,
    bandwidthMHz,
    heightM: p.heightM,
    tiltDeg: p.tiltDeg,
    azimuthDeg: null,
    powerDbm: typicalPowerDbm(p, bandwidthMHz),
    gainDbi: p.gainDbi,
    feederDb: p.feederDb,
    offsetDb: 0,
    edited: false
  };
}
function editSite(site, edit) {
  const next = { ...site, pos: { ...site.pos } };
  for (const [k, v] of Object.entries(edit)) {
    if (k === "azimuthDeg") {
      if (v !== null && !(fin(v) && v >= 0 && v < 360)) throw new Error("Direction must be 0 to 359 degrees, or unknown.");
      next.azimuthDeg = v;
      if (next.sectorsDeg !== void 0) next.sectorsDeg = null;
    } else if (k in SITE_EDIT_LIMITS) {
      const [lo, hi, message] = SITE_EDIT_LIMITS[k];
      if (!fin(v) || v < lo || v > hi) throw new Error(message);
      next[k] = v;
    } else throw new Error("Only height, tilt, direction, power and gain can be changed.");
  }
  next.edited = true;
  return next;
}
var fin, UNCERTAINTY_NOTE, NO_PROFILE_MESSAGE, profile, CELL_PROFILES, GSM_PROFILES, SITE_EDIT_LIMITS;
var init_profiles = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/cell/profiles.ts"() {
    fin = (v) => typeof v === "number" && Number.isFinite(v);
    UNCERTAINTY_NOTE = "Operators do not publish power, height, tilt or direction, real sites differ by 10 dB or more and tower positions can be hundreds of metres off, so this is a planning hint, not a measurement.";
    NO_PROFILE_MESSAGE = "No typical settings for this band.";
    profile = (p) => Object.freeze({ ...p, bands: Object.freeze([...p.bands]), powerByBandwidth: Object.freeze({ ...p.powerByBandwidth }), hBeamDeg: 65, uncertainty: UNCERTAINTY_NOTE });
    CELL_PROFILES = Object.freeze([
      profile({
        id: "sub1ghz",
        label: "Below 1 GHz, typical settings",
        bands: ["B5", "B8", "B28", "n5", "n8", "n28"],
        heightM: 30,
        tiltDeg: 3,
        powerDbm: 46,
        refBandwidthMHz: 10,
        powerByBandwidth: { 10: 46 },
        gainDbi: 15,
        feederDb: 3,
        phoneGainDbi: -3,
        bodyLossDb: 4,
        source: "ITU-R M.2292 Table 2",
        note: "Rural macro site, three sectors."
      }),
      profile({
        id: "mid-rural",
        label: "1 to 3 GHz rural, typical settings",
        bands: ["B1", "B3", "B38", "B40", "B41", "n1", "n3", "n40", "n41"],
        heightM: 30,
        tiltDeg: 3,
        powerDbm: 46,
        refBandwidthMHz: 20,
        powerByBandwidth: { 5: 43, 10: 46, 20: 46 },
        gainDbi: 18,
        feederDb: 3,
        phoneGainDbi: -3,
        bodyLossDb: 4,
        source: "ITU-R M.2292 Table 3",
        note: "Rural macro site, three sectors; city sites sit lower with more tilt."
      }),
      profile({
        id: "n78-suburban",
        label: "3 to 6 GHz suburban, typical settings",
        bands: ["n78", "B42"],
        heightM: 25,
        tiltDeg: 6,
        powerDbm: 46,
        refBandwidthMHz: 20,
        powerByBandwidth: { 5: 43, 10: 46, 20: 46 },
        gainDbi: 18,
        feederDb: 3,
        phoneGainDbi: -4,
        bodyLossDb: 4,
        source: "ITU-R M.2292 Table 4",
        note: "Beamforming not modelled; widest uncertainty."
      })
    ]);
    GSM_PROFILES = Object.freeze([
      profile({
        id: "gsm900",
        label: "GSM 900, typical settings",
        bands: ["GSM900"],
        heightM: 20,
        tiltDeg: 3,
        powerDbm: 43,
        refBandwidthMHz: 0.2,
        powerByBandwidth: { 0.2: 43 },
        gainDbi: 15,
        feederDb: 3,
        phoneGainDbi: -3,
        bodyLossDb: 4,
        source: "GSM planning assumptions",
        note: "Power per TRX; three sectors."
      }),
      profile({
        id: "gsm1800",
        label: "GSM 1800, typical settings",
        bands: ["GSM1800"],
        heightM: 20,
        tiltDeg: 3,
        powerDbm: 43,
        refBandwidthMHz: 0.2,
        powerByBandwidth: { 0.2: 43 },
        gainDbi: 18,
        feederDb: 3,
        phoneGainDbi: -3,
        bodyLossDb: 4,
        source: "GSM planning assumptions",
        note: "Power per TRX; three sectors."
      })
    ]);
    SITE_EDIT_LIMITS = {
      heightM: [0.5, 3e3, "Tower height must be 0.5 to 3,000 m."],
      tiltDeg: [0, 15, "Downtilt must be 0 to 15 degrees."],
      powerDbm: [20, 50, "Power must be 20 to 50 dBm."],
      // 14 dBi keeps the 65 deg sector's elevation beamwidth under the F.1336 Note 3 limit of 20 deg.
      gainDbi: [14, 25, "Antenna gain must be 14 to 25 dBi."]
    };
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/cell-coverage.ts
function freeSpaceRadiusM(site, phone, floorDbm) {
  const peak = rePowerDbm(site.powerDbm, site.bandwidthMHz, site.tech, site.band) + site.gainDbi - site.feederDb - phone.bodyLossDb + phone.gainDbi + site.offsetDb;
  const allowedFsplDb = peak + LOS_ALLOWANCE_DB - floorDbm;
  return 1e3 * 10 ** ((allowedFsplDb - fsplDb(1e3, site.freqMHz)) / 20);
}
function boundRadiusM(pos, req, intervals = TERRAIN_INTERVALS_MAX, withDrops = false) {
  const fits = (m) => worstPinnedBytes(sweepBox(pos, m).box, intervals, withDrops) <= COVERAGE_LIMITS.maxRetainedBytes;
  const ok = (m) => {
    try {
      validateCoverageRequest(asCoverage(pos, m, req));
      return fits(m);
    } catch {
      return false;
    }
  };
  let hi = 15e4;
  if (ok(hi)) return hi;
  let lo = 1;
  if (!ok(lo)) validateCoverageRequest(asCoverage(pos, lo, req));
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2);
    if (ok(mid)) lo = mid;
    else hi = mid;
  }
  return lo;
}
function siteRadius(site, req, intervals, reachM, withDrops) {
  const free = freeSpaceRadiusM(site, req.phone, req.floorDbm);
  const limit = boundRadiusM(site.pos, req, intervals, withDrops);
  const r = free > limit ? { radiusM: limit, bound: true } : { radiusM: Math.max(free, req.stepM), bound: false };
  return reachM !== void 0 && reachM < r.radiusM ? { radiusM: Math.max(reachM, req.stepM), bound: false } : r;
}
function validateCellCoverageRequest(req, intervalsAt = () => TERRAIN_INTERVALS_MAX, withDrops = false) {
  const fail = (m) => {
    throw new RangeError(m);
  };
  if (!req || typeof req !== "object" || !Array.isArray(req.sites) || !req.sites.length) fail("pick at least one tower");
  if (req.sites.length > MAX_SITES) fail("too many towers, so pick fewer towers");
  if (req.floorDbm !== -140) fail("the coverage floor must be -140 dBm");
  const ph = req.phone;
  if (!ph || ph.heightM !== 1.5 || !fin2(ph.gainDbi) || !fin2(ph.bodyLossDb) || typeof ph.inForest !== "boolean") fail("the phone settings are incomplete");
  if (!between(ph.gainDbi, PHONE_GAIN_MIN_DBI, PHONE_GAIN_MAX_DBI)) fail("the phone antenna gain must be -20 to 0 dBi");
  if (!(ph.bodyLossDb >= 0)) fail("the body loss cannot be negative");
  const reach = req.reachM;
  if (reach !== void 0 && (!Array.isArray(reach) || reach.length !== req.sites.length || !reach.every((m) => fin2(m) && m > 0))) fail("the reach must be one positive distance per tower");
  return req.sites.map((s, k) => {
    if (!s || typeof s !== "object" || s.tech !== "LTE" && s.tech !== "NR" && s.tech !== "GSM") fail("only GSM, LTE and 5G towers can be modelled");
    if (!between(s.freqMHz, 20, 2e4)) fail("the tower frequency is outside the propagation model");
    for (const k2 of ["heightM", "tiltDeg", "powerDbm", "gainDbi"]) {
      const [lo, hi, message] = SITE_EDIT_LIMITS[k2];
      if (!between(s[k2], lo, hi)) fail(message.replace(/\.$/, "").replace(/^./, (c) => c.toLowerCase()));
    }
    if (!fin2(s.feederDb) || s.feederDb < 0) fail("the feeder loss cannot be negative");
    if (!fin2(s.offsetDb) || s.offsetDb > 10) fail("the calibration offset must be at most +10 dB");
    if (s.azimuthDeg !== null && !(fin2(s.azimuthDeg) && s.azimuthDeg >= 0 && s.azimuthDeg < 360)) fail("the tower direction must be 0 to 359 degrees, or unknown");
    if (s.sectorsDeg !== void 0 && s.sectorsDeg !== null && !(Array.isArray(s.sectorsDeg) && s.sectorsDeg.every((a) => fin2(a) && a >= 0 && a < 360))) fail("the tower direction must be 0 to 359 degrees, or unknown");
    rePowerDbm(s.powerDbm, s.bandwidthMHz, s.tech, s.band);
    if (!fin2(f1336GainDb(0, -s.tiltDeg, { g0: s.gainDbi, phi3: SECTOR_BEAMWIDTH_DEG, tiltDeg: s.tiltDeg, ...M2292_K }))) fail("the tower antenna gain is outside the sector pattern");
    const r = siteRadius(s, req, intervalsAt(s.pos), reach?.[k], withDrops);
    validateCoverageRequest(asCoverage(s.pos, r.radiusM, req));
    return r;
  });
}
function usableReachM(r, sites) {
  const reach = sites.map(() => 0);
  const [[west, north], , [east, south]] = r.bounds, g = r.gridPx;
  for (let k = 0; k < r.rsrp.length; k++) {
    const j = r.best[k] - 1, s = sites[j];
    if (!s) continue;
    const c = modelledRsrpClass(r.rsrp[k], s.tech);
    if (c !== "weak" && c !== "fair" && c !== "strong") continue;
    const x = k % g, y = Math.floor(k / g);
    const d = distanceM(s.pos, { lat: north - (y + 0.5) / g * (north - south), lon: west + (x + 0.5) / g * (east - west) });
    if (d > reach[j]) reach[j] = d;
  }
  return reach;
}
function elevationDeg(dM, txZ, rxZ) {
  if (!(dM > 0)) return -90;
  const drop = dM * dM / (2 * K_FACTOR * EARTH_R);
  return Math.atan2(rxZ - drop - txZ, dM) * 180 / Math.PI;
}
async function computeCellCoverage(reader, req, signal, onProgress, landCover, drops) {
  validateCellCoverageRequest(req);
  const intervals = /* @__PURE__ */ new Map();
  for (const s of req.sites) {
    const key = tileKey(s.pos.lat, s.pos.lon);
    if (intervals.has(key)) continue;
    const probe = { south: s.pos.lat, north: s.pos.lat, west: s.pos.lon, east: s.pos.lon };
    const w = await reader.tileWindow(key, probe).catch(() => null);
    intervals.set(key, w && w.size >= 2 ? Math.min(w.size - 1, TERRAIN_INTERVALS_MAX) : TERRAIN_INTERVALS_MAX);
  }
  const radii = validateCellCoverageRequest(req, (p) => intervals.get(tileKey(p.lat, p.lon)) ?? TERRAIN_INTERVALS_MAX, !!drops);
  const t0 = performance.now();
  const { sites, radials, gridPx, phone, floorDbm } = req;
  const missing2 = /* @__PURE__ */ new Set();
  let evaluated = 0, truncatedRadials = 0;
  let north = -Infinity, south = Infinity, west = Infinity, east = -Infinity;
  sites.forEach((s, k) => {
    const { dLat, dLon } = sweepBox(s.pos, radii[k].radiusM);
    north = Math.max(north, s.pos.lat + dLat);
    south = Math.min(south, s.pos.lat - dLat);
    west = Math.min(west, s.pos.lon - dLon);
    east = Math.max(east, s.pos.lon + dLon);
  });
  const bounds = [[west, north], [east, north], [east, south], [west, south]];
  const n = gridPx * gridPx;
  const rsrp = new Float32Array(n).fill(NaN), best = new Uint16Array(n), incomplete = new Uint8Array(n), truncated = new Uint8Array(n);
  const ring = Math.max(req.stepM, 1.5 * Math.max((north - south) * 111195, 1) / gridPx);
  const phoneSide = { gainDbi: phone.gainDbi, bodyLossDb: phone.bodyLossDb };
  const totalRadials = radials * sites.length;
  let doneRadials = 0;
  const splits = radii.map((r) => postsPerStep(r.radiusM, req.stepM));
  const pacer = sweepPacer(signal, Math.max(...splits));
  const { yielder, superseded } = pacer;
  try {
    for (let k = 0; k < sites.length; k++) {
      const s = sites[k], { radiusM, bound } = radii[k], split = splits[k];
      const horizonM = radioHorizonM(s.heightM, phone.heightM);
      const stopLevel = usableSignalMinDbm(s.tech) - STOP_BELOW_EDGE_DB;
      const { box } = sweepBox(s.pos, radiusM);
      const pinned = await pinTerrain(reader, box, signal, landCover, CELL_MEMORY_MESSAGE, drops);
      if ("cancelled" in pinned) return pinned;
      pinned.missing = missing2;
      const forestDb = weissbergerDb(s.freqMHz, FOREST_DEPTH_M);
      const phoneBuiltDb = p2108UrbanLossDb(s.freqMHz, phone.heightM);
      const towerBuiltDb = builtAround(pinned, s.pos, req.stepM / 2) ? p2108UrbanLossDb(s.freqMHz, s.heightM) : 0;
      const itmIn = { ...ITM_DEFAULTS, freqMHz: s.freqMHz, txHeightM: s.heightM, rxHeightM: phone.heightM, stepM: req.stepM, elevM: new Float32Array(0) };
      const polar = new Array(radials);
      const polarStep = new Float64Array(radials), polarEnd = new Float64Array(radials);
      const cut = new Uint8Array(radials);
      for (let r = 0; r < radials; r++) {
        if (signal?.cancelled) return { cancelled: true };
        const brg = 360 * r / radials;
        const { stepM, points, elevM, avail } = radialProfile(pinned, s.pos, destination(s.pos, brg, radiusM), req.stepM, void 0, split);
        const resultM = stepM * split;
        polarStep[r] = resultM;
        polarEnd[r] = groundEndM({ stepM, points, avail });
        if (avail < 2) polar[r] = new Float32Array(0);
        else {
          const results = Math.floor((avail - 1) / split) + 1;
          const row = new Float32Array(results).fill(NaN);
          const txZ = elevM[0] + s.heightM;
          const ground = drops ? radialGround(pinned, points, elevM, avail, false, phone.inForest) : null;
          const offAz = offAzimuthDeg(s, brg) ?? 0;
          let belowSinceM = null, earlyStop = false;
          for (let n2 = 0; n2 < results; n2++) {
            const i = n2 * split, dM = i * stepM;
            const loss = guardedPrefixLoss(itmIn, elevM, i, stepM, s.freqMHz, ground?.at(i));
            const woods = phone.inForest || forestAround(pinned, points[i], resultM / 2);
            const town = !phone.inForest && builtAround(pinned, points[i], resultM / 2);
            const foliage = (woods && town ? Math.max(forestDb, phoneBuiltDb) : woods ? forestDb : town ? phoneBuiltDb : 0) + towerBuiltDb;
            row[n2] = predictRsrp(s, phoneSide, loss + foliage, elevationDeg(dM, txZ, elevM[i] + phone.heightM), offAz);
            if (Number.isFinite(row[n2])) evaluated++;
            if (Number.isFinite(row[n2]) && row[n2] <= stopLevel) belowSinceM ??= dM;
            else belowSinceM = null;
            if (pacer.pace && await pacer.pace()) return { cancelled: true };
            if (dM > horizonM && belowSinceM !== null && dM - belowSinceM >= STOP_RUN_M) {
              row.fill(floorDbm, n2 + 1);
              earlyStop = true;
              break;
            }
          }
          polar[r] = row;
          const last = row[results - 1];
          if (!earlyStop && bound && avail === points.length && Number.isFinite(last) && last > floorDbm) {
            cut[r] = 1;
            truncatedRadials++;
          }
        }
        doneRadials++;
        if (doneRadials % 10 === 0 || doneRadials === totalRadials) onProgress?.(doneRadials, totalRadials);
        if (yielder) await yielder.next();
      }
      if (signal?.cancelled) return { cancelled: true };
      for (let y = 0; y < gridPx; y++) {
        if (yielder && y > 0 && y % YIELD_ROWS === 0 && await superseded()) return { cancelled: true };
        const lat = north - (y + 0.5) / gridPx * (north - south);
        for (let x = 0; x < gridPx; x++) {
          const p = { lat, lon: west + (x + 0.5) / gridPx * (east - west) };
          const d = distanceM(s.pos, p);
          if (d > radiusM) continue;
          const at2 = y * gridPx + x;
          const r = Math.round(bearingDeg(s.pos, p) / 360 * radials) % radials;
          const row = polar[r];
          const i = Math.round(d / polarStep[r]);
          const v = i < row.length && d <= polarEnd[r] && hasTerrainAt(pinned, p) ? row[i] : NaN;
          if (!Number.isFinite(v)) {
            incomplete[at2] = 1;
            continue;
          }
          const oldTech = sites[best[at2] - 1]?.tech;
          const rank = CLASS_RANK[modelledRsrpClass(v, s.tech)], oldRank = CLASS_RANK[modelledRsrpClass(rsrp[at2], oldTech)];
          if (rank > oldRank || rank === oldRank && v - usableSignalMinDbm(s.tech) > rsrp[at2] - usableSignalMinDbm(oldTech)) {
            rsrp[at2] = v;
            best[at2] = k + 1;
          }
          if (cut[r] && d > radiusM - ring) truncated[at2] = 1;
        }
      }
    }
  } finally {
    pacer.close();
  }
  return { bounds, gridPx, rsrp, best, incomplete, truncated, technologies: sites.map((s) => s.tech), stats: { evaluated, ms: performance.now() - t0, missingTiles: [...missing2].sort(), truncatedRadials, radiiM: radii.map((r) => r.radiusM) } };
}
var CELL_MEMORY_MESSAGE, LOS_ALLOWANCE_DB, FOREST_DEPTH_M, EARTH_R, K_FACTOR, STOP_BELOW_EDGE_DB, STOP_RUN_M, CLASS_RANK, radioHorizonM, YIELD_ROWS, MAX_SITES, PHONE_GAIN_MIN_DBI, PHONE_GAIN_MAX_DBI, fin2, between, asCoverage;
var init_cell_coverage = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/cell-coverage.ts"() {
    init_itm();
    init_linkbudget();
    init_clutter();
    init_geodesy();
    init_coverage_settings();
    init_tile();
    init_coverage();
    init_cell_budget();
    init_f1336();
    init_profiles();
    CELL_MEMORY_MESSAGE = "These towers need more memory than the phone has, so pick fewer towers.";
    LOS_ALLOWANCE_DB = 6;
    FOREST_DEPTH_M = 50;
    EARTH_R = 6371e3;
    K_FACTOR = 4 / 3;
    STOP_BELOW_EDGE_DB = 25;
    STOP_RUN_M = 2e3;
    CLASS_RANK = { "no data": -1, "no usable signal": 0, weak: 1, fair: 2, strong: 3 };
    radioHorizonM = (siteHeightM, phoneHeightM) => Math.sqrt(2 * K_FACTOR * EARTH_R * siteHeightM) + Math.sqrt(2 * K_FACTOR * EARTH_R * phoneHeightM);
    YIELD_ROWS = 16;
    MAX_SITES = 65535;
    PHONE_GAIN_MIN_DBI = -20;
    PHONE_GAIN_MAX_DBI = 0;
    fin2 = (v) => typeof v === "number" && Number.isFinite(v);
    between = (v, lo, hi) => fin2(v) && v >= lo && v <= hi;
    asCoverage = (pos, radiusM, req) => ({ site: { pos }, radiusM, radials: req.radials, stepM: req.stepM, gridPx: req.gridPx });
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/cell/towers.ts
function decodeMasts(bytes) {
  let j;
  try {
    j = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new Error("This is not a mast file (LRMAST1).");
  }
  if (!j || j.format !== "LRMAST1" || !Number.isInteger(j.built) || !Array.isArray(j.masts)) throw new Error("This is not a mast file (LRMAST1).");
  const updated = new Date(j.built * 1e3);
  return j.masts.map((m, k) => {
    const [id, lat6, lon6, mnc, use] = Array.isArray(m) ? m : [];
    if (typeof id !== "string" || !MAST_ID.test(id) || !Number.isInteger(lat6) || !Number.isInteger(lon6) || Math.abs(lat6) > 9e7 || Math.abs(lon6) > 18e7 || typeof mnc !== "string" || !(mnc === "" || /^\d{2,3}$/.test(mnc)) || use !== "phone" && use !== "unknown") throw new Error(`Mast record ${k} is malformed.`);
    return { tech: "LTE", mcc: "515", mnc: Object.hasOwn(MAST_MNC, mnc) ? MAST_MNC[mnc] : "", area: 0, cell: 0, pci: null, pos: { lat: lat6 / 1e6, lon: lon6 / 1e6 }, rangeM: 0, samples: 0, updated, osm: { id, use } };
  });
}
function decodeCel(bytes) {
  if (bytes.length < HEADER_BYTES) throw new Error("The tower file is too short.");
  for (let i = 0; i < MAGIC.length; i++) if (bytes[i] !== MAGIC.charCodeAt(i)) throw new Error("This is not a tower file (.cel v1).");
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const count = v.getUint32(8, true);
  if (bytes.length !== HEADER_BYTES + count * RECORD_BYTES) throw new Error("The tower file length does not match its record count.");
  const out = new Array(count);
  let prev = null;
  for (let k = 0; k < count; k++) {
    const o = HEADER_BYTES + k * RECORD_BYTES;
    const code = v.getUint8(o), tech = TECH[code];
    if (!tech || v.getUint8(o + 1) !== 0 || v.getUint16(o + 18, true) !== 0) throw new Error(`Tower record ${k} is malformed.`);
    const mnc = v.getUint16(o + 2, true), area = v.getUint32(o + 4, true);
    const cell = v.getUint32(o + 12, true) * U32 + v.getUint32(o + 8, true);
    if (!Number.isSafeInteger(cell)) throw new Error(`Tower record ${k} has an unsafe cell id.`);
    const unit = v.getUint16(o + 16, true);
    const lat6 = v.getInt32(o + 20, true), lon6 = v.getInt32(o + 24, true);
    const key = [mnc, lat6, lon6, code, area, cell];
    if (prev) for (let i = 0; i < 6; i++) {
      if (prev[i] < key[i]) break;
      if (prev[i] > key[i]) throw new Error("The tower records are not sorted.");
    }
    prev = key;
    out[k] = {
      tech,
      mcc: "515",
      mnc: String(mnc).padStart(2, "0"),
      area,
      cell,
      pci: unit === UNIT_NONE ? null : unit,
      pos: { lat: lat6 / 1e6, lon: lon6 / 1e6 },
      rangeM: v.getUint32(o + 28, true),
      samples: v.getUint32(o + 32, true),
      updated: new Date(v.getUint32(o + 36, true) * 1e3)
    };
  }
  return out;
}
function matchServing(t, c, distM) {
  if (t.osm || !c.registered || c.tech !== t.tech || c.mcc !== t.mcc || c.mnc === null || c.mnc.padStart(2, "0") !== t.mnc) return null;
  if (t.op) {
    const mine = (t.op.absorbed ?? []).filter((a) => a.tech === t.tech && a.mnc === t.mnc);
    if (c.cid !== null) return mine.some((a) => a.cell === c.cid && a.area === c.area) ? "exact" : null;
    if (c.pci === null || !mine.some((a) => a.pci !== null && a.pci === c.pci)) return null;
    return distM !== void 0 && Number.isFinite(distM) && distM < PROBABLE_MAX_M ? "probable" : null;
  }
  if (c.cid !== null) return c.cid === t.cell && c.area === t.area ? "exact" : null;
  if (c.pci === null || t.pci === null || c.pci !== t.pci) return null;
  return distM !== void 0 && Number.isFinite(distM) && distM < PROBABLE_MAX_M ? "probable" : null;
}
var MAST_ID, MAST_MNC, MAGIC, HEADER_BYTES, RECORD_BYTES, UNIT_NONE, TECH, U32, PROBABLE_MAX_M;
var init_towers = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/cell/towers.ts"() {
    init_geodesy();
    MAST_ID = /^[nwr]\d+$/;
    MAST_MNC = { "": "", "01": "02", "02": "02", "03": "03", "05": "03", "66": "66" };
    MAGIC = "LRCEL1\0\0";
    HEADER_BYTES = 16;
    RECORD_BYTES = 44;
    UNIT_NONE = 65535;
    TECH = { 1: "GSM", 2: "WCDMA", 3: "LTE", 4: "NR" };
    U32 = 2 ** 32;
    PROBABLE_MAX_M = 1e4;
  }
});

// .claude/worktrees/node_modules/mgrs/dist/mgrs.min.js
var require_mgrs_min = __commonJS({
  ".claude/worktrees/node_modules/mgrs/dist/mgrs.min.js"(exports, module) {
    !(function(e, t) {
      "object" == typeof exports && "undefined" != typeof module ? t(exports) : "function" == typeof define && define.amd ? define(["exports"], t) : t((e = e || self).mgrs = {});
    })(exports, (function(e) {
      "use strict";
      const t = 65, r = 73, n = 79;
      function o(e2) {
        return e2 * (Math.PI / 180);
      }
      function a(e2) {
        return e2 / Math.PI * 180;
      }
      function i(e2) {
        const t2 = e2.northing, r2 = e2.easting, { zoneLetter: n2, zoneNumber: o2 } = e2;
        if (o2 < 0 || o2 > 60) return null;
        const s2 = 6378137, c2 = (1 - Math.sqrt(0.99330562)) / (1 + Math.sqrt(0.99330562)), f2 = r2 - 5e5;
        let h2 = t2;
        n2 < "N" && (h2 -= 1e7);
        const u = 6 * (o2 - 1) - 180 + 3, l = h2 / 0.9996 / 6367449145945056e-9, b = l + (3 * c2 / 2 - 27 * c2 * c2 * c2 / 32) * Math.sin(2 * l) + (21 * c2 * c2 / 16 - 55 * c2 * c2 * c2 * c2 / 32) * Math.sin(4 * l) + 151 * c2 * c2 * c2 / 96 * Math.sin(6 * l), d = s2 / Math.sqrt(1 - 669438e-8 * Math.sin(b) * Math.sin(b)), M = Math.tan(b) * Math.tan(b), g = 0.006739496752268451 * Math.cos(b) * Math.cos(b), p = 0.99330562 * s2 / Math.pow(1 - 669438e-8 * Math.sin(b) * Math.sin(b), 1.5), w = f2 / (0.9996 * d);
        let y = b - d * Math.tan(b) / p * (w * w / 2 - (5 + 3 * M + 10 * g - 4 * g * g - 0.06065547077041606) * w * w * w * w / 24 + (61 + 90 * M + 298 * g + 45 * M * M - 1.6983531815716497 - 3 * g * g) * w * w * w * w * w * w / 720);
        y = a(y);
        let m, A = (w - (1 + 2 * M + g) * w * w * w / 6 + (5 - 2 * g + 28 * M - 3 * g * g + 0.05391597401814761 + 24 * M * M) * w * w * w * w * w / 120) / Math.cos(b);
        if (A = u + a(A), "number" == typeof e2.accuracy) {
          const t3 = i({ northing: e2.northing + e2.accuracy, easting: e2.easting + e2.accuracy, zoneLetter: e2.zoneLetter, zoneNumber: e2.zoneNumber });
          m = { top: t3.lat, right: t3.lon, bottom: y, left: A };
        } else m = { lat: y, lon: A };
        return m;
      }
      function s(e2) {
        if (e2 <= 84 && e2 >= 72) return "X";
        if (e2 < 72 && e2 >= -80) {
          const t2 = 8, r2 = -80;
          return "CDEFGHJKLMNPQRSTUVWX"[Math.floor((e2 - r2) / t2)];
        }
        return e2 > 84 || e2 < -80 ? "Z" : void 0;
      }
      function c(e2) {
        let t2 = e2 % 6;
        return 0 === t2 && (t2 = 6), t2;
      }
      function f(e2) {
        if (e2 && 0 === e2.length) throw new TypeError("MGRSPoint coverting from nothing");
        e2 = e2.replace(/ /g, "");
        const { length: o2 } = e2;
        let a2, i2 = null, s2 = "", f2 = 0;
        for (; !/[A-Z]/.test(a2 = e2.charAt(f2)); ) {
          if (f2 >= 2) throw new Error("MGRSPoint bad conversion from: " + e2);
          s2 += a2, f2++;
        }
        const u = parseInt(s2, 10);
        if (0 === f2 || f2 + 3 > o2) throw new Error("MGRSPoint bad conversion from " + e2);
        const l = e2.charAt(f2++);
        if (l <= "A" || "B" === l || "Y" === l || l >= "Z" || "I" === l || "O" === l) throw new Error(`MGRSPoint zone letter ${l} not handled: ${e2}`);
        i2 = e2.substring(f2, f2 += 2);
        const b = c(u), d = (function(e3, o3) {
          let a3 = "AJSAJS".charCodeAt(o3 - 1), i3 = 1e5, s3 = false;
          for (; a3 !== e3.charCodeAt(0); ) {
            if (a3++, a3 === r && a3++, a3 === n && a3++, a3 > 90) {
              if (s3) throw new Error("Bad character: " + e3);
              a3 = t, s3 = true;
            }
            i3 += 1e5;
          }
          return i3;
        })(i2.charAt(0), b);
        let M = (function(e3, o3) {
          if (e3 > "V") throw new TypeError("MGRSPoint given invalid Northing " + e3);
          let a3 = "AFAFAF".charCodeAt(o3 - 1), i3 = 0, s3 = false;
          for (; a3 !== e3.charCodeAt(0); ) {
            if (a3++, a3 === r && a3++, a3 === n && a3++, a3 > 86) {
              if (s3) throw new Error("Bad character: " + e3);
              a3 = t, s3 = true;
            }
            i3 += 1e5;
          }
          return i3;
        })(i2.charAt(1), b);
        for (; M < h(l); ) M += 2e6;
        const g = o2 - f2;
        if (g % 2 != 0) throw new Error("MGRSPoint has to have an even number\nof digits after the zone letter and two 100km letters - front\nhalf for easting meters, second half for\nnorthing meters " + e2);
        const p = g / 2;
        let w = 0, y = 0;
        const m = 1e5 / Math.pow(10, p);
        if (p > 0) {
          const t2 = e2.substring(f2, f2 + p);
          w = parseFloat(t2) * m;
          const r2 = e2.substring(f2 + p);
          y = parseFloat(r2) * m;
        }
        return { easting: w + d, northing: y + M, zoneLetter: l, zoneNumber: u, accuracy: m };
      }
      function h(e2) {
        let t2;
        switch (e2) {
          case "C":
            t2 = 11e5;
            break;
          case "D":
            t2 = 2e6;
            break;
          case "E":
            t2 = 28e5;
            break;
          case "F":
            t2 = 37e5;
            break;
          case "G":
            t2 = 46e5;
            break;
          case "H":
            t2 = 55e5;
            break;
          case "J":
            t2 = 64e5;
            break;
          case "K":
            t2 = 73e5;
            break;
          case "L":
            t2 = 82e5;
            break;
          case "M":
            t2 = 91e5;
            break;
          case "N":
            t2 = 0;
            break;
          case "P":
            t2 = 8e5;
            break;
          case "Q":
            t2 = 17e5;
            break;
          case "R":
            t2 = 26e5;
            break;
          case "S":
            t2 = 35e5;
            break;
          case "T":
            t2 = 44e5;
            break;
          case "U":
            t2 = 53e5;
            break;
          case "V":
            t2 = 62e5;
            break;
          case "W":
            t2 = 7e6;
            break;
          case "X":
            t2 = 79e5;
            break;
          default:
            t2 = -1;
        }
        if (t2 >= 0) return t2;
        throw new TypeError("Invalid zone letter: " + e2);
      }
      e.forward = function(e2, a2) {
        if (a2 = "number" == typeof a2 ? a2 : 5, !Array.isArray(e2)) throw new TypeError("forward did not receive an array");
        if ("string" == typeof e2[0] || "string" == typeof e2[1]) throw new TypeError("forward received an array of strings, but it only accepts an array of numbers.");
        const [i2, f2] = e2;
        if (i2 < -180 || i2 > 180) throw new TypeError("forward received an invalid longitude of " + i2);
        if (f2 < -90 || f2 > 90) throw new TypeError("forward received an invalid latitude of " + f2);
        if (f2 < -80 || f2 > 84) throw new TypeError(`forward received a latitude of ${f2}, but this library does not support conversions of points in polar regions below 80\xB0S and above 84\xB0N`);
        return (function(e3, o2) {
          const a3 = "00000" + e3.easting, i3 = "00000" + e3.northing;
          return e3.zoneNumber + e3.zoneLetter + (function(e4, o3, a4) {
            const i4 = c(a4), s2 = Math.floor(e4 / 1e5), f3 = Math.floor(o3 / 1e5) % 20;
            return (function(e5, o4, a5) {
              const i5 = a5 - 1, s3 = "AJSAJS".charCodeAt(i5), c2 = "AFAFAF".charCodeAt(i5);
              let f4 = s3 + e5 - 1, h2 = c2 + o4, u = false;
              f4 > 90 && (f4 = f4 - 90 + t - 1, u = true);
              (f4 === r || s3 < r && f4 > r || (f4 > r || s3 < r) && u) && f4++;
              (f4 === n || s3 < n && f4 > n || (f4 > n || s3 < n) && u) && (f4++, f4 === r && f4++);
              f4 > 90 && (f4 = f4 - 90 + t - 1);
              h2 > 86 ? (h2 = h2 - 86 + t - 1, u = true) : u = false;
              (h2 === r || c2 < r && h2 > r || (h2 > r || c2 < r) && u) && h2++;
              (h2 === n || c2 < n && h2 > n || (h2 > n || c2 < n) && u) && (h2++, h2 === r && h2++);
              h2 > 86 && (h2 = h2 - 86 + t - 1);
              return String.fromCharCode(f4) + String.fromCharCode(h2);
            })(s2, f3, i4);
          })(e3.easting, e3.northing, e3.zoneNumber) + a3.substr(a3.length - 5, o2) + i3.substr(i3.length - 5, o2);
        })((function(e3) {
          const t2 = e3.lat, r2 = e3.lon, n2 = 6378137, a3 = o(t2), i3 = o(r2);
          let c2;
          c2 = Math.floor((r2 + 180) / 6) + 1, 180 === r2 && (c2 = 60);
          t2 >= 56 && t2 < 64 && r2 >= 3 && r2 < 12 && (c2 = 32);
          t2 >= 72 && t2 < 84 && (r2 >= 0 && r2 < 9 ? c2 = 31 : r2 >= 9 && r2 < 21 ? c2 = 33 : r2 >= 21 && r2 < 33 ? c2 = 35 : r2 >= 33 && r2 < 42 && (c2 = 37));
          const f3 = o(6 * (c2 - 1) - 180 + 3), h2 = n2 / Math.sqrt(1 - 669438e-8 * Math.sin(a3) * Math.sin(a3)), u = Math.tan(a3) * Math.tan(a3), l = 0.006739496752268451 * Math.cos(a3) * Math.cos(a3), b = Math.cos(a3) * (i3 - f3), d = n2 * (0.9983242984503243 * a3 - 0.002514607064228144 * Math.sin(2 * a3) + 2639046602129982e-21 * Math.sin(4 * a3) - 3418046101696858e-24 * Math.sin(6 * a3)), M = 0.9996 * h2 * (b + (1 - u + l) * b * b * b / 6 + (5 - 18 * u + u * u + 72 * l - 0.39089081163157013) * b * b * b * b * b / 120) + 5e5;
          let g = 0.9996 * (d + h2 * Math.tan(a3) * (b * b / 2 + (5 - u + 9 * l + 4 * l * l) * b * b * b * b / 24 + (61 - 58 * u + u * u + 600 * l - 2.2240339282485886) * b * b * b * b * b * b / 720));
          t2 < 0 && (g += 1e7);
          return { northing: Math.trunc(g), easting: Math.trunc(M), zoneNumber: c2, zoneLetter: s(t2) };
        })({ lat: f2, lon: i2 }), a2);
      }, e.getLetterDesignator = s, e.inverse = function(e2) {
        const t2 = i(f(e2.toUpperCase()));
        return "number" == typeof t2.lat && "number" == typeof t2.lon ? [t2.lon, t2.lat, t2.lon, t2.lat] : [t2.left, t2.bottom, t2.right, t2.top];
      }, e.toPoint = function(e2) {
        if ("" === e2) throw new TypeError("toPoint received a blank string");
        const t2 = i(f(e2.toUpperCase()));
        return "number" == typeof t2.lat && "number" == typeof t2.lon ? [t2.lon, t2.lat] : [(t2.left + t2.right) / 2, (t2.top + t2.bottom) / 2];
      }, Object.defineProperty(e, "__esModule", { value: true });
    }));
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/geo/mgrs.ts
var import_mgrs, E2, RAD, EP2, M0;
var init_mgrs = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/geo/mgrs.ts"() {
    import_mgrs = __toESM(require_mgrs_min(), 1);
    E2 = 0.0066943799901413165;
    RAD = Math.PI / 180;
    EP2 = E2 / (1 - E2);
    M0 = 1 - E2 / 4 - 3 * E2 ** 2 / 64 - 5 * E2 ** 3 / 256;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/cell/operators.ts
var NAMES, HUES;
var init_operators = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/cell/operators.ts"() {
    NAMES = Object.freeze({
      "515-02": "Globe",
      "515-03": "Smart",
      "515-66": "DITO",
      "515-01": "Globe (G Starlink)"
    });
    HUES = Object.freeze({ "515-01": "globe", "515-02": "globe", "515-03": "smart", "515-05": "smart", "515-66": "dito" });
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/cell/tower-view.ts
var TOWER_TEXT;
var init_tower_view = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/cell/tower-view.ts"() {
    init_mgrs();
    init_towers();
    init_operators();
    TOWER_TEXT = {
      noPack: "Download LUZON in MORE, MAPS to see towers.",
      noFix: "Nearest towers need a GPS fix.",
      none: "No known towers near this position.",
      estimated: "Tower positions are crowd estimates and may be off.",
      exact: "Your phone is using this cell.",
      probable: "Probably this cell.",
      few: "few reports",
      /** Beside every tower grid: the pack's position is an estimate. */
      position: "estimated position",
      /** Beside the grid of a tower from the Smart and Globe site lists. */
      operatorPosition: "position from the operator's site list"
    };
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/cell/tower-model.ts
function servingCellFor(tower, cells, distM) {
  return cells.find((c) => !c.stale && matchServing(tower, c, distM) === "exact");
}
function listedBands(tower) {
  const re = BAND_OF_TECH[tower.tech];
  if (!tower.op || !re) return [];
  const all = [...new Set(tower.op.sectors.flatMap((c) => c.bands).filter((b) => re.test(b) && BAND_MHZ[b] !== void 0))];
  return all.sort((a, b) => BAND_MHZ[b] - BAND_MHZ[a]);
}
function sectorDirections(op, band) {
  const carrying = op.sectors.filter((c) => c.bands.includes(band));
  const dirs = (carrying.length ? carrying : op.sectors).flatMap((c) => c.azimuthDeg === null ? [] : [c.azimuthDeg]);
  return dirs.length ? [...new Set(dirs)] : null;
}
function buildSite(tower, o) {
  if (tower.tech !== "LTE" && tower.tech !== "NR" && tower.tech !== "GSM") return { state: "unsupported", text: TOWER_MODEL_TEXT.unsupported };
  if (tower.op?.indoor) return { state: "unsupported", text: TOWER_MODEL_TEXT.indoor };
  const cell = o.cell?.band ? servingCellFor(tower, [o.cell]) : void 0;
  const cellBand = tower.tech === "GSM" && (cell?.band === "900" || cell?.band === "1800") ? `GSM${cell.band}` : cell?.band;
  const listed = listedBands(tower)[0];
  const band = o.band ?? cellBand ?? listed ?? DEFAULT_BAND[tower.tech];
  const bandSource = o.band != null ? "picked" : cell ? "serving" : listed ? "listed" : "assumed";
  if (tower.tech === "LTE" && !/^B\d+$/.test(band) || tower.tech === "NR" && !/^n\d+$/.test(band) || tower.tech === "GSM" && !/^GSM(900|1800)$/.test(band)) return { state: "no-profile", text: NO_PROFILE_MESSAGE };
  const profile2 = profileForBand(band);
  const nominal = BAND_MHZ[band];
  if (!profile2 || nominal === void 0) return { state: "no-profile", text: NO_PROFILE_MESSAGE };
  const own = cell && cellBand === band ? cell : void 0;
  const freqMHz = own && own.freqMHz !== null ? own.freqMHz : nominal;
  let bandwidthMHz = tower.tech === "GSM" ? 0.2 : own && own.bandwidthKHz !== null ? own.bandwidthKHz / 1e3 : null;
  if (bandwidthMHz !== null) {
    try {
      rePowerDbm(0, bandwidthMHz, tower.tech, band);
    } catch {
      bandwidthMHz = null;
    }
  }
  let site = siteFromProfile(profile2, { id: towerKey(tower), pos: tower.pos, tech: tower.tech, band, freqMHz, bandwidthMHz });
  const listedHeight = tower.op?.heightM != null && o.edit?.heightM === void 0;
  if (tower.op) {
    site.sectorsDeg = sectorDirections(tower.op, band);
    if (tower.op.heightM != null) {
      const [lo, hi] = SITE_EDIT_LIMITS.heightM;
      site.heightM = Math.min(hi, Math.max(lo, tower.op.heightM));
    }
  }
  if (o.edit && Object.keys(o.edit).length) {
    try {
      site = editSite(site, o.edit);
    } catch (e) {
      return { state: "bad-edit", text: e instanceof Error ? e.message : "Those values are not allowed." };
    }
  }
  return { state: "ok", site, profile: profile2, bandSource, heightSource: listedHeight ? "listed" : "assumed" };
}
var TOWER_MODEL_TEXT, BAND_MHZ, BAND_CHOICES, DEFAULT_BAND, towerKey, BAND_OF_TECH;
var init_tower_model = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/cell/tower-model.ts"() {
    init_towers();
    init_tower_view();
    init_cell_budget();
    init_profiles();
    TOWER_MODEL_TEXT = {
      chip: "MODELLED FROM TYPICAL SETTINGS",
      assumedBand: "Band not recorded, so solid colours show the shortest-reach band and the light hatch shows where a low band may reach.",
      unsupported: "Most 3G here is switched off, so this tower is not drawn.",
      noProfile: NO_PROFILE_MESSAGE,
      directionUnknown: "Direction unknown, conservative.",
      estimated: "estimated",
      disagrees: "Model disagrees with your readings.",
      pickOne: "Pick at least one tower that can be modelled.",
      osmSource: "Mapped in OpenStreetMap; its technology and band are not recorded, so LTE on the shortest-reach band is shown.",
      osmUseUnknown: "OpenStreetMap does not say this mast carries phone service.",
      networkUnknown: "Network not recorded",
      mappedPosition: "mapped position",
      indoor: "Indoor system; it does not serve the outdoors.",
      operatorPosition: TOWER_TEXT.operatorPosition,
      omni: "Omni antenna"
    };
    BAND_MHZ = Object.freeze({
      GSM900: 947.5,
      GSM1800: 1842.5,
      B1: 2140,
      B3: 1842.5,
      B5: 881.5,
      B8: 942.5,
      B28: 780,
      B38: 2595,
      B40: 2350,
      B41: 2593,
      B42: 3500,
      n1: 2140,
      n3: 1842.5,
      n5: 881.5,
      n8: 942.5,
      n28: 780,
      n40: 2350,
      n41: 2593,
      n78: 3500
    });
    BAND_CHOICES = Object.freeze([...CELL_PROFILES, ...GSM_PROFILES].flatMap((p) => p.bands));
    DEFAULT_BAND = { LTE: "B42", NR: "n78", GSM: "GSM1800" };
    towerKey = (t) => t.osm ? `osm:${t.osm.id}` : t.op ? `op:${t.mcc}-${t.mnc}:${t.tech}:${Math.round(t.pos.lat * 1e6)},${Math.round(t.pos.lon * 1e6)}` : `${t.tech}:${t.mcc}-${t.mnc}:${t.area}:${t.cell}`;
    BAND_OF_TECH = { LTE: /^B\d+$/, GSM: /^GSM(900|1800)$/ };
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/rf/direct-mode.ts
var init_direct_mode = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/rf/direct-mode.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/format-core.ts
var init_format_core = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/format-core.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/format.ts
var init_format = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/format.ts"() {
    init_label();
    init_direct_mode();
    init_format_core();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/copy/cover.ts
var BUILDING_LOSS_NOTE;
var init_cover = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/copy/cover.ts"() {
    init_format();
    init_coverage_area();
    BUILDING_LOSS_NOTE = "Building loss is included where the map shows towns.";
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/cell/tower-coverage.ts
function reachCaps(r, sites) {
  const [[, north], , [, south]] = r.bounds;
  const cellM = (north - south) * 111195 / r.gridPx * Math.SQRT2;
  return usableReachM(r, sites).map((d) => Math.max(MIN_REACH_M, d * 1.25 + 2 * cellM));
}
function reachBandFor(tower, built) {
  if (built.state !== "ok") return null;
  if (built.bandSource === "assumed") return LOW_BAND[tower.tech] ?? null;
  if (built.bandSource === "listed") {
    const low = listedBands(tower).at(-1);
    return low && low !== built.site.band ? low : null;
  }
  return null;
}
var TOWER_COVERAGE_NOTE, MIN_REACH_M, LOW_BAND;
var init_tower_coverage = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/cell/tower-coverage.ts"() {
    init_svelte_store();
    init_towers();
    init_tower_model();
    init_operators();
    init_cover();
    init_tier();
    init_cell_coverage();
    TOWER_COVERAGE_NOTE = `Estimated phone signal from this tower; real coverage depends on settings the tower data does not record. ${BUILDING_LOSS_NOTE}`;
    MIN_REACH_M = 3e3;
    LOW_BAND = Object.freeze({ LTE: "B28", NR: "n28", GSM: "GSM900" });
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/cell/batch-coverage.ts
async function coverBatch(batch, tierName, run, o) {
  const tier = TIERS[tierName];
  const rows = batch.flatMap((t) => {
    const b = buildSite(t, {});
    return b.state === "ok" ? [{ tower: t, built: b }] : [];
  });
  if (!rows.length) return { main: null, reach: null };
  const withTech = (r, req2) => r.technologies ? r : { ...r, technologies: req2.sites.map((s) => s.tech) };
  const req = {
    sites: rows.map((r) => r.built.site),
    phone: { heightM: 1.5, gainDbi: Math.min(...rows.map((r) => r.built.profile.phoneGainDbi)), bodyLossDb: Math.max(...rows.map((r) => r.built.profile.bodyLossDb)), inForest: false },
    radials: tier.radials,
    stepM: tier.stepM,
    gridPx: tier.gridPx,
    floorDbm: -140
  };
  const quick = await run({ ...req, radials: 180, stepM: 180 });
  if ("cancelled" in quick) throw new Error("The coverage run was cancelled by the engine.");
  const fine = await run({ ...req, reachM: reachCaps(quick, req.sites) });
  if ("cancelled" in fine) throw new Error("The coverage run was cancelled by the engine.");
  const out = { main: withTech(fine, req), reach: null };
  const low = o.reach ? rows.flatMap((r) => {
    const band = reachBandFor(r.tower, r.built);
    if (!band) return [];
    const b = buildSite(r.tower, { band });
    return b.state === "ok" ? [b] : [];
  }) : [];
  if (low.length) {
    const lowReq = {
      ...req,
      sites: low.map((b) => b.site),
      radials: 180,
      stepM: 180,
      phone: { ...req.phone, gainDbi: Math.min(...low.map((b) => b.profile.phoneGainDbi)), bodyLossDb: Math.max(...low.map((b) => b.profile.bodyLossDb)) }
    };
    try {
      const r = await run(lowReq);
      if ("cancelled" in r) out.reachFailed = true;
      else out.reach = withTech(r, lowReq);
    } catch {
      out.reachFailed = true;
    }
  }
  return out;
}
var init_batch_coverage = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/cell/batch-coverage.ts"() {
    init_tower_model();
    init_tower_coverage();
    init_tier();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/landcover/reader.ts
var LandCoverReader;
var init_reader2 = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/landcover/reader.ts"() {
    init_lcv();
    init_tile();
    LandCoverReader = class {
      constructor(src, cacheBytes, opts = {}) {
        this.src = src;
        this.cacheBytes = cacheBytes;
        this.missTtlMs = opts.missTtlMs ?? 6e4;
        this.now = opts.now ?? Date.now;
      }
      src;
      cacheBytes;
      cache = /* @__PURE__ */ new Map();
      inFlight = /* @__PURE__ */ new Map();
      bytes = 0;
      misses = /* @__PURE__ */ new Map();
      missTtlMs;
      now;
      /** The decoded tile (cached), or null when the pack has none. Source errors reject. */
      async tile(key) {
        const hit = this.cache.get(key);
        if (hit) {
          this.cache.delete(key);
          this.cache.set(key, hit);
          return hit;
        }
        const missUntil = this.misses.get(key);
        if (missUntil !== void 0) {
          if (this.now() < missUntil) return null;
          this.misses.delete(key);
        }
        const pending = this.inFlight.get(key);
        if (pending) return pending;
        const promise = (async () => {
          try {
            const raw = await this.src.get(key);
            const t = raw ? decodeLcv(raw) : null;
            if (t) {
              this.cache.set(key, t);
              this.bytes += t.data.byteLength;
              while (this.bytes > this.cacheBytes && this.cache.size > 1) {
                const [k, v] = this.cache.entries().next().value;
                this.cache.delete(k);
                this.bytes -= v.data.byteLength;
              }
            } else this.misses.set(key, this.now() + this.missTtlMs);
            return t;
          } finally {
            this.inFlight.delete(key);
          }
        })();
        this.inFlight.set(key, promise);
        return promise;
      }
      /** WorldCover class at p; null = no land cover data (pack lacks it, sea, or no-data cell). */
      async classAt(p) {
        const t = await this.tile(tileKey(p.lat, p.lon));
        return t ? classAt(t, p.lat, p.lon) : null;
      }
    };
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/terrain/forest.ts
function decodeLbe(compressed) {
  const raw = decompress(compressed);
  if (raw.length < 16 || String.fromCharCode(...raw.subarray(0, 4)) !== "LBE1") throw new Error("Invalid LBE1 header");
  const v = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const latSW = v.getInt16(4, true), lonSW = v.getInt16(6, true), size = v.getUint16(8, true);
  if (latSW < -90 || latSW >= 90 || lonSW < -180 || lonSW >= 180 || raw.subarray(10, 16).some((x) => x !== 0)) throw new Error("Invalid LBE1 header");
  if (size < 2 || size > 3601 || raw.length !== 16 + size * size || raw.subarray(16).some((x) => x > 60 && x !== 255)) throw new Error("Invalid LBE1 data");
  return { latSW, lonSW, size, data: raw.slice(16) };
}
var ForestReader;
var init_forest2 = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/terrain/forest.ts"() {
    init_esm();
    init_drop();
    ForestReader = class extends DropReader {
      constructor(src, cacheBytes) {
        super(src, cacheBytes, {}, decodeLbe);
      }
    };
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/packs/manifest.ts
function parseManifest(j) {
  if (!j || !isValidRegion(j.region)) throw new Error("Manifest has an invalid region id");
  if (!Array.isArray(j.files)) throw new Error("Manifest has no files list");
  if (j.seaTiles !== void 0 && (!Array.isArray(j.seaTiles) || !j.seaTiles.every(isTileKey)))
    throw new Error("Manifest has invalid seaTiles entries");
  if (j.kind === "ground" && !j.region.endsWith("-ground")) throw new Error("Ground manifest has an invalid region id");
  if (j.kind === "ground" && j.seaTiles?.length) throw new Error("Ground manifest cannot contain seaTiles");
  const paths = j.kind === "ground" ? GROUND_RE : FILE_RE;
  for (const f of j.files) {
    if (!f || typeof f.path !== "string" || !paths.test(f.path)) throw new Error(`Manifest has an invalid file path: ${f?.path}`);
    if (typeof f.bytes !== "number" || !Number.isFinite(f.bytes) || f.bytes < 0) throw new Error(`Manifest has invalid bytes for ${f.path}`);
    if (typeof f.sha256 !== "string" || !SHA_RE.test(f.sha256)) throw new Error(`Manifest has invalid sha256 for ${f.path}`);
  }
  return { seaTiles: [], ...j };
}
var REGION_RE, FILE_RE, GROUND_RE, TILE_RE, SHA_RE, isValidRegion, isTileKey;
var init_manifest = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/packs/manifest.ts"() {
    REGION_RE = /^[A-Za-z0-9_-]+$/;
    FILE_RE = /^(terrain\/[NS]\d{2}[EW]\d{3}\.lrt|landcover\/[NS]\d{2}[EW]\d{3}\.lcv|forest\/[NS]\d{2}[EW]\d{3}\.lbe|forest\/ATTRIBUTION\.txt|topo\.pmtiles|cells\/515\.cel|cells\/ATTRIBUTION\.txt|masts\/ph\.json|masts\/ATTRIBUTION\.txt|sites\/ph\.json|sites\/ATTRIBUTION\.txt|hf\/ssn\.json|coverage\/meta\.json|coverage\/(smart|globe|dito)\/(main|reach)\/[NS]\d{2}[EW]\d{3}\.lcc)$/;
    GROUND_RE = /^bare\/([NS]\d{2}[EW]\d{3}\.drp|ATTRIBUTION\.txt)$/;
    TILE_RE = /^[NS]\d{2}[EW]\d{3}$/;
    SHA_RE = /^[0-9a-fA-F]{64}$/;
    isValidRegion = (r) => typeof r === "string" && REGION_RE.test(r);
    isTileKey = (k) => typeof k === "string" && TILE_RE.test(k);
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/packs/zstd-store.ts
function zstdFrameStore(payload) {
  const MAX2 = 128 * 1024, blocks = Math.max(1, Math.ceil(payload.length / MAX2));
  const out = new Uint8Array(4 + 1 + 8 + blocks * 3 + payload.length);
  const v = new DataView(out.buffer);
  v.setUint32(0, 4247762216, true);
  out[4] = 224;
  v.setBigUint64(5, BigInt(payload.length), true);
  let o = 13;
  for (let i = 0; i < blocks; i++) {
    const chunk = payload.subarray(i * MAX2, Math.min(payload.length, (i + 1) * MAX2));
    const last = i === blocks - 1 ? 1 : 0;
    const hdr = chunk.length << 3 | 0 << 1 | last;
    out[o] = hdr & 255;
    out[o + 1] = hdr >> 8 & 255;
    out[o + 2] = hdr >> 16 & 255;
    o += 3;
    out.set(chunk, o);
    o += chunk.length;
  }
  return out;
}
var init_zstd_store = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/packs/zstd-store.ts"() {
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/terrain/sea-tile.ts
function seaTile(key) {
  const lat = (key[0] === "N" ? 1 : -1) * Number(key.slice(1, 3)), lon = (key[3] === "E" ? 1 : -1) * Number(key.slice(4, 7));
  return zstdFrameStore(encodeTilePayload({ latSW: lat, lonSW: lon, size: 2, data: new Int16Array(4) }));
}
var init_sea_tile = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/terrain/sea-tile.ts"() {
    init_tile();
    init_zstd_store();
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/cell/operator-sites.ts
function decodeSites(bytes) {
  let j;
  try {
    j = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new Error(NOT_SITES);
  }
  if (!j || j.format !== "LRSITE1" || !Number.isInteger(j.built) || !Array.isArray(j.sites)) throw new Error(NOT_SITES);
  const updated = new Date(j.built * 1e3);
  return j.sites.map((s, k) => {
    const [lat6, lon6, mnc, indoor, h, sectors] = Array.isArray(s) && s.length === 6 ? s : [];
    const bad = () => new Error(`Site record ${k} is malformed.`);
    if (!Number.isInteger(lat6) || !Number.isInteger(lon6) || Math.abs(lat6) > 9e7 || Math.abs(lon6) > 18e7) throw bad();
    if (typeof mnc !== "string" || !/^\d{2,3}$/.test(mnc) || indoor !== 0 && indoor !== 1) throw bad();
    if (h !== null && !(typeof h === "number" && Number.isFinite(h) && h > 0 && h <= 500)) throw bad();
    if (!Array.isArray(sectors) || sectors.length === 0) throw bad();
    const out = sectors.map((c) => {
      const [az, bands] = Array.isArray(c) && c.length === 2 ? c : [];
      if (az !== null && !(typeof az === "number" && Number.isFinite(az) && az >= 0 && az < 360)) throw bad();
      if (!Array.isArray(bands) || bands.length === 0 || bands.some((b) => typeof b !== "string" || !BANDS.has(b))) throw bad();
      return { azimuthDeg: az, bands };
    });
    return { pos: { lat: lat6 / 1e6, lon: lon6 / 1e6 }, mnc, op: { indoor: indoor === 1, heightM: h, sectors: out }, updated };
  });
}
function mergeOperatorSites(towers, sites, radiusM = ABSORB_M) {
  if (!sites.length) return [...towers];
  const key = (lat, lon) => `${Math.floor(lat / CELL_DEG)},${Math.floor(lon / CELL_DEG)}`;
  const grid = /* @__PURE__ */ new Map();
  sites.forEach((s, i) => {
    if (s.op.indoor) return;
    const k = key(s.pos.lat, s.pos.lon);
    (grid.get(k) ?? grid.set(k, []).get(k)).push(i);
  });
  const techs = sites.map((s) => new Set(s.op.sectors.flatMap((c) => c.bands.map(TECH_OF_BAND))));
  const kept = [];
  const absorbed = sites.map(() => []);
  for (const t of towers) {
    if (t.osm || t.op) {
      kept.push(t);
      continue;
    }
    let best = -1, bestD = radiusM;
    const la = Math.floor(t.pos.lat / CELL_DEG), lo = Math.floor(t.pos.lon / CELL_DEG);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      for (const i of grid.get(`${la + dy},${lo + dx}`) ?? []) {
        if (sites[i].mnc !== t.mnc) continue;
        const d = distanceM(t.pos, sites[i].pos);
        if (d <= bestD) {
          best = i;
          bestD = d;
        }
      }
    }
    if (best < 0) {
      kept.push(t);
      continue;
    }
    if (t.tech === "LTE" || t.tech === "NR" || t.tech === "GSM") {
      techs[best].add(t.tech);
      absorbed[best].push({ tech: t.tech, mnc: t.mnc, area: t.area, cell: t.cell, pci: t.pci });
    }
  }
  const added = [];
  sites.forEach((s, i) => {
    const op = absorbed[i].length ? { ...s.op, absorbed: absorbed[i] } : s.op;
    for (const tech of TECH_ORDER) if (techs[i].has(tech)) added.push({ tech, mcc: "515", mnc: s.mnc, area: 0, cell: 0, pci: null, pos: s.pos, rangeM: 0, samples: 0, updated: s.updated, op });
  });
  return kept.concat(added);
}
var BANDS, NOT_SITES, ABSORB_M, TECH_OF_BAND, TECH_ORDER, CELL_DEG;
var init_operator_sites = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/cell/operator-sites.ts"() {
    init_geodesy();
    BANDS = /* @__PURE__ */ new Set(["GSM900", "GSM1800", "B28", "B5", "B3", "B1", "B40", "B41", "B42"]);
    NOT_SITES = "This is not a site file (LRSITE1).";
    ABSORB_M = 400;
    TECH_OF_BAND = (b) => b.startsWith("GSM") ? "GSM" : "LTE";
    TECH_ORDER = ["GSM", "LTE", "NR"];
    CELL_DEG = 0.01;
  }
});

// .claude/worktrees/tower-ridge/app/src/lib/cell/tower-combine.ts
function combineTowerFiles(cells, masts, sites = null) {
  if (!cells && !masts && !sites) return { state: "none" };
  let towers = [];
  if (cells) {
    try {
      towers = decodeCel(cells);
    } catch (e) {
      console.error("tower pack:", e);
      return { state: "error", text: PACK_UNREADABLE };
    }
  }
  if (masts) {
    try {
      towers = towers.concat(decodeMasts(masts));
    } catch (e) {
      console.error("mast pack:", e);
      if (!cells) return { state: "error", text: PACK_UNREADABLE };
    }
  }
  if (sites) {
    try {
      towers = mergeOperatorSites(towers, decodeSites(sites));
    } catch (e) {
      console.error("site pack:", e);
      if (!cells && !masts) return { state: "error", text: PACK_UNREADABLE };
    }
  }
  return { state: "ok", towers };
}
var PACK_ID, MASTS_ID, SITES_ID, PACK_UNREADABLE;
var init_tower_combine = __esm({
  ".claude/worktrees/tower-ridge/app/src/lib/cell/tower-combine.ts"() {
    init_towers();
    init_operator_sites();
    PACK_ID = "cells-ph";
    MASTS_ID = "masts-ph";
    SITES_ID = "sites-ph";
    PACK_UNREADABLE = "The cell tower download couldn't be read; delete it in MORE, MAPS and download it again.";
  }
});

// .claude/worktrees/tower-ridge/tools/los-ai/src/engine.ts
import { readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
async function readManifests(dir) {
  let names;
  try {
    names = (await readdir(dir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
  } catch {
    return [];
  }
  const out = [];
  for (const name of names) {
    for (const file of ["pack.json", "manifest.json"]) {
      try {
        const m = parseManifest(JSON.parse(await readFile(join(dir, name, file), "utf8")));
        if (m.region === name && isTerrainRegion(m)) out.push(m);
        break;
      } catch {
      }
    }
  }
  return out;
}
async function readIfThere(path) {
  try {
    return new Uint8Array(await readFile(path));
  } catch (e) {
    if (missing(e)) return null;
    throw e;
  }
}
async function openEngine(dir) {
  const root = resolve(dir);
  const regions = await readManifests(root);
  const cacheBytes = TIERS.high.cacheMB * 1024 * 1024;
  const hasForest = (m) => m.files.some((f) => f.path.startsWith("forest/") && f.path.endsWith(".lbe"));
  const forestRegions = regions.filter(hasForest);
  const reader = new TerrainReader(new FileTileSource(root, regions, "terrain"), cacheBytes);
  const land = new LandCoverReader(new FileTileSource(root, regions, "landcover"), Math.max(1, TIERS.high.cacheMB / 4) * 1024 * 1024);
  const forest = forestRegions.length ? new ForestReader(new FileTileSource(root, forestRegions, "forest"), Math.max(1, TIERS.high.cacheMB / 4) * 1024 * 1024) : null;
  let towers = null;
  return {
    dir: root,
    regions,
    reader,
    land,
    forest,
    hasTile: (key) => reader.hasTile(key),
    towers: () => towers ??= (async () => {
      try {
        const [cells, masts, sites] = await Promise.all([
          readIfThere(join(root, PACK_ID, "cells", "515.cel")),
          readIfThere(join(root, MASTS_ID, "masts", "ph.json")).catch(() => null),
          readIfThere(join(root, SITES_ID, "sites", "ph.json")).catch(() => null)
        ]);
        return combineTowerFiles(cells, masts, sites);
      } catch (e) {
        console.error("tower pack:", e);
        return { state: "error", text: "The cell tower files couldn't be read; fetch them again with packs fetch." };
      }
    })()
  };
}
var EXT, missing, FileTileSource, isTerrainRegion;
var init_engine = __esm({
  ".claude/worktrees/tower-ridge/tools/los-ai/src/engine.ts"() {
    "use strict";
    init_reader();
    init_reader2();
    init_forest2();
    init_manifest();
    init_sea_tile();
    init_tower_combine();
    init_tier();
    EXT = { terrain: "lrt", landcover: "lcv", forest: "lbe" };
    missing = (e) => {
      const c = e?.code;
      return c === "ENOENT" || c === "ENOTDIR";
    };
    FileTileSource = class {
      constructor(dir, regions, subdir) {
        this.dir = dir;
        this.regions = regions;
        this.subdir = subdir;
        this.sea = regions.map((r) => new Set(r.seaTiles));
      }
      dir;
      regions;
      subdir;
      sea;
      async get(key) {
        for (let i = 0; i < this.regions.length; i++) {
          try {
            return new Uint8Array(await readFile(join(this.dir, this.regions[i].region, this.subdir, `${key}.${EXT[this.subdir]}`)));
          } catch (e) {
            if (!missing(e)) throw e;
          }
          if (this.subdir === "terrain" && this.sea[i].has(key)) return seaTile(key);
        }
        return null;
      }
    };
    isTerrainRegion = (m) => m.kind !== "ground" && (m.seaTiles.length > 0 || m.files.some((f) => f.path.startsWith("terrain/")));
  }
});

// .claude/worktrees/tower-ridge/tools/packs/coverage/worker.ts
import { parentPort, workerData } from "node:worker_threads";
var require_worker = __commonJS({
  ".claude/worktrees/tower-ridge/tools/packs/coverage/worker.ts"() {
    init_cell_coverage();
    init_batch_coverage();
    init_engine();
    var engine = openEngine(workerData.packs);
    parentPort.on("message", async (m) => {
      try {
        const e = await engine;
        const out = await coverBatch(m.sites, "low", (req) => computeCellCoverage(e.reader, req, void 0, void 0, e.land, e.forest), { reach: true });
        const buffers = [];
        for (const r of [out.main, out.reach]) if (r) buffers.push(r.rsrp.buffer, r.best.buffer, r.incomplete.buffer, r.truncated.buffer);
        parentPort.postMessage({ id: m.id, out }, buffers);
      } catch (e) {
        parentPort.postMessage({ id: m.id, error: e instanceof Error ? e.message : String(e) });
      }
    });
  }
});
export default require_worker();
