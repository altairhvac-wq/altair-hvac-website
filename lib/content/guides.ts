import type { FAQItem } from "@/lib/seo";

export type GuideSource = {
  title: string;
  publisher: string;
  url: string;
};

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** One or two sentences for the index card and hero. */
  summary: string;
  datePublished: string;
  dateModified: string;
  /** Shown in a highlighted box before the body. */
  safetyCallout?: string;
  intro: string[];
  sections: GuideSection[];
  homeownerChecks: string[];
  proOnly: string[];
  faqs: FAQItem[];
  sources: GuideSource[];
  relatedServices: string[];
  relatedGuides: string[];
};

const PUBLISHED = "2026-12-19";
const UPDATED = "2026-12-19";

const GAS_SMELL_CALLOUT =
  "If you smell gas (a rotten-egg or sulfur smell), stop troubleshooting. Leave the house, and do not use light switches, phones, or anything that could spark on the way out. From outside, call 911 and your gas company. In northern Utah that is usually Enbridge Gas, whose emergency line is 1-800-767-1689.";

const sources = {
  carrierColdAir: {
    title: "Reasons Your Furnace Is Blowing Cold Air and How to Fix Them",
    publisher: "Carrier",
    url: "https://www.carrier.com/us/en/residential/hvac-resources/furnaces/furnace-blowing-cold-air/",
  },
  carrierAcNotCold: {
    title: "Why Is My AC Not Blowing Cold Air?",
    publisher: "Carrier",
    url: "https://www.carrier.com/us/en/residential/hvac-resources/air-conditioners/ac-not-blowing-cold-air/",
  },
  traneFrozenCoil: {
    title: "Evaporator Coil Is Frozen",
    publisher: "Trane",
    url: "https://www.trane.com/residential/en/resources/troubleshooting/air-conditioners/evaporator-coil-is-frozen/",
  },
  traneShortCycling: {
    title: "Furnace Short Cycling: Causes and Solutions",
    publisher: "Trane",
    url: "https://www.trane.com/residential/en/resources/troubleshooting/gas-furnaces/furnace-short-cycling/",
  },
  energyStarChecklist: {
    title: "Maintenance Checklist",
    publisher: "ENERGY STAR (U.S. EPA)",
    url: "https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist",
  },
  energyStarReplace: {
    title: "When Is It Time to Replace?",
    publisher: "ENERGY STAR (U.S. EPA)",
    url: "https://www.energystar.gov/saveathome/heating-cooling/replace",
  },
  energyStarFurnaces: {
    title: "Furnaces",
    publisher: "ENERGY STAR (U.S. EPA)",
    url: "https://www.energystar.gov/products/furnaces",
  },
  energyStarInstall: {
    title: "HVAC Quality Installation",
    publisher: "ENERGY STAR (U.S. EPA)",
    url: "https://www.energystar.gov/saveathome/heating-cooling/hvac-quality-installation",
  },
  epaSection608: {
    title: "Section 608 Technician Certification",
    publisher: "U.S. EPA",
    url: "https://www.epa.gov/section608/section-608-technician-certification-0",
  },
  epaMerv: {
    title: "What Is a MERV Rating?",
    publisher: "U.S. EPA",
    url: "https://www.epa.gov/indoor-air-quality-iaq/what-merv-rating",
  },
  epaCo: {
    title: "Carbon Monoxide's Impact on Indoor Air Quality",
    publisher: "U.S. EPA",
    url: "https://www.epa.gov/indoor-air-quality-iaq/carbon-monoxides-impact-indoor-air-quality",
  },
  cpscCo: {
    title: "Carbon Monoxide Fact Sheet",
    publisher: "U.S. Consumer Product Safety Commission",
    url: "https://www.cpsc.gov/safety-education/safety-guides/carbon-monoxide/carbon-monoxide-fact-sheet",
  },
  cdcCo: {
    title: "Carbon Monoxide (CO) Poisoning Basics",
    publisher: "U.S. Centers for Disease Control and Prevention",
    url: "https://www.cdc.gov/carbon-monoxide/about/index.html",
  },
  enbridgeEmergency: {
    title: "Report a Gas Emergency (Utah, Idaho & Wyoming)",
    publisher: "Enbridge Gas",
    url: "https://www.enbridgegas.com/utwyid/report-gas-emergency",
  },
} satisfies Record<string, GuideSource>;

