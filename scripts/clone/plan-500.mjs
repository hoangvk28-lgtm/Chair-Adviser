// Builds scripts/clone/source-index.json: the curated 500-topic plan.
// Hand-curated per cluster, not a combinatorial explosion, because a generated
// cross-product produces topics nobody searches for ("best armless kids saddle
// stool under 100") and burns a writer's tokens discovering there is no lineup.
// Usage: node scripts/clone/plan-500.mjs [--write]
import { writeFileSync, readFileSync, existsSync } from "fs";

const T = [];
// add(category, cluster, [ [slug-tail, mainKeyword, extra query] ... ])
const add = (category, cluster, rows) => {
  for (const [slug, kw, ...q] of rows) T.push({ slug, category, cluster, mainKeyword: kw, queries: [kw, ...q] });
};

// ── OFFICE CHAIRS ──────────────────────────────────────────────────────────
add("office-chairs", "pain-relief", [
  ["best-ergonomic-office-chair-for-lower-back-pain", "office chair for lower back pain", "lumbar support desk chair"],
  ["best-office-chair-for-sciatica", "office chair for sciatica", "sciatica desk chair seat"],
  ["best-office-chair-for-herniated-disc", "office chair for herniated disc", "disc support office chair"],
  ["best-office-chair-for-neck-pain", "office chair for neck pain", "office chair with neck support"],
  ["best-office-chair-for-shoulder-pain", "office chair for shoulder pain", "office chair adjustable armrests shoulder"],
  ["best-office-chair-for-hip-pain", "office chair for hip pain", "wide seat office chair hip"],
  ["best-office-chair-for-tailbone-pain", "office chair for tailbone pain", "coccyx relief office chair"],
  ["best-office-chair-for-scoliosis", "office chair for scoliosis", "adjustable back office chair scoliosis"],
  ["best-office-chair-for-posture", "office chair for posture", "posture correcting desk chair"],
  ["best-office-chair-after-back-surgery", "office chair after back surgery", "high back supportive office chair"],
  ["best-office-chair-for-pregnancy", "office chair for pregnancy", "pregnancy desk chair support"],
  ["best-office-chair-for-arthritis", "office chair for arthritis", "easy adjust office chair arthritis"],
]);
add("office-chairs", "sizing-fit", [
  ["best-office-chair-for-tall-people", "office chair for tall people", "high back office chair tall"],
  ["best-office-chair-for-short-people", "office chair for short people", "petite office chair"],
  ["best-petite-office-chair", "petite office chair", "small frame office chair women"],
  ["best-big-and-tall-office-chair", "big and tall office chair", "heavy duty office chair 400 lbs"],
  ["best-office-chair-for-heavy-people", "office chair for heavy people", "office chair 500 lb capacity"],
  ["best-office-chair-500-lb-capacity", "office chair 500 lb capacity", "extra heavy duty office chair"],
  ["best-office-chair-400-lb-capacity", "office chair 400 lb capacity", "reinforced base office chair"],
  ["best-office-chair-for-long-legs", "office chair for long legs", "deep seat office chair tall"],
  ["best-office-chair-for-short-torso", "office chair for short torso", "low back office chair adjustable"],
  ["best-wide-seat-office-chair", "wide seat office chair", "extra wide desk chair"],
  ["best-office-chair-for-women", "office chair for women", "smaller ergonomic office chair"],
  ["best-office-chair-for-6-foot-plus", "office chair for 6 foot tall", "tall back office chair headrest"],
  ["best-narrow-office-chair", "narrow office chair", "slim office chair small desk"],
  ["best-office-chair-for-teens", "office chair for teens", "teen desk chair ergonomic"],
]);
add("office-chairs", "features", [
  ["best-office-chair-with-footrest", "office chair with footrest", "reclining office chair footrest"],
  ["best-office-chair-with-adjustable-arms", "office chair with adjustable arms", "4d armrest office chair"],
  ["best-armless-office-chair", "armless office chair", "no arms desk chair"],
  ["best-office-chair-without-wheels", "office chair without wheels", "stationary desk chair no casters"],
  ["best-reclining-office-chair", "reclining office chair", "office chair reclines flat"],
  ["best-high-back-office-chair", "high back office chair", "executive high back desk chair"],
  ["best-mid-back-office-chair", "mid back office chair", "mid back task chair"],
  ["best-office-chair-with-neck-support", "office chair with neck support", "cervical support office chair"],
  ["best-swivel-office-chair", "swivel office chair", "360 swivel desk chair"],
  ["best-office-chair-with-flip-up-arms", "office chair with flip up arms", "space saving office chair arms"],
  ["best-office-chair-with-seat-depth-adjustment", "office chair with seat depth adjustment", "sliding seat office chair"],
  ["best-office-chair-with-tilt-lock", "office chair with tilt lock", "locking recline office chair"],
  ["best-heated-office-chair", "heated office chair", "office chair with heat and massage"],
  ["best-office-chair-with-massage", "office chair with massage", "massage desk chair lumbar"],
]);
add("office-chairs", "materials", [
  ["best-mesh-office-chair", "mesh office chair", "breathable mesh desk chair"],
  ["best-leather-office-chair", "leather office chair", "genuine leather executive chair"],
  ["best-fabric-office-chair", "fabric office chair", "upholstered desk chair"],
  ["best-full-mesh-office-chair", "full mesh office chair", "mesh seat and back office chair"],
  ["best-breathable-office-chair", "breathable office chair", "cooling office chair summer"],
  ["best-faux-leather-office-chair", "faux leather office chair", "pu leather desk chair"],
  ["best-office-chair-for-hot-weather", "office chair for hot weather", "ventilated office chair"],
  ["best-velvet-office-chair", "velvet office chair", "velvet desk chair gold"],
  ["best-white-office-chair", "white office chair", "white ergonomic desk chair"],
  ["best-black-office-chair", "black office chair", "black mesh task chair"],
]);
add("office-chairs", "use-case", [
  ["best-office-chair-for-long-hours", "office chair for long hours", "all day office chair 8 hours"],
  ["best-office-chair-for-home-office", "office chair for home office", "work from home desk chair"],
  ["best-office-chair-for-small-spaces", "office chair for small spaces", "compact desk chair apartment"],
  ["best-office-chair-for-programmers", "office chair for programmers", "coding desk chair ergonomic"],
  ["best-office-chair-for-students", "office chair for students", "study desk chair"],
  ["best-office-chair-for-dorm-rooms", "office chair for dorm room", "small dorm desk chair"],
  ["best-office-chair-for-gaming-and-work", "office chair for gaming and work", "dual purpose ergonomic chair"],
  ["best-office-chair-for-call-centers", "office chair for call center", "24 hour task chair"],
  ["best-executive-office-chair", "executive office chair", "executive desk chair leather"],
  ["best-task-chair", "task chair", "ergonomic task chair office"],
  ["best-conference-room-chair", "conference room chair", "meeting room chairs"],
  ["best-office-chair-for-writers", "office chair for writers", "desk chair writing posture"],
  ["best-office-chair-for-sewing", "office chair for sewing", "sewing room chair adjustable"],
  ["best-office-chair-for-standing-desk", "chair for standing desk", "standing desk stool"],
  ["best-drafting-chair", "drafting chair", "tall drafting stool footring"],
  ["best-office-chair-for-two-monitors", "office chair for computer work", "desk chair monitor setup"],
]);
add("office-chairs", "floors-mobility", [
  ["best-office-chair-for-hardwood-floors", "office chair for hardwood floors", "soft caster office chair"],
  ["best-office-chair-for-carpet", "office chair for carpet", "carpet casters office chair"],
  ["best-office-chair-with-quiet-casters", "office chair with quiet casters", "silent rolling desk chair"],
  ["best-rolling-office-chair", "rolling office chair", "smooth rolling desk chair"],
  ["best-office-chair-for-tile-floors", "office chair for tile floor", "office chair wheels tile"],
]);
add("office-chairs", "alt-seating", [
  ["best-kneeling-chair", "kneeling chair", "ergonomic kneeling office chair"],
  ["best-saddle-chair", "saddle chair", "saddle stool ergonomic"],
  ["best-active-sitting-chair", "active sitting chair", "wobble stool office"],
  ["best-ball-chair", "exercise ball chair", "balance ball office chair"],
  ["best-ergonomic-stool", "ergonomic stool", "adjustable work stool"],
  ["best-leaning-chair", "leaning chair standing desk", "perch stool standing desk"],
]);
add("office-chairs", "budget-caps", [
  ["best-office-chair-under-100", "office chair under 100", "cheap desk chair"],
  ["best-office-chair-under-150", "office chair under 150", "affordable office chair"],
  ["best-office-chair-under-200", "office chair under 200", "budget ergonomic office chair"],
  ["best-office-chair-under-250", "office chair under 250", "mid range office chair"],
  ["best-office-chair-under-300", "office chair under 300", "ergonomic office chair value"],
  ["best-office-chair-under-400", "office chair under 400", "premium value office chair"],
  ["best-office-chair-under-500", "office chair under 500", "high end ergonomic office chair"],
  ["best-office-chair-under-1000", "office chair under 1000", "luxury ergonomic office chair"],
  ["best-cheap-ergonomic-office-chair", "cheap ergonomic office chair", "low cost lumbar office chair"],
  ["best-budget-mesh-office-chair", "budget mesh office chair", "affordable mesh desk chair"],
  ["best-budget-big-and-tall-office-chair", "budget big and tall office chair", "affordable heavy duty office chair"],
  ["best-budget-office-chair-for-back-pain", "budget office chair for back pain", "affordable lumbar support chair"],
  ["best-office-chair-for-the-money", "best value office chair", "office chair value for money"],
]);

