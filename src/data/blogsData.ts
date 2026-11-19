export interface BlogSection {
  id: string;
  title: string;
}

export interface BlogTable {
  title?: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogLesson {
  number: number;
  title: string;
  text: string;
  bulletPoints?: string[];
}

export interface BlogTimelineItem {
  time: string;
  title: string;
  description: string;
  battery?: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  date: string;
  readTime: string;
  heroImage: string;
  cardImage: string;
  audioDuration: string;
  sections: BlogSection[];
  inArticleImage?: {
    src: string;
    alt: string;
    caption: string;
  };
  introParagraphs: string[];
  highwayPrepParagraphs?: string[];
  prepConsiderations?: { title: string; description: string }[];
  strategyNote?: string;
  plannedStopsTable?: BlogTable;
  leg1Details?: {
    paragraphs: string[];
    timeline: BlogTimelineItem[];
    takeaway: string;
  };
  leg2Details?: {
    paragraphs: string[];
    takeaway: string;
  };
  leg3Details?: {
    paragraphs: string[];
    statsTable: BlogTable;
    takeaway: string;
  };
  recordResults?: {
    paragraphs: string[];
    resultsTable: BlogTable;
    distinctionText: string;
  };
  lessons?: BlogLesson[];
  bottomlineText: string[];
  ctaBox: {
    title: string;
    buttonText: string;
    buttonHref: string;
  };
  faqs: BlogFaq[];
  // For blogs 2-5 rich structured content:
  customSections?: {
    id: string;
    title: string;
    paragraphs: string[];
    table?: BlogTable;
    takeaway?: string;
    bulletPoints?: string[];
    steps?: { step: number; title: string; text: string }[];
  }[];
}

export const BLOGS_DATA: BlogPost[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // BLOG 1: GOLDEN TRIANGLE EV RECORD DRIVE (13 HOURS)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 1,
    slug: "how-did-an-ev-conquer-the-golden-triangle-drive-in-13-hours",
    title: "How did an EV conquer the Golden Triangle Drive in 13 hours?",
    shortTitle: "How did an EV conquer the Golden Triangle Drive in 13...",
    subtitle: "Three cities, three charging stops, and the smart decisions behind one memorable road trip",
    category: "EZ CHARGE",
    date: "NOV 13, 2026",
    readTime: "10 MIN Read",
    heroImage: "/blogs/blog-1-hero.jpg",
    cardImage: "/blogs/blog-1.jpg",
    audioDuration: "08:58",
    inArticleImage: {
      src: "/blogs/blog-1-collage.jpg",
      alt: "Golden Triangle EV Record Drive",
      caption: "Golden Triangle EV Record Drive redefines long-distance electric travel",
    },
    sections: [
      { id: "introduction", title: "Introduction" },
      { id: "planning-highway", title: "A great road trip starts long before you hit the highway" },
      { id: "delhi-to-agra", title: "Delhi to Agra: A strong start and a smart first charging stop" },
      { id: "agra-to-jaipur", title: "Agra to Jaipur: Why a 30-kW charger was just as important" },
      { id: "jaipur-to-delhi", title: "Jaipur to Delhi: The final stretch brings the battery down to 5%" },
      { id: "back-in-delhi", title: "Back in Delhi, 13 hours later: A new record takes its place" },
      { id: "six-lessons", title: "Planning an EV road trip? Take these six lessons along" },
      { id: "bottomline", title: "Bottomline" },
      { id: "faqs", title: "FAQs" },
    ],
    introParagraphs: [
      "Imagine putting Delhi, Agra, and Jaipur on a road trip itinerary for the same day. Ambitious? Now add an electric car, three public charging stops, and a clock that keeps ticking even when the car is plugged in. That was the Golden Triangle EV road trip: a 732.5 km Delhi–Agra–Jaipur–Delhi circuit completed in just 13 hours. Suddenly, the question is not just Can the car make it? It is - Where do you stop, how much do you charge, and when do you get moving again?",
      "On World EV Day, 9 September 2026, Tata Power EZ CHARGE and autoX turned those familiar EV road-trip questions into a real challenge: the Golden Triangle EV Record Drive. With autoX team members Kingshuk Dutta and Aakash Paul in a Tata Sierra EV, the plan was to travel from Delhi to Agra to Jaipur and back to Delhi, using public EZ CHARGE points along the way.",
      "The result? An India Book of Records title. But the more interesting part is what happened between the start and the finish.",
    ],
    highwayPrepParagraphs: [
      "The route was straightforward on a map: Delhi to Agra, Agra to Jaipur, and Jaipur back to Delhi. But travelling that distance in an EV within a fixed time meant thinking a little differently about the journey.",
      "The team used the Tata Power EZ CHARGE app and Trip Planner to map charging options along the circuit. The idea was to identify stops that worked with the route, the battery levels, and the time available, rather than simply picking the most powerful charger.",
    ],
    prepConsiderations: [
      {
        title: "Where to charge",
        description: "Find stations along the planned highways without adding unnecessary detours.",
      },
      {
        title: "How much to charge",
        description: "Carry enough energy for the next leg, allowing for the journey ahead.",
      },
      {
        title: "What if plans change",
        description: "Identify alternative charging points before beginning the record attempt.",
      },
    ],
    strategyNote: "The final strategy was simple - fast charge, planned top-up, and fast charge.",
    plannedStopsTable: {
      title: "Planned Tata Power EZ CHARGE Stops",
      headers: ["Journey leg", "Planned Tata Power EZ CHARGE stops", "Charger rating"],
      rows: [
        ["Delhi → Agra", "Yamuna Expressway, Milestone 107", "120 kW"],
        ["Agra → Jaipur", "Shree Ram Hotel, Dausa", "30 kW"],
        ["Jaipur → Delhi", "IOCL DME 69, Reegarh", "240 kW"],
      ],
    },
    leg1Details: {
      paragraphs: [
        "7:02 AM. Okhla Phase III, Delhi. The Tata Sierra EV began its journey with approximately 92% battery. Ahead lay the Yamuna Expressway and the first stop on a circuit that would eventually span more than 730 km.",
        "By 8:45 AM, the team reached the Tata Power EZ CHARGE point at Yamuna Expressway Milestone 107, where a 120-kW charger was available. The battery stood at approximately 57%, leaving the team with an opportunity to recharge before continuing towards Agra.",
        "An interesting detail? The team did not wait for the battery to reach 100%. In the 50-minute stop window, it gained 30 percentage points and continued the journey.",
        "For anyone planning an EV road trip in India, this offers a useful perspective. Charging need not always mean filling the battery completely. The more practical question is how much charge you need for the next stretch, with an appropriate reserve and the vehicle manufacturer's guidance in mind.",
        "And that approach had worked for the first leg. The Sierra EV reached Agra with plenty of charge remaining for the onward journey.",
      ],
      timeline: [
        { time: "7:02 AM", title: "Departure from C-103, Okhla, Delhi", description: "Journey begins smoothly with battery primed for highway speed", battery: "92%" },
        { time: "8:45 AM", title: "Arrival at Yamuna Expressway Milestone 107", description: "Reached first planned stop for high-speed charging", battery: "57%" },
        { time: "9:35 AM", title: "Departure from Milestone 107", description: "Gained 30 percentage points in 50 minutes without waiting for 100%", battery: "87%" },
        { time: "10:19 AM", title: "Arrival in Agra", description: "First city of the triangle successfully reached with ample buffer", battery: "72%" },
      ],
      takeaway: "The road-trip takeaway - A charging stop is most useful when it fits your next destination, not simply when it fills the battery to its maximum.",
    },
    leg2Details: {
      paragraphs: [
        "With Agra behind them, the team continued towards Jaipur. This section of the journey introduced a particularly interesting lesson about highway EV charging: sometimes, location matters just as much as charging speed.",
        "At 1:10 PM, the Sierra EV arrived at Shree Ram Hotel in Dausa, with approximately 29% battery remaining. Unlike the 120-kW fast charger used earlier, this Tata Power EZ CHARGE station was rated at 30 kW.",
        "On paper, it was a less powerful charger. On the road, it had an important role.",
        "Located along the Agra–Jaipur section, the Dausa charging point offered a planned top-up without an unnecessary diversion from the route. It was not about chasing the highest charger rating. It was about choosing the right place to stop.",
        "At 2:40 PM, the Sierra EV reached Jaipur with approximately 38% battery. All three cities on the Golden Triangle were now covered. The return leg to Delhi was next.",
        "The Dausa stop also offers two useful insights for everyday EV travelers: The right location can be more valuable than a higher kW rating. A charger that fits naturally into your route can help avoid unnecessary driving. Different stops serve different needs. Some are suited to major fast-charging sessions, while others provide the top-up needed to reach the next destination.",
        "That is what makes a charging network valuable for longer journeys. It is not only about having powerful chargers but also about having suitable charging options at useful points along the way.",
      ],
      takeaway: "The road-trip takeaway - Do not judge a charging station by its power rating alone. Sometimes, the best stop is simply the one in the right place.",
    },
    leg3Details: {
      paragraphs: [
        "Three cities covered. One final journey back to Delhi. And the most striking battery reading of the day was still to come.",
        "After reaching Jaipur, the team began the return leg towards Delhi, travelling via the Delhi–Mumbai Expressway. By 4:45 PM, the Sierra EV arrived at its third Tata Power EZ CHARGE stop, IOCL DME 69 in Reegarh, with approximately 5% battery remaining.",
        "Fortunately, this was a planned charging location. The Reegarh station had a 240 kW-rated charger, making it the highest-rated charger used during the record attempt.",
        "The 70-minute stop at Reegarh saw the battery charge from approximately 5% to 60%, enabling the team to resume its final leg towards Delhi at 5:55 PM. The stop highlighted how advance route planning and well-identified charging points can support long-distance EV journeys, while reinforcing the value of maintaining a comfortable battery reserve for everyday travel.",
      ],
      statsTable: {
        title: "The final charging stop in numbers",
        headers: ["Charging detail", "At Reegarh"],
        rows: [
          ["Arrival battery", "5%"],
          ["Departure battery", "60%"],
          ["Charge gained", "55 percentage points"],
          ["Charger rating", "240 kW"],
          ["Stop window", "4:45 PM to 5:55 PM"],
        ],
      },
      takeaway: "The road-trip takeaway - The more you know about your next charging option, the more confidently you can plan the road ahead.",
    },
    recordResults: {
      paragraphs: [
        "At 8:02 PM, the Tata Sierra EV returned to Delhi, completing the Golden Triangle circuit in exactly 13 hours.",
        "The journey earned Tata Power EZ CHARGE and autoX the India Book of Records title for the Fastest Completion of the Golden Triangle Circuit by an Electric Car.",
      ],
      resultsTable: {
        title: "The Golden Triangle EV Record Drive",
        headers: ["Metric", "Final result"],
        rows: [
          ["Route", "Delhi → Agra → Jaipur → Delhi"],
          ["Total distance", "732.5 km"],
          ["Total elapsed time", "13 hours"],
          ["Public EZ CHARGE stops", "3"],
          ["Lowest recorded battery level", "5%"],
          ["Record date", "9 September 2026"],
        ],
      },
      distinctionText: "An important distinction in this achievement is between the Record Clock and the Charging Clock. The Record Clock captures the entire 13-hour journey, from 7:02 AM to 8:02 PM, including driving and three charging stops. The Charging Clock measures only active charging time, which requires separate verification. For instance, the 50-minute Yamuna Expressway stop does not necessarily mean 50 minutes of charging. The achievement highlights how strategic charging locations and digital route planning can enable long-distance EV travel.",
    },
    lessons: [
      {
        number: 1,
        title: "Make charging stops part of your itinerary",
        text: "Just as you would plan your destinations and rest breaks, identify the important charging stations before leaving. A little preparation can save unnecessary decisions during the journey.",
      },
      {
        number: 2,
        title: "Choose the location, not just the charger rating",
        text: "A 240-kW charger may sound more appealing than a 30-kW charger, but location, compatibility, and route deviation matter. The Dausa stop is a useful example of a lower-powered charger serving a specific travel need.",
      },
      {
        number: 3,
        title: "You do not always need a 100% battery",
        text: "Think about how far you need to travel before your next stop. Charging to an appropriate level, while following manufacturer's guidance and retaining a sensible reserve, may be more practical than waiting for a full charge every time.",
      },
      {
        number: 4,
        title: "Always know where you can charge next",
        text: "Before leaving one charging station, check out the options further along your route. This is particularly useful on longer highway stretches where charging locations may be more spread out.",
      },
      {
        number: 5,
        title: "Keep an alternative charging point in mind",
        text: "Traffic, road conditions, or charger availability can change. Knowing another compatible charging location gives you greater flexibility if the original plan needs to be adjusted.",
      },
      {
        number: 6,
        title: "Use smart tools to take the guesswork out of the drive",
        text: "The Tata Power EZ CHARGE app and Trip Planner can help travelers plan effortlessly:",
        bulletPoints: [
          "Discover compatible Tata Power EZ CHARGE stations along a planned route.",
          "Compare route options and possible charging stops.",
          "Check relevant charger information and real-time live availability.",
          "Select stops and save a personalized journey plan to your account.",
        ],
      },
    ],
    bottomlineText: [
      "The finish line was in Delhi, but the bigger story goes well beyond it. The Golden Triangle EV Record Drive showed how charging stops can become part of the adventure, opening up more possibilities for travelers who love the freedom of the open road.",
      "For Tata Power EZ CHARGE and autoX, it was a record worth celebrating. For EV travelers, it is a reason to look at the highway with fresh excitement.",
      "Because the most exciting thing about this record isn't the distance covered. It's the journey this event inspires next.",
    ],
    ctaBox: {
      title: "Your next EV adventure deserves a smarter charging solution",
      buttonText: "ENQUIRE NOW",
      buttonHref: "/contact",
    },
    faqs: [
      {
        question: "How to plan an EV road trip using the Tata Power EZ CHARGE trip planner?",
        answer: "Open the Tata Power EZ CHARGE mobile app or web portal, enter your departure city, destination, and EV model. The Trip Planner automatically maps compatible fast-charging stations along your corridor, calculates optimal top-up durations, and factors in real-time charger availability.",
      },
      {
        question: "Can I find EV charging stations compatible with my vehicle via the Trip Planner?",
        answer: "Yes. When you configure your vehicle profile (e.g. CCS2, Type 2, GB/T, CHAdeMO), the Trip Planner filters all stations to ensure only 100% compatible plugs and recommended voltage levels are shown.",
      },
      {
        question: "Can I choose between the fastest route and one with more charging stations?",
        answer: "Absolutely. The Trip Planner offers customizable route filters allowing you to prioritize the shortest total travel time, route with 120+ kW ultra-fast chargers, or scenic highway routes with amenities like restaurants and restrooms.",
      },
      {
        question: "How can I find EV charging stations along my route with minimal detours?",
        answer: "The app's corridor algorithm selects charging points situated directly inside highway fuel stations, toll plazas, and food plazas, ensuring route deviation is kept under 500 meters.",
      },
      {
        question: "Can I change my charging stops after planning a trip with Tata Power EZ CHARGE?",
        answer: "Yes, you can edit your active trip in real-time. If traffic or weather affects your range, the app dynamically recalibrates and suggests the next optimal station along your route.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BLOG 2: HOW TO USE THE TATA POWER EZ CHARGE APP
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 2,
    slug: "how-to-use-tata-power-ez-charge-app",
    title: "How to Use the Tata Power EZ CHARGE App for EV Charging: A Complete Guide",
    shortTitle: "How to Use the Tata Power EZ CHARGE App for EV...",
    subtitle: "Discover nearby stations, book charger slots, pay with RFID card, and monitor live charging status seamlessly across India's premier EV charging network",
    category: "EZ CHARGE",
    date: "OCT 30, 2026",
    readTime: "7 MIN Read",
    heroImage: "/blogs/blog-2.jpg",
    cardImage: "/blogs/blog-2.jpg",
    audioDuration: "07:12",
    sections: [
      { id: "introduction", title: "Introduction" },
      { id: "getting-started", title: "Getting Started: Setup & Vehicle Profiling" },
      { id: "finding-chargers", title: "Finding & Filtering High-Speed Chargers" },
      { id: "initiating-charge", title: "Initiating a Charge: QR Code vs RFID Tap" },
      { id: "live-monitoring", title: "Real-time SOC Monitoring & Digital Billing" },
      { id: "highway-tips", title: "Top 5 Highway Charging Best Practices" },
      { id: "bottomline", title: "Bottomline" },
      { id: "faqs", title: "FAQs" },
    ],
    introParagraphs: [
      "Whether you are commuting within city limits or cruising along the National Highway corridors, navigating your EV journey should be seamless and stress-free. The Tata Power EZ CHARGE mobile app serves as India's most comprehensive digital EV companion, connecting drivers to over 100,000 home, public, and fleet charging points nationwide.",
      "With real-time charger availability, automated payment settlement, and route-planning algorithms, the app eliminates range anxiety. Here is everything you need to know about setting up, navigating, and mastering the EZ CHARGE platform.",
    ],
    customSections: [
      {
        id: "getting-started",
        title: "Getting Started: Setup & Vehicle Profiling",
        paragraphs: [
          "Setting up the Tata Power EZ CHARGE app takes less than two minutes. Once downloaded from the Google Play Store or Apple App Store, log in using your mobile number and OTP verification.",
          "Add your vehicle details under 'My Garage'. Selecting your specific vehicle manufacturer, model, and battery capacity allows the app to automatically filter compatible charging protocols (such as CCS2 for four-wheelers or Type-2 AC).",
        ],
        bulletPoints: [
          "Input accurate battery pack size (kWh) for precise charging time estimates.",
          "Link your EZ CHARGE RFID Card to your wallet for instantaneous offline tap-and-charge authorization.",
          "Enable push notifications for low-balance reminders, slot confirmations, and session completion alerts.",
        ],
      },
      {
        id: "finding-chargers",
        title: "Finding & Filtering High-Speed Chargers",
        paragraphs: [
          "The interactive home map categorizes charging hubs by proximity, real-time connector status, and power rating. Green pins signify live available ports, while orange indicates in-use and red indicates maintenance mode.",
          "Using the filter toolbar, you can refine your search according to charger speed and amenities available on-site.",
        ],
        table: {
          title: "Tata Power EZ CHARGE Charger Types",
          headers: ["Charger Type", "Power Output", "Typical 20-80% Time", "Best Suited For"],
          rows: [
            ["AC Type 2 Wallbox", "7.4 kW – 22 kW", "4 – 6 Hours", "Overnight stays, workplace parking, residential hubs"],
            ["Fast DC Kiosk", "30 kW – 60 kW", "45 – 60 Minutes", "City malls, commercial hubs, short highway breaks"],
            ["Ultra-Fast DC Gun", "120 kW – 240 kW", "20 – 35 Minutes", "Expressways, heavy commercial fleets, long-haul corridors"],
          ],
        },
      },
      {
        id: "initiating-charge",
        title: "Initiating a Charge: QR Code vs RFID Tap",
        paragraphs: [
          "When you pull up to an EZ CHARGE kiosk, starting a session is effortless and contactless. You can choose between two streamlined methods:",
        ],
        steps: [
          { step: 1, title: "QR Code Scan via App", text: "Open the app scanner, point your camera at the QR sticker on the charging station faceplate, select your desired connector gun (Gun A or Gun B), and tap 'Start Charging'." },
          { step: 2, title: "RFID Card Tap (No Smartphone Required)", text: "Hold your linked RFID card against the RFID reader pad on the station. The machine beeps, authorizes your balance in under 2 seconds, and initiates current delivery automatically." },
          { step: 3, title: "Physical Cable Plug-in", text: "Plug the heavy-duty CCS2 connector firmly into your car's charge inlet until you hear the mechanical locking click." },
        ],
        takeaway: "Pro Tip: If you are traveling through areas with patchy mobile internet, always keep your RFID card handy. It operates independently of cellular connectivity!",
      },
      {
        id: "live-monitoring",
        title: "Real-time SOC Monitoring & Digital Billing",
        paragraphs: [
          "Once charging commences, the app transforms into a live diagnostic dashboard. You can track exact state-of-charge percentage (SOC %), delivery rate in kW, instantaneous voltage, and total units consumed in kWh.",
          "You do not need to wait beside the vehicle. Relax at a nearby cafe; the app alerts you at 80% and sends a final notification once the charging session reaches your pre-set limit.",
          "Invoices with itemized GST breakdown are instantly deposited into your registered email and stored under 'Trip History' for effortless reimbursement claims.",
        ],
      },
      {
        id: "highway-tips",
        title: "Top 5 Highway Charging Best Practices",
        paragraphs: [
          "Long-distance EV driving in India is increasingly effortless with a few strategic habits:",
        ],
        bulletPoints: [
          "Charge up to 80% on highways: Lithium-ion battery charging slows down significantly past 80% due to thermal tapering. Moving ahead saves 20-30 minutes.",
          "Pre-book slots when approaching busy expressways: Reserve your connector 15-30 minutes ahead via the app to avoid waiting queues.",
          "Keep your EZ CHARGE Wallet topped up: Maintain a balance of at least ₹500 to ensure uninterrupted charging authorizations.",
          "Check station amenities: Many Tata Power hubs feature dining facilities, washrooms, and EV lounges where you can recharge while taking a lunch break.",
          "Leverage Trip Planner: Plan multi-city circuits with built-in topographical and weather adjustments.",
        ],
      },
    ],
    bottomlineText: [
      "The Tata Power EZ CHARGE application empowers EV owners with unprecedented confidence on Indian roads. From automated charger discovery to frictionless RFID payments, smart charging is redefined for modern electric mobility.",
      "Download the app, link your vehicle, and set out on your next zero-emission adventure with total peace of mind.",
    ],
    ctaBox: {
      title: "Need assistance with your EZ CHARGE App or RFID Card?",
      buttonText: "CONTACT SUPPORT",
      buttonHref: "/contact",
    },
    faqs: [
      {
        question: "Can I use the EZ CHARGE app for non-Tata electric vehicles?",
        answer: "Yes! The Tata Power EZ CHARGE network is completely open and interoperable. It supports all electric cars and commercial fleets equipped with standard CCS2, Type 2, or GB/T connectors, regardless of the vehicle brand.",
      },
      {
        question: "How do I order and link an EZ CHARGE RFID Card?",
        answer: "You can purchase an RFID card through the app or our online shop. Once delivered, navigate to 'My Profile' > 'RFID Management', enter the 16-digit card number, and link it instantly to your prepaid wallet.",
      },
      {
        question: "What happens if a charging session fails midway?",
        answer: "If power is interrupted, the charger automatically unlocks the connector. The app deducts only for the exact kWh energy delivered, and any reserved hold funds are promptly refunded back to your wallet.",
      },
      {
        question: "Is there an idle fee for staying plugged in after full charge?",
        answer: "To ensure fair charger access for everyone, select high-demand express stations implement a nominal grace period followed by a minor idle fee if the vehicle remains plugged in 15 minutes after session completion.",
      },
      {
        question: "How do I generate GST business invoices for charging?",
        answer: "Enter your company's registered GSTIN in your profile under 'Billing Information'. All subsequent charging receipts will automatically include your corporate tax details for easy input tax credit claims.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BLOG 3: EV CHARGING STATION FRANCHISE IN INDIA
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 3,
    slug: "ev-charging-station-franchise-in-india",
    title: "EV Charging Station Franchise in India: How to Build a High-ROI Depot",
    shortTitle: "EV Charging Station Franchise in India: How to...",
    subtitle: "Land requirements, power sanctions, CAPEX vs OPEX models, and comprehensive profitability guide for commercial real estate hosts and entrepreneurs",
    category: "EZ CHARGE",
    date: "OCT 28, 2026",
    readTime: "9 MIN Read",
    heroImage: "/blogs/blog-3.jpg",
    cardImage: "/blogs/blog-3.jpg",
    audioDuration: "08:40",
    sections: [
      { id: "introduction", title: "Introduction" },
      { id: "market-opportunity", title: "The High-Growth EV Infrastructure Market" },
      { id: "land-and-power", title: "Land Selection & Power Sanctions" },
      { id: "business-models", title: "Franchise Partnership Models: COFO vs FOFO" },
      { id: "unit-economics", title: "Unit Economics, CAPEX & ROI Table" },
      { id: "tata-advantage", title: "The Tata Power Ecosystem Advantage" },
      { id: "setup-steps", title: "Step-by-Step Execution Checklist" },
      { id: "bottomline", title: "Bottomline" },
      { id: "faqs", title: "FAQs" },
    ],
    introParagraphs: [
      "India's electric mobility transition has reached an inflection point. With over 2 million registered electric vehicles on the road and government targets mandating 30% EV adoption by 2030, the demand for accessible, high-reliability charging infrastructure is expanding exponentially.",
      "For property owners, commercial landlords, petrol pump operators, and entrepreneurial investors, setting up an EV charging depot represents one of the most lucrative and future-proof business opportunities of the decade.",
    ],
    customSections: [
      {
        id: "market-opportunity",
        title: "The High-Growth EV Infrastructure Market",
        paragraphs: [
          "Highway travelers, commercial delivery fleets, and urban commuters demand dependable fast-charging options. Establishing an EV charging station not only generates recurring revenue from power resale and parking convenience fees but also drives valuable footfall to co-located restaurants, retail stores, and hotels.",
          "With policy backing such as PM E-DRIVE, lower commercial GST tariffs on charging services, and priority grid connection approvals, setting up a franchise hub has never been smoother.",
        ],
      },
      {
        id: "land-and-power",
        title: "Land Selection & Power Sanctions",
        paragraphs: [
          "Location and available electrical infrastructure are the two primary foundations of a high-utilization charging hub:",
        ],
        bulletPoints: [
          "Land Footprint: Minimum 2 to 4 designated parking bays (approx. 400 to 800 sq. ft.) with clear 24/7 drive-in access and proper turning radius.",
          "Prime Locations: National and state highways, food plazas, airport arterial roads, retail shopping malls, and logistics distribution parks.",
          "Power Sanction: Low-tension (LT) connection for AC wallboxes (under 50 kW), or dedicated High-Tension (HT) 11kV transformer for 120 kW–240 kW multi-gun ultra-fast stations.",
        ],
      },
      {
        id: "business-models",
        title: "Franchise Partnership Models: COFO vs FOFO",
        paragraphs: [
          "Tata Power offers flexible franchise collaboration structures tailored to your investment appetite and property profile:",
        ],
        bulletPoints: [
          "FOFO (Franchise-Owned, Franchise-Operated): You invest in the charging hardware, civil construction, and power sanction. You retain the largest share of charging margins while Tata Power provides the cloud CMS, billing gateway, and brand presence.",
          "FOCO (Franchise-Owned, Company-Operated): You provide the real estate and hardware, while Tata Power handles end-to-end station operation, maintenance, and customer support with revenue-sharing settlement.",
          "Revenue-Share Land Leasing: Property owners with prime highway frontage lease land to Tata Power with zero hardware investment, earning guaranteed monthly rental plus per-kWh royalties.",
        ],
      },
      {
        id: "unit-economics",
        title: "Unit Economics, CAPEX & ROI Table",
        paragraphs: [
          "Understanding the investment figures and operational economics is essential for projecting returns across a standard 3-year horizon:",
        ],
        table: {
          title: "Financial Model: Dual-Gun 60 kW Fast DC Charging Depot",
          headers: ["Component", "Estimated Cost / Value", "Notes"],
          rows: [
            ["Hardware CAPEX (60 kW DC Dual Gun)", "₹9,50,000 – ₹12,00,000", "Certified Tier-1 OCPP 1.6J compliant charger"],
            ["Civil, Canopy & Electrical Cabling", "₹2,50,000 – ₹3,50,000", "Bollards, signage, earth pits, earthing copper"],
            ["HT Transformer & Discom Sanction", "₹4,00,000 – ₹6,00,000", "Depends on state discom deposit & line distance"],
            ["Average Charging Tariff Charged to EV User", "₹18 – ₹22 per kWh", "Includes power cost + service margin"],
            ["Commercial Industrial Electricity Tariff", "₹8 – ₹10 per kWh", "State utility industrial/EV concessional tariff"],
            ["Gross Profit Margin per kWh", "₹9 – ₹12 per kWh", "Net spread before station overheads"],
            ["Estimated Daily Utilization (6 Sessions/day)", "180 – 240 kWh/day", "Grows with highway traffic density"],
            ["Estimated Annual Net Return", "₹5,50,000 – ₹8,00,000", "Payback period of 24 to 32 months"],
          ],
        },
        takeaway: "Key Milestone: Adding auxiliary revenue streams (e.g. coffee kiosk, quick-service cafe, car vacuuming) increases host net margins by an additional 25–40%!",
      },
      {
        id: "tata-advantage",
        title: "The Tata Power Ecosystem Advantage",
        paragraphs: [
          "Partnering with Tata Power EZ CHARGE brings an unmatched institutional competitive edge:",
        ],
        bulletPoints: [
          "Instant Customer Discovery: Over 1 million active EV drivers automatically see your station on the EZ CHARGE app navigation map.",
          "Fleet Tie-Ups: Pre-negotiated charging volume agreements with leading logistics, commercial taxi aggregators, and corporate fleets.",
          "24/7 Cloud CMS & Diagnostics: Centralized remote monitoring with 99%+ station uptime SLA.",
          "Authorized OEM Engineering: Strict compliance with CEA electrical regulations, ISO safety protocols, and automatic emergency cutoff circuits.",
        ],
      },
      {
        id: "setup-steps",
        title: "Step-by-Step Execution Checklist",
        paragraphs: [
          "Launch your commercial EV station in 5 structured stages:",
        ],
        steps: [
          { step: 1, title: "Site Assessment & Feasibility Study", text: "Submit property coordinates for technical survey, grid proximity evaluation, and traffic volume projections." },
          { step: 2, title: "Discom Power Load Application", text: "Apply for designated EV charging industrial connection with local power discom under green energy fast-track provisions." },
          { step: 3, title: "Hardware Procurement & Civil Prep", text: "Pour concrete foundations, install safety earthing pits, cable conduits, weather canopy, and LED lighting." },
          { step: 4, title: "Mounting, Testing & Cloud Integration", text: "Erect chargers, configure 4G IoT gateways, connect to Tata Power Central Management System (CMS), and run load bank stress tests." },
          { step: 5, title: "Commercial Go-Live & App Listing", text: "Station goes live on the EZ CHARGE network, welcoming EV drivers and earning immediate automated revenue." },
        ],
      },
    ],
    bottomlineText: [
      "The transition to clean transportation is unstoppable, and those who secure prime highway and urban charging locations today will reap outsized commercial dividends for decades.",
      "Tata Power provides the hardware, software, brand prestige, and dedicated support necessary to turn your property into a high-yielding clean energy landmark.",
    ],
    ctaBox: {
      title: "Explore EV Charging Station Franchise Opportunities Today",
      buttonText: "PARTNER WITH US",
      buttonHref: "/contact",
    },
    faqs: [
      {
        question: "Do I need a special license to operate an EV charging station in India?",
        answer: "No! The Ministry of Power in India has explicitly de-licensed EV charging infrastructure under the Electricity Act. Anyone can legally install and operate a public charging station without requiring an electricity distribution license.",
      },
      {
        question: "What is the minimum land area required for a franchise station?",
        answer: "A minimum of 2 dedicated vehicle parking spaces (approx. 400 sq. ft.) is adequate for a dual-gun DC station. For a multi-gun mega hub with 4 to 8 bays, 1,200 to 2,500 sq. ft. is recommended.",
      },
      {
        question: "How are customer payments settled with the host?",
        answer: "All charging payments processed through the EZ CHARGE app or RFID cards are tracked transparently in your Host Partner Portal. Revenue settlements are automatically remitted to your bank account on a scheduled weekly or monthly cycle.",
      },
      {
        question: "What happens if a charger experiences hardware issues?",
        answer: "Tata Power provides dedicated field support engineers across all major Indian territories. Remote diagnostics resolve over 85% of software anomalies instantaneously, while physical maintenance teams adhere to tight SLA turnaround windows.",
      },
      {
        question: "Can I power my charging station with rooftop solar energy?",
        answer: "Yes! Hybrid solar-EV charging stations are highly encouraged. Integrating rooftop solar reduces your grid electricity consumption costs and enables you to market 100% truly green charging to eco-conscious motorists.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BLOG 4: ETHANOL VS ELECTRIC VEHICLES IN INDIA
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 4,
    slug: "ethanol-vs-electric-vehicles-in-india",
    title: "Ethanol vs Electric Vehicles in India: Which Is Better for the Future?",
    shortTitle: "Ethanol vs Electric Vehicles in India: Which Is Better?",
    subtitle: "A detailed comparison of running costs, emissions, engine durability, ethanol blending (E20), and commercial fleet viability across India",
    category: "EZ CHARGE",
    date: "OCT 26, 2026",
    readTime: "8 MIN Read",
    heroImage: "/blogs/blog-4.jpg",
    cardImage: "/blogs/blog-4.jpg",
    audioDuration: "08:15",
    sections: [
      { id: "introduction", title: "Introduction" },
      { id: "understanding-ethanol", title: "Understanding Ethanol Blending (E10 to E20)" },
      { id: "running-costs", title: "Running Cost Comparison: EV vs Ethanol Petrol" },
      { id: "emissions-impact", title: "Emissions & Lifecycle Carbon Footprint" },
      { id: "engine-wear", title: "Vehicle Longevity & Maintenance Differences" },
      { id: "fleet-verdict", title: "Fleet Economics & The Long-Term Verdict" },
      { id: "bottomline", title: "Bottomline" },
      { id: "faqs", title: "FAQs" },
    ],
    introParagraphs: [
      "India's push to curb its massive crude oil import bill and tackle urban air pollution has brought two distinct alternative fuels to the center stage: biofuels (primarily sugarcane-derived ethanol blending) and battery electric vehicles (EVs).",
      "With the national rollout of E20 petrol (20% ethanol blend) alongside ambitious EV adoption targets, car buyers and fleet managers frequently ask: Is ethanol an effective long-term answer, or is the transition to electric vehicles the superior path? Let us examine the numbers, engineering realities, and economics.",
    ],
    customSections: [
      {
        id: "understanding-ethanol",
        title: "Understanding Ethanol Blending (E10 to E20)",
        paragraphs: [
          "Ethanol is an alcohol-based biofuel produced via the fermentation of agricultural biomass like sugarcane molasses, corn, and surplus food grains. In internal combustion engines (ICE), ethanol acts as an oxygenator, helping fuel burn more completely.",
          "However, ethanol possesses approximately 33% lower volumetric energy density than pure petrol. Consequently, as blending increases to E20, combustion engines suffer a 4% to 7% drop in real-world fuel economy (kilometers per liter). Furthermore, older non-E20-compliant engines can suffer corrosion in rubber fuel lines, gaskets, and aluminum carburetors due to ethanol's hygroscopic nature (water absorption).",
        ],
      },
      {
        id: "running-costs",
        title: "Running Cost Comparison: EV vs Ethanol Petrol",
        paragraphs: [
          "For daily commuters and commercial fleet operators alike, operational cost per kilometer is the decisive economic metric:",
        ],
        table: {
          title: "Comprehensive 5-Year Ownership & Cost per KM Analysis",
          headers: ["Comparison Parameter", "E20 Petrol ICE Vehicle", "Electric Vehicle (EV)"],
          rows: [
            ["Fuel / Electricity Price", "₹96 – ₹104 per liter", "₹6 – ₹8 per kWh (Home) / ₹18 (Public DC)"],
            ["Average Real-World Efficiency", "14 km/liter (accounting for E20 loss)", "7.5 km per kWh"],
            ["Direct Running Cost per km", "₹6.80 – ₹7.50 / km", "₹0.90 – ₹1.40 / km"],
            ["Annual Fuel Cost (20,000 km/year)", "₹1,40,000 – ₹1,50,000", "₹22,000 – ₹28,000"],
            ["Periodic Maintenance (5 Years)", "₹55,000 – ₹75,000 (Oil, filters, plugs)", "₹15,000 – ₹22,000 (Pads, coolant, wipers)"],
            ["Total 5-Year Energy + Service Savings", "Baseline Reference", "₹5,50,000+ Net Cash Saved in an EV"],
          ],
        },
        takeaway: "The Cost Verdict: Driving an EV saves an Indian household over ₹1,20,000 per year on energy alone compared to an E20 petrol vehicle!",
      },
      {
        id: "emissions-impact",
        title: "Emissions & Lifecycle Carbon Footprint",
        paragraphs: [
          "Proponents of ethanol cite lower tailpipe carbon monoxide emissions. However, when evaluating the full lifecycle (well-to-wheel) impact, agriculture-heavy ethanol production requires immense water inputs, chemical fertilizers, and energy-intensive distillation refineries.",
          "Electric vehicles produce zero tailpipe emissions. Furthermore, as India's national electricity grid steadily increases its renewable energy mix (solar and wind surpassing 40% capacity), electric vehicle charging becomes cleaner with each passing year, unlike fossil-fuel-dependent internal combustion platforms.",
        ],
      },
      {
        id: "engine-wear",
        title: "Vehicle Longevity & Maintenance Differences",
        paragraphs: [
          "The mechanical contrast between ICE and EV powertrains is stark:",
        ],
        bulletPoints: [
          "ICE Mechanical Complexity: Over 2,000 moving parts including pistons, valves, spark plugs, timing belts, fuel injectors, catalytic converters, and multi-speed gearboxes. Ethanol blends accelerate fuel filter clogging and varnish buildup.",
          "EV Simplicity: Fewer than 20 moving parts in the entire electric drivetrain. Direct magnetic drive means zero engine oil changes, no spark plugs, and virtually zero brake pad wear thanks to regenerative braking.",
          "Battery Longevity: Modern liquid-cooled LFP (Lithium Iron Phosphate) battery packs engineered for Indian climates comfortably withstand 2,500+ charge cycles—equating to over 400,000 km of trouble-free driving life.",
        ],
      },
      {
        id: "fleet-verdict",
        title: "Fleet Economics & The Long-Term Verdict",
        paragraphs: [
          "While ethanol serves as a pragmatic interim measure to diminish India's immediate fossil-fuel import expenditure, it remains constrained by agricultural land limits, seasonal crop yields, and inherent ICE thermodynamic inefficiencies (where 70% of energy is lost as engine heat).",
          "For urban commuters, commercial logistics fleets, ride-hailing services, and national highway corridors, electric vehicles represent the definitive, zero-compromise future. Combined with rapid DC charging networks like Tata Power EZ CHARGE, the total cost of ownership leaves traditional combustion powertrains far behind.",
        ],
      },
    ],
    bottomlineText: [
      "Ethanol is a useful bridge fuel for existing combustion engines, but Electric Mobility is the destination. With rock-bottom operating costs, superior driving refinement, zero local emissions, and a rapidly densifying charging network, EVs are indisputably the smarter choice for India's roads.",
    ],
    ctaBox: {
      title: "Ready to electrify your commercial fleet or personal commute?",
      buttonText: "TALK TO OUR EV EXPERTS",
      buttonHref: "/contact",
    },
    faqs: [
      {
        question: "Will E20 petrol damage my older car's engine?",
        answer: "Vehicles manufactured prior to April 2023 were designed for E10 blends. Running them continuously on E20 can cause gradual degradation of rubber hoses, fuel injectors, and plastic components due to ethanol's corrosive properties. Owners should inspect fuel lines regularly or consider upgrading.",
      },
      {
        question: "Does an EV lose range in extreme Indian summer heat?",
        answer: "Modern electric cars utilize active liquid thermal management systems for their battery packs. While running the air conditioning at maximum will consume 8-12% of battery capacity, the battery health itself is shielded from ambient temperatures up to 50°C.",
      },
      {
        question: "How does the environmental footprint of lithium mining compare to ethanol farming?",
        answer: "While battery mineral extraction has an initial carbon footprint, comprehensive lifecycle studies show an EV offsets its manufacturing emissions within 18 to 24 months of driving. Furthermore, modern EV batteries are 95%+ recyclable, whereas biofuels are burned and lost permanently.",
      },
      {
        question: "Can commercial taxis save money by transitioning from CNG to Electric?",
        answer: "Yes! While CNG costs around ₹3.80–₹4.50/km with long refuelling queues at gas pumps, commercial fleet EVs charge overnight at ₹1.20/km and use fast DC mid-day top-ups, saving taxi operators up to ₹15,000 to ₹25,000 every month.",
      },
      {
        question: "What is the typical warranty on an electric vehicle battery in India?",
        answer: "Most Indian EV manufacturers provide standard factory battery warranties of 8 years or 1,60,000 km (with select commercial guarantees extending up to 5,00,000 km), ensuring long-term asset security.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // BLOG 5: EV SUBSIDIES IN CENTRAL AND STATE POLICIES
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 5,
    slug: "ev-subsidies-in-central-and-state",
    title: "EV Subsidies in Central and State Policies: FAME, PM E-DRIVE & State Incentives Explained",
    shortTitle: "EV subsidies in Central and State...",
    subtitle: "A comprehensive breakdown of purchase subsidies, road tax waivers, registration fee exemptions, and commercial fleet benefits across India",
    category: "EZ CHARGE",
    date: "OCT 23, 2026",
    readTime: "8 MIN Read",
    heroImage: "/blogs/blog-5.jpg",
    cardImage: "/blogs/blog-5.jpg",
    audioDuration: "08:05",
    sections: [
      { id: "introduction", title: "Introduction" },
      { id: "central-schemes", title: "Central Government Framework: FAME to PM E-DRIVE" },
      { id: "state-policies", title: "State-by-State Subsidy & Road Tax Comparison" },
      { id: "tax-and-registration", title: "Direct Savings: Road Tax & GST Exemptions" },
      { id: "commercial-incentives", title: "Commercial Fleet & Charging Station Subsidies" },
      { id: "how-to-claim", title: "Step-by-Step Guide to Claiming Your Subsidy" },
      { id: "bottomline", title: "Bottomline" },
      { id: "faqs", title: "FAQs" },
    ],
    introParagraphs: [
      "The Government of India and various state authorities have enacted some of the world's most aggressive financial incentives to accelerate electric vehicle adoption. Between direct consumer demand incentives, 100% road tax exemptions, green registration plates, and capital subsidies for charging infrastructure, purchasing an EV in India today offers extraordinary fiscal benefits.",
      "However, navigating the transition from the legacy FAME II program to the newly enacted PM E-DRIVE scheme—alongside disparate state-specific EV policies—can appear complex. Here is an authoritative, complete guide to maximizing your subsidy savings.",
    ],
    customSections: [
      {
        id: "central-schemes",
        title: "Central Government Framework: FAME to PM E-DRIVE",
        paragraphs: [
          "The Ministry of Heavy Industries initiated the pioneering FAME I and FAME II schemes, which funded over 1.5 million electric two-wheelers, three-wheelers, and electric buses.",
          "Building upon this momentum, the landmark **PM E-DRIVE (PM Electric Drive Revolution in Innovative Vehicle Enhancement)** scheme was introduced with an outlay exceeding ₹10,900 Crore. PM E-DRIVE prioritizes public transport electrification, commercial fleets, heavy-duty electric trucks, and extensive public charging infrastructure installation across National Highways and urban metros.",
        ],
      },
      {
        id: "state-policies",
        title: "State-by-State Subsidy & Road Tax Comparison",
        paragraphs: [
          "In addition to central subsidies, individual states provide generous state-level incentives that drastically lower the on-road purchase price:",
        ],
        table: {
          title: "Major Indian States EV Policy Matrix",
          headers: ["State / Territory", "Direct Subsidy (Per kWh / Max)", "Road Tax Exemption", "Registration Fee Status", "Charging Tariff Status"],
          rows: [
            ["Delhi (NCT)", "Up to ₹1,50,000 for early buyers", "100% Waived", "100% Free", "Special subsidized EV tariff ₹4.5/unit"],
            ["Maharashtra", "Up to ₹1,00,000 + Scrappage Bonus", "100% Waived", "100% Free", "Green energy open-access priority"],
            ["Karnataka", "Zero state road tax on all pure EVs", "100% Waived", "100% Free", "Capital grant for charging depots"],
            ["Uttar Pradesh", "Up to ₹1,00,000 for first 25k buyers", "100% Waived (3 years)", "100% Free", "Dedicated EV industrial feeder support"],
            ["Gujarat", "₹10,000 per kWh up to ₹1,50,000", "50% Concession", "Waived", "Fast-track building permit approvals"],
            ["Tamil Nadu", "Commercial fleet concessions", "100% Waived", "Waived", "Industrial power tariff classification"],
          ],
        },
      },
      {
        id: "tax-and-registration",
        title: "Direct Savings: Road Tax & GST Exemptions",
        paragraphs: [
          "The biggest financial windfall when buying an EV in India is the complete elimination of luxury road taxes that plague internal combustion vehicles:",
        ],
        bulletPoints: [
          "GST Advantage: While conventional petrol and diesel cars attract 28% GST plus an additional cess of up to 22% (totaling nearly 50% tax!), electric vehicles attract a flat 5% GST with zero compensation cess.",
          "Road Tax Savings: On a ₹15–25 Lakh petrol car, state road tax adds ₹1,80,000 to ₹3,50,000 to the bill. In states with 100% EV road tax waivers, this cost is completely zero.",
          "Income Tax Deduction (Section 80EEB): Individual buyers availing an auto loan for an electric car can deduct up to ₹1,50,000 on loan interest payments every financial year.",
        ],
        takeaway: "Cumulative Calculation: Between 5% GST, zero road tax, and Section 80EEB tax write-offs, an EV buyer saves between ₹3,00,000 and ₹5,00,000 in upfront and tax costs!",
      },
      {
        id: "commercial-incentives",
        title: "Commercial Fleet & Charging Station Subsidies",
        paragraphs: [
          "For commercial operators, logistics hubs, and charge point operators (CPOs):",
        ],
        bulletPoints: [
          "Public Fast-Charging Subsidies: The PM E-DRIVE initiative allocates dedicated capital grants covering up to 70% to 100% of upstream electrical infrastructure costs (transformers, metering) for high-traffic public highway charging stations.",
          "Accelerated Depreciation: Businesses investing in commercial EVs can claim 40% accelerated depreciation in the first year, significantly reducing corporate tax liabilities.",
          "State Commercial Permit Exemptions: Electric commercial delivery vans, passenger autos, and buses are exempt from traditional restrictive permit quotas in major metropolitan cities.",
        ],
      },
      {
        id: "how-to-claim",
        title: "Step-by-Step Guide to Claiming Your Subsidy",
        paragraphs: [
          "Claiming your government EV subsidy is automated and managed seamlessly at the dealership point of sale:",
        ],
        steps: [
          { step: 1, title: "Choose an Eligible OEM Model", text: "Ensure your selected electric vehicle model is formally registered under the central and state portal qualification registries." },
          { step: 2, title: "Dealer Invoicing with Direct Price Deduction", text: "The central subsidy amount is deducted upfront from your vehicle proforma invoice by the authorized showroom. You only pay the net balance." },
          { step: 3, title: "Aadhaar e-KYC Verification", text: "Provide your Aadhaar card and active bank account details for e-KYC validation to prevent duplicate subsidy claims per individual." },
          { step: 4, title: "RTO Green Number Plate Registration", text: "Your vehicle is registered with special distinctive green registration plates denoting zero-emission status." },
          { step: 5, title: "State Direct Benefit Transfer (DBT)", text: "For states that disburse secondary cash bonuses via DBT, the state transport department transfers funds directly into your verified bank account within 30 to 60 days." },
        ],
      },
    ],
    bottomlineText: [
      "India's EV incentive ecosystem offers a rare alignment of government financial support, tax breaks, and low operational expenses. There has never been a more financially advantageous moment to purchase an electric car or invest in charging infrastructure.",
      "Leverage the combined power of central schemes and state waivers to experience the future of zero-emission mobility today.",
    ],
    ctaBox: {
      title: "Have questions about EV subsidies or charging station incentives?",
      buttonText: "CONTACT OUR POLICY TEAM",
      buttonHref: "/contact",
    },
    faqs: [
      {
        question: "Can an individual claim EV subsidies on multiple electric cars?",
        answer: "Central schemes like PM E-DRIVE and state transport policies permit one subsidized four-wheeler purchase per individual Aadhaar number to prevent commercial speculation. However, registered commercial businesses and fleet operators can claim subsidies across multiple vehicles under corporate PAN.",
      },
      {
        question: "Is the road tax exemption permanent or time-limited?",
        answer: "Road tax policies are determined at the state level. While leading EV states like Delhi, Karnataka, and Maharashtra have extended permanent or long-term waivers, others like Uttar Pradesh have 3-to-5-year incentive windows. Prospective buyers should take advantage of current active policies.",
      },
      {
        question: "Do hybrid vehicles qualify for the 5% GST and EV subsidies?",
        answer: "No. The 5% GST rate, FAME/PM E-DRIVE subsidies, and state road tax waivers apply exclusively to 100% pure battery electric vehicles (BEVs). Mild and strong hybrids continue to attract standard internal combustion taxation (up to 43% combined GST and cess).",
      },
      {
        question: "Are second-hand pre-owned electric cars eligible for subsidies?",
        answer: "Government subsidies apply only to the initial registration of brand-new vehicles purchased from authorized dealerships. However, pre-owned EVs still retain the benefit of ongoing zero road tax in states where waivers apply to ownership transfers.",
      },
      {
        question: "How do I claim the Section 80EEB income tax deduction?",
        answer: "Obtain an annual interest certificate from the financial institution that disbursed your EV auto loan. Submit this under Section 80EEB while filing your annual Income Tax Return (ITR) to deduct up to ₹1,50,000 from your taxable income.",
      },
    ],
  },
];