export const guides: Guide[] = [
  {
    slug: "furnace-blowing-cold-air",
    title: "Furnace Blowing Cold Air? What to Check First",
    metaTitle: "Furnace Blowing Cold Air? What to Check First",
    metaDescription:
      "Why a gas furnace blows cold air, the checks a homeowner can safely make (thermostat, filter, power, door, vents), and when to call a technician.",
    summary:
      "The common reasons a gas furnace blows cold air, in the order to check them, and where homeowner checks should stop.",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    safetyCallout: GAS_SMELL_CALLOUT,
    intro: [
      "Cold air from the vents with the heat turned on is one of the most common winter problems. Often the cause is simple, like a thermostat setting or a clogged filter. Sometimes it is the furnace protecting itself: a safety control has shut the burners off and the blower is still running.",
      "Here is the order I check things in, starting with what you can safely look at yourself.",
    ],
    sections: [
      {
        heading: "First: is the air actually cold?",
        paragraphs: [
          "Two normal things can feel like cold air. When a furnace starts, the burners light first and the blower waits until the heat exchanger warms up. Carrier notes that some furnaces delay the blower about 30 to 60 seconds after the burners light. At the end of a cycle the blower keeps running for a while to pull the remaining heat out, and that air cools off as it goes.",
          "If you have a heat pump rather than a furnace, its air is warm but not as hot as furnace air, and it can feel cool for a few minutes during a defrost cycle. That is normal. Air that stays cold for a whole cycle is not.",
        ],
      },
      {
        heading: "Step 1: Check the thermostat",
        steps: [
          "Make sure the mode is set to Heat and the set temperature is a few degrees above the room temperature.",
          "Set the fan to Auto, not On. Carrier calls a fan left on On the most common cause of a furnace blowing cold air: the blower runs all the time, including between heating cycles.",
          "If the screen is blank or dim, replace the batteries. Check that a schedule is not overriding your setting.",
        ],
      },
      {
        heading: "Step 2: Check the air filter",
        paragraphs: [
          "A clogged filter starves the furnace of air. The heat exchanger overheats, a high-limit switch shuts the burners off, and the blower keeps running to cool things down. You get cold air until the furnace cools and tries again.",
          "Slide the filter out and hold it up to a light. If you cannot see light through it, replace it, with the airflow arrow pointing toward the furnace. Carrier recommends replacing 1-inch filters every 1 to 3 months, and ENERGY STAR suggests checking them monthly.",
        ],
      },
      {
        heading: "Step 3: Check power and the furnace door",
        steps: [
          "Find the furnace power switch. It usually looks like a light switch on or near the furnace. Make sure it is on.",
          "Check the furnace breaker. If it has tripped, you can reset it once. If it trips again, leave it off and call a technician.",
          "Make sure the front panel is fully in place. Most furnaces have a door safety switch that keeps them from running with the blower door off or loose.",
        ],
      },
      {
        heading: "Step 4: Read the status light",
        paragraphs: [
          "Most modern furnaces have a small window in the lower panel with a blinking light. Count the blinks and match the pattern to the chart on the inside of the panel door or in your manual. Write it down. It tells a technician where to start, and it can save time on the visit. Do not remove inner panels or covers to get a better look.",
        ],
      },
      {
        heading: "Step 5: Check the pipes outside",
        paragraphs: [
          "High-efficiency furnaces vent through two plastic pipes, often out a side wall. In a Utah winter, drifting snow or ice can block them, and the furnace will shut itself off. If you can reach them safely, gently clear snow away by hand. These furnaces also make water. A clogged condensate drain or trap can shut the furnace off, and that is a job for a technician.",
        ],
      },
      {
        heading: "When it is a job for a technician",
        paragraphs: [
          "If the thermostat, filter, power, door, and vents all check out, the problem is usually in the ignition or safety system: the igniter, the flame sensor, the gas valve, the inducer and pressure switch, or the control board. Carrier treats the flame sensor, ignition system, and control board as professional work, because they are part of the furnace's safety system.",
          "If you have an older furnace with a standing pilot that has gone out, follow the lighting instructions on the furnace label only if you do not smell gas and you are confident in the procedure. Otherwise, call.",
        ],
      },
    ],
    homeownerChecks: [
      "Thermostat mode, set temperature, fan setting, and batteries",
      "The air filter: replace it if it is dirty",
      "The furnace power switch and breaker (reset a breaker once, not repeatedly)",
      "That the furnace front panel is fully seated",
      "The blink code on the status light",
      "Snow or ice around the outside vent pipes",
      "That supply vents and return grilles are open and unblocked",
    ],
    proOnly: [
      "Anything inside the burner or control compartment",
      "Igniters, flame sensors, pilot assemblies, and gas valves",
      "A furnace that keeps locking out or tripping its limit switch",
      "Clogged condensate traps and internal drain lines",
      "Electrical repairs and control boards",
      "Any gas smell or carbon monoxide alarm: leave and call 911",
    ],
    faqs: [
      {
        question: "Why does my furnace blow cool air at the end of a cycle?",
        answer:
          "After the burners shut off, the blower keeps running to move the leftover heat out of the heat exchanger. The air gets cooler as it does. A minute or two of that is normal.",
      },
      {
        question: "Is it safe to keep resetting my furnace?",
        answer:
          "Turning the power off and on once to clear a lockout is fine. If it locks out again, stop. Repeated lockouts mean a safety control keeps detecting a problem, and resetting it over and over does not fix the cause.",
      },
      {
        question: "Can a dirty filter really stop my heat?",
        answer:
          "Yes. A clogged filter can make the furnace overheat, and its high-limit switch shuts the burners off to protect it. The blower keeps running, so you feel cold air. Replacing the filter fixes many of these calls.",
      },
      {
        question: "The blower runs but the thermostat screen is blank. What now?",
        answer:
          "Replace the thermostat batteries if it uses them, then check the furnace power switch and breaker. If the screen is still blank with power on, the problem may be a low-voltage fuse, transformer, or wiring, which is a job for a technician.",
      },
    ],
    sources: [sources.carrierColdAir, sources.energyStarChecklist, sources.enbridgeEmergency],
    relatedServices: ["furnace-repair", "furnace-ac-tune-up", "heat-pump-repair"],
    relatedGuides: ["furnace-short-cycling", "carbon-monoxide-furnace-safety"],
  },
  {
    slug: "ac-running-not-cooling",
    title: "AC Running but Not Cooling? A Homeowner's Checklist",
    metaTitle: "AC Running but Not Cooling? A Homeowner's Checklist",
    metaDescription:
      "Why a central air conditioner runs but does not cool, what a homeowner can safely check (thermostat, filter, breaker, outdoor unit, ice, drain switch), and when to call.",
    summary:
      "What to check when your central AC runs but the house keeps getting warmer, and the problems that need a technician.",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    intro: [
      "When the air conditioner is running but the house keeps getting warmer, the cause is usually one of a short list: a setting, an airflow problem, an outdoor unit that is not running, ice on the coil, or a refrigerant problem.",
      "The first few are safe for you to check. The rest need gauges, electrical testing, or refrigerant certification. Here is how to tell which is which.",
    ],
    sections: [
      {
        heading: "Step 1: Check the thermostat",
        steps: [
          "Set the mode to Cool and the set temperature below the current room temperature.",
          "Set the fan to Auto. On On, the blower keeps running between cooling cycles and moves air that has not been cooled.",
          "Replace the batteries if the display is blank or dim.",
        ],
      },
      {
        heading: "Step 2: Check the air filter",
        paragraphs: [
          "Carrier puts the filter near the top of its list: a clogged filter blocks airflow, cuts cooling, and can make the system shut down. It can also make the indoor coil freeze. Turn the system off, check the filter, and replace it if you cannot see light through it.",
        ],
      },
      {
        heading: "Step 3: Look at the outdoor unit",
        paragraphs: [
          "With the system calling for cooling, go outside. The fan on top should be spinning and you should hear the compressor running.",
        ],
        bullets: [
          "Nothing running outside, but the indoor fan is blowing: check the AC breaker in your panel and the disconnect box next to the outdoor unit. Reset a tripped breaker once. If it trips again, leave it off and call.",
          "Humming or buzzing, but the fan is not turning: turn the system off at the thermostat and call. Do not push the fan blades with a stick or your hand to start them.",
          "Leaves, cottonwood fluff, or grass clippings packed against the sides: Carrier says to remove loose debris without opening the cabinet or bending the coil fins. Heavy buildup inside the coil needs professional cleaning.",
        ],
      },
      {
        heading: "Step 4: Look for ice",
        paragraphs: [
          "Frost on the large copper line at the outdoor unit, or ice on the indoor coil, means the coil is freezing. Trane's advice is to switch the thermostat from Cool to Off, because running a frozen coil can cause major damage, and not to chip at the ice, which can damage the coil. Let it thaw. That can take hours. Put towels down for the melt water, and check the filter.",
          "If it freezes again after the filter is clean and the vents are open, the cause is usually low refrigerant or an airflow problem inside the system. That needs a technician.",
        ],
      },
      {
        heading: "Step 5: Check for water and the drain switch",
        paragraphs: [
          "Your AC pulls water out of the air and drains it away. Many systems have a float switch in the drain pan or drain line that shuts the AC off if the drain backs up, to protect your floor or ceiling. If the system stopped and there is water in the pan or around the furnace, a clogged drain may be the reason.",
          "With the power off, you can mop up the water and look for an obvious blockage where the drain line ends. If the line is clogged inside, or you are not comfortable working near the equipment, call. ENERGY STAR includes the condensate drain in its maintenance checklist for this reason.",
        ],
      },
      {
        heading: "When it is a job for a technician",
        paragraphs: [
          "Low refrigerant always means a leak, and adding refrigerant is not a homeowner job. Under Section 608 of the Clean Air Act, the EPA requires technicians who service equipment that can release refrigerant to be certified. Carrier also advises that a qualified technician find and address a leak before restoring the charge.",
          "Capacitors, contactors, fan motors, and compressors are high-voltage parts. A capacitor can hold a dangerous charge even after the power is off. If the outdoor unit hums without starting, trips its breaker, or the coil keeps freezing, it is time to call.",
        ],
      },
    ],
    homeownerChecks: [
      "Thermostat mode, set temperature, fan setting, and batteries",
      "The air filter",
      "The AC breaker and outdoor disconnect (reset a breaker once)",
      "Loose debris around the outside of the outdoor unit",
      "Ice on the lines or coil: turn cooling off and let it thaw",
      "Water in the drain pan or around the furnace, with the power off",
      "That supply vents and return grilles are open",
    ],
    proOnly: [
      "Anything involving refrigerant: leaks, charging, recovery",
      "Capacitors, contactors, motors, and the compressor",
      "Opening the outdoor cabinet or cleaning inside the coil",
      "A breaker that trips more than once",
      "A coil that keeps freezing",
      "Clogged internal drain lines and float switch wiring",
    ],
    faqs: [
      {
        question: "Is it normal for my AC to run all afternoon on a hot day?",
        answer:
          "On the hottest days, a correctly sized system can run for long stretches. That alone is not a problem. It is a problem if the house keeps getting warmer, or if it cannot keep up on an ordinary summer day.",
      },
      {
        question: "Can I rinse off my outdoor unit?",
        answer:
          "Clearing loose debris from the outside of the unit is fine. If you rinse it, turn the power off first and use a gentle garden hose, never a pressure washer, which bends the fins. Leave cleaning inside the cabinet to a technician.",
      },
      {
        question: "Does my AC just need a refrigerant top-off?",
        answer:
          "Refrigerant is not used up like fuel. If the charge is low, there is a leak somewhere. Adding refrigerant without finding the leak only delays the next breakdown.",
      },
      {
        question: "Why is there ice on the pipe outside?",
        answer:
          "Frost on the larger copper line usually means the indoor coil is too cold, from poor airflow or low refrigerant. Turn cooling off, let it thaw, check the filter, and call if it comes back.",
      },
    ],
    sources: [
      sources.carrierAcNotCold,
      sources.traneFrozenCoil,
      sources.epaSection608,
      sources.energyStarChecklist,
    ],
    relatedServices: ["ac-repair", "ac-replacement", "heat-pump-repair"],
    relatedGuides: ["hvac-tune-up-checklist", "furnace-blowing-cold-air"],
  },
  {
    slug: "furnace-short-cycling",
    title: "Furnace Short Cycling: Why It Turns On and Off",
    metaTitle: "Furnace Short Cycling: Causes and What to Check",
    metaDescription:
      "What furnace short cycling is, the two patterns that point to different causes, what a homeowner can check, and why repeated shutdowns should be looked at by a pro.",
    summary:
      "Why a furnace keeps turning on and off before the house is warm, the two patterns to watch for, and what each one usually means.",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    safetyCallout: GAS_SMELL_CALLOUT,
    intro: [
      "Short cycling means the furnace keeps turning on and shutting off before the house reaches the temperature you set. It wastes energy, wears out parts that only have so many starts in them, and leaves cold spots. It can also be a sign that a safety control is shutting the furnace down for a reason.",
      "Trane describes a normal heating cycle as running at least several minutes, and notes that more frequent cycling can be normal on very cold nights. What matters is how the furnace shuts off, not just how often.",
    ],
    sections: [
      {
        heading: "Pattern 1: The burners light, then go out within seconds",
        paragraphs: [
          "A furnace must prove it has a flame within a few seconds of opening the gas valve, or it shuts the gas off. That is a safety feature. If the burners light and drop out almost at once, the furnace is not seeing the flame.",
          "The most common cause is a dirty or failing flame sensor, which Carrier describes as causing exactly this. Other causes include gas supply or pressure problems and grounding or wiring faults. After a few failed tries, most furnaces lock out for a period and flash a code.",
        ],
      },
      {
        heading: "Pattern 2: It runs a few minutes, then stops early",
        paragraphs: [
          "If the furnace heats for a few minutes and then shuts off well before the house is warm, it is usually overheating or being told to stop. Trane lists these causes:",
        ],
        bullets: [
          "Restricted airflow: a dirty filter, closed vents, or blocked returns let the heat exchanger get too hot, and the high-limit switch shuts the burners off.",
          "A faulty limit switch that thinks the furnace is overheating when it is not.",
          "Thermostat problems, including a thermostat mounted near a supply vent, in direct sun, or wired incorrectly.",
          "A cracked heat exchanger, which can cause overheating and shutdowns, and is a safety concern.",
          "An oversized furnace, which Trane calls the most common cause. It heats the air near the thermostat so fast that it shuts off before the rest of the house catches up. ENERGY STAR also warns that oversized equipment may cycle too frequently.",
        ],
      },
      {
        heading: "What you can check safely",
        steps: [
          "Replace the air filter if it is dirty. Trane recommends every 1 to 3 months, depending on the filter.",
          "Open all supply vents and clear furniture, rugs, and drapes away from return grilles.",
          "Look at where the thermostat is. If it sits near a supply vent, a lamp, or a sunny window, note that for the technician.",
          "On a high-efficiency furnace, check that the outside intake and exhaust pipes are not blocked by snow or ice. Trane lists a blocked flue or vent pipe as something to check.",
          "Note the blink code on the furnace status light before and after a shutdown.",
        ],
      },
      {
        heading: "Why repeated limit trips matter",
        paragraphs: [
          "A high-limit switch exists to keep the heat exchanger from overheating. One trip after you forgot the filter is not a crisis. A furnace that trips its limit day after day is running hot over and over, which stresses the heat exchanger. If the cause is not a filter or closed vents, have it checked rather than living with it.",
          "If anyone in the house gets headaches, dizziness, or nausea that improve when they leave home, or your carbon monoxide alarm sounds, get everyone outside and call 911. See our carbon monoxide guide for details.",
        ],
      },
      {
        heading: "What a technician will look at",
        paragraphs: [
          "A technician will watch full heating cycles, measure the temperature rise across the furnace and compare it to the nameplate range, test the flame sensor signal, check gas pressure, inspect the venting and the heat exchanger where it is visible, and look at whether the furnace is sized for the house. Trane recommends an annual furnace tune-up as a way to catch these problems early.",
        ],
      },
    ],
    homeownerChecks: [
      "The air filter",
      "Supply vents and return grilles: open and unblocked",
      "Thermostat location, batteries, and settings",
      "Snow or ice around the outside vent pipes",
      "The blink code on the status light",
    ],
    proOnly: [
      "Flame sensors, igniters, and gas valves",
      "Limit, rollout, and pressure switches",
      "Gas pressure and combustion checks",
      "Heat exchanger inspection",
      "Deciding whether the furnace is oversized",
      "Thermostat wiring inside the furnace",
    ],
    faqs: [
      {
        question: "Is a short-cycling furnace dangerous?",
        answer:
          "Often it is just wasteful and hard on parts. But short cycling can come from overheating, a venting problem, or a cracked heat exchanger, which are safety issues. Have it checked, and make sure your carbon monoxide alarms work.",
      },
      {
        question: "Can I clean the flame sensor myself?",
        answer:
          "Carrier treats flame sensor inspection, cleaning, and replacement as professional work, because the sensor is part of the furnace's ignition and safety system and sits in the burner area. We recommend leaving it to a technician.",
      },
      {
        question: "Could my furnace be too big for my house?",
        answer:
          "Yes. Trane calls an oversized furnace the most common cause of short cycling. A furnace sized by a rule of thumb, or matched to an old oversized unit, can heat in short bursts. Sizing should be based on your home's actual characteristics.",
      },
      {
        question: "My furnace cycles a lot on very cold nights. Is that normal?",
        answer:
          "It can be. On the coldest nights the furnace runs more often to keep up. If each run is reasonably long and the house stays at the set temperature, that is normal. Very short runs that never warm the house are not.",
      },
    ],
    sources: [
      sources.traneShortCycling,
      sources.carrierColdAir,
      sources.energyStarInstall,
    ],
    relatedServices: ["furnace-repair", "furnace-replacement", "furnace-ac-tune-up"],
    relatedGuides: [
      "furnace-blowing-cold-air",
      "carbon-monoxide-furnace-safety",
      "repair-or-replace-furnace",
    ],
  },
  {
    slug: "repair-or-replace-furnace",
    title: "Should You Repair or Replace Your Furnace?",
    metaTitle: "Repair or Replace Your Furnace? How to Decide",
    metaDescription:
      "How to decide between repairing and replacing a gas furnace: age, safety, repair history, efficiency, comfort, and the questions to ask any contractor.",
    summary:
      "The factors that should drive a repair-or-replace decision on a gas furnace, and the questions to ask before you spend money either way.",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    intro: [
      "When a furnace breaks, the question is not only what it will cost to fix. It is whether fixing it is a good use of your money, compared with putting that money toward a new furnace.",
      "There is no single formula. Here are the factors I weigh, and the ones I think you should weigh too.",
    ],
    sections: [
      {
        heading: "1. Safety comes first",
        paragraphs: [
          "A cracked heat exchanger, or a furnace that cannot be made to vent safely, changes the conversation. The heat exchanger keeps combustion gases separate from the air you breathe. When it fails, replacing the heat exchanger or the whole furnace is usually the only safe fix, and on most older furnaces replacement is the practical choice.",
          "Because this is the most serious finding a technician can make, it is also the one to be sure about. If anyone tells you your heat exchanger is cracked, ask to see the crack, a photo, or the test result. A good technician will show you.",
        ],
      },
      {
        heading: "2. Age",
        paragraphs: [
          "ENERGY STAR suggests looking at replacement once a furnace is more than 15 years old. Age alone does not condemn a furnace; a well-maintained one can keep running safely. But an older furnace is more likely to need the next repair soon, and parts for older models can be harder to find.",
        ],
      },
      {
        heading: "3. The kind of repair",
        paragraphs: [
          "Some repairs are routine at any age: an igniter, a flame sensor, a capacitor, a pressure switch, a drain. On a furnace in otherwise good condition, those usually make sense to fix.",
          "Major parts on an older furnace, like an inducer motor, a blower motor, a control board, or a gas valve, are where the comparison gets real. Ask for the repair price and a replacement price, and compare them side by side.",
        ],
      },
      {
        heading: "4. Repair history and bills",
        paragraphs: [
          "ENERGY STAR lists frequent repairs combined with rising energy bills as a sign it may be time to replace. One repair is a repair. Three in two winters is a pattern.",
        ],
      },
      {
        heading: "5. Efficiency",
        paragraphs: [
          "Furnace efficiency is rated by AFUE: the share of the fuel's energy that becomes heat in your home over a year. ENERGY STAR says its certified gas furnaces for northern climates are up to 18 percent more efficient than baseline models. Long northern Utah winters mean heating efficiency matters here.",
          "A high-efficiency condensing furnace vents through plastic pipe and needs a condensate drain. If your current furnace vents into a chimney, possibly shared with a water heater, switching changes the venting, and the water heater's venting must be re-checked too. That affects the price and is worth asking about.",
        ],
      },
      {
        heading: "6. Comfort problems",
        paragraphs: [
          "ENERGY STAR also lists rooms that are too hot or too cold, humidity problems, excessive dust, and a noisy system as signs to look at your equipment. Be careful here: ductwork causes many of these problems, and a new furnace on bad ducts will not fix them. Ask whoever is quoting to look at the ducts as well.",
        ],
      },
      {
        heading: "If you do replace it",
        paragraphs: [
          "Installation quality matters as much as the furnace you choose. ENERGY STAR advises making sure the contractor sizes equipment from your home's actual characteristics instead of a rule of thumb, because oversized equipment can cycle too often, with less comfort and a shorter life. It also advises checking that airflow meets the manufacturer's specifications. In Davis County, a new gas furnace must also be set up for altitude according to the manufacturer's instructions.",
        ],
      },
    ],
    homeownerChecks: [
      "Find the furnace's age on the label inside the door, or ask us to read it",
      "Gather your past repair invoices and recent gas bills",
      "Note which rooms are uncomfortable, and when",
      "Ask for repair and replacement prices in writing, side by side",
    ],
    proOnly: [
      "Diagnosing the failed part and testing the rest of the furnace",
      "Inspecting the heat exchanger and venting",
      "Sizing a replacement for your home",
      "Gas, venting, and electrical work on any installation",
    ],
    faqs: [
      {
        question: "How long should a furnace last?",
        answer:
          "There is no fixed number. Maintenance, installation quality, and how hard the furnace works all matter. ENERGY STAR suggests evaluating your options once a furnace passes 15 years, which is a reasonable point to start comparing.",
      },
      {
        question: "Is a high-efficiency furnace worth it?",
        answer:
          "In a cold climate, often yes, but it depends on your home, how long you plan to stay, and what the venting change involves. ENERGY STAR estimates the savings for certified models. Ask for both options priced so you can compare.",
      },
      {
        question: "Should I replace my AC at the same time?",
        answer:
          "Not automatically. The AC's indoor coil usually sits on the furnace, so it is worth considering the AC's age and condition. If the AC is newer and healthy, it can often stay.",
      },
      {
        question: "Will you tell me if a repair makes more sense?",
        answer:
          "Yes. If your furnace can be repaired sensibly, we will say so and give you the repair price. Replacement is your decision, never a condition of the repair.",
      },
    ],
    sources: [
      sources.energyStarReplace,
      sources.energyStarFurnaces,
      sources.energyStarInstall,
    ],
    relatedServices: ["furnace-replacement", "furnace-repair", "ac-replacement"],
    relatedGuides: ["furnace-short-cycling", "hvac-tune-up-checklist"],
  },
  {
    slug: "hvac-tune-up-checklist",
    title: "What a Furnace and AC Tune-Up Should Include",
    metaTitle: "Furnace & AC Tune-Up Checklist: What Should Be Included",
    metaDescription:
      "A checklist of what a real furnace and air conditioner tune-up should include, based on ENERGY STAR guidance, plus the homeowner's part and red flags to watch for.",
    summary:
      "A practical checklist of what a furnace and AC tune-up should cover, what you can do between visits, and red flags to watch for.",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    intro: [
      "A tune-up should be more than a quick look and a sticker on the furnace. ENERGY STAR publishes a maintenance checklist, and the EPA and the Consumer Product Safety Commission both recommend having your heating system professionally inspected every year.",
      "Use this list to know what to expect, and to ask what was done if the visit seemed rushed.",
    ],
    sections: [
      {
        heading: "For both furnace and AC",
        bullets: [
          "Check thermostat settings and confirm the system starts, runs, and shuts off correctly through a full cycle.",
          "Tighten electrical connections and measure voltage and current on motors.",
          "Lubricate moving parts where the equipment calls for it. Many modern motors are sealed and need none.",
          "Inspect and clear the condensate drain.",
          "Check the controls and safety devices for proper, safe operation.",
          "Check the air filter and replace it if needed.",
        ],
      },
      {
        heading: "Furnace (before the heating season)",
        bullets: [
          "Check gas connections and gas pressure.",
          "Check burner operation and the flame.",
          "Inspect the heat exchanger where it is visible.",
          "Inspect the flue or vent pipes for damage, disconnection, or blockage.",
          "Check the igniter and flame sensor.",
          "Confirm the inducer, pressure switch, high-limit and rollout switches work.",
          "Clean and inspect the blower and check airflow.",
          "On high-efficiency furnaces, clean and check the condensate trap and drain.",
        ],
      },
      {
        heading: "Air conditioner (before the cooling season)",
        bullets: [
          "Clean the evaporator and condenser coils as needed.",
          "Check refrigerant operating levels by measurement, and look for signs of a leak if they are off.",
          "Inspect the capacitor, contactor, and wiring in the outdoor unit.",
          "Check the outdoor fan motor and blade.",
          "Clean and adjust blower components for proper airflow.",
          "Check the condensate drain, pan, and float switch.",
        ],
      },
      {
        heading: "Your part between visits",
        bullets: [
          "Check the filter monthly, as ENERGY STAR recommends, and replace it when it is dirty.",
          "If you want a better filter, the EPA suggests choosing the highest rating your system fan and filter slot can handle, and asking a technician what will work for your system.",
          "Keep supply vents and return grilles open and clear.",
          "Keep plants, fences, and stored items back from the outdoor unit, and clear leaves and debris from around it.",
          "In winter, keep snow and ice away from high-efficiency furnace vent pipes.",
          "Test your carbon monoxide and smoke alarms, as the manufacturer recommends.",
        ],
      },
      {
        heading: "Red flags",
        paragraphs: [
          "A tune-up is a good time to find worn parts, and also an easy time to oversell. Be cautious if:",
        ],
        bullets: [
          "You are told you need refrigerant, but no one mentions finding the leak.",
          "A safety switch is bypassed or jumped out to get the system running.",
          "You hear the word replacement before anyone has shown you what failed.",
          "You are pressured to approve work on the spot, or offered a price that is only good today.",
        ],
      },
      {
        heading: "When to schedule",
        paragraphs: [
          "ENERGY STAR suggests a cooling check-up in spring and a heating check-up in fall. In Davis County, that means getting the furnace looked at before the first hard freeze and the AC before the heat arrives, when HVAC companies are least busy and a worn part is an easy fix instead of an emergency.",
        ],
      },
    ],
    homeownerChecks: [
      "Check and replace the air filter",
      "Keep vents and returns clear",
      "Clear debris and plants from around the outdoor unit",
      "Keep outside furnace vent pipes clear of snow",
      "Test carbon monoxide and smoke alarms",
    ],
    proOnly: [
      "Gas pressure, burner, and combustion checks",
      "Heat exchanger and venting inspection",
      "Electrical measurements and tightening connections",
      "Refrigerant readings and leak checks",
      "Cleaning inside the outdoor cabinet and the indoor coil",
    ],
    faqs: [
      {
        question: "How long does a tune-up take?",
        answer:
          "It depends on the equipment and its condition. A thorough furnace or AC tune-up is not a ten-minute visit; if it is over that quickly, ask what was checked.",
      },
      {
        question: "Do I need a tune-up if my system is working fine?",
        answer:
          "That is the best time. A tune-up finds worn parts before they fail, and the safety checks on a gas furnace matter even when it seems to run fine.",
      },
      {
        question: "Should I get a written record?",
        answer:
          "Yes. A list of what was checked and the readings taken gives the next technician a baseline, and it helps if you ever need to show maintenance for a warranty.",
      },
      {
        question: "What filter should I buy?",
        answer:
          "The one that fits your filter slot, in a rating your system can handle. The EPA suggests consulting a technician to find the highest-efficiency filter that works for your system. A very restrictive filter in a system not designed for it can reduce airflow.",
      },
    ],
    sources: [
      sources.energyStarChecklist,
      sources.epaCo,
      sources.cpscCo,
      sources.epaMerv,
    ],
    relatedServices: ["furnace-ac-tune-up", "furnace-repair", "ac-repair"],
    relatedGuides: ["carbon-monoxide-furnace-safety", "ac-running-not-cooling"],
  },
  {
    slug: "carbon-monoxide-furnace-safety",
    title: "Carbon Monoxide Safety with a Gas Furnace",
    metaTitle: "Carbon Monoxide & Gas Furnace Safety: When to Call 911",
    metaDescription:
      "Carbon monoxide safety for homes with a gas furnace: symptoms, what to do when a CO alarm sounds, when to call 911 or the gas company, and how to prevent problems.",
    summary:
      "What carbon monoxide is, what to do when a CO alarm sounds, when to call 911 or the gas company, and how to lower the risk at home.",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    safetyCallout:
      "If your carbon monoxide alarm sounds, or anyone has symptoms such as headache, dizziness, nausea, or confusion: get everyone outside to fresh air now and call 911. Do not look for the source first. Do not go back inside until emergency responders tell you it is safe.",
    intro: [
      "Carbon monoxide (CO) is a poisonous gas you cannot see or smell. It is produced when fuel burns, including the natural gas in your furnace and water heater. A furnace that is working and venting properly sends those combustion gases outside. When something goes wrong with combustion or venting, CO can end up inside the house.",
      "This guide covers what to do in an emergency, how to tell a gas leak from a CO problem, and the simple steps that lower the risk.",
    ],
    sections: [
      {
        heading: "When to call 911",
        paragraphs: [
          "The Consumer Product Safety Commission's instructions for a CO alarm are direct: do not try to find the source of the CO, immediately move outside to fresh air, and call 911 or the fire department. Then do a head count to make sure everyone is out, and do not go back in until emergency responders give you permission.",
          "Call 911 the same way if anyone has symptoms that could be CO poisoning, even without an alarm. The CDC lists the most common symptoms as headache, dizziness, weakness, upset stomach, vomiting, chest pain, and confusion. The CPSC notes that early symptoms are similar to the flu, without the fever. Clues that point to CO: several people in the home feel sick at once, or symptoms improve when you leave the house.",
          "The CDC notes that infants, older adults, and people with chronic heart disease, anemia, or breathing problems are more likely to get sick from CO.",
        ],
      },
      {
        heading: "When to call the gas company",
        paragraphs: [
          "Natural gas has an odorant added so you can smell a leak. It smells like rotten eggs or sulfur. CO has no smell at all. So a gas smell is a gas leak, not a CO warning, and a CO alarm can sound with no smell at all. Both are emergencies, and the first step is the same: get out.",
          "Enbridge Gas, the natural gas utility for most of northern Utah, says that if you smell gas you should leave the area immediately and warn others, then call 911 and Enbridge at 1-800-767-1689 from a safe place. Do not use electric switches, phones, garage door openers, or anything that could spark, and do not try to turn gas valves on or off yourself.",
        ],
      },
      {
        heading: "When to call an HVAC technician",
        bullets: [
          "After responders have cleared the house and pointed to the furnace or another gas appliance. The CPSC says not to run that appliance until trained personnel have serviced it.",
          "If you see soot, scorch marks, or rust around the furnace or its vent pipe, or a vent pipe that is loose, sagging, or disconnected.",
          "If the furnace keeps shutting itself off or locking out.",
          "For the annual inspection that the CPSC, the CDC, and the EPA all recommend for heating systems.",
        ],
      },
      {
        heading: "How a furnace can cause a CO problem",
        bullets: [
          "A blocked, disconnected, or damaged vent pipe, including outside pipes buried by snow on high-efficiency furnaces.",
          "Back-drafting, where exhaust spills back into the house instead of going up the flue. The EPA lists back-drafting from furnaces and water heaters as a source of indoor CO.",
          "A cracked or failed heat exchanger.",
          "Poor combustion from burners that are dirty or out of adjustment. The EPA advises keeping gas appliances properly adjusted.",
          "Running the furnace with its front panel off. Keep the panels in place; they are part of how the furnace handles air and exhaust safely.",
        ],
      },
      {
        heading: "Carbon monoxide alarms",
        bullets: [
          "Install battery-operated CO alarms, or plug-in alarms with battery backup, on every level of the home and outside sleeping areas, as the CPSC recommends.",
          "Choose alarms that meet the current UL 2034 standard. Interconnected alarms are best: when one sounds, they all sound.",
          "The CPSC does not recommend putting CO alarms in kitchens or directly above fuel-burning appliances. Keep them away from heating vents and anywhere furniture or drapes could cover them.",
          "Test them as the manufacturer recommends. The CDC suggests checking batteries when the clocks change each spring and fall.",
          "Alarms wear out. Replace them by the date the manufacturer gives. Learn the difference between the alarm pattern and the low-battery or end-of-life chirp; if you are not sure which one you are hearing, treat it as an alarm.",
        ],
      },
      {
        heading: "Other everyday precautions",
        bullets: [
          "Have the furnace, water heater, and other fuel-burning appliances serviced by a qualified technician every year, as the CDC recommends.",
          "Keep high-efficiency furnace intake and exhaust pipes outside clear of snow and ice.",
          "Never run a generator, grill, or camp stove inside the home or garage, even with the door open.",
          "Do not use a gas oven or stovetop to heat the house.",
        ],
      },
    ],
    homeownerChecks: [
      "Install and test CO alarms on every level and outside sleeping areas",
      "Keep outside vent pipes clear of snow and ice",
      "Keep the furnace panels in place",
      "Look for soot, scorching, or a loose or disconnected vent pipe, and call if you see any",
      "Book an annual inspection of your heating system",
    ],
    proOnly: [
      "Diagnosing why a CO alarm sounded, after responders clear the house",
      "Heat exchanger, burner, and combustion testing",
      "Vent pipe and chimney repairs",
      "Any gas line, gas valve, or appliance connection work",
      "Gas leaks: leave the house and call 911 and Enbridge Gas",
    ],
    faqs: [
      {
        question: "Can I smell carbon monoxide?",
        answer:
          "No. CO has no color, taste, or smell. The rotten-egg smell people associate with gas is an odorant added to natural gas, and it warns of a gas leak, not CO. That is why CO alarms matter.",
      },
      {
        question: "My CO alarm went off, but everyone feels fine. Do I still call 911?",
        answer:
          "Yes. The CPSC says to move outside immediately and call 911 or the fire department whenever a CO alarm sounds. Responders can measure CO levels and tell you when it is safe to go back in.",
      },
      {
        question: "Where should CO alarms go?",
        answer:
          "On every level of the home and outside sleeping areas, per the CPSC. Avoid kitchens, spots directly above fuel-burning appliances, places near heating vents, and anywhere furniture or drapes could block them.",
      },
      {
        question: "Should I use my furnace after a CO alarm?",
        answer:
          "Not until it has been checked. If responders point to the furnace, the CPSC advises not running that appliance until it has been serviced by trained personnel.",
      },
    ],
    sources: [sources.cpscCo, sources.cdcCo, sources.epaCo, sources.enbridgeEmergency],
    relatedServices: ["furnace-repair", "furnace-ac-tune-up", "furnace-replacement"],
    relatedGuides: ["hvac-tune-up-checklist", "furnace-short-cycling"],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

export function guidePath(slug: string) {
  return `/guides/${slug}`;
}