// ── GAMING CHAIRS ──────────────────────────────────────────────────────────
add("gaming-chairs", "gaming-core", [
  ["best-gaming-chair", "gaming chair", "ergonomic gaming chair"],
  ["best-ergonomic-gaming-chair", "ergonomic gaming chair", "gaming chair lumbar support"],
  ["best-mesh-gaming-chair", "mesh gaming chair", "breathable gaming chair"],
  ["best-fabric-gaming-chair", "fabric gaming chair", "cloth gaming chair breathable"],
  ["best-leather-gaming-chair", "leather gaming chair", "pu leather gaming chair"],
  ["best-racing-style-gaming-chair", "racing style gaming chair", "bucket seat gaming chair"],
  ["best-gaming-chair-with-footrest", "gaming chair with footrest", "reclining gaming chair footrest"],
  ["best-reclining-gaming-chair", "reclining gaming chair 180", "gaming chair lies flat"],
  ["best-gaming-chair-with-speakers", "gaming chair with speakers", "bluetooth gaming chair audio"],
  ["best-gaming-chair-with-massage", "gaming chair with massage", "massage lumbar gaming chair"],
  ["best-rgb-gaming-chair", "rgb gaming chair", "led gaming chair lights"],
  ["best-gaming-chair-for-streaming", "gaming chair for streaming", "streamer chair comfortable"],
]);
add("gaming-chairs", "gaming-fit", [
  ["best-gaming-chair-for-tall-people", "gaming chair for tall people", "tall gaming chair high back"],
  ["best-gaming-chair-for-short-people", "gaming chair for short people", "small gaming chair petite"],
  ["best-big-and-tall-gaming-chair", "big and tall gaming chair", "gaming chair 400 lbs"],
  ["best-gaming-chair-for-heavy-people", "gaming chair for heavy people", "heavy duty gaming chair capacity"],
  ["best-gaming-chair-for-kids", "gaming chair for kids", "kids gaming chair small"],
  ["best-gaming-chair-for-teens", "gaming chair for teens", "teen gaming chair desk"],
  ["best-gaming-chair-for-women", "gaming chair for women", "smaller gaming chair comfortable"],
  ["best-gaming-chair-for-back-pain", "gaming chair for back pain", "gaming chair lumbar pain"],
  ["best-gaming-chair-for-long-sessions", "gaming chair for long sessions", "comfortable gaming chair all day"],
  ["best-gaming-chair-for-small-rooms", "gaming chair for small room", "compact gaming chair"],
]);
add("gaming-chairs", "gaming-budget", [
  ["best-gaming-chair-under-100", "gaming chair under 100", "cheap gaming chair"],
  ["best-gaming-chair-under-150", "gaming chair under 150", "affordable gaming chair"],
  ["best-gaming-chair-under-200", "gaming chair under 200", "budget gaming chair"],
  ["best-gaming-chair-under-300", "gaming chair under 300", "mid range gaming chair"],
  ["best-gaming-chair-under-500", "gaming chair under 500", "premium gaming chair"],
  ["best-budget-gaming-chair-for-back-pain", "budget gaming chair for back pain", "affordable gaming chair lumbar"],
  ["best-cheap-gaming-chair-with-footrest", "cheap gaming chair with footrest", "budget reclining gaming chair"],
]);
add("gaming-chairs", "gaming-platform", [
  ["best-gaming-chair-for-ps5", "gaming chair for ps5", "console gaming chair"],
  ["best-gaming-chair-for-xbox", "gaming chair for xbox", "xbox gaming chair comfortable"],
  ["best-gaming-chair-for-pc", "gaming chair for pc gaming", "pc gaming desk chair"],
  ["best-floor-gaming-chair", "floor gaming chair", "rocker gaming chair floor"],
  ["best-rocker-gaming-chair", "rocker gaming chair", "console rocker chair audio"],
  ["best-gaming-chair-for-racing-sim", "racing simulator seat", "sim racing cockpit seat"],
]);

