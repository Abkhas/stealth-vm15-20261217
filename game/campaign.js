// MISTLINE ORCHID — campaign data and decision arithmetic.
// One source of truth: the canvas game, the screenshots and
// tools/verify.mjs all read these numbers; nothing is typed twice.
//
// Dawn in the glasshouses. You carry Head Keeper Marrow's $910 ghost
// orchid cutting the length of each house to the cold frame, before
// the sun shaft through the panes finds you. The cutting wilts in
// dry light: bank it in a cold frame to pause the wilt, or carry it
// and race both Marrow's suspicion and the wilt clock. Cross the
// shaft lit, or at 76% suspicion, and Marrow takes the whole $910.

export const PRIZE = 910;        // the ghost orchid, lost whole on a catch
export const GATE_LINE = 76;     // suspicion % at which Marrow reads you
export const START = { crossing: 91, suspicion: 58, purse: 488, wilt: 34 };
export const WILT_LINE = 100;    // wilt % at which the cutting is compost

const HOUSE_A = ['Fern', 'Palm', 'Cycad', 'Bromeliad', 'Orchid', 'Begonia',
  'Camellia', 'Gardenia', 'Hibiscus', 'Jasmine', 'Magnolia', 'Azalea',
  'Fuchsia', 'Geranium', 'Hydrangea', 'Iris', 'Lavender', 'Mimosa',
  'Nerine', 'Oleander', 'Protea', 'Quince', 'Rosemary', 'Strelitzia'];
const HOUSE_B = ['House', 'Range'];
export const HOUSE_NAMES = HOUSE_A.flatMap(a => HOUSE_B.map(b => `${a} ${b}`));
export const DAWNS = ['First Mist', 'Sprinkler Bell', 'Sun Shaft', 'Opening'];

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export const CROSSINGS = [];
{
  const r = rng(2026121704);
  let id = 0;
  for (let h = 0; h < HOUSE_NAMES.length; h++) {
    for (let d = 0; d < DAWNS.length; d++) {
      id++;
      CROSSINGS.push({
        id, house: HOUSE_NAMES[h], dawn: DAWNS[d],
        marks: 3,                                   // bloom marks per crossing
        keepers: 7 + Math.floor(r() * 5),           // 7..11 keepers & boys
        panes: 22 + Math.floor(r() * 9),            // 22..30 glass panes
        suspicion: 30 + Math.floor(r() * 29),       // 30..58% at first mist
        sweep: 7 + r() * 6,                         // sun-shaft period, s
        phase: r() * Math.PI * 2,
        mistAt: 4 + r() * 14,                       // sprinkler mist, s in
        coverAt: 18 + Math.floor(r() * 40),         // fern-bank cover span
        par: 15 + Math.floor(r() * 5),              // seconds before opening
      });
    }
  }
}

export const KEEPER_KINDS = [
  { name: 'Head Keeper Marrow', tell: 'keys chime twice before he turns', beat: 'freeze at the second chime' },
  { name: 'Sun Shaft', tell: 'pane glare blooms 1.2s before the shaft swings', beat: 'cross on the glare, not the shaft' },
  { name: 'Potting Boy', tell: 'barrow wheel squeaks on his rounds', beat: 'bribe him, or move with the squeak' },
  { name: 'Mister Foreman', tell: 'valve hisses before the mist burst', beat: 'her hiss masks one dry footstep' },
  { name: 'Seed Clerk', tell: 'ledger snaps shut at each sale', beat: 'sell cuttings under the snap' },
  { name: 'Glazier', tell: 'putty knife taps the loose pane', beat: 'the tapped pane is the safe shade' },
  { name: 'Night Watchman', tell: 'lantern dips at every aisle end', beat: 'cross the aisle on the dip' },
  { name: 'Bee Keeper', tell: 'hive hum rises when the shaft warms', beat: 'still hands while the hum is high' },
];

// Seven priced tools, one purse. price < 0 earns. Bank-vs-carry is
// tool 4: banking pauses wilt and cools suspicion but burns par.
export const TOOLS = [
  { key: '1', cls: 'route', name: 'HANG THE SHADE CLOTH', price: 88, suspicion: 14,
    gain: 'cloth blocks the sun shaft 14s', cost: 'dust +14% to 72%, next cloth +$15' },
  { key: '2', cls: 'bribe', name: 'BRIBE THE POTTING BOY', price: 55, suspicion: 6,
    gain: 'apron swap, exposure rate halved', cost: 'he talks +6%, next bribe +$10' },
  { key: '3', cls: 'forecast', name: 'FORECAST THE MIST CYCLE', price: 40, suspicion: 2,
    gain: 'stake $40: mist timed, +$115 if you cross in it', cost: 'stake lost if the mist passes unused' },
  { key: '4', cls: 'wait', name: 'BANK IN THE COLD FRAME', price: 30, suspicion: -10,
    gain: 'cutting banked: wilt pauses, suspicion -10%', cost: 'par -25s of dawn slack, next bank +$8' },
  { key: '5', cls: 'route', name: 'SERVICE TUNNEL', price: 72, suspicion: 4,
    gain: 'under-bench tunnel skips the shaft entirely', cost: 'exit 18m farther, hinges +4%' },
  { key: '6', cls: 'stake', name: 'ICE PACK THE SHADE', price: 76, suspicion: 3,
    gain: 'next shade cloth hangs silent and free', cost: 'meltwater drips +3%, pack spent' },
  { key: '7', cls: 'stake', name: 'SELL CUTTINGS AT THE GATE', price: -70, suspicion: 12,
    gain: '+$70 wages in the gate light', cost: '+12% seen, later bribes +$10' },
];

