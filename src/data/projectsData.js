/* --- FULL DATA REPOSITORY --- */
export const FLAGSHIP_2026_PROJECTS = [
  {
    slug: "cadr-air-purifier",
    title: "In Development",
    tagline: "High-Airflow Domestic Purifier & Mold Engineering Study",
    client: "Industrial Mass-Production Appliance Study",
    timeline: "2026 Flagship",
    date: "2026",
    category: "Consumer Appliance",
    badge: "PRODUCTION ID / INJECTION MOLDING",
    thumbId: "thumb-cadr-air-filtration",
    heroId: "cadr-air-filtration-hero",
    heroAspectClass: "aspect-[16/10] md:aspect-[16/9] lg:aspect-[16/9]",
    deckBlocks: [
      {
        type: "text_top_image_bottom",
        tag: "ACOUSTICS & ARCHITECTURE",
        title: "Aero-Acoustic Louvre Topology & Airflow Simulation (CFD)",
        desc: "Domestic purifiers generate unbearable high-pitch motor whistle at maximum airflow settings. Iterated 12 blade sweep angles to smooth turbulent intake vortices, yielding a 4.2 dB drop in motor whine.",
        imageId: "cadr-impeller-cfd-pressure",
        caption: "Centrifugal Fan Airflow Simulation & Pressure Gradient Analysis",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "text_left_image_right",
        tag: "MOLD & MANUFACTURING",
        title: "2-Part Shell Tooling & Avoiding Side-Action Molds",
        desc: "Applied a uniform 2.2mm nominal wall thickness with internal structural ribs, keeping the exterior strictly moldable on a single-pull straight-action two-part mold.",
        imageId: "cadr-chassis-rib-architecture",
        caption: "Split Chassis Rib Architecture & Bayonet Filter Latch",
        aspectClass: "aspect-[16/10]",
        fitMode: "object-cover"
      }
    ],
    heroMetrics: [
      { label: "Airflow Output (CADR)", val: "450 m³/h" },
      { label: "Acoustics", val: "< 24 dB(A)" },
      { label: "Filter Swapping", val: "Magnetic Latch" },
      { label: "Year", val: "2026" }
    ],
    specs: {
      material: "Matte Polypropylene (PP) Copolymer + Anodized Aluminum Handle Rail",
      finish: "Mold-Tech MT-11020 Fine Grain on main housing; high-polish chamfers",
      tooling: "Single-pull straight-action two-part mold with minimal side action",
      software: "SolidWorks, Blender (Form Concepting & Studio Shading), KeyShot, Airflow Simulation (CFD)"
    }
  },
  {
    slug: "thermal-espresso",
    title: "In Development",
    tagline: "Ultra-Compact Thermal Espresso Machine & Material Finish Study",
    client: "Kinematics & Premium Hardware Build",
    timeline: "2026 Flagship",
    date: "2026",
    category: "Hardware & Materials",
    badge: "KINEMATICS / DIE-CAST & STAINLESS",
    thumbId: "thumb-thermal-espresso-machine",
    heroId: "thermal-espresso-machine-hero",
    heroAspectClass: "aspect-[16/10] md:aspect-[16/9] lg:aspect-[16/9]",
    deckBlocks: [
      {
        type: "text_left_image_right",
        tag: "THERMAL PACKAGING",
        title: "14cm Footprint Vertical Consolidation",
        desc: "Consolidated the vibration pump, thermo-coil, and solenoid block into a rigid vertical stack, routing silicone hydraulic lines safely away from hot electrical coils.",
        imageId: "thermal-hydraulic-packaging",
        caption: "Internal Aluminum Thermoblock Hydraulic Packaging",
        aspectClass: "aspect-[16/10]",
        fitMode: "object-cover"
      },
      {
        type: "text_right_image_left",
        tag: "MECHANICAL HAPTICS",
        title: "Spring Ball-Bearing Detent Selector",
        desc: "Engineered custom stepped rotary dials featuring ball-bearing spring detents that deliver crisp mechanical feedback, anchored by a heavy die-cast Zamak counterweight base.",
        imageId: "thermal-clamp-fea-stress",
        caption: "Finite Element Stress Verification on Group Head Clamp",
        aspectClass: "aspect-[16/10]",
        fitMode: "object-cover"
      }
    ],
    heroMetrics: [
      { label: "Pump Pressure", val: "15 Bar ULKA" },
      { label: "Warm-Up Time", val: "22 Seconds" },
      { label: "Chassis", val: "Die-Cast + 304 SS" },
      { label: "Year", val: "2026" }
    ],
    specs: {
      material: "Die-Cast Zamak 3 internal spine, brushed 304 Stainless Steel cladding",
      finish: "PVD Gunmetal and bead-blasted satin steel with turned knurled knobs",
      tooling: "Multi-slide zinc die casting and progressive die sheet metal stamping",
      software: "SolidWorks Mechanical FEA, Blender (Lighting & Renders), KeyShot Studio"
    }
  }
];