// ── RECLINERS AND LOUNGE ───────────────────────────────────────────────────
add("recliners-lounge", "recliner-core", [
  ["best-recliner", "recliner chair", "comfortable recliner living room"],
  ["best-power-recliner", "power recliner", "electric recliner chair"],
  ["best-manual-recliner", "manual recliner", "pull handle recliner"],
  ["best-wall-hugger-recliner", "wall hugger recliner", "space saving recliner"],
  ["best-rocker-recliner", "rocker recliner", "rocking recliner chair"],
  ["best-swivel-rocker-recliner", "swivel rocker recliner", "swivel glider recliner"],
  ["best-pushback-recliner", "pushback recliner", "push back recliner chair"],
  ["best-zero-gravity-recliner", "zero gravity recliner", "zero gravity chair indoor"],
  ["best-lift-chair-recliner", "lift chair recliner", "power lift recliner elderly"],
  ["best-massage-recliner", "massage recliner chair", "heated massage recliner"],
  ["best-leather-recliner", "leather recliner", "top grain leather recliner"],
  ["best-fabric-recliner", "fabric recliner", "upholstered recliner chair"],
  ["best-reclining-chair-with-ottoman", "recliner with ottoman", "chair and ottoman set"],
]);
add("recliners-lounge", "recliner-fit", [
  ["best-recliner-for-tall-people", "recliner for tall people", "tall man recliner big"],
  ["best-recliner-for-short-people", "recliner for short people", "petite recliner small"],
  ["best-recliner-for-big-and-tall", "big and tall recliner", "heavy duty recliner 400 lbs"],
  ["best-recliner-for-elderly", "recliner for elderly", "easy to get out of recliner"],
  ["best-recliner-for-back-pain", "recliner for back pain", "lumbar support recliner"],
  ["best-recliner-for-sleeping", "recliner for sleeping", "recliner sleep all night"],
  ["best-recliner-for-small-spaces", "recliner for small spaces", "apartment recliner compact"],
  ["best-recliner-for-after-surgery", "recliner after surgery", "recovery recliner chair"],
  ["best-recliner-for-nursing", "glider recliner for nursery", "nursing glider chair"],
]);
add("recliners-lounge", "lounge-seating", [
  ["best-reading-chair", "reading chair", "comfortable armchair reading"],
  ["best-accent-chair", "accent chair", "accent chair living room"],
  ["best-chaise-lounge-chair", "chaise lounge indoor", "indoor chaise lounge chair"],
  ["best-papasan-chair", "papasan chair", "papasan chair cushion"],
  ["best-egg-chair", "egg chair indoor", "hanging egg chair stand"],
  ["best-bean-bag-chair", "bean bag chair adults", "large bean bag chair"],
  ["best-club-chair", "club chair leather", "leather club armchair"],
  ["best-wingback-chair", "wingback chair", "wing back accent chair"],
  ["best-oversized-chair", "oversized chair", "oversized armchair cuddle"],
  ["best-swivel-accent-chair", "swivel accent chair", "swivel barrel chair"],
]);
add("recliners-lounge", "recliner-budget", [
  ["best-recliner-under-200", "recliner under 200", "cheap recliner chair"],
  ["best-recliner-under-300", "recliner under 300", "affordable recliner"],
  ["best-recliner-under-500", "recliner under 500", "budget recliner leather"],
  ["best-recliner-under-800", "recliner under 800", "mid range recliner quality"],
  ["best-accent-chair-under-200", "accent chair under 200", "cheap accent chair"],
  ["best-accent-chair-under-300", "accent chair under 300", "affordable accent chair"],
  ["best-budget-power-recliner", "budget power recliner", "affordable electric recliner"],
]);

// ── DINING AND KITCHEN ─────────────────────────────────────────────────────
add("dining-kitchen", "dining-core", [
  ["best-dining-chairs", "dining chairs set", "dining room chairs set of 4"],
  ["best-upholstered-dining-chairs", "upholstered dining chairs", "fabric dining chairs set"],
  ["best-wood-dining-chairs", "wood dining chairs", "solid wood dining chair set"],
  ["best-metal-dining-chairs", "metal dining chairs", "industrial metal dining chair"],
  ["best-dining-chairs-with-arms", "dining chairs with arms", "dining armchair set"],
  ["best-armless-dining-chairs", "armless dining chairs", "side chairs dining set"],
  ["best-dining-chairs-set-of-6", "dining chairs set of 6", "six dining chairs"],
  ["best-dining-chairs-set-of-4", "dining chairs set of 4", "four dining chairs"],
  ["best-leather-dining-chairs", "leather dining chairs", "faux leather dining chair set"],
  ["best-velvet-dining-chairs", "velvet dining chairs", "velvet upholstered dining chair"],
  ["best-wicker-dining-chairs", "wicker dining chairs", "rattan dining chair indoor"],
  ["best-mid-century-dining-chairs", "mid century modern dining chairs", "mcm dining chair set"],
  ["best-farmhouse-dining-chairs", "farmhouse dining chairs", "rustic dining chair set"],
]);
add("dining-kitchen", "stools", [
  ["best-counter-height-stools", "counter height stools", "counter stools 24 inch"],
  ["best-bar-stools", "bar stools", "bar stools 30 inch set"],
  ["best-swivel-bar-stools", "swivel bar stools", "swivel counter stools back"],
  ["best-backless-bar-stools", "backless bar stools", "backless counter stool"],
  ["best-adjustable-height-bar-stools", "adjustable height bar stools", "gas lift bar stool"],
  ["best-upholstered-bar-stools", "upholstered bar stools", "fabric bar stools set"],
  ["best-wood-bar-stools", "wood bar stools", "solid wood counter stool"],
  ["best-metal-bar-stools", "metal bar stools", "industrial bar stool set"],
  ["best-bar-stools-with-backs", "bar stools with backs", "counter stools with back support"],
  ["best-outdoor-bar-stools", "outdoor bar stools", "patio bar stools weatherproof"],
]);
add("dining-kitchen", "dining-practical", [
  ["best-stackable-dining-chairs", "stackable dining chairs", "stacking chairs dining"],
  ["best-folding-dining-chairs", "folding dining chairs", "padded folding chairs dining"],
  ["best-dining-chairs-for-small-spaces", "dining chairs for small spaces", "space saving dining chairs"],
  ["best-scratch-resistant-dining-chairs", "easy to clean dining chairs", "wipe clean dining chairs kids"],
  ["best-dining-chairs-for-heavy-people", "heavy duty dining chairs", "dining chairs 400 lb capacity"],
  ["best-dining-bench", "dining bench", "upholstered dining bench"],
  ["best-dining-chairs-for-hardwood-floors", "dining chairs for hardwood floors", "dining chairs floor protection"],
  ["best-kitchen-chairs", "kitchen chairs", "kitchen table chairs set"],
]);
add("dining-kitchen", "dining-budget", [
  ["best-dining-chairs-under-100", "dining chairs under 100", "cheap dining chairs set"],
  ["best-dining-chairs-under-200", "dining chairs under 200", "affordable dining chairs set of 4"],
  ["best-dining-chairs-under-300", "dining chairs under 300", "budget dining chair set of 6"],
  ["best-bar-stools-under-100", "bar stools under 100", "cheap bar stools set of 2"],
  ["best-bar-stools-under-200", "bar stools under 200", "affordable counter stools set"],
  ["best-cheap-upholstered-dining-chairs", "cheap upholstered dining chairs", "budget fabric dining chairs"],
]);

