// Product catalog. Data preserved byte-identical from script.js v6.
// Hero images use images/*.png; legacy P()/R() helpers remain for any future Unsplash/Pexels alternates.

export const P = (id) =>
    `https://images.unsplash.com/photo-${id}?w=880&auto=format&fit=crop&q=82`;

export const R = (pexelsId) =>
    `https://images.pexels.com/photos/${pexelsId}/pexels-photo-${pexelsId}.jpeg?auto=compress&cs=tinysrgb&w=880&fit=crop`;

// Resolve a product's hero + alternates. `extra` items can be:
//  - full http(s) URL
//  - local images/… path or any *.png/jpg/webp/gif/svg path
//  - bare Unsplash photo id (passed through P())
export function productPhotoUrls(p) {
    const out = [p.img];
    (p.extra || []).forEach((x) => {
        if (typeof x !== 'string' || !x) return;
        if (x.startsWith('http')) out.push(x);
        else if (x.startsWith('images/') || /\.(png|jpe?g|webp|gif|svg)(\?|#|$)/i.test(x)) out.push(x);
        else out.push(P(x));
    });
    return out;
}

export const PRODUCTS = [

    { id: 'a1', make: 'audi', cat: 'grille', badge: 'bestseller', name: 'RS Honeycomb Front Grille', sub: 'Fits A4/S4 B9 · 2017–2024', price: 289.99, img: 'images/audi-rs-honeycomb-grille-product.png', extra: ['images/audi-s4-honeycomb-grille-vehicle.png'] },
    { id: 'a2', make: 'audi', cat: 'grille', badge: 'instock', name: 'S-Line Gloss Black Grille', sub: 'Fits A3/S3 8V · 2013–2020', price: 229.99, img: 'images/audi-sline-gloss-black-grille-product.png', extra: ['images/audi-sline-gloss-black-grille-vehicle.png'] },
    { id: 'a3', make: 'audi', cat: 'carbon', badge: 'bestseller', name: 'Carbon Fibre Mirror Caps', sub: 'Fits A4/A5/S4/S5 B9 · 2017+', price: 149.99, img: 'images/audi-carbon-mirror-caps-primary.png', extra: ['images/audi-carbon-mirror-caps-secondary.png'] },
    { id: 'a4', make: 'audi', cat: 'carbon', badge: 'hot', name: 'Carbon Rear Diffuser', sub: 'Fits RS3 8Y · 2021+', price: 349.99, img: 'images/audi-carbon-rear-diffuser-primary.png', extra: ['images/audi-carbon-rear-diffuser-secondary.png'] },
    { id: 'a5', make: 'audi', cat: 'carbon', badge: 'instock', name: 'Carbon Trunk Spoiler', sub: 'Fits A5/S5 Coupe B9 · 2017+', price: 279.99, img: 'images/audi-carbon-trunk-spoiler-primary.png', extra: ['images/audi-carbon-trunk-spoiler-secondary.png'] },
    { id: 'a6', make: 'audi', cat: 'exhaust', badge: 'bestseller', name: 'Cat-Back Valved Exhaust', sub: 'Fits S4/S5 3.0T B9 · 2018+', price: 1749.99, img: 'images/audi-catback-valved-exhaust-primary.png', extra: ['images/audi-catback-valved-exhaust-secondary.png'] },
    { id: 'a7', make: 'audi', cat: 'exhaust', badge: 'instock', name: 'Titanium Quad-Tip Exhaust', sub: 'Fits RS3 2.5T 8Y · 2021+', price: 1299.99, img: 'images/audi-titanium-quad-tip-exhaust-primary.png', extra: ['images/audi-titanium-quad-tip-exhaust-secondary.png'] },
    { id: 'a8', make: 'audi', cat: 'downpipe', badge: 'hot', name: 'High-Flow Catted Downpipe', sub: 'Fits S4/S5 3.0T B9 · 2018+', price: 499.99, img: 'images/audi-high-flow-catted-downpipe-primary.png', extra: ['images/audi-high-flow-catted-downpipe-secondary.png'] },
    { id: 'a9', make: 'audi', cat: 'downpipe', badge: 'instock', name: 'Catless Downpipe', sub: 'Fits RS3 2.5T 8Y · 2021+ (Race)', price: 379.99, img: 'images/audi-catless-downpipe-primary.png', extra: ['images/audi-catless-downpipe-secondary.png'] },
    { id: 'a10', make: 'audi', cat: 'intake', badge: 'bestseller', name: 'Cold Air Intake System', sub: 'Fits A4/S4 B9 2.0T/3.0T · 2017+', price: 399.99, img: 'images/audi-cold-air-intake-primary.png', extra: ['images/audi-cold-air-intake-secondary.png'] },
    { id: 'a11', make: 'audi', cat: 'intake', badge: 'instock', name: 'Performance Air Filter Upgrade', sub: 'Fits A3/S3/RS3 8V/8Y', price: 129.99, img: 'images/audi-performance-air-filter-primary.png', extra: ['images/audi-performance-air-filter-secondary.png'] },
    { id: 'a12', make: 'audi', cat: 'wheel', badge: 'instock', name: '19" Flow-Forged Alloy Wheels', sub: 'Fits A4/S4/RS4 B9 · Set of 4', price: 1299.99, img: 'images/audi-alloy-wheels-primary.png', extra: ['images/audi-alloy-wheels-secondary.png'] },
    { id: 'a13', make: 'audi', cat: 'steering', badge: 'bestseller', name: 'Alcantara RS Sport Steering Wheel', sub: 'B9 A4, S4, RS4, A5, Q5 (confirm with VIN)', price: 1099.99, img: 'images/audi-alcantara-rs-steering-primary.png', extra: ['images/audi-alcantara-rs-steering-secondary.png'] },

    { id: 'b1', make: 'bmw', cat: 'grille', badge: 'bestseller', name: 'M3 Competition Kidney Grille', sub: 'Fits M3 G80 · M4 G82/G83 · 2021+', price: 389.99, img: 'images/bmw-m3-competition-kidney-grille-primary.png', extra: ['images/bmw-m3-competition-kidney-grille-secondary.png'] },
    { id: 'b2', make: 'bmw', cat: 'grille', badge: 'hot', name: 'M Performance Gloss Black Grille', sub: 'Fits 3 Series G20 · 2019–2024', price: 319.99, img: 'images/bmw-m-performance-gloss-black-grille-primary.png', extra: ['images/bmw-m-performance-gloss-black-grille-secondary.png'] },
    { id: 'b3', make: 'bmw', cat: 'carbon', badge: 'bestseller', name: 'Carbon Fibre Mirror Caps', sub: 'Fits M3 G80 / M4 G82 · 2021+', price: 169.99, img: 'images/bmw-carbon-mirror-caps-primary.png', extra: ['images/bmw-carbon-mirror-caps-secondary.png'] },
    { id: 'b4', make: 'bmw', cat: 'carbon', badge: 'instock', name: 'Carbon Trunk Spoiler', sub: 'Fits 3 Series G20 / M3 G80', price: 449.99, img: 'images/bmw-carbon-rear-boot-spoiler-primary.png', extra: ['images/bmw-carbon-rear-boot-spoiler-secondary.png'] },
    { id: 'b5', make: 'bmw', cat: 'carbon', badge: 'hot', name: 'Carbon Front Splitter Lip', sub: 'Fits M3 G80 / M4 G82 · 2021+', price: 349.99, img: 'images/bmw-carbon-front-splitter-primary.png', extra: ['images/bmw-carbon-front-splitter-secondary.png'] },
    { id: 'b6', make: 'bmw', cat: 'exhaust', badge: 'bestseller', name: 'M3/M4 Valved Cat-Back Exhaust', sub: 'Fits M3 G80 · M4 G82 · S58 3.0T', price: 2199.99, img: 'images/bmw-m3-m4-valved-catback-exhaust-primary.png', extra: ['images/bmw-m3-m4-valved-catback-exhaust-secondary.png'] },
    { id: 'b7', make: 'bmw', cat: 'exhaust', badge: 'instock', name: 'N55 Titanium Axle-Back Exhaust', sub: 'Fits 335i/435i F30/F32 · 2012–18', price: 899.99, img: 'images/bmw-n55-titanium-axle-back-exhaust-primary.png', extra: ['images/bmw-n55-titanium-axle-back-exhaust-secondary.png'] },
    { id: 'b8', make: 'bmw', cat: 'downpipe', badge: 'bestseller', name: 'S58 High-Flow Catted Downpipes', sub: 'Fits M3 G80 / M4 G82 · 2021+', price: 749.99, img: 'images/bmw-s58-high-flow-catted-downpipes-primary.png', extra: ['images/bmw-s58-high-flow-catted-downpipes-secondary.png'] },
    { id: 'b9', make: 'bmw', cat: 'downpipe', badge: 'instock', name: 'N55 Catless Downpipe', sub: 'Fits 335i/435i F-Chassis (Race)', price: 449.99, img: 'images/bmw-n55-catless-downpipe-primary.png', extra: ['images/bmw-n55-catless-downpipe-secondary.png'] },
    { id: 'b10', make: 'bmw', cat: 'intake', badge: 'hot', name: 'S58 Cold Air Intake System', sub: 'Fits M3 G80 / M4 G82 · 2021+', price: 699.99, img: 'images/bmw-s58-cold-air-intake-primary.png', extra: ['images/bmw-s58-cold-air-intake-secondary.png'] },
    { id: 'b11', make: 'bmw', cat: 'intake', badge: 'instock', name: 'N55 Performance Intake', sub: 'Fits 335i/435i/M235i F-Chassis', price: 399.99, img: 'images/bmw-n55-performance-intake-primary.png', extra: ['images/bmw-n55-performance-intake-secondary.png'] },
    { id: 'b12', make: 'bmw', cat: 'wheel', badge: 'instock', name: '19" Forged Alloy Wheels — Set of 4', sub: 'Fits M3 G80 / M4 G82', price: 1799.99, img: 'images/bmw-19-forged-alloy-wheels-primary.png', extra: ['images/bmw-19-forged-alloy-wheels-secondary.png'] },
    { id: 'b13', make: 'bmw', cat: 'steering', badge: 'bestseller', name: 'Alcantara M Performance Steering Wheel', sub: 'G20, G22, G80, G82 (VIN at order)', price: 1199.99, img: 'images/bmw-alcantara-m-performance-steering-primary.png', extra: ['images/bmw-alcantara-m-performance-steering-secondary.png'] },

    { id: 'm1', make: 'mercedes', cat: 'grille', badge: 'bestseller', name: 'AMG Panamericana Front Grille', sub: 'Fits C63 AMG W205 · 2015–2021', price: 469.99, img: 'images/mercedes-amg-panamericana-grille-primary.png', extra: ['images/mercedes-amg-panamericana-grille-secondary.png'] },
    { id: 'm2', make: 'mercedes', cat: 'grille', badge: 'hot', name: 'E63 AMG Diamond Radiator Grille', sub: 'Fits E-Class W213 · 2016–2023', price: 429.99, img: 'images/mercedes-e63-diamond-radiator-grille-primary.png', extra: ['images/mercedes-e63-diamond-radiator-grille-secondary.png'] },
    { id: 'm3', make: 'mercedes', cat: 'carbon', badge: 'bestseller', name: 'AMG Carbon Fibre Mirror Caps', sub: 'Fits C/E/S-Class W205/W213/W222', price: 189.99, img: 'images/mercedes-amg-carbon-mirror-caps-primary.png', extra: ['images/mercedes-amg-carbon-mirror-caps-secondary.png'] },
    { id: 'm4', make: 'mercedes', cat: 'carbon', badge: 'instock', name: 'AMG Carbon Rear Diffuser', sub: 'Fits C63 AMG W205 · 2015–2021', price: 549.99, img: 'images/mercedes-amg-carbon-rear-diffuser-primary.png', extra: ['images/mercedes-amg-carbon-rear-diffuser-secondary.png'] },
    { id: 'm5', make: 'mercedes', cat: 'carbon', badge: 'hot', name: 'AMG Carbon Trunk Spoiler', sub: 'Fits C-Class W206 · 2022+', price: 399.99, img: 'images/mercedes-amg-carbon-trunk-spoiler-primary.png', extra: ['images/mercedes-amg-carbon-trunk-spoiler-secondary.png'] },
    { id: 'm6', make: 'mercedes', cat: 'exhaust', badge: 'bestseller', name: 'C63 AMG Valved Cat-Back Exhaust', sub: 'Fits C63/C63S AMG W205 · M177 V8', price: 2499.99, img: 'images/mercedes-c63-amg-valved-catback-exhaust-primary.png', extra: ['images/mercedes-c63-amg-valved-catback-exhaust-secondary.png'] },
    { id: 'm7', make: 'mercedes', cat: 'exhaust', badge: 'instock', name: 'A45 AMG Titanium Exhaust Tips', sub: 'Fits A45/A45S AMG W177 · 2019+', price: 299.99, img: 'images/mercedes-a45-amg-titanium-exhaust-tips-primary.png', extra: ['images/mercedes-a45-amg-titanium-exhaust-tips-secondary.png'] },
    { id: 'm8', make: 'mercedes', cat: 'downpipe', badge: 'hot', name: 'M177 High-Flow Catted Downpipes', sub: 'Fits C63/E63 AMG · M177 V8', price: 899.99, img: 'images/mercedes-m177-high-flow-catted-downpipes-primary.png', extra: ['images/mercedes-m177-high-flow-catted-downpipes-secondary.png'] },
    { id: 'm9', make: 'mercedes', cat: 'downpipe', badge: 'instock', name: 'M139 Catless Downpipe', sub: 'Fits A45S/CLA45S AMG · 2020+', price: 499.99, img: 'images/mercedes-m139-catless-downpipe-primary.png', extra: ['images/mercedes-m139-catless-downpipe-secondary.png'] },
    { id: 'm10', make: 'mercedes', cat: 'intake', badge: 'bestseller', name: 'AMG Cold Air Intake Kit', sub: 'Fits C63 AMG W205 · M177 4.0T', price: 649.99, img: 'images/mercedes-amg-cold-air-intake-kit-primary.png', extra: ['images/mercedes-amg-cold-air-intake-kit-secondary.png'] },
    { id: 'm11', make: 'mercedes', cat: 'intake', badge: 'instock', name: 'A45 AMG Performance Intake', sub: 'Fits A45S AMG W177 · M139 2.0T', price: 449.99, img: 'images/mercedes-a45-amg-performance-intake-primary.png', extra: ['images/mercedes-a45-amg-performance-intake-secondary.png'] },
    { id: 'm12', make: 'mercedes', cat: 'wheel', badge: 'instock', name: '19" AMG Alloy Wheels — Set of 4', sub: 'Fits C/E Class AMG · W205/W213', price: 1599.99, img: 'images/mercedes-19-amg-alloy-wheels-primary.png', extra: ['images/mercedes-19-amg-alloy-wheels-secondary.png'] },
    { id: 'm13', make: 'mercedes', cat: 'steering', badge: 'bestseller', name: 'Alcantara AMG Performance Steering Wheel', sub: 'W205, W213, C253, X253 (VIN at order)', price: 1149.99, img: 'images/mercedes-alcantara-amg-performance-steering-primary.png', extra: ['images/mercedes-alcantara-amg-performance-steering-secondary.png'] },

    /* Valved / sport exhausts: each `img` is a unique still (tips, rear, or hardware), matched by marque. */
    { id: 'x1', make: 'bmw', cat: 'exhaust', badge: 'bestseller', name: '2019–2023 X5/X6 M50i Valved Sport Exhaust', sub: 'G05/G06, M50i, valved', price: 2499.99, fromPrice: true, reviews: 0, rating: 5, img: 'images/bmw-x5-x6-m50i-valved-sport-exhaust-primary.png', extra: ['images/bmw-x5-x6-m50i-valved-sport-exhaust-secondary.png'] },
    { id: 'x2', make: 'bmw', cat: 'exhaust', badge: undefined, name: '2019+ M8 Valved Sport Exhaust', sub: 'F91, F92, F93', price: 1749.99, fromPrice: true, reviews: 0, rating: 5, img: 'images/bmw-m8-valved-sport-exhaust-primary.png', extra: ['images/bmw-m8-valved-sport-exhaust-secondary.png'] },
    { id: 'x3', make: 'mercedes', cat: 'exhaust', badge: 'bestseller', name: '2024+ CLE450 / CLE53 AMG Valved Exhaust', sub: 'C236, A236', price: 2499.99, fromPrice: true, reviews: 3, rating: 5, img: 'images/mercedes-cle450-cle53-amg-valved-exhaust-primary.png', extra: ['images/mercedes-cle450-cle53-amg-valved-exhaust-secondary.png'] },
    { id: 'x4', make: 'bmw', cat: 'exhaust', badge: 'bestseller', name: '2021+ M3 / M4 Valved Sport Exhaust', sub: 'G80, G82, G83, S58', price: 1749.99, fromPrice: true, reviews: 3, rating: 5, img: 'images/bmw-m3-m4-valved-sport-exhaust-primary.png', extra: ['images/bmw-m3-m4-valved-sport-exhaust-secondary.png'] },
    { id: 'x5', make: 'bmw', cat: 'exhaust', badge: undefined, name: '2019+ X5M / X6M Valved Sport Exhaust', sub: 'F95, F96', price: 2499.99, fromPrice: true, reviews: 1, rating: 5, img: 'images/bmw-x5m-x6m-valved-sport-exhaust-primary.png', extra: ['images/bmw-x5m-x6m-valved-sport-exhaust-secondary.png'] },
    { id: 'x6', make: 'bmw', cat: 'exhaust', badge: 'bestseller', name: '2021+ 2 Series Valved Sport Exhaust', sub: 'G42', price: 1749.99, fromPrice: true, reviews: 1, rating: 5, img: 'images/bmw-2-series-g42-valved-sport-exhaust-primary.png', extra: ['images/bmw-2-series-g42-valved-sport-exhaust-secondary.png'] },
    { id: 'x7', make: 'audi', cat: 'exhaust', badge: undefined, name: '2017–2023 R8 V10 Valved Sport Exhaust', sub: 'Gen 2, MK2', price: 2499.99, fromPrice: true, reviews: 1, rating: 5, img: 'images/audi-r8-v10-valved-sport-exhaust-primary.png', extra: ['images/audi-r8-v10-valved-sport-exhaust-secondary.png'] },
    { id: 'x8', make: 'bmw', cat: 'exhaust', badge: undefined, name: '2018–2023 M5 Valved Sport Exhaust', sub: 'F90', price: 1749.99, fromPrice: true, reviews: 1, rating: 5, img: 'images/bmw-m5-f90-valved-sport-exhaust-primary.png', extra: ['images/bmw-m5-f90-valved-sport-exhaust-secondary.png'] },
    { id: 'x9', make: 'audi', cat: 'exhaust', badge: undefined, name: '2019+ SQ7 / SQ8 / RSQ8 Resonator Delete Pipes', sub: '4M, 4M.5', price: 999.99, fromPrice: true, reviews: 0, rating: 5, img: 'images/audi-sq7-sq8-rsq8-resonator-delete-primary.png', extra: ['images/audi-sq7-sq8-rsq8-resonator-delete-secondary.png'] },
    { id: 'x10', make: 'bmw', cat: 'exhaust', badge: undefined, name: '2019+ 330i / 430i Valved Sport Exhaust', sub: 'G20, G22, G23, G26', price: 1749.99, fromPrice: true, reviews: 0, rating: 5, img: 'images/bmw-330i-430i-valved-sport-exhaust-primary.png', extra: ['images/bmw-330i-430i-valved-sport-exhaust-secondary.png'] },
    { id: 'x11', make: 'audi', cat: 'exhaust', badge: undefined, name: '2019+ RS6 / RS7 Valved Sport Exhaust', sub: 'C8', price: 2499.99, fromPrice: true, reviews: 1, rating: 5, img: 'images/audi-rs6-rs7-valved-sport-exhaust-primary.png', extra: ['images/audi-rs6-rs7-valved-sport-exhaust-secondary.png'] },
    { id: 'x12', make: 'bmw', cat: 'exhaust', badge: 'bestseller', name: '2016–2022 750i Valved Sport Exhaust', sub: 'G11, G12', price: 2499.99, fromPrice: true, reviews: 2, rating: 5, img: 'images/bmw-750i-g11-g12-valved-sport-exhaust-primary.png', extra: ['images/bmw-750i-g11-g12-valved-sport-exhaust-secondary.png'] },
    { id: 'x13', make: 'bmw', cat: 'exhaust', badge: undefined, name: '2015–2018 X5M / X6M Valved Sport Exhaust', sub: 'F85, F86', price: 2499.99, fromPrice: true, reviews: 2, rating: 5, img: 'images/bmw-f85-f86-x5m-x6m-valved-sport-exhaust-primary.png', extra: ['images/bmw-f85-f86-x5m-x6m-valved-sport-exhaust-secondary.png'] },
    { id: 'x14', make: 'bmw', cat: 'exhaust', badge: 'bestseller', name: '2025+ M5 Valved Sport Exhaust', sub: 'G90, G99', price: 2499.99, fromPrice: true, reviews: 1, rating: 5, img: 'images/bmw-m5-g90-g99-valved-sport-exhaust-primary.png', extra: ['images/bmw-m5-g90-g99-valved-sport-exhaust-secondary.png'] },
    { id: 'x15', make: 'bmw', cat: 'exhaust', badge: undefined, name: '2019+ X5 / X6 Valved Sport Exhaust (non-M)', sub: 'G05, G06', price: 2499.99, fromPrice: true, reviews: 1, rating: 5, img: 'images/bmw-g05-g06-x5-x6-valved-sport-exhaust-primary.png', extra: ['images/bmw-g05-g06-x5-x6-valved-sport-exhaust-secondary.png'] },
    { id: 'x16', make: 'bmw', cat: 'exhaust', badge: undefined, name: '2019+ M340i / M440i Valved Sport Exhaust', sub: 'G20, G22, G23, G26', price: 2499.99, fromPrice: true, reviews: 1, rating: 5, img: 'images/bmw-m340i-m440i-valved-sport-exhaust-primary.png', extra: ['images/bmw-m340i-m440i-valved-sport-exhaust-secondary.png'] },
    { id: 'x17', make: 'mercedes', cat: 'exhaust', badge: undefined, name: '2016–2022 E400 / E450 / E43 AMG Exhaust', sub: 'W213', price: 2499.99, fromPrice: true, reviews: 0, rating: 5, img: 'images/mercedes-e400-e450-e43-amg-exhaust-primary.png', extra: ['images/mercedes-e400-e450-e43-amg-exhaust-secondary.png'] },
    { id: 'x18', make: 'audi', cat: 'exhaust', badge: undefined, name: '2019+ RSQ8 Valved Sport Exhaust', sub: '4M, 4K8', price: 2499.99, fromPrice: true, reviews: 0, rating: 5, img: 'images/audi-rsq8-valved-sport-exhaust-primary.png', extra: ['images/audi-rsq8-valved-sport-exhaust-secondary.png'] },
    { id: 'x19', make: 'mercedes', cat: 'exhaust', badge: undefined, name: '2015–2023 C43 AMG Valved Sport Exhaust', sub: 'W205', price: 2499.99, fromPrice: true, reviews: 1, rating: 5, img: 'images/mercedes-c43-amg-valved-sport-exhaust-primary.png', extra: ['images/mercedes-c43-amg-valved-sport-exhaust-secondary.png'] },
    { id: 'x20', make: 'bmw', cat: 'exhaust', badge: undefined, name: '2019+ 220i / 228i Valved Sport Exhaust', sub: 'F44', price: 1749.99, fromPrice: true, reviews: 2, rating: 4.5, img: 'images/bmw-220i-228i-f44-valved-sport-exhaust-primary.png', extra: ['images/bmw-220i-228i-f44-valved-sport-exhaust-secondary.png'] }

];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

export const makeName = (make) =>
    make === 'mercedes' ? 'Mercedes' : make.charAt(0).toUpperCase() + make.slice(1);