export const ARCHIVE_PROJECTS = [
  /* 1. GLUE GUN */
  {
    slug: "joseph-joseph",
    title: "Joseph Joseph Glue Gun",
    tagline: "A glue gun concept designed in line with the design language & philosophy of Joseph Joseph.",
    client: "Personal Brand Translation Project",
    timeline: "8 Weeks",
    date: "2024",
    category: "Ergonomics & Materials",
    badge: "BRAND LANGUAGE / KINEMATICS",
    thumbId: "thumb-joseph-joseph-glue-gun",
    heroId: "glue-gun-hero",
    heroAspectClass: "aspect-[16/10] md:aspect-[16/9] lg:aspect-[16/9]",
    metaHeader: {
      timeline: "8 Weeks",
      client: "Personal Brand Translation Project",
      focus: "Brand Language, Material Finish, Ergonomics & Mechanical Motion"
    },
    deckBlocks: [
      {
        type: "brand_manifesto",
        tag: "BRAND PHILOSOPHY",
        title: "Joseph Joseph: Problem Solved / Buy Once. Buy Well.",
        desc: "Joseph Joseph design philosophy keeps functionality at the heart of everything. Starting by identifying an everyday problem and devising durable, beautiful solutions following circular economy principles.",
        imageId: "glue-gun-brand-manifesto",
        caption: "Functional Innovation & Material Quality Manifesto",
        aspectClass: "aspect-[4/3] md:aspect-[4/3] lg:aspect-[4/3]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "text_top_image_bottom",
        tag: "BRAND DNA ANALYSIS",
        title: "Deconstructing Design Language Markers",
        desc: "Analyzed design hallmarks: functional material separation to divide visual weight, analogous color palettes with neutral contrast, clean flush transitions between materials, and soft geometric forms.",
        imageId: "glue-gun-brand-dna-analysis",
        caption: "Visual Brand Language & Color-Material-Finish Analysis Matrix",
        aspectClass: "aspect-[16/6]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "thin_horizontal_strip",
        tag: "OPPORTUNITY MAPPING",
        title: "Ergonomic Pain Points Mind Map & Market Positioning",
        desc: "Mapped user personas (DIY enthusiasts, electronics crafters) against functional requirements: preventing burn hazards, dual grip modes, thermal indication, and anti-drool protection.",
        imageId: "glue-gun-ergonomic-pain-points",
        caption: "Mind Map Connecting Functionality, Material Finish & Ergonomics",
        aspectClass: "aspect-[16/8] md:aspect-[20/8]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "thin_horizontal_strip",
        tag: "PROBLEM IDENTIFICATION",
        title: "5 Critical Hot-Glue Gun Pain Points",
        desc: "1. Not meant for precision micro-work. 2. Some controls need two hands. 3. Not knowing when it's ready. 4. Frequent turning on/off. 5. Molten adhesive drools during idle rests.",
        imageId: "glue-gun-problem-breakdown",
        caption: "Step-by-Step Problem Identification & Hand Interaction Studies",
        aspectClass: "aspect-[21/8] md:aspect-[26/8]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "thin_horizontal_strip",
        tag: "KINEMATICS: MILD TO WILD",
        title: "Attach, Bend, and Twist Architectures",
        desc: "Explored 3 mechanism architectures: Concept 1 'Attach' (swappable handles), Concept 2 'Bend' (single-plane hinge), and Concept 3 'Twist' (twist-and-lock detent joint). Concept 3 was selected for internal wire protection and tactile locking.",
        imageId: "glue-gun-kinematic-architectures",
        caption: "Sketching 3 Concepts for 3 Architecture",
        aspectClass: "aspect-[21/8] md:aspect-[26/8]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "thin_horizontal_strip",
        tag: "FORM EVOLUTION",
        title: "Form Exploration Across Articulations",
        desc: "Iterated handle proportions across straight-line, 45-degree, and 90-degree angles to ensure natural thumb indexing in both pencil and pistol configurations.",
        imageId: "glue-gun-form-evolution-ergonomics",
        caption: "Ergonomics Testing: Button Placement",
        aspectClass: "aspect-[21/8] md:aspect-[26/8]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "text_top_image_bottom",
        tag: "CONCEPT REFINEMENT",
        title: "Haptic Detents, Rocker Switches & USB-C",
        desc: "Integrated an internal PTC ceramic heating core, analog rocker switch with color dot feedback, internal USB-C fast charging, and an anti-drool food-grade silicone nozzle shroud.",
        imageId: "glue-gun-schematics-haptic-detent",
        caption: "Basic Schematics of the Glue Gun",
        aspectClass: "aspect-[16/9] md:aspect-[18/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "pure_render_spread",
        imageId: "glue-gun-cmf-inspiration-board",
        caption: "Color, Material & Finish Inspiration Board",
        aspectClass: "aspect-[16/9] md:aspect-[21/10]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "glue-gun-pen-mode-render",
        caption: "Pen Mode",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "glue-gun-gun-mode-render",
        caption: "Gun Mode",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "glue-gun-interaction-point-closeup",
        caption: "Closeup View of Interaction Point",
        aspectClass: "aspect-[16/9] md:aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "glue-gun-context-render",
        caption: "Context Render",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "glue-gun-pistol-grip-render",
        caption: "Pistol Grip High-Pressure Adhesive Extrusion View",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      }
    ]
  },

  /* 2. TOY DESIGN */
  {
    slug: "coordinate-war",
    title: "Coordinate War",
    tagline: "Interactive STEAM tabletop educational toy teaching 2D Cartesian coordinate indexing.",
    client: "Webby Toys Pvt Ltd (Design Internship)",
    timeline: "2 Months",
    date: "2023",
    category: "Toy Design",
    badge: "TOY ARCHITECTURE / LOW-COST TOOLING",
    thumbId: "thumb-coordinate-war-toy",
    heroId: "coordinate-war-hero",
    heroAspectClass: "aspect-[16/9] md:aspect-[21/9.5] lg:aspect-[21/9.5]",
    metaHeader: {
      timeline: "2 Months",
      client: "Webby Toys — Freshmen Year Internship Project",
      focus: "Toy Design, Design Process, Prototyping (Credits: Vikrant for Graphics)"
    },
    deckBlocks: [
      {
        type: "quote_and_insights",
        tag: "RESEARCH & INSIGHTS",
        quote: "Toys are more interactive now. A lot of them take the imagination out of it. Action figures used to have a little plastic gun, now they have this HUGE oversized gun that actually fires projectiles. Or everything has lights, and sounds... kinda takes the creativity out of it.",
        quoteAuthor: "Parent Interview (Male, 42, children aged 5, 8)",
        insights: [
          { label: "Low Initial Investment", text: "Zero plastic injection molding to avoid high upfront mold costs." },
          { label: "Easy to Understand, Hard to Master", text: "Simpler toys with progressive mastery are significantly more desirable." },
          { label: "Satisfying Physical UX", text: "Physical reset actions create a high-engagement loop." },
          { label: "State of Flow", text: "Correct challenge balance puts children into focused flow." }
        ]
      },
      {
        type: "text_top_image_bottom",
        tag: "OPPORTUNITY MAPPING",
        title: "Finding Opportunities in STEAM Curricula",
        desc: "Mapped intersections between classic games (Pinball, Carrom) and childhood behaviors (spatial reasoning, 2D maps, trajectory angles) to anchor Cartesian coordinate math in physical play.",
        imageId: "coordinate-war-steam-opportunity-tree",
        caption: "Opportunity Tree Across Science, Math & Spatial Reasoning",
        aspectClass: "aspect-[16/9] md:aspect-[21/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "text_left_image_right",
        tag: "CONCEPT IDEATION",
        title: "Mechanism Explorations & Trajectory Linkages",
        desc: "Explored 3 concepts: Concept #1 Slider linkages, Concept #2 Light ray angles, and Concept #3 Rotating Turret Linkages. Concept #3 was selected for its direct tactile feedback.",
        imageId: "coordinate-war-mechanism-ideation",
        caption: "Mechanism Ideation Sheets & Aiming Snap-Detent Concepts",
        aspectClass: "aspect-[4/3]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "thin_horizontal_strip",
        tag: "RAPID PROTOTYPING",
        title: "Prototype Evolution & Structural Assembly",
        desc: "Iterated through 4 functional working mockups to test friction fit tab-and-slot joints, 180° rotational turret tolerances, and consistent marble launch trajectories.",
        imageId: "coordinate-war-prototype-assembly",
        caption: "Production Laser-Cut Assembly & Integrated Score Board",
        aspectClass: "aspect-[16/9] md:aspect-[21/9]",
        fitMode: "object-cover"
      },
      {
        type: "text_top_image_bottom",
        tag: "COORDINATE INDEXING",
        title: "Plan View Coordinate Grid: (X, Y) Numerical Trajectory Layout",
        desc: "Calculated layout of 16 precision drop holes marked with discrete Cartesian indices (1,1 to 4,4), calibrated directly to dice roll probability matrices.",
        imageId: "coordinate-war-grid-plan-view",
        caption: "Top-Down Plan View Numerical Grid Map",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-contain bg-neutral-900"
      },
      {
        type: "text_top_image_bottom",
        tag: "HOW TO PLAY",
        title: "Play! Throw the Dice, Aim & Shoot, Record Score",
        desc: "Step 1: Throw the coordinate dice -> Step 2: Calculate the coordinate intersection, orient the mechanical turret angle, aim & shoot -> Step 3: Record score on friction-fit sliding markers.",
        imageId: "coordinate-war-gameplay-steps",
        caption: "Interactive Gameplay Flow & Tactile Scoring Steps",
        aspectClass: "aspect-[16/8] md:aspect-[21/8]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "pure_render_spread",
        imageId: "coordinate-war-turret-pivot-detail",
        caption: "Kinematic Turret Pivot Detailing & Pinion Teeth Fitment",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "coordinate-war-die-cut-packaging",
        caption: "Die-Cut Flat Packaging Nesting Simulation",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "coordinate-war-assembly-elevation",
        caption: "Elevation View Assembly & Marble Feed Clearance",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "video_embed",
        tag: "PHYSICAL PLAYTESTING DEMO",
        title: "Working Toy Mechanics & Marble Launch Demonstration",
        desc: "Watch the live demonstration of the 180° rotary aiming turret, 2D Cartesian coordinate indexing, and marble launch feedback.",
        youtubeId: "TGUaLafrzao"
      }
    ]
  },

  /* 3. LAMP DESIGN */
  {
    slug: "moodi",
    title: "MOODI Lamp",
    tagline: "Algorithmic Lighting & Manufacturing Exploration",
    client: "Skill Demonstration Project",
    timeline: "Independent Build",
    date: "2024",
    category: "Computational Design",
    badge: "COMPUTATIONAL DESIGN / 3D PRINT + MOLDING",
    thumbId: "thumb-moodi-algorithmic-lamp",
    heroId: "moodi-lamp-hero",
    heroAspectClass: "aspect-[16/9] md:aspect-[21/10] lg:aspect-[21/10]",
    metaHeader: {
      timeline: "Independent Build",
      client: "Skill Demonstration Project",
      focus: "Algorithmic Geometry, Injection Molding & Electronics"
    },
    deckBlocks: [
      {
        type: "dual_goals",
        tag: "PROJECT & PERSONAL GOALS",
        title: "Balancing Tangible Touch with Algorithmic Craft",
        projectGoals: [
          { label: "Tangible Interactions", text: "Creating satisfying tactile analog knobs." },
          { label: "Unobtrusive Aesthetic", text: "Design that blends quietly into domestic spaces." }
        ],
        personalGoals: [
          { label: "Tooling & Manufacturing", text: "Designing with injection constraints to turn limitations into creative details." },
          { label: "Computational Design", text: "Using Grasshopper scripting for continuous single-wall 3D printing." }
        ]
      },
      {
        type: "thin_horizontal_strip",
        tag: "FORM IDEATION",
        title: "20+ Form Silhouette Iterations",
        desc: "Explored varied profiles balancing minimal geometry with inviting analog affordances.",
        imageId: "moodi-lamp-silhouette-iterations",
        caption: "20+ Silhouette Explorations Balancing Base and Diffuser Ratios",
        aspectClass: "aspect-[21/9] md:aspect-[26/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "thin_horizontal_strip",
        tag: "EVALUATION & MOLD SEAMS",
        title: "Concept Evaluation & Curved Mold Seam Design",
        desc: "Evaluated 3 concepts. Chose the split configuration with angled dial bosses, shaping a curved 3D mold seam so parts eject cleanly without costly sliding mold mechanisms.",
        imageId: "moodi-lamp-parting-line-study",
        caption: "Evaluating Form, Affordance & Mold Opening Constraints",
        aspectClass: "aspect-[21/9] md:aspect-[26/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "text_top_image_bottom",
        tag: "MANUFACTURING SECTION",
        title: "Development Sketch & Mold Architecture",
        desc: "Engineered single-wall spiral 3D printing for the shade, quick-draw threads, and draft angles for plastic injection molding.",
        imageId: "moodi-lamp-dfm-cross-section",
        caption: "Cross-Sectional Architecture for Injection Molding & 3D Printing",
        aspectClass: "aspect-[16/9] md:aspect-[21/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "text_top_image_bottom",
        tag: "NATURAL INSPIRATION",
        title: "Form Cues: Curls, Curves & Geometric Fluting",
        desc: "Extracted surface wave mathematics from spiraling shells, cream swirls, and architectural facade ribbing.",
        imageId: "moodi-lamp-moodboard-fluting",
        caption: "Visual Moodboard Guiding the Mathematical Print Paths",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "thin_horizontal_strip",
        tag: "COMPUTATIONAL DESIGN",
        title: "Grasshopper Algorithmic Wave Script",
        desc: "Built a custom Grasshopper definition that converts mathematical wave curves directly into continuous single-wall 3D print instructions.",
        imageId: "moodi-lamp-grasshopper-toolpath",
        caption: "Grasshopper Visual Script for Continuous Wave 3D Printing",
        aspectClass: "aspect-[21/7] md:aspect-[28/7]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "thin_horizontal_strip",
        tag: "PROTOTYPING & WORKSHOP",
        title: "Visual Optical Testing & Electronics Breadboards",
        desc: "Printed test shades at varied frequencies to eliminate harsh LED hotspots, paired with an Arduino circuit controlling brightness dimming and warm-to-cool white temperature.",
        imageId: "moodi-lamp-optical-shade-testing",
        caption: "Optical Shade Testing Samples Array",
        aspectClass: "aspect-[21/8] md:aspect-[24/8]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "moodi-lamp-nonplanar-parting-line",
        caption: "Mold Opening Study: Curved 3D Seam CAD Geometry",
        aspectClass: "aspect-[16/9] md:aspect-[16/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "thin_horizontal_strip",
        tag: "PHYSICAL BUILD",
        title: "Ender 3 Continuous Printing & Base Post-Processing",
        desc: "Fabricated working prototypes using continuous spiral translucent 3D printing, matte-textured plastic bases, and turned aluminum knobs.",
        imageId: "moodi-lamp-workshop-production",
        caption: "Workshop Production: 3D Printing, Enclosure Sanding & Internal Wiring",
        aspectClass: "aspect-[21/8] md:aspect-[24/8]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "moodi-lamp-domestic-setting",
        caption: "Final Working Prototype in Living Space Setting",
        aspectClass: "aspect-[16/9] md:aspect-[21/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "moodi-lamp-cct-illumination-detail",
        caption: "Warm CCT Illumination Detail & Translucent Optical Ripple",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "moodi-lamp-knurled-potentiometer",
        caption: "Turned Knurled Potentiometer Detailing & Undercut-Free Split Base",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "moodi-lamp-diffuser-caustic-shadow",
        caption: "Diffuser Optical Caustic Shadow Cast Simulation",
        aspectClass: "aspect-[16/9] md:aspect-[21/9] lg:aspect-[21/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "moodi-lamp-exploded-electronics",
        caption: "Exploded Internal Electronics Bay & Soldered Potentiometer Wire Loom",
        aspectClass: "aspect-[16/9] md:aspect-[21/9] lg:aspect-[21/9]",
        fitMode: "object-cover"
      }
    ]
  },

  /* 4. TAPE DISPENSER */
  {
    slug: "scotch",
    title: "One Hand Scotch Dispenser",
    tagline: "An alternative variant of Tape Dispenser by Scotch which only needs one hand to operate.",
    client: "Group Brainstorming / Individual Studio Project",
    timeline: "9 Weeks",
    date: "2024",
    category: "Industrial Design",
    badge: "CONSUMER HARDWARE / KINEMATICS",
    thumbId: "thumb-scotch-tape-dispenser",
    heroId: "scotch-tape-hero",
    heroAspectClass: "aspect-[16/9] md:aspect-[21/9] lg:aspect-[21/9]",
    metaHeader: {
      timeline: "9 Weeks",
      client: "Group Brainstorming / Individual Project",
      focus: "Real World Sketching, Product Visualization"
    },
    deckBlocks: [
      {
        type: "problem_breakdown",
        tag: "PROBLEM IDENTIFICATION",
        title: "The Two-Hand Bottleneck",
        desc: "The current Scotch Magic Tape dispenser requires two hands to use, forcing the user to take both hands off of their project which needs holding down.",
        steps: ["Release the tape", "Pull the tape", "Cut the tape"],
        imageId: "scotch-two-hand-bottleneck",
        caption: "The Two-Hand Frustration & Interaction Breakdown",
        aspectClass: "aspect-[16/9] md:aspect-[21/9]",
        fitMode: "object-cover"
      },
      {
        type: "criteria_cards",
        tag: "SUCCESS CRITERIA",
        title: "How do we define success for this product?",
        items: [
          { title: "Works with just one hand", note: "Hold, dispense, notch & shear tape reliably" },
          { title: "Satisfy Brand Values: Resourcefulness", note: "Using smarter with what you've got" },
          { title: "Satisfy Brand Language", note: "Optical clarity, curved silhouettes, iconic tartan" }
        ]
      },
      {
        type: "text_top_image_bottom",
        tag: "BENCHMARKING",
        title: "Competitor & Analogous Products",
        desc: "Studied existing market tape tools alongside analogous single-hand products (jar openers, hole punchers, pizza cutting wheels, and paint rollers) to isolate intuitive tactile cues.",
        imageId: "scotch-analogous-benchmarking",
        caption: "Benchmarking Existing & Analogous Physical Mechanisms",
        aspectClass: "aspect-[16/10] md:aspect-[16/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "text_top_image_bottom",
        tag: "IDEATION & EVALUATION",
        title: "Generating Variety of Ideas",
        desc: "Brainstormed 6 functional categories: Cutting Wheel, Stack Sticky-Note Style, Earbuds with Blade on Cap, Mechanical Suction, and Foot Tether.",
        imageId: "scotch-ideation-matrix",
        caption: "6-Column Brainstorming Matrix Evaluating Functionality & Part Counts",
        aspectClass: "aspect-[16/9] md:aspect-[21/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "comparison_columns",
        tag: "3 CHOSEN CONCEPTS",
        title: "Evaluation & Concept Selection",
        concepts: [
          { name: "1. Fix It", tag: "Mechanical Suction", pros: "Direct, easy to use, lower upfront cost", cons: "Cannot be used if surface is porous" },
          { name: "2. Notch & Pull", tag: "Selected Concept", pros: "Versatile tabletop & handheld, minimal parts, highly intuitive", cons: "Requires calibrated shear geometry", selected: true },
          { name: "3. Cutter Cap", tag: "Portable Sleeve", pros: "Highly compact, portable", cons: "More expensive, complex internal sliders" }
        ]
      },
      {
        type: "thin_horizontal_strip",
        tag: "REFINED CONCEPT",
        title: "Refined Concept — Notch & Pull (Slide to Hinge)",
        desc: "Reduced the number of parts by adopting a top notching hinge rather than a sliding cutter. Pressing down engages the concealed micro-blade; a light wrist flick tears the tape cleanly.",
        imageId: "scotch-slide-to-hinge-architecture",
        caption: "Slide-to-Hinge Mechanical Conversion & Notching Blade Architecture",
        aspectClass: "aspect-[16/9] md:aspect-[21/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "thin_horizontal_strip",
        tag: "USABILITY SKETCHES",
        title: "Tabletop vs Handheld Dual-Mode Walkthrough",
        desc: "Tabletop Mode: Hold tape end -> Pull tape -> Press Notch Hinge -> Twist tape to tear off. Handheld Mode: Hold dispenser -> Roll tape directly on surface -> Press Notch Hinge -> Twist dispenser to tear off.",
        imageId: "scotch-usability-desktop-handheld",
        caption: "4-Step Interaction Sequences Comparing Desktop and Handheld Usability",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "text_top_image_bottom",
        tag: "BRAND ANALYSIS",
        title: "Brand Language & Core Value Analysis",
        desc: "Resourcefulness is a core value at Scotch: 'Resourcefulness is about adapting, making do and doing more with what you've got. It's not about using less, but using smarter.'",
        imageId: "scotch-brand-language-study",
        caption: "Deconstructing Packaging Variants, Color Architecture & Price Points",
        aspectClass: "aspect-[16/10] md:aspect-[16/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "thin_horizontal_strip",
        tag: "FORM DEVELOPMENT",
        title: "Form — Making It Look More Scotch",
        desc: "Integrated functional silhouettes: contoured thumb notch hinge, finger rest grooves, and an anti-rollover base lip that anchors horizontal pull forces.",
        imageId: "scotch-form-evolution",
        caption: "Form Iterations & Functional Feature Integration Array",
        aspectClass: "aspect-[16/10] md:aspect-[16/9]",
        fitMode: "object-contain bg-white"
      },
      {
        type: "pure_render_spread",
        imageId: "scotch-dual-mode-hero-render",
        caption: "Dual-Mode Functional Hero Render",
        aspectClass: "aspect-[16/12] md:aspect-[21/10]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "scotch-translucent-finish-render",
        caption: "Final Production Model in Translucent Optical Finish",
        aspectClass: "aspect-[16/9] md:aspect-[21/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "scotch-exploded-cmf-spool",
        caption: "Exploded Material Layers & Internal Spool Fitment Render",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "pure_render_spread",
        imageId: "scotch-high-gloss-perspective",
        caption: "High-Gloss Studio Perspective View",
        aspectClass: "aspect-[16/9]",
        fitMode: "object-cover"
      },
      {
        type: "success_verification",
        tag: "EVALUATION",
        title: "Did I hit the mark?",
        desc: "Verified against the kickoff success criteria: single-hand operation, true adherence to brand resourcefulness, and iconic Scotch visual transparency.",
        imageId: "scotch-success-verification",
        caption: "Kickoff Success Criteria Verification",
        aspectClass: "aspect-[16/10] md:aspect-[16/9]",
        fitMode: "object-contain bg-white"
      }
    ]
  }
];

export const ALL_PROJECTS = [...FLAGSHIP_2026_PROJECTS, ...ARCHIVE_PROJECTS];