// ── OUTDOOR AND PATIO ──────────────────────────────────────────────────────
add("outdoor-patio", "patio-core", [
  ["best-patio-chairs", "patio chairs", "outdoor patio chairs set"],
  ["best-outdoor-lounge-chairs", "outdoor lounge chairs", "patio lounge chair set"],
  ["best-adirondack-chairs", "adirondack chairs", "poly adirondack chair"],
  ["best-outdoor-rocking-chairs", "outdoor rocking chairs", "porch rocking chair"],
  ["best-patio-dining-chairs", "patio dining chairs", "outdoor dining chairs set of 4"],
  ["best-wicker-patio-chairs", "wicker patio chairs", "rattan outdoor chair set"],
  ["best-metal-patio-chairs", "metal patio chairs", "aluminum patio chairs"],
  ["best-zero-gravity-chairs", "zero gravity chair outdoor", "zero gravity lounger patio"],
  ["best-folding-patio-chairs", "folding patio chairs", "folding lawn chairs"],
  ["best-stackable-patio-chairs", "stackable patio chairs", "stacking outdoor chairs"],
  ["best-swivel-patio-chairs", "swivel patio chairs", "swivel rocker patio chair"],
  ["best-chaise-lounge-outdoor", "outdoor chaise lounge", "pool chaise lounge chairs"],
  ["best-hanging-egg-chair-outdoor", "hanging egg chair outdoor", "outdoor swing egg chair stand"],
  ["best-hammock-chair", "hammock chair", "hanging hammock chair stand"],
]);
add("outdoor-patio", "patio-use", [
  ["best-patio-chairs-for-small-balcony", "balcony chairs small space", "small balcony patio chairs"],
  ["best-patio-chairs-for-heavy-people", "heavy duty patio chairs", "patio chairs 400 lb capacity"],
  ["best-fire-pit-chairs", "fire pit chairs", "outdoor chairs for fire pit"],
  ["best-beach-chairs", "beach chairs", "folding beach chair backpack"],
  ["best-camping-chairs", "camping chairs", "heavy duty camping chair"],
  ["best-deck-chairs", "deck chairs", "wood deck chairs outdoor"],
  ["best-bistro-chairs", "bistro chairs outdoor", "outdoor bistro set chairs"],
  ["best-poolside-chairs", "poolside chairs", "pool deck chairs waterproof"],
  ["best-weather-resistant-patio-chairs", "weather resistant patio chairs", "all weather outdoor chairs"],
  ["best-patio-chairs-with-cushions", "patio chairs with cushions", "cushioned outdoor chairs set"],
]);
add("outdoor-patio", "patio-budget", [
  ["best-patio-chairs-under-100", "patio chairs under 100", "cheap patio chairs"],
  ["best-patio-chairs-under-200", "patio chairs under 200", "affordable outdoor chairs set"],
  ["best-adirondack-chairs-under-200", "adirondack chairs under 200", "affordable adirondack chair"],
  ["best-zero-gravity-chairs-under-100", "zero gravity chair under 100", "cheap zero gravity lounger"],
  ["best-cheap-outdoor-lounge-chairs", "cheap outdoor lounge chairs", "budget patio lounger"],
]);

// ── SEATING ACCESSORIES ────────────────────────────────────────────────────
add("seating-accessories", "accessories", [
  ["best-seat-cushion-for-office-chair", "seat cushion for office chair", "memory foam chair cushion"],
  ["best-lumbar-support-pillow", "lumbar support pillow for chair", "back support cushion office"],
  ["best-coccyx-cushion", "coccyx cushion tailbone", "donut cushion tailbone pain"],
  ["best-chair-mat-for-hardwood", "chair mat for hardwood floor", "office chair mat hard floor"],
  ["best-chair-mat-for-carpet", "chair mat for carpet", "office chair mat thick carpet"],
  ["best-under-desk-footrest", "under desk footrest", "ergonomic foot rest office"],
  ["best-armrest-pads", "office chair armrest pads", "chair arm cushion covers"],
  ["best-office-chair-headrest-attachment", "office chair headrest attachment", "add headrest to office chair"],
  ["best-seat-cushion-for-sciatica", "seat cushion for sciatica", "sciatica cushion for sitting"],
  ["best-office-chair-covers", "office chair cover", "stretch desk chair slipcover"],
  ["best-gaming-chair-mat", "gaming chair mat", "floor mat for gaming chair"],
  ["best-wedge-cushion-for-sitting", "wedge cushion for chair", "seat wedge posture cushion"],
  ["best-standing-desk-anti-fatigue-mat", "anti fatigue mat standing desk", "standing desk mat cushioned"],
]);

