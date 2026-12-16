# MISTLINE ORCHID

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm15-20261217/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm15-20261217/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Hang the $88 shade cloth or bank the cutting for $30, or cross the
sun shaft and lose the $910 ghost orchid to Head Keeper Marrow.**

A dawn glasshouse stealth game: **48 houses x 4 dawns = 192 crossings,
576 bloom marks, 1,712 keepers of 8 kinds, 7 priced tools, 4,935 glass
panes** (summed from the campaign data by `tools/verify.mjs`, never
typed twice). You carry **Marrow's $910 ghost orchid cutting** the
length of each house to the cold frame. Two clocks run at once:
suspicion climbs when the sun shaft through the panes lights you, and
the cutting **wilts in dry light** — bank it in a cold frame to pause
the wilt, or carry it and race both clocks. At crossing 91 of 192,
suspicion is 58%, wilt is 34%, your purse holds $488, and Marrow's
keys chime twice at the far bench. His line is 76%.

Every way across is priced against the same purse, which cannot
overspend: **hang the shade cloth $88** (blocks the shaft, dust lifts
suspicion +14% to 72%, next cloth +$15), **bribe the potting boy $55**
(apron swap halves exposure; he talks +6%, next bribe +$10),
**forecast the mist cycle, stake $40** (cross inside the sprinkler
mist and the stake pays +$115; let it pass and the stake is gone),
**bank in the cold frame $30** (wilt pauses, suspicion -10%, but dawn
slack shrinks), **service tunnel $72** (under-bench, skips the shaft,
exit 18m farther), **ice pack the shade $76** (next cloth hangs
silent and free), or **sell cuttings at the gate for +$70 wages**
(+12% seen, wage decays $15 a sale). Tools interact: shade + gate
sales together cross the 76% line. Or **cross now for $0**: lit in
the shaft, or at 76%+, is caught by construction and the whole $910
is Marrow's — blind pressing loses, and waiting dry wilts the cutting
to compost. A headless bot that searches all 128 tool subsets per
crossing finishes 178/192 crossings (92.7%) and ends with $233 of the
$488 purse: the economy is measured, not claimed.

Play: WASD or arrows move, 1 shade cloth, 2 bribe boy, 3 forecast
mist, 4 bank cutting, 5 service tunnel, 6 ice pack, 7 sell cuttings,
E cross at the cold frame, R restart. Serve the folder and open
`game/index.html` in a desktop browser; no network, no build. Verify
counts, decision arithmetic and the bot campaign with
`node tools/verify.mjs`.
