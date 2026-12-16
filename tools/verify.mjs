// Verify MISTLINE ORCHID counts, decision arithmetic and bot finish
// rate from the same campaign data the game renders.
// Run: node tools/verify.mjs
import { TOTALS, TOOLS, KEEPER_KINDS, CROSSINGS, HOUSE_NAMES, DAWNS,
  PRIZE, GATE_LINE, START, gateOutcome, applyTool, simulateCrossing,
  botCampaign } from '../game/campaign.js';
let n = 0;
const ok = (cond, label) => { n++; if (!cond) { console.error('FAIL', label); process.exit(1); } };

ok(TOTALS.houses === 48 && HOUSE_NAMES.length === 48, '48 houses');
ok(new Set(HOUSE_NAMES).size === 48, 'house names unique');
ok(TOTALS.dawns === 4 && DAWNS.length === 4, '4 dawns');
ok(TOTALS.crossings === 192 && CROSSINGS.length === 192, '48x4=192 crossings');
ok(TOTALS.crossings > 168, 'leaps FLYLOFT 168 and INKPAW 112');
ok(TOTALS.marks === 576 && TOTALS.marks > 504, '576 bloom marks leaps 504/336');
ok(TOTALS.kinds === 8 && KEEPER_KINDS.length >= 7, '8 keeper kinds');
ok(TOTALS.tools === 7 && TOOLS.length >= 6, '7 priced tools');
const classes = new Set(TOOLS.map(t => t.cls));
for (const cls of ['route', 'stake', 'forecast', 'bribe', 'wait'])
  ok(classes.has(cls), 'priced class present: ' + cls);
ok(TOTALS.keepers === CROSSINGS.reduce((s, c) => s + c.keepers, 0), 'keeper sum');
ok(TOTALS.panes === CROSSINGS.reduce((s, c) => s + c.panes, 0), 'pane sum');
ok(TOTALS.keepers > 1600, 'keeper scale ' + TOTALS.keepers);
ok(TOTALS.panes > 4500, 'pane scale ' + TOTALS.panes);
for (const c of CROSSINGS) {
  ok(c.keepers >= 7 && c.keepers <= 11, 'crossing keepers ' + c.id);
  ok(c.panes >= 22 && c.panes <= 30, 'crossing panes ' + c.id);
  ok(c.marks === 3, 'crossing marks ' + c.id);
  ok(c.suspicion >= 30 && c.suspicion <= 58, 'crossing suspicion ' + c.id);
}
for (const w of KEEPER_KINDS) ok(w.name && w.tell && w.beat, 'kind ' + w.name);
for (const t of TOOLS) {
  ok(t.price !== 0 && t.gain && t.cost, 'tool priced with cost ' + t.name);
  const after = applyTool(START.purse, START.suspicion, t);
  ok(after && after.purse === START.purse - t.price, 'tool purse ' + t.name);
  ok(after.suspicion === START.suspicion + t.suspicion, 'tool suspicion ' + t.name);
}
ok(applyTool(50, 58, TOOLS[0]) === null, 'purse cannot overspend the $88 shade');
ok(applyTool(488, 58, TOOLS[6]).purse === 558, 'cuttings add $70 wages');
ok(START.suspicion + TOOLS[0].suspicion === 72, 'shade lands 72%, under the line');
ok(START.suspicion + TOOLS[0].suspicion < GATE_LINE, 'shade alone stays under 76%');
ok(START.suspicion + TOOLS[0].suspicion + TOOLS[6].suspicion >= GATE_LINE,
  'shade + gate sales together cross the line: tools interact');
ok(START.suspicion + TOOLS[3].suspicion === 48, 'banking buys back to 48%');
ok(gateOutcome({ suspicion: 58, inShaft: true }).delta === -PRIZE,
  'blind shaft-cross loses the $910 orchid');
ok(gateOutcome({ suspicion: 76, inShaft: false }).caught, 'at 76% is caught');
ok(!gateOutcome({ suspicion: 75, inShaft: false }).caught,
  '75% with shaft blocked: through');
ok(START.crossing === 91 && START.crossing / TOTALS.crossings > 0.45 &&
   START.crossing / TOTALS.crossings < 0.55, 'live state 91/192, mid-campaign');

const probe = CROSSINGS[90];
const plain = simulateCrossing(probe, [0]);
const iced = simulateCrossing(probe, [0, 5]);
ok(iced.cost === 76 && plain.cost === 88,
  'ice pack reprices shade: $76 all-in vs $88 plain');
const banked = simulateCrossing(probe, [3]);
ok(banked.wilt === undefined || banked.wilt < 100, 'banked cutting does not wilt out');

const bot = botCampaign();
ok(bot.total === 192, 'bot ran all 192 crossings');
ok(bot.rate > 0.8, 'bot finish rate measured ' + bot.rate.toFixed(3));
ok(bot.purse >= 0, 'bot purse never negative, ends $' + bot.purse);
console.log('verify OK —', n, 'asserts ·', TOTALS.crossings, 'crossings ·',
  TOTALS.marks, 'bloom marks ·', TOTALS.keepers, 'keepers ·', TOTALS.kinds,
  'kinds ·', TOTALS.tools, 'tools ·', TOTALS.panes, 'panes');
console.log('bot campaign — finished', bot.finished + '/' + bot.total,
  '(' + (bot.rate * 100).toFixed(1) + '%) · net tool spend $' + bot.spent,
  '· purse $488 -> $' + bot.purse, '· failed crossings:', bot.fails.join(',') || 'none');