// ── Second pass: deeper niches to reach the target ─────────────────────────
add("office-chairs", "features", [
  ["best-office-chair-with-lockable-wheels", "office chair with locking wheels", "office chair wheel locks"],
  ["best-office-chair-with-wide-seat-and-arms", "office chair wide seat with arms", "roomy office chair padded arms"],
  ["best-office-chair-with-adjustable-lumbar-height", "office chair adjustable lumbar height", "lumbar height adjustment chair"],
  ["best-office-chair-with-synchro-tilt", "office chair synchro tilt", "synchronous tilt mechanism chair"],
  ["best-bifma-certified-office-chair", "bifma certified office chair", "bifma x5.1 office chair"],
  ["best-office-chair-with-long-warranty", "office chair with 10 year warranty", "office chair lifetime warranty"],
  ["best-assembled-office-chair", "office chair no assembly required", "pre assembled office chair"],
  ["best-office-chair-with-thick-cushion", "office chair thick seat cushion", "extra padded office chair"],
  ["best-office-chair-with-steel-base", "office chair steel base", "metal base office chair heavy"],
]);
add("office-chairs", "pain-relief", [
  ["best-office-chair-for-si-joint-pain", "office chair for si joint pain", "pelvic support office chair"],
  ["best-office-chair-for-spinal-stenosis", "office chair for spinal stenosis", "supportive chair stenosis sitting"],
  ["best-office-chair-for-degenerative-disc-disease", "office chair for degenerative disc", "supportive office chair disc"],
  ["best-office-chair-for-fibromyalgia", "office chair for fibromyalgia", "soft supportive office chair"],
  ["best-office-chair-for-piriformis-syndrome", "office chair for piriformis", "pressure relief seat office chair"],
  ["best-office-chair-for-leg-circulation", "office chair for leg circulation", "waterfall seat edge office chair"],
]);
add("office-chairs", "sizing-fit", [
  ["best-office-chair-for-5-foot-tall", "office chair for 5 foot tall", "low seat height office chair"],
  ["best-office-chair-with-low-seat-height", "office chair low seat height", "office chair 16 inch seat height"],
  ["best-office-chair-with-high-seat-height", "office chair high seat height", "tall seat height desk chair"],
  ["best-office-chair-for-300-lbs", "office chair for 300 lbs", "office chair 300 lb capacity"],
  ["best-office-chair-for-plus-size", "plus size office chair", "office chair wide hips"],
  ["best-shallow-seat-office-chair", "shallow seat depth office chair", "short seat depth desk chair"],
]);
add("gaming-chairs", "gaming-core", [
  ["best-gaming-chair-with-4d-armrests", "gaming chair 4d armrests", "gaming chair adjustable arms"],
  ["best-gaming-chair-with-adjustable-lumbar", "gaming chair adjustable lumbar", "built in lumbar gaming chair"],
  ["best-gaming-chair-with-neck-pillow", "gaming chair neck pillow", "gaming chair headrest pillow"],
  ["best-quiet-gaming-chair", "quiet gaming chair casters", "silent wheels gaming chair"],
  ["best-gaming-chair-that-reclines-flat", "gaming chair reclines flat 180", "gaming chair nap recline"],
  ["best-cooling-gaming-chair", "cooling gaming chair", "ventilated gaming chair summer"],
]);
add("recliners-lounge", "recliner-core", [
  ["best-recliner-with-heat-and-massage", "recliner with heat and massage", "heated massage chair recliner"],
  ["best-recliner-with-cup-holder", "recliner with cup holder", "recliner usb cup holder"],
  ["best-small-recliner-for-apartment", "small recliner for apartment", "petite apartment recliner"],
  ["best-oversized-recliner", "oversized recliner", "big recliner wide seat"],
  ["best-leather-power-recliner", "leather power recliner", "electric leather recliner chair"],
  ["best-recliner-for-watching-tv", "recliner for watching tv", "tv recliner chair comfortable"],
]);
add("dining-kitchen", "dining-core", [
  ["best-dining-chairs-for-kids", "dining chairs for kids", "kid friendly dining chairs"],
  ["best-boucle-dining-chairs", "boucle dining chairs", "boucle upholstered dining chair"],
  ["best-rattan-dining-chairs", "rattan dining chairs", "cane dining chair set"],
  ["best-black-dining-chairs", "black dining chairs", "black upholstered dining chairs"],
  ["best-white-dining-chairs", "white dining chairs", "white modern dining chair set"],
  ["best-high-back-dining-chairs", "high back dining chairs", "tall back dining chair set"],
]);
add("outdoor-patio", "patio-core", [
  ["best-outdoor-recliner", "outdoor recliner chair", "patio recliner reclining"],
  ["best-patio-glider-chairs", "patio glider chair", "outdoor glider rocker"],
  ["best-sling-patio-chairs", "sling patio chairs", "textilene sling chair outdoor"],
  ["best-teak-patio-chairs", "teak patio chairs", "teak outdoor dining chair"],
  ["best-oversized-zero-gravity-chair", "oversized zero gravity chair", "xl zero gravity recliner"],
  ["best-patio-chairs-for-tall-people", "patio chairs for tall people", "tall outdoor chairs high seat"],
]);