export const TOTALS = {
  houses: HOUSE_NAMES.length,
  dawns: DAWNS.length,
  crossings: CROSSINGS.length,
  marks: CROSSINGS.reduce((s, c) => s + c.marks, 0),
  keepers: CROSSINGS.reduce((s, c) => s + c.keepers, 0),
  panes: CROSSINGS.reduce((s, c) => s + c.panes, 0),
  kinds: KEEPER_KINDS.length,
  tools: TOOLS.length,
};

export function applyTool(purse, suspicion, tool) {
  if (tool.price > 0 && purse < tool.price) return null;
  return { purse: purse - tool.price, suspicion: suspicion + tool.suspicion };
}

export function gateOutcome({ suspicion, inShaft }) {
  const caught = inShaft || suspicion >= GATE_LINE;
  return { caught, delta: caught ? -PRIZE : 0 };
}

// Second-by-second crossing simulation, shared by the validator bot.
// Two clocks: suspicion climbs when lit and uncovered; wilt climbs
// whenever the cutting is carried in dry air and resets in mist.
// Banking (4) starts wilt at zero; the ice pack (6) makes shade (1)
// silent and free; forecast (3) pays only crossed inside the mist.
export function simulateCrossing(c, plan, prices) {
  const has = i => plan.includes(i);
  let suspicion = c.suspicion;
  let cost = 0;
  for (const i of plan) {
    const t = TOOLS[i];
    if (i === 0 && has(5)) continue;
    cost += prices ? prices[i] : t.price;
    suspicion += t.suspicion;
  }
  if (suspicion >= GATE_LINE) return { finished: false, cost, suspicion, why: 'read before crossing' };
  const rate = has(1) ? 3.8 : 7.6;
  const distance = has(4) ? 82 : 100;
  const par = c.par + (has(3) ? 6 : 0);
  let x = 0, t = 0, mistUsed = false;
  let wilt = has(3) ? 0 : 34;
  const dt = 0.1;
  while (x < distance && t < par) {
    const shaft = 50 + 44 * Math.sin((2 * Math.PI * t) / c.sweep + c.phase);
    const lantern = 50 - 40 * Math.sin((2 * Math.PI * t * 1.7) / c.sweep + c.phase);
    const covered = (x >= c.coverAt && x <= c.coverAt + 22) ||
      (has(0) && x >= 55 && x <= 92);
    const lit = !has(4) && !covered &&
      (Math.abs(x - shaft) < 13 || Math.abs(x - lantern) < 7);
    const mist = t >= c.mistAt && t <= c.mistAt + 4;
    if (mist && x > 20) mistUsed = true;
    const waitForMist = has(2) && !mist && t < c.mistAt && x > 30;
    if (!lit && !waitForMist) x += 11 * dt;
    else if (lit && mist) x += 11 * dt;
    if (lit) suspicion += rate * dt * (mist ? 0.35 : 1);
    wilt = mist ? Math.max(0, wilt - 30 * dt) : wilt + (lit ? 6.5 : 2.2) * dt;
    if (suspicion >= GATE_LINE) return { finished: false, cost, suspicion, why: 'read in the shaft' };
    if (wilt >= WILT_LINE) return { finished: false, cost, suspicion, why: 'cutting wilted' };
    t += dt;
  }
  if (x < distance) return { finished: false, cost, suspicion, why: 'missed opening' };
  const forecastPay = has(2) && mistUsed ? 115 : 0;
  return { finished: true, cost: cost - forecastPay, suspicion, time: t, mistUsed, wilt };
}

export function botCampaign() {
  const ESC = [15, 10, 5, 8, 8, 10, 15];
  const uses = TOOLS.map(() => 0);
  const priceOf = i => i === 6
    ? -Math.max(0, 70 - ESC[i] * uses[i])
    : TOOLS[i].price + ESC[i] * uses[i];
  let purse = START.purse, finished = 0, spent = 0;
  const fails = [];
  for (const c of CROSSINGS) {
    const prices = TOOLS.map((_, i) => priceOf(i));
    let best = null, bestPlan = null;
    for (let mask = 0; mask < 128; mask++) {
      const plan = TOOLS.map((_, i) => i).filter(i => mask & (1 << i));
      if (plan.includes(6) && prices[6] === 0) continue;
      const upfront = plan.reduce((s, i) =>
        s + (i === 0 && plan.includes(5) ? 0 : Math.max(0, prices[i])), 0);
      if (upfront > purse) continue;
      const r = simulateCrossing(c, plan, prices);
      if (r.finished && (!best || r.cost < best.cost)) { best = r; bestPlan = plan; }
    }
    if (best) {
      finished++;
      purse -= best.cost;
      spent += best.cost;
      purse += c.marks * 14;
      for (const i of bestPlan) uses[i]++;
    } else {
      fails.push(c.id);
    }
  }
  return { finished, total: CROSSINGS.length, purse, spent, fails, uses,
    rate: finished / CROSSINGS.length };
}
