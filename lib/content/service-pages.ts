import { LICENSING_STATEMENT } from "@/lib/constants";
import type { FAQItem } from "@/lib/seo";

export type ServicePageItem = { title: string; description: string };

export type ServicePage = {
  slug: string;
  /** Short name for cards, nav and breadcrumbs. */
  name: string;
  /** Lower-case phrase for running text, e.g. "furnace repair". */
  phrase: string;
  /** schema.org serviceType. */
  serviceType: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroDescription: string;
  /** One-line summary for hub and nav cards. */
  summary: string;
  coversIntro: string;
  covers: ServicePageItem[];
  signsIntro: string;
  signs: ServicePageItem[];
  /** Safety note shown above the signs, when the service involves gas or CO. */
  safetyNote?: string;
  visit: ServicePageItem[];
  faqs: FAQItem[];
  relatedGuides: string[];
  relatedServices: string[];
};

const firstContact: ServicePageItem = {
  title: "Tell us what is happening",
  description:
    "Call or send a request. We ask what the system is doing, when it started, and the age of the equipment if you know it, so we arrive ready for the right problem.",
};

const estimateFirst: ServicePageItem = {
  title: "A written estimate before any work",
  description:
    "We explain what we found in plain language, show you the reading or the part when we can, and give you the price before we start. You decide what makes sense. No pressure to approve on the spot.",
};

const availabilityFaq: FAQItem = {
  question: "Are you taking jobs right now?",
  answer: `${LICENSING_STATEMENT} You are welcome to call or send a request now. We will tell you honestly where things stand and when we can help.`,
};