// ── Third pass: budget caps per sub-category (the owner asked for these) ──
// Caps are formulaic but each one is a keyword people actually type. A cap is
// only listed where real products exist in that band.
const CAPS = [
  ["office-chairs", "budget-caps", "mesh office chair", "best-mesh-office-chair-under-", [100, 150, 200, 300]],
  ["office-chairs", "budget-caps", "ergonomic office chair", "best-ergonomic-office-chair-under-", [100, 150, 200, 300, 400, 500]],
  ["office-chairs", "budget-caps", "big and tall office chair", "best-big-and-tall-office-chair-under-", [200, 300, 400]],
  ["office-chairs", "budget-caps", "executive office chair", "best-executive-office-chair-under-", [200, 300, 500]],
  ["office-chairs", "budget-caps", "leather office chair", "best-leather-office-chair-under-", [200, 300, 500]],
  ["office-chairs", "budget-caps", "office chair for back pain", "best-office-chair-for-back-pain-under-", [200, 300]],
  ["office-chairs", "budget-caps", "office chair with footrest", "best-office-chair-with-footrest-under-", [200, 300]],
  ["office-chairs", "budget-caps", "drafting chair", "best-drafting-chair-under-", [150, 300]],
  ["office-chairs", "budget-caps", "kneeling chair", "best-kneeling-chair-under-", [150, 300]],
  ["office-chairs", "budget-caps", "task chair", "best-task-chair-under-", [150, 300]],
  ["gaming-chairs", "gaming-budget", "gaming chair", "best-gaming-chair-under-", [250, 400, 700]],
  ["gaming-chairs", "gaming-budget", "big and tall gaming chair", "best-big-and-tall-gaming-chair-under-", [300, 500]],
  ["gaming-chairs", "gaming-budget", "gaming chair with footrest", "best-gaming-chair-with-footrest-under-", [200, 300]],
  ["gaming-chairs", "gaming-budget", "mesh gaming chair", "best-mesh-gaming-chair-under-", [200, 300]],
  ["recliners-lounge", "recliner-budget", "recliner", "best-recliner-under-", [400, 600, 1000]],
  ["recliners-lounge", "recliner-budget", "power recliner", "best-power-recliner-under-", [500, 800, 1000]],
  ["recliners-lounge", "recliner-budget", "lift chair recliner", "best-lift-chair-under-", [500, 800, 1000]],
  ["recliners-lounge", "recliner-budget", "massage recliner", "best-massage-recliner-under-", [500, 1000]],
  ["recliners-lounge", "recliner-budget", "wall hugger recliner", "best-wall-hugger-recliner-under-", [400, 600]],
  ["recliners-lounge", "recliner-budget", "accent chair", "best-accent-chair-under-", [150, 400, 500]],
  ["recliners-lounge", "recliner-budget", "reading chair", "best-reading-chair-under-", [300, 500]],
  ["recliners-lounge", "recliner-budget", "swivel accent chair", "best-swivel-accent-chair-under-", [300, 500]],
  ["dining-kitchen", "dining-budget", "dining chairs", "best-dining-chairs-under-", [150, 400, 500]],
  ["dining-kitchen", "dining-budget", "upholstered dining chairs", "best-upholstered-dining-chairs-under-", [200, 300]],
  ["dining-kitchen", "dining-budget", "dining chairs set of 6", "best-dining-chairs-set-of-6-under-", [300, 500]],
  ["dining-kitchen", "dining-budget", "bar stools", "best-bar-stools-under-", [150, 300]],
  ["dining-kitchen", "dining-budget", "counter stools", "best-counter-stools-under-", [200, 300]],
  ["dining-kitchen", "dining-budget", "swivel bar stools", "best-swivel-bar-stools-under-", [200, 300]],
  ["outdoor-patio", "patio-budget", "patio chairs", "best-patio-chairs-under-", [300, 500]],
  ["outdoor-patio", "patio-budget", "outdoor lounge chairs", "best-outdoor-lounge-chairs-under-", [200, 300]],
  ["outdoor-patio", "patio-budget", "adirondack chairs", "best-adirondack-chairs-under-", [100, 150]],
  ["outdoor-patio", "patio-budget", "zero gravity chair", "best-zero-gravity-chair-under-", [150, 200]],
  ["outdoor-patio", "patio-budget", "hanging egg chair", "best-hanging-egg-chair-under-", [300, 500]],
  ["outdoor-patio", "patio-budget", "camping chair", "best-camping-chair-under-", [50, 100]],
  ["outdoor-patio", "patio-budget", "beach chair", "best-beach-chair-under-", [50, 100]],
  ["outdoor-patio", "patio-budget", "patio dining chairs", "best-patio-dining-chairs-under-", [200, 400]],
  ["outdoor-patio", "patio-budget", "outdoor rocking chairs", "best-outdoor-rocking-chairs-under-", [200, 300]],
  ["seating-accessories", "accessories", "seat cushion for office chair", "best-seat-cushion-under-", [50]],
  ["seating-accessories", "accessories", "chair mat", "best-chair-mat-under-", [100]],
];
for (const [category, cluster, kw, prefix, caps] of CAPS) {
  for (const n of caps) {
    T.push({ slug: `${prefix}${n}`, category, cluster, mainKeyword: `${kw} under ${n}`,
      queries: [`${kw} under ${n}`, `cheap ${kw}`, `affordable ${kw}`] });
  }
}

