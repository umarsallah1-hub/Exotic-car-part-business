// TORQ local answers: pure function, no DOM. Keyword → response.
const RULES = [
    [/fitment|vin|chassis|compatible|will it fit|wrong part|code|b9|g80|w205|w213|f30|8v|8y/,
        'Fitment is everything here. Tell us year, trim, and chassis in Contact before you buy — we confirm against supplier notes so you do not get the wrong hardware. Meanwhile, filter the shop with brand pills so photos stay true to each marque.'],
    [/price|cost|how much|shipping|deliver|tax|dut/,
        'Every SKU shows a list price. Add to cart, then Checkout routes through Contact so we can quote shipping, duties if any, and lead time for your address.'],
    [/return|refund|warranty|guarantee/,
        'We stand behind verified suppliers. Start any issue from Contact with your order details and photos — we coordinate exchanges or refunds case by case.'],
    [/audi/,
        'Audi upgrades live at shop.html?make=audi — grilles, carbon, exhaust, downpipes, intakes, and wheels, each with its own photo set.'],
    [/bmw|m3|m4|m2|g80|g82|g20|n55|s58/,
        'BMW catalog: shop.html?make=bmw — from M3 Competition grilles through S58 intakes and F30 N55 exhaust paths. Use category pills to narrow the list.'],
    [/mercedes|merc|amg|benz|c63|e63|a45|m177|m139/,
        'Mercedes-AMG catalog: shop.html?make=mercedes — Panamericana grilles, M177 exhaust, M139 downpipes, and more, all photographed as Mercedes-only.'],
    [/grille|grill|kidney|honeycomb|panamericana|radiator/,
        'Front grilles: shop.html?cat=grille — pick Audi, BMW, or Mercedes first so you never see mixed-brand imagery.'],
    [/carbon|fiber|fibre|spoiler|diffuser|mirror/,
        'Carbon and aero: shop.html?cat=carbon — mirror caps, splitters, diffusers, and spoilers.'],
    [/exhaust|cat-back|axle|tip|muffler/,
        'Exhaust systems: shop.html?cat=exhaust — valved, titanium tips, and chassis-specific listings.'],
    [/downpipe|catless|catted|dp/,
        'Downpipes: shop.html?cat=downpipe — race-only items are labeled; always confirm emissions rules locally.'],
    [/intake|filter|cold air|turbo inlet/,
        'Intakes and filtration: shop.html?cat=intake — full systems and drop-in filters.'],
    [/wheel|rim|forged|alloy/,
        'Aftermarket wheels: shop.html?cat=wheel — forged alloy sets of four with sizing confirmed per chassis. For our Alcantara and carbon steering wheels, see shop.html?cat=steering.'],
    [/3d|studio|orbit|preview|rotate/,
        'Use the shop filters and product photos for how parts look on each chassis — open any card to browse its gallery or enlarge in the lightbox.'],
    [/photo|image|picture|gallery/,
        'Each product card has its own hero image plus unique alternates you can thumb through or open in the lightbox — we do not recycle the same photo across different SKUs.'],
    [/steering|alcantara|steering wheel|sport wheel/,
        'Steering wheels are our flagship category — Alcantara and carbon fibre sport wheels for Audi (B9), BMW (G-series), and Mercedes-AMG (W205/W213). Each listing confirms the exact chassis. Browse at shop.html?cat=steering or contact us to confirm fitment for your VIN.'],
    [/hello|hi|hey|thanks|thank you|morning|evening/,
        'Hey — TORQ here. I know Audi, BMW, and Mercedes aftermarket parts inside out, starting with our flagship Alcantara steering wheels. What chassis are you building on?'],
];

const FALLBACK = 'Euro Performance Haus specialises in aftermarket parts for Audi, BMW, and Mercedes — steering wheels, grilles, carbon fibre, exhausts, downpipes, intakes, and wheels. Browse at shop.html or use the filters. Describe your car in Contact for a tailored parts list within 24 hours.';
const EMPTY = 'Ask anything about Audi, BMW, or Mercedes upgrades — fitment, categories, or what to buy next. I can speak answers aloud if you turn voice on. For a written quote from a human, use Contact (we aim for under 24 hours).';

export function answer(q) {
    const query = typeof q === 'string' ? q.trim().toLowerCase() : '';

    if (!query) {
        return String(EMPTY);
    }
    for (const [re, msg] of RULES) {
        if (re.test(query)) {
            return String(msg);
        }
    }

    return String(FALLBACK);
}