export const servicePages: ServicePage[] = [
  {
    slug: "furnace-repair",
    name: "Furnace Repair",
    phrase: "furnace repair",
    serviceType: "Furnace repair",
    metaTitle: "Furnace Repair in Layton, Roy & Davis County",
    metaDescription:
      "Gas furnace repair for homes in Layton, Roy, Clearfield, Kaysville, Syracuse and Davis County, Utah. Diagnosis first, a written price before work, tested before we leave.",
    h1: "Furnace Repair",
    heroDescription:
      "No heat, cold air from the vents, or a furnace that starts and stops? We find the actual cause, tell you what it will cost before we touch it, and test the furnace before we leave.",
    summary:
      "No heat, cold air, short cycling, odd noises or error codes on a gas furnace.",
    coversIntro:
      "A gas furnace is a chain of safety checks: the thermostat calls, the inducer clears the vent, a pressure switch proves the draft, the igniter lights the burners, the flame sensor proves the flame, and only then does the blower move warm air. A repair means finding which link failed and why.",
    covers: [
      {
        title: "Ignition and flame problems",
        description:
          "Hot surface igniters, pilot assemblies on older furnaces, flame sensors, and gas valves that keep the burners from lighting or staying lit.",
      },
      {
        title: "Draft and venting",
        description:
          "Inducer motors, pressure switches, and vent or intake pipes that are blocked, disconnected, or holding water.",
      },
      {
        title: "Blower and airflow",
        description:
          "Blower motors, capacitors, and airflow restrictions that make the furnace overheat and shut itself off.",
      },
      {
        title: "Safety controls",
        description:
          "High-limit and rollout switches. When one trips, it is telling us something. We find the cause instead of bypassing the switch.",
      },
      {
        title: "Controls and wiring",
        description:
          "Control boards, error codes, door switches, and thermostat wiring that stop the furnace from getting or following the call for heat.",
      },
      {
        title: "Condensate drains",
        description:
          "High-efficiency furnaces make water. A clogged trap or drain line can shut the furnace down or leak onto the floor.",
      },
    ],
    signsIntro:
      "Most furnace failures give some warning first. Call if you notice any of these:",
    signs: [
      {
        title: "No heat, or cold air from the vents",
        description:
          "The blower runs but the air never warms up, or nothing happens at all when the thermostat calls for heat.",
      },
      {
        title: "Starts, then shuts off",
        description:
          "Burners light and go out within seconds, or the furnace runs a few minutes and stops long before the house is warm.",
      },
      {
        title: "New or louder noises",
        description:
          "A bang or boom when the burners light, squealing or grinding from the blower, or rattling from the cabinet or vent pipe.",
      },
      {
        title: "Smells that do not fade",
        description:
          "A dusty smell on the first cold day is normal and clears quickly. A burning, electrical, or exhaust smell that lingers is not.",
      },
      {
        title: "A blinking light or error code",
        description:
          "Most modern furnaces flash a code on the control board. Note the pattern before you call; it helps narrow down the problem.",
      },
      {
        title: "Water around the furnace",
        description:
          "On a high-efficiency furnace, water on the floor usually points to the condensate trap, drain line, or a condensate pump.",
      },
    ],
    safetyNote:
      "If you smell gas, leave the house now and call 911 and your gas company from outside. If a carbon monoxide alarm sounds, get everyone outside to fresh air and call 911. Do not go back in until responders say it is safe.",
    visit: [
      firstContact,
      {
        title: "We diagnose before we quote",
        description:
          "We check the thermostat and filter, read the furnace's error history, and watch a full start-up sequence. Then we test the part that failed, along with the gas supply, venting, and safety controls around it.",
      },
      estimateFirst,
      {
        title: "Tested before we leave",
        description:
          "After the repair we run the furnace through complete heating cycles, confirm the safety controls work, and check the venting. We show you what we did and anything we noticed that you should keep an eye on.",
      },
    ],
    faqs: [
      {
        question: "Can I reset my furnace myself?",
        answer:
          "Turning the furnace power switch off for a minute and back on is a normal way to clear a lockout, and many manufacturers describe it in the owner's manual. If the furnace locks out again, stop resetting it. Repeated lockouts mean a safety control is doing its job, and the cause needs to be found.",
      },
      {
        question: "Why is my furnace blowing cold air?",
        answer:
          "The most common reasons are a thermostat fan set to On instead of Auto, a dirty filter that makes the furnace overheat and shut off its burners while the blower keeps running, or an ignition problem. Our guide walks through what you can safely check first.",
      },
      {
        question: "How much does a furnace repair cost?",
        answer:
          "It depends on what failed, so we do not publish prices. We diagnose first and give you the price in writing before any work starts.",
      },
      availabilityFaq,
    ],
    relatedGuides: [
      "furnace-blowing-cold-air",
      "furnace-short-cycling",
      "carbon-monoxide-furnace-safety",
      "repair-or-replace-furnace",
    ],
    relatedServices: ["furnace-ac-tune-up", "furnace-replacement", "heat-pump-repair"],
  },
  {
    slug: "ac-repair",
    name: "AC Repair",
    phrase: "AC repair",
    serviceType: "Air conditioner repair",
    metaTitle: "AC Repair in Layton, Roy & Davis County",
    metaDescription:
      "Central air conditioner repair in Layton, Roy, Clearfield, Kaysville, Syracuse and Davis County, Utah. We find the cause, price it before work, and test before we leave.",
    h1: "Air Conditioner Repair",
    heroDescription:
      "AC running but the house keeps getting warmer? Outdoor unit humming but not starting? We track down the cause, give you the price before any work, and confirm it is cooling before we leave.",
    summary:
      "Warm air, an outdoor unit that will not start, ice on the lines, or water leaks.",
    coversIntro:
      "A central air conditioner moves heat out of your house through a sealed refrigerant loop. The indoor coil picks heat up, the outdoor unit releases it, and the compressor, fans, and controls keep it all moving. We work on every part of that loop.",
    covers: [
      {
        title: "Outdoor unit electrical parts",
        description:
          "Capacitors, contactors, and fan motors: the parts behind most outdoor units that hum, click, or sit still while the indoor fan runs.",
      },
      {
        title: "Compressor diagnosis",
        description:
          "We test the compressor and its starting components before anyone talks about replacing it.",
      },
      {
        title: "Refrigerant leaks",
        description:
          "Low refrigerant means a leak. We look for the leak and talk through repairing it, rather than just adding refrigerant and hoping.",
      },
      {
        title: "Frozen coils and airflow",
        description:
          "Ice on the indoor coil or refrigerant lines usually comes from poor airflow or low charge. We find which one.",
      },
      {
        title: "Condensate drains and float switches",
        description:
          "A clogged drain can leak water, or trip a safety float switch that shuts the AC off to protect your ceiling or floor.",
      },
      {
        title: "Thermostats and controls",
        description:
          "Thermostat settings, low-voltage wiring, and control problems that stop the system from cooling when it should.",
      },
    ],
    signsIntro: "Call if your air conditioner shows any of these:",
    signs: [
      {
        title: "Runs but does not cool",
        description:
          "Air comes out of the vents but it is not cold, and the house temperature keeps climbing.",
      },
      {
        title: "Outdoor unit not running",
        description:
          "The indoor fan blows but the outdoor fan and compressor stay off, or the outdoor unit hums without starting.",
      },
      {
        title: "Ice on the lines or coil",
        description:
          "Frost on the copper line at the outdoor unit or ice on the indoor coil. Turn cooling off and let it thaw; do not chip at the ice.",
      },
      {
        title: "Water near the indoor unit",
        description:
          "Water around the furnace or air handler, or an AC that stopped after the drain pan filled up.",
      },
      {
        title: "A breaker that trips",
        description:
          "Resetting a tripped breaker once is reasonable. If it trips again, leave it off and call. Something is drawing too much current.",
      },
      {
        title: "Short runs or constant running",
        description:
          "The AC turns on and off every few minutes, or runs all afternoon without reaching the setting on a normal day.",
      },
    ],
    visit: [
      firstContact,
      {
        title: "We diagnose before we quote",
        description:
          "We check the thermostat, the filter, and indoor airflow, then test the outdoor unit's electrical parts and measure how the system is operating, so we know whether the problem is airflow, an electrical part, or the refrigerant circuit.",
      },
      estimateFirst,
      {
        title: "Tested before we leave",
        description:
          "After the repair we run the system long enough to confirm it is really cooling, check the readings again, and make sure the condensate drain is clear.",
      },
    ],
    faqs: [
      {
        question: "Can I add refrigerant to my AC myself?",
        answer:
          "No. Refrigerant work on a central system takes gauges, recovery equipment, and certification. Under Section 608 of the Clean Air Act, the EPA requires technicians who service equipment that can release refrigerant to be certified. Low refrigerant also means there is a leak, and adding more does not fix the leak.",
      },
      {
        question: "My AC froze up. What should I do?",
        answer:
          "Set the thermostat to Off, or set the system to Off and the fan to On, to help the ice melt, and check the air filter. Do not chip at the ice; it can damage the coil. If it freezes again after the filter is clean, call us.",
      },
      {
        question: "How much does AC repair cost?",
        answer:
          "It depends on what failed. We do not publish prices; we diagnose first and give you the price in writing before any work starts.",
      },
      availabilityFaq,
    ],
    relatedGuides: ["ac-running-not-cooling", "hvac-tune-up-checklist"],
    relatedServices: ["ac-replacement", "furnace-ac-tune-up", "heat-pump-repair"],
  },
  {
    slug: "heat-pump-repair",
    name: "Heat Pump Repair & Service",
    phrase: "heat pump repair and service",
    serviceType: "Heat pump repair and maintenance",
    metaTitle: "Heat Pump Repair & Service in Davis County, UT",
    metaDescription:
      "Heat pump repair and service in Layton, Roy, Clearfield, Kaysville, Syracuse and Davis County, Utah: heating, cooling, defrost and backup heat problems, priced before work.",
    h1: "Heat Pump Repair and Service",
    heroDescription:
      "A heat pump heats and cools with the same equipment, so a problem can show up in either season. We repair and service heat pumps, including the defrost controls and backup heat that matter most in a northern Utah winter.",
    summary:
      "Heat pumps that will not heat or cool, stay iced up, or lean on backup heat.",
    coversIntro:
      "A heat pump is an air conditioner that can run in reverse. In winter it pulls heat from outdoor air and brings it inside. As the weather gets colder, it relies more on its defrost cycle and on backup heat, either electric heat strips or a gas furnace in a dual-fuel system.",
    covers: [
      {
        title: "Heating and cooling mode problems",
        description:
          "Reversing valves and controls that keep the system stuck in one mode, or blowing the wrong temperature air.",
      },
      {
        title: "Defrost controls",
        description:
          "Defrost boards and sensors. In winter the outdoor coil frosts over and the unit is supposed to clear it on its own.",
      },
      {
        title: "Backup and emergency heat",
        description:
          "Electric heat strips, their safety controls, and dual-fuel furnace changeover settings.",
      },
      {
        title: "Outdoor unit parts",
        description:
          "Compressors, fan motors, capacitors, and contactors, the same parts as an air conditioner, working all year.",
      },
      {
        title: "Refrigerant circuit",
        description:
          "Leaks and charge problems, which affect heating as much as cooling on a heat pump.",
      },
      {
        title: "Thermostat setup",
        description:
          "Heat pump thermostats need the right settings for backup heat. A wrong setting can run expensive backup heat far more than needed.",
      },
    ],
    signsIntro:
      "Some heat pump behavior looks alarming but is normal. Some is not. Call if you see:",
    signs: [
      {
        title: "Thick ice that does not clear",
        description:
          "Light frost in winter is normal, and so is a defrost cycle that clears it. A unit encased in ice, or one that stays white for hours, needs service.",
      },
      {
        title: "Backup heat running all the time",
        description:
          "If the thermostat shows AUX or EM HEAT constantly, even on mild days, the heat pump itself may not be doing its share.",
      },
      {
        title: "Cold air in heating mode",
        description:
          "Heat pump air feels milder than furnace air, which is normal. Air that is actually cool, for long stretches, is not.",
      },
      {
        title: "Not switching modes",
        description:
          "The system heats when you want cooling, cools when you want heat, or will not run in one of the modes.",
      },
      {
        title: "Winter electric bills jump",
        description:
          "A sudden jump often means backup heat is carrying the load, or the heat pump is running without moving enough heat.",
      },
      {
        title: "Grinding, rattling, or loud buzzing",
        description:
          "A whoosh and a puff of steam during defrost is normal. Grinding or rattling from the outdoor unit is not.",
      },
    ],
    visit: [
      firstContact,
      {
        title: "We diagnose before we quote",
        description:
          "We check the thermostat setup, filter, and airflow, then test the heat pump in the mode that is giving you trouble, including the defrost cycle and backup heat if it is winter.",
      },
      estimateFirst,
      {
        title: "Tested before we leave",
        description:
          "After the repair we run the system in heating and cooling where the weather allows, confirm the backup heat works, and show you what your thermostat display should look like.",
      },
    ],
    faqs: [
      {
        question: "Why is steam coming off my heat pump in winter?",
        answer:
          "That is usually the defrost cycle. The unit briefly reverses to warm the outdoor coil and melt frost, and the outdoor fan may stop while it does. Trane describes steam during defrost as a normal part of the process. Continuous steaming, or ice that stays thick afterwards, is worth a service call.",
      },
      {
        question: "Does a heat pump work in a Davis County winter?",
        answer:
          "Yes, with the right equipment and backup heat. A heat pump's output drops as the outdoor temperature falls, so systems here are paired with electric heat strips or a gas furnace for the coldest days. Cold-climate models hold their capacity better at low temperatures.",
      },
      {
        question: "What is emergency heat?",
        answer:
          "Emergency heat runs the backup heat by itself, without the heat pump. It is meant for when the heat pump has failed. It keeps you warm, but on electric strips it usually costs more to run, so call for service rather than leaving it on.",
      },
      availabilityFaq,
    ],
    relatedGuides: [
      "ac-running-not-cooling",
      "hvac-tune-up-checklist",
      "furnace-blowing-cold-air",
    ],
    relatedServices: ["ac-repair", "furnace-repair", "furnace-ac-tune-up"],
  },
  {
    slug: "furnace-ac-tune-up",
    name: "Furnace & AC Tune-Ups",
    phrase: "a furnace or AC tune-up",
    serviceType: "HVAC maintenance",
    metaTitle: "Furnace & AC Tune-Ups in Davis County, UT",
    metaDescription:
      "Seasonal furnace and air conditioner tune-ups for homes in Layton, Roy, Clearfield, Kaysville, Syracuse and Davis County, Utah. What we check, and why it matters.",
    h1: "Furnace and AC Tune-Ups",
    heroDescription:
      "A tune-up is a full inspection and cleaning before the season starts, so worn parts show up on a mild day instead of the first cold night or the first hot week.",
    summary: "Fall furnace and spring AC inspections, cleaning and safety checks.",
    coversIntro:
      "ENERGY STAR recommends a cooling check-up in spring and a heating check-up in fall. Our tune-ups follow that checklist and add the safety checks that matter on a gas furnace.",
    covers: [
      {
        title: "Furnace safety and combustion",
        description:
          "Gas connections and pressure, burner operation and flame, the heat exchanger and venting where we can see them, and every safety switch.",
      },
      {
        title: "AC performance",
        description:
          "Indoor and outdoor coils, refrigerant operating readings, the outdoor fan and compressor, and the electrical parts that fail most often.",
      },
      {
        title: "Electrical connections",
        description:
          "Tightening connections and measuring voltage and current on motors, as the ENERGY STAR maintenance checklist recommends.",
      },
      {
        title: "Airflow and blower",
        description:
          "The filter, the blower wheel and motor, and the airflow through the system.",
      },
      {
        title: "Drains",
        description:
          "Condensate drains, traps, and float switches on the AC coil and on high-efficiency furnaces.",
      },
      {
        title: "Thermostat and controls",
        description:
          "Thermostat settings and a full start-up sequence, to confirm the system starts, runs, and shuts off the way it should.",
      },
    ],
    signsIntro: "A tune-up makes sense when:",
    signs: [
      {
        title: "It has been a year or more",
        description:
          "Annual service is what ENERGY STAR, the EPA, and the CPSC all recommend for heating systems.",
      },
      {
        title: "The season is about to turn",
        description:
          "Fall for the furnace, spring for the AC: before the first cold snap or heat wave, when problems are cheaper to deal with.",
      },
      {
        title: "You just moved in",
        description:
          "If you do not know when the system was last serviced, a tune-up gives you a starting point and a record.",
      },
      {
        title: "Bills are creeping up",
        description:
          "Dirty coils, a clogged filter, or a failing part make the system run longer for the same comfort.",
      },
      {
        title: "Your warranty calls for it",
        description:
          "Some equipment warranties ask for regular maintenance. Check your paperwork.",
      },
      {
        title: "Something seems slightly off",
        description:
          "A new noise, a smell, or a room that is not keeping up. Small changes are easier to fix early.",
      },
    ],
    visit: [
      {
        title: "Book ahead of the season",
        description:
          "Call or send a request in early fall or spring. Tell us what equipment you have and any problems you have noticed.",
      },
      {
        title: "A full inspection and cleaning",
        description:
          "We work through the checklist above: safety controls, burners, electrical, airflow, coils, and drains. You will know what we checked.",
      },
      {
        title: "Findings before any repair",
        description:
          "If we find a worn part, we explain it, tell you how urgent it is, and give you the price. Nothing is replaced without your approval.",
      },
      {
        title: "Tested before we leave",
        description:
          "We finish by running the system through a full cycle and walking you through what we found.",
      },
    ],
    faqs: [
      {
        question: "How often should I have a tune-up?",
        answer:
          "Once a year for each system. If you have a furnace and a central AC, that means the furnace in fall and the AC in spring. A heat pump runs all year, so it benefits from service before both seasons.",
      },
      {
        question: "What can I do between tune-ups?",
        answer:
          "Check the filter monthly and replace it when it is dirty, keep supply and return vents clear, keep plants and debris back from the outdoor unit, and test your carbon monoxide alarms. Leave gas, electrical, and refrigerant work to a technician.",
      },
      {
        question: "Will a tune-up find every problem?",
        answer:
          "No one can promise that. A tune-up catches the worn parts and safety issues that are visible or measurable on the day. That is most of what causes mid-season breakdowns, but not all of it.",
      },
      availabilityFaq,
    ],
    relatedGuides: [
      "hvac-tune-up-checklist",
      "carbon-monoxide-furnace-safety",
      "furnace-short-cycling",
    ],
    relatedServices: ["furnace-repair", "ac-repair", "heat-pump-repair"],
  },
  {
    slug: "furnace-replacement",
    name: "Furnace Replacement",
    phrase: "furnace replacement",
    serviceType: "Furnace installation and replacement",
    metaTitle: "Furnace Replacement & New Furnaces in Davis County",
    metaDescription:
      "Furnace replacement for homes in Layton, Roy, Clearfield, Kaysville, Syracuse and Davis County, Utah. An honest repair-or-replace answer, right sizing, and a tested install.",
    h1: "Furnace Replacement and New Equipment",
    heroDescription:
      "When repairs stop making sense, we help you choose a furnace sized for your house, install it to the manufacturer's instructions, and test it before we call the job done.",
    summary:
      "An honest repair-or-replace answer, then a furnace sized and set up for your home.",
    coversIntro:
      "A new furnace is only as good as its installation. Sizing, venting, gas setup, and airflow decide how well it heats and how long it lasts, more than the brand name on the cabinet.",
    covers: [
      {
        title: "An honest repair-or-replace answer",
        description:
          "If your furnace can be repaired sensibly, we say so. Our guide explains the factors we weigh.",
      },
      {
        title: "Sizing for your house",
        description:
          "We size from your home's actual characteristics, not a rule of thumb. ENERGY STAR warns that oversized equipment cycles too often, with less comfort and a shorter life.",
      },
      {
        title: "Efficiency options explained",
        description:
          "Standard and high-efficiency condensing furnaces, what the AFUE rating means, and what each needs for venting and drainage in your home.",
      },
      {
        title: "Venting and drainage",
        description:
          "Condensing furnaces vent through plastic pipe and need a drain. If the old furnace shared a chimney with the water heater, that venting has to be re-checked too.",
      },
      {
        title: "Gas and altitude setup",
        description:
          "Furnace gas ratings assume a low elevation. Davis County sits above 4,000 feet, so we follow the manufacturer's high-altitude instructions when we set the gas input.",
      },
      {
        title: "Start-up and testing",
        description:
          "Gas pressure, temperature rise within the nameplate range, safety controls, venting, and airflow, all checked before we leave.",
      },
    ],
    signsIntro:
      "ENERGY STAR lists these as signs it may be time to look at replacement:",
    signs: [
      {
        title: "More than 15 years old",
        description:
          "Age alone does not condemn a furnace, but it is when ENERGY STAR suggests looking at your options.",
      },
      {
        title: "Frequent repairs, rising bills",
        description:
          "When repairs keep coming and the gas bill keeps climbing, replacement often makes more sense than the next repair.",
      },
      {
        title: "Rooms that never get comfortable",
        description:
          "Some rooms too hot, others too cold. Sometimes that is ductwork, sometimes the equipment.",
      },
      {
        title: "Dust, dryness, or noise",
        description:
          "Excessive dust, humidity problems, or a noisy system can all point to equipment or duct problems.",
      },
      {
        title: "A failed heat exchanger",
        description:
          "A cracked heat exchanger is a safety problem. On most furnaces, it is the point where replacement becomes the practical answer.",
      },
      {
        title: "A big repair on an old furnace",
        description:
          "A major part failure on an older furnace is the most common time to compare repair and replacement side by side.",
      },
    ],
    visit: [
      firstContact,
      {
        title: "A look at the whole system",
        description:
          "We check the existing furnace, venting, gas line, ductwork, and the AC coil that sits on top of it, then take what we need to size the new furnace for your house.",
      },
      {
        title: "Options and a written price",
        description:
          "We explain your choices, including repair if it is still reasonable, and give you a written price for each. You decide, with no pressure to sign that day.",
      },
      {
        title: "Installed and tested",
        description:
          "We install to the manufacturer's instructions, start the furnace up, test it through full cycles, and show you the filter, the controls, and what to watch for.",
      },
    ],
    faqs: [
      {
        question: "What does AFUE mean?",
        answer:
          "Annual Fuel Utilization Efficiency: the share of the fuel's energy that becomes heat in your home over a typical year. A 95% AFUE furnace turns about 95% of the gas it burns into heat for the house. ENERGY STAR publishes the minimum rating its certified furnaces must meet.",
      },
      {
        question: "Do I need to replace my AC at the same time?",
        answer:
          "Not always. The AC's indoor coil usually sits on the furnace, so it is worth looking at the age and condition of the AC when the furnace is replaced. We will give you the options separately so you can decide.",
      },
      {
        question: "How much does a new furnace cost?",
        answer:
          "It depends on the furnace, the venting, and your home, so we do not publish prices. We give you a written price after we look at the job.",
      },
      availabilityFaq,
    ],
    relatedGuides: [
      "repair-or-replace-furnace",
      "carbon-monoxide-furnace-safety",
      "hvac-tune-up-checklist",
    ],
    relatedServices: ["furnace-repair", "ac-replacement", "furnace-ac-tune-up"],
  },
  {
    slug: "ac-replacement",
    name: "AC Replacement & Installation",
    phrase: "AC replacement and installation",
    serviceType: "Air conditioner installation and replacement",
    metaTitle: "AC Replacement & Installation in Davis County, UT",
    metaDescription:
      "Central air conditioner replacement and new installs in Layton, Roy, Clearfield, Kaysville, Syracuse and Davis County, Utah: right-sized, matched, charged and tested.",
    h1: "AC Replacement and Installation",
    heroDescription:
      "Replacing an old air conditioner, or adding central air for the first time? We size it for your home, match the indoor and outdoor parts, set the refrigerant charge properly, and test it before we leave.",
    summary:
      "Replacing an aging AC or adding central air, sized, matched and charged properly.",
    coversIntro:
      "ENERGY STAR's quality installation guidance comes down to four things: right size, correct airflow, correct refrigerant charge, and sealed ducts. That is how we plan every air conditioner installation.",
    covers: [
      {
        title: "Sizing for your house",
        description:
          "Bigger is not better. An oversized AC cools in short bursts and leaves the air clammy. We size from your home, not from the old unit's label.",
      },
      {
        title: "Matched equipment",
        description:
          "The outdoor unit, indoor coil, and furnace or air handler are rated as a system. We install combinations the manufacturer has matched.",
      },
      {
        title: "Heat pump options",
        description:
          "A heat pump cools exactly like an AC and can also heat. If it makes sense for your home, we will explain how it would pair with your furnace.",
      },
      {
        title: "Refrigerant charge and airflow",
        description:
          "We set airflow to the manufacturer's specification and charge the system by measurement, which ENERGY STAR notes reduces energy use and the risk of failure.",
      },
      {
        title: "Line sets, pads, and drains",
        description:
          "Refrigerant lines, the outdoor pad and clearances, electrical disconnect, and a condensate drain that will not back up into the house.",
      },
      {
        title: "Ducts",
        description:
          "We look at the ductwork, because a new AC cannot fix air that leaks out before it reaches the room.",
      },
    ],
    signsIntro: "It may be time to replace your air conditioner if:",
    signs: [
      {
        title: "More than 10 years old",
        description:
          "ENERGY STAR suggests evaluating air conditioners and heat pumps once they pass 10 years.",
      },
      {
        title: "Repeated refrigerant leaks",
        description:
          "A system that needs refrigerant every summer has a leak, and on an older coil, repair may not be worth it.",
      },
      {
        title: "It uses R-22",
        description:
          "Older systems use R-22 refrigerant, which is no longer produced in the US. Repairs needing refrigerant get harder and more expensive.",
      },
      {
        title: "It cannot keep up",
        description:
          "The AC runs all afternoon and the house still warms up, even after repairs and cleaning.",
      },
      {
        title: "Humidity or comfort problems",
        description:
          "Uneven rooms or clammy air can come from equipment that is the wrong size or worn out.",
      },
      {
        title: "A failed compressor on an old system",
        description:
          "A compressor failure on an older AC is the most common time to compare repair and replacement.",
      },
    ],
    visit: [
      firstContact,
      {
        title: "A look at the whole system",
        description:
          "We check the existing equipment, the furnace or air handler it connects to, the ductwork, the electrical supply, and where the outdoor unit sits, and gather what we need to size the new system.",
      },
      {
        title: "Options and a written price",
        description:
          "We explain your choices, including repair if it is still reasonable, and give you a written price for each. You decide, with no pressure to sign that day.",
      },
      {
        title: "Installed and tested",
        description:
          "We install to the manufacturer's instructions, pressure-test and evacuate the lines, set the charge and airflow, and run the system to confirm it is cooling before we leave.",
      },
    ],
    faqs: [
      {
        question: "Can I replace just the outdoor unit?",
        answer:
          "Sometimes, but the outdoor unit and the indoor coil are designed and rated to work together, and they must use the same refrigerant. A mismatched pair may not reach its rated efficiency or capacity. We will tell you whether your indoor coil can stay.",
      },
      {
        question: "Should I get a heat pump instead of an AC?",
        answer:
          "It depends on your home and how you heat it. A heat pump paired with a gas furnace can heat on mild days and let the furnace take over on cold ones. We will explain the trade-offs for your house without pushing either one.",
      },
      {
        question: "How much does a new AC cost?",
        answer:
          "It depends on the equipment and the installation, so we do not publish prices. We give you a written price after we look at the job.",
      },
      availabilityFaq,
    ],
    relatedGuides: [
      "ac-running-not-cooling",
      "hvac-tune-up-checklist",
      "repair-or-replace-furnace",
    ],
    relatedServices: ["ac-repair", "heat-pump-repair", "furnace-replacement"],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}

export function servicePagePath(slug: string) {
  return `/services/${slug}`;
}