// ── Third pass: remaining sub-categories and niches ───────────────────────
add("office-chairs", "use-case", [
  ["best-computer-chair", "computer chair", "comfortable computer desk chair"],
  ["best-desk-chair", "desk chair", "home desk chair comfortable"],
  ["best-desk-chair-for-bedroom", "desk chair for bedroom", "bedroom desk chair small"],
  ["best-office-chair-for-small-desk", "office chair for small desk", "compact chair small desk"],
  ["best-reception-chairs", "reception chairs", "office reception seating"],
  ["best-waiting-room-chairs", "waiting room chairs", "medical waiting room seating"],
  ["best-guest-chairs-for-office", "guest chairs for office", "office side chair visitor"],
  ["best-stacking-chairs", "stacking chairs", "stackable event chairs"],
  ["best-training-room-chairs", "training room chairs", "nesting training chairs"],
  ["best-folding-office-chair", "folding office chair", "folding desk chair padded"],
  ["best-office-chair-for-two-people-sharing", "office chair for shared desk", "adjustable chair multiple users"],
  ["best-office-chair-for-video-calls", "office chair for video calls", "upright desk chair meetings"],
]);
add("office-chairs", "materials", [
  ["best-office-chair-with-memory-foam-seat", "office chair memory foam seat", "memory foam desk chair"],
  ["best-gray-office-chair", "gray office chair", "grey fabric desk chair"],
  ["best-pink-office-chair", "pink office chair", "pink desk chair cute"],
  ["best-beige-office-chair", "beige office chair", "cream colored desk chair"],
  ["best-boucle-office-chair", "boucle office chair", "boucle desk chair modern"],
]);
add("gaming-chairs", "gaming-fit", [
  ["best-gaming-chair-for-6-5-tall", "gaming chair for 6 5 tall", "extra tall gaming chair"],
  ["best-gaming-chair-for-300-lbs", "gaming chair for 300 lbs", "gaming chair weight capacity"],
  ["best-gaming-chair-for-small-desk", "gaming chair for small desk", "compact gaming chair desk"],
  ["best-white-gaming-chair", "white gaming chair", "white and black gaming chair"],
  ["best-pink-gaming-chair", "pink gaming chair", "pink gaming setup chair"],
  ["best-gaming-chair-for-hardwood-floors", "gaming chair for hardwood floors", "gaming chair casters floor safe"],
  ["best-gaming-chair-for-carpet", "gaming chair for carpet", "gaming chair wheels carpet"],
]);
add("recliners-lounge", "lounge-seating", [
  ["best-glider-chair", "glider chair", "upholstered glider nursery"],
  ["best-nursery-glider", "nursery glider recliner", "nursery rocker recliner"],
  ["best-indoor-rocking-chair", "indoor rocking chair", "living room rocking chair"],
  ["best-barrel-chair", "barrel chair", "barrel accent chair upholstered"],
  ["best-slipper-chair", "slipper chair", "armless slipper accent chair"],
  ["best-tufted-accent-chair", "tufted accent chair", "button tufted armchair"],
  ["best-leather-accent-chair", "leather accent chair", "leather armchair living room"],
  ["best-velvet-accent-chair", "velvet accent chair", "velvet armchair modern"],
  ["best-boucle-accent-chair", "boucle accent chair", "boucle armchair curved"],
  ["best-home-theater-seating", "home theater seating recliner", "theater recliner row seating"],
]);
add("recliners-lounge", "recliner-fit", [
  ["best-recliner-with-lumbar-support", "recliner with lumbar support", "supportive recliner back"],
  ["best-riser-recliner-chair", "riser recliner chair", "rise and recline chair"],
  ["best-recliner-for-tall-and-heavy", "recliner for tall and heavy", "big man recliner 500 lbs"],
  ["best-recliner-for-neck-support", "recliner with headrest support", "recliner adjustable headrest"],
]);
add("dining-kitchen", "dining-core", [
  ["best-parsons-dining-chairs", "parsons dining chairs", "parson chair set upholstered"],
  ["best-cross-back-dining-chairs", "cross back dining chairs", "x back dining chair set"],
  ["best-ladder-back-dining-chairs", "ladder back dining chairs", "slat back dining chair"],
  ["best-windsor-dining-chairs", "windsor dining chairs", "spindle back dining chair"],
  ["best-tufted-dining-chairs", "tufted dining chairs", "tufted back dining chair set"],
  ["best-dining-chairs-set-of-2", "dining chairs set of 2", "two dining chairs pair"],
  ["best-dining-chairs-for-round-table", "dining chairs for round table", "round table chairs set"],
  ["best-gray-dining-chairs", "gray dining chairs", "grey upholstered dining chair"],
  ["best-green-dining-chairs", "green velvet dining chairs", "emerald dining chair set"],
  ["best-beige-dining-chairs", "beige dining chairs", "cream dining chairs set"],
]);
add("dining-kitchen", "stools", [
  ["best-24-inch-counter-stools", "24 inch counter stools", "counter height stool 24"],
  ["best-29-inch-bar-stools", "29 inch bar stools", "bar height stool 29 inch"],
  ["best-swivel-counter-stools-with-arms", "swivel counter stools with arms", "counter stool arms swivel"],
  ["best-low-back-counter-stools", "low back counter stools", "low back bar stool set"],
  ["best-rattan-bar-stools", "rattan bar stools", "woven counter stools"],
  ["best-leather-bar-stools", "leather bar stools", "faux leather counter stools"],
  ["best-bar-stools-for-heavy-people", "heavy duty bar stools", "bar stools 400 lb capacity"],
  ["best-kitchen-island-stools", "kitchen island stools", "island counter stools set"],
]);
add("outdoor-patio", "patio-core", [
  ["best-plastic-patio-chairs", "plastic patio chairs", "resin outdoor chairs stackable"],
  ["best-outdoor-dining-chairs-set-of-6", "outdoor dining chairs set of 6", "patio dining chairs six"],
  ["best-patio-chairs-with-ottoman", "patio chairs with ottoman", "outdoor chair and ottoman set"],
  ["best-outdoor-swivel-rocker-chairs", "outdoor swivel rocker chairs", "patio swivel rockers set"],
  ["best-cantilever-patio-chairs", "cantilever patio chairs", "spring motion patio chair"],
  ["best-padded-folding-lawn-chairs", "padded folding lawn chairs", "cushioned folding outdoor chair"],
  ["best-lawn-chairs-for-heavy-people", "lawn chairs for heavy people", "lawn chair 500 lb capacity"],
  ["best-outdoor-bar-height-chairs", "outdoor bar height chairs", "patio bar height seating"],
  ["best-porch-chairs", "porch chairs", "front porch seating chairs"],
  ["best-sunroom-chairs", "sunroom chairs", "sunroom seating wicker"],
  ["best-tanning-chairs", "tanning chair outdoor", "reclining tanning lounger"],
  ["best-outdoor-chaise-lounge-with-wheels", "outdoor chaise lounge with wheels", "pool lounger wheels"],
]);
add("seating-accessories", "accessories", [
  ["best-gel-seat-cushion", "gel seat cushion", "cooling gel chair cushion"],
  ["best-cooling-seat-cushion", "cooling seat cushion for chair", "breathable chair cushion summer"],
  ["best-lumbar-roll", "lumbar roll support", "lumbar roll pillow chair"],
  ["best-chair-glides-for-hardwood", "chair glides for hardwood floors", "felt pads dining chair legs"],
  ["best-chair-risers", "chair risers", "furniture risers chair legs"],
  ["best-rocking-chair-cushions", "rocking chair cushions", "rocker cushion set indoor"],
  ["best-dining-chair-cushions", "dining chair cushions", "dining chair seat pads"],
  ["best-bar-stool-cushions", "bar stool cushions", "round stool cushion covers"],
  ["best-outdoor-seat-cushions", "outdoor seat cushions", "replacement patio cushions set"],
  ["best-office-chair-gas-cylinder-replacement", "office chair gas cylinder replacement", "chair cylinder replacement kit"],
  ["best-adirondack-chair-cushions", "adirondack chair cushions", "adirondack seat cushion outdoor"],
  ["best-swivel-seat-cushion-for-car", "swivel seat cushion", "rotating seat cushion mobility"],
]);


// ── Fourth pass: fills the plan to 500 ────────────────────────────────────
add("office-chairs", "sizing-fit", [
  ["best-office-chair-for-wide-hips", "office chair for wide hips", "wide hip friendly desk chair"],
  ["best-ergonomic-office-chair-for-tall-and-heavy", "ergonomic office chair tall and heavy", "tall heavy duty ergonomic chair"],
  ["best-office-chair-for-cross-legged-sitting", "office chair for sitting cross legged", "wide seat no arms office chair"],
]);
add("office-chairs", "features", [
  ["best-office-chair-with-adjustable-headrest-and-lumbar", "office chair adjustable headrest and lumbar", "fully adjustable ergonomic chair"],
  ["best-office-chair-that-does-not-squeak", "quiet office chair no squeak", "office chair squeak free"],
  ["best-office-chair-for-sweaty-back", "office chair for sweaty back", "cooling mesh back office chair"],
]);
add("office-chairs", "use-case", [
  ["best-office-chair-for-night-shift", "office chair for night shift", "24 7 use office chair durable"],
  ["best-office-chair-for-podcasting", "office chair for podcasting", "quiet chair recording studio"],
]);
add("gaming-chairs", "gaming-core", [
  ["best-gaming-chair-for-adults", "gaming chair for adults", "grown up gaming chair comfortable"],
  ["best-gaming-chair-for-office-use", "gaming chair for office work", "professional looking gaming chair"],
  ["best-gaming-stool", "gaming stool", "height adjustable gaming stool"],
  ["best-gaming-chair-with-locking-wheels", "gaming chair with locking wheels", "gaming chair wheel lock"],
]);
add("gaming-chairs", "gaming-fit", [
  ["best-budget-gaming-chair-for-tall-people", "budget gaming chair for tall people", "affordable tall gaming chair"],
  ["best-gaming-chair-for-petite-adults", "gaming chair for petite adults", "small adult gaming chair"],
]);
add("recliners-lounge", "recliner-core", [
  ["best-swivel-recliner-chair", "swivel recliner chair", "swivel reclining armchair"],
  ["best-leather-rocker-recliner", "leather rocker recliner", "leather rocking recliner chair"],
  ["best-recliner-with-usb-ports", "recliner with usb ports", "recliner usb charging power"],
  ["best-compact-recliner-for-rv", "rv recliner chair", "small recliner for rv camper"],
]);
add("recliners-lounge", "recliner-fit", [
  ["best-recliner-for-reading", "recliner for reading", "reading recliner with lamp space"],
  ["best-recliner-for-tall-women", "recliner for tall women", "tall seat recliner petite frame"],
]);
add("recliners-lounge", "lounge-seating", [
  ["best-lounge-chair-for-living-room", "lounge chair for living room", "modern lounge armchair"],
  ["best-armchair-for-small-living-room", "armchair for small living room", "compact armchair apartment"],
]);
add("dining-kitchen", "dining-practical", [
  ["best-dining-chairs-with-casters", "dining chairs with casters", "rolling dining chairs set"],
  ["best-captains-chairs-dining", "captains chairs dining", "dining captain chair arms"],
  ["best-dining-chairs-for-seniors", "dining chairs for seniors", "dining chairs with arms elderly"],
  ["best-slipcovered-dining-chairs", "slipcovered dining chairs", "dining chairs washable covers"],
]);
add("dining-kitchen", "dining-core", [
  ["best-industrial-dining-chairs", "industrial dining chairs", "metal and wood dining chair"],
  ["best-acrylic-dining-chairs", "acrylic dining chairs", "clear ghost dining chairs"],
]);
add("dining-kitchen", "stools", [
  ["best-counter-stools-for-kids", "counter stools for kids", "kids kitchen counter stool"],
  ["best-saddle-seat-bar-stools", "saddle seat bar stools", "saddle stool kitchen counter"],
]);
add("outdoor-patio", "patio-use", [
  ["best-outdoor-chairs-for-seniors", "outdoor chairs for seniors", "easy to stand patio chairs"],
  ["best-patio-chairs-for-windy-areas", "heavy patio chairs for wind", "wind resistant outdoor chairs"],
  ["best-outdoor-dining-chairs-with-arms", "outdoor dining chairs with arms", "patio armchairs dining set"],
]);
add("outdoor-patio", "patio-core", [
  ["best-folding-adirondack-chairs", "folding adirondack chairs", "foldable adirondack chair"],
  ["best-poly-lumber-patio-chairs", "poly lumber patio chairs", "recycled plastic outdoor chairs"],
  ["best-outdoor-bench", "outdoor bench", "patio garden bench seating"],
]);
add("seating-accessories", "accessories", [
  ["best-back-cushion-for-recliner", "back cushion for recliner", "recliner lumbar cushion insert"],
  ["best-footrest-for-gaming", "footrest for gaming setup", "gaming footrest under desk"],
  ["best-chair-leg-protectors", "chair leg protectors", "chair leg floor protectors felt"],
  ["best-office-chair-replacement-seat-cushion", "office chair replacement seat cushion", "replacement chair seat pad"],
  ["best-high-chair-seat-cushion", "booster cushion for dining chair", "kids dining chair booster cushion"],
]);

// ── Output ─────────────────────────────────────────────────────────────────
const seen = new Set();
const dupes = [];
for (const t of T) { if (seen.has(t.slug)) dupes.push(t.slug); seen.add(t.slug); }

const STOP = new Set(["best","for","the","a","an","and","of","with","to","in","guide","explained","how","your","you"]);
const key = (s) => s.replace(/^best-/, "").replace(/(\d+)([a-z]+)/g, "$1 $2").split("-")
  .map((w) => w.replace(/s$/, "")).filter((w) => w && !STOP.has(w)).sort().join(" ");

const published = existsSync("data/guides.ts")
  ? (readFileSync("data/guides.ts", "utf-8").match(/slug: "([a-z0-9-]+)"/g) || []).map((m) => m.slice(7, -1))
  : [];
const pubKeys = new Map(published.map((s) => [key(s), s]));
const keyMap = new Map();
const collisions = [];
for (const t of T) {
  const k = key(t.slug);
  if (pubKeys.has(k) && pubKeys.get(k) !== t.slug) collisions.push(`${t.slug} ~ published ${pubKeys.get(k)}`);
  if (keyMap.has(k)) collisions.push(`${t.slug} ~ planned ${keyMap.get(k)}`);
  keyMap.set(k, t.slug);
}

const byCluster = {};
for (const t of T) byCluster[t.cluster] = (byCluster[t.cluster] || 0) + 1;
const byCat = {};
for (const t of T) byCat[t.category] = (byCat[t.category] || 0) + 1;

console.log(`planned topics: ${T.length}`);
console.log(`exact duplicate slugs: ${dupes.length}${dupes.length ? " -> " + dupes.join(", ") : ""}`);
console.log(`near-duplicate collisions: ${collisions.length}`);
collisions.forEach((c) => console.log("  " + c));
console.log("\nby category:");
Object.entries(byCat).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(`  ${String(v).padStart(3)}  ${k}`));
console.log("\nby cluster:");
Object.entries(byCluster).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(`  ${String(v).padStart(3)}  ${k}`));
const caps = T.filter((t) => /-under-\d+$/.test(t.slug) || /budget|cheap/.test(t.slug)).length;
console.log(`\nbudget and under-cap topics: ${caps}`);

if (process.argv.includes("--write")) {
  const rows = T.map((t) => ({ ...t, status: "todo" }));
  writeFileSync("scripts/clone/source-index.json", JSON.stringify(rows, null, 1));
  console.log(`\nwrote scripts/clone/source-index.json (${rows.length} rows, all status todo)`);
}
