import type { GuideSource } from "@/lib/content/guides";

export type TownTip = { title: string; description: string };

export type TownPage = {
  slug: string;
  name: string;
  county: string;
  metaTitle: string;
  metaDescription: string;
  heroDescription: string;
  /** Verifiable local facts, each backed by a listed source. */
  aboutHeading: string;
  about: string[];
  /** The home-comfort topic this page goes deeper on. */
  focusEyebrow: string;
  focusHeading: string;
  focusIntro: string;
  focusTips: TownTip[];
  /** Town names that border or sit next to this one, in our service area. */
  nearby: string[];
  /** Guides most relevant to this page's focus topic. */
  guides: string[];
  sources: GuideSource[];
};

const wikipedia = (name: string, slug: string): GuideSource => ({
  title: `${name}, Utah`,
  publisher: "Wikipedia",
  url: `https://en.wikipedia.org/wiki/${slug}`,
});

const udotWestDavis: GuideSource = {
  title: "All lanes of new West Davis Highway now open",
  publisher: "Utah Department of Transportation",
  url: "https://connect.udot.utah.gov/2024/01/08/all-lanes-of-new-west-davis-highway-now-open/",
};

export const townPages: TownPage[] = [
  {
    slug: "kaysville",
    name: "Kaysville",
    county: "Davis County",
    metaTitle: "Furnace & AC Service in Kaysville, UT",
    metaDescription:
      "Furnace repair, AC repair, tune-ups and new equipment for Kaysville, Utah homes, plus what Kaysville's elevation means for a gas furnace. Veteran-owned.",
    heroDescription:
      "Furnace repair, air conditioner repair, seasonal tune-ups and new equipment for Kaysville homes, from a veteran-owned heating and air company based in Davis County.",
    aboutHeading: "Kaysville at a Glance",
    about: [
      "Kaysville is a Davis County city between Layton to the north and Farmington, the county seat, to the south, with Fruit Heights on its east side. It is home to the Utah Botanical Center.",
      "Interstate 15 has a Kaysville interchange at 200 North, and since January 2024 the West Davis Highway (SR-177) has had its own 200 North interchange on the city's west side. Both put Kaysville a short drive from the rest of Davis County.",
    ],
    focusEyebrow: "Elevation and Your Furnace",
    focusHeading: "Why Kaysville's Altitude Matters for a Gas Furnace",
    focusIntro:
      "Kaysville sits at about 4,300 feet. Thinner air at that height has less oxygen in each cubic foot, and gas furnace ratings assume a much lower elevation. That is why furnace manufacturers publish high-altitude instructions.",
    focusTips: [
      {
        title: "New furnaces need altitude setup",
        description:
          "On a new installation we follow the manufacturer's high-altitude instructions when we set the gas input, so the burners get the right mix of gas and air.",
      },
      {
        title: "Combustion problems show up as symptoms",
        description:
          "A furnace that is set up wrong for its altitude or out of adjustment can show soot, scorching, or a lazy yellow flame. If you see any of those, call, and make sure your CO alarms work.",
      },
      {
        title: "Fall tune-ups catch it early",
        description:
          "A fall tune-up includes gas pressure and burner checks, which is when an adjustment problem is easiest to catch, before the first cold snap.",
      },
      {
        title: "Airflow matters for the AC too",
        description:
          "Thinner air carries a little less heat per cubic foot, one more reason we set airflow and refrigerant charge by measurement, not by rule of thumb.",
      },
    ],
    nearby: ["Layton", "Farmington", "Syracuse", "Clearfield"],
    guides: [
      "carbon-monoxide-furnace-safety",
      "hvac-tune-up-checklist",
      "repair-or-replace-furnace",
    ],
    sources: [
      wikipedia("Kaysville", "Kaysville,_Utah"),
      {
        title: "Interstate 15 in Utah",
        publisher: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Interstate_15_in_Utah",
      },
      udotWestDavis,
    ],
  },
  {
    slug: "clearfield",
    name: "Clearfield",
    county: "Davis County",
    metaTitle: "Furnace & AC Service in Clearfield, UT",
    metaDescription:
      "Furnace and AC repair, tune-ups and replacements for Clearfield, Utah homes near Hill AFB, plus an HVAC checklist for military families moving in. Veteran-owned.",
    heroDescription:
      "Furnace repair, AC repair, tune-ups and new equipment for Clearfield homes. Our owner spent 8 years as an Air Force HVAC technician, so we know what a move near Hill Air Force Base looks like.",
    aboutHeading: "Clearfield at a Glance",
    about: [
      "Clearfield is a Davis County city with Hill Air Force Base along its eastern edge. Interstate 15 runs north to south through the east side of the city, and Clearfield has had a FrontRunner commuter rail station since 2008.",
      "The Freeport Center, a large manufacturing and distribution center on the city's southwest side, began as the Clearfield Naval Supply Depot. Clearfield borders Layton, Syracuse, Clinton, West Point, and Sunset.",
      "Clearfield's temperature records range from −26°F in winter to 108°F in summer, so the furnace and the air conditioner both earn their keep.",
    ],
    focusEyebrow: "New to the House?",
    focusHeading: "An HVAC Checklist for Moving In Near Hill AFB",
    focusIntro:
      "Moving in near Hill Air Force Base, on PCS orders or otherwise, often means taking over a heating and cooling system with no history attached. These checks take an afternoon and tell you where you stand.",
    focusTips: [
      {
        title: "Find the filter and its size",
        description:
          "Locate the filter slot at the furnace or a return grille, note the size printed on the frame, and put in a fresh one. Check it monthly after that.",
      },
      {
        title: "Read the equipment labels",
        description:
          "The furnace and the outdoor AC unit each have a data plate with a model and serial number. Those tell a technician the age and type of what you have.",
      },
      {
        title: "Check the carbon monoxide alarms",
        description:
          "The CPSC recommends CO alarms on every level of the home and outside sleeping areas. Test the ones you have and replace any that are past their date.",
      },
      {
        title: "Find the shutoffs",
        description:
          "Learn where the furnace power switch, the furnace and AC breakers, and the outdoor disconnect are, before you need them.",
      },
      {
        title: "Run both systems early",
        description:
          "Test heating in early fall and cooling in late spring, while there is time to fix a problem before the weather turns.",
      },
      {
        title: "Ask for the service history",
        description:
          "If the previous owner or landlord has maintenance records, keep them. If not, a tune-up gives you a starting point.",
      },
    ],
    nearby: ["Layton", "Syracuse", "Clinton", "Roy"],
    guides: [
      "hvac-tune-up-checklist",
      "carbon-monoxide-furnace-safety",
      "furnace-blowing-cold-air",
    ],
    sources: [wikipedia("Clearfield", "Clearfield,_Utah")],
  },
  {
    slug: "roy",
    name: "Roy",
    county: "Weber County",
    metaTitle: "Furnace & AC Service in Roy, UT",
    metaDescription:
      "Furnace and AC repair, tune-ups and new equipment for Roy, Utah homes, plus how to handle dry winter air indoors. Veteran-owned, serving Roy and Davis County.",
    heroDescription:
      "Furnace repair, AC repair, seasonal tune-ups and new equipment for Roy homes, from a veteran-owned heating and air company that works on both sides of the Weber and Davis county line.",
    aboutHeading: "Roy at a Glance",
    about: [
      "Roy is a Weber County city on the west side of Interstate 15, just across the county line from Clinton and Sunset in Davis County. Riverdale and Ogden are to the east.",
      "Interstate 15 serves Roy at exit 338, 5600 South (SR-97), which is also the way to the north entrance of Hill Air Force Base. Roy has had a FrontRunner station since 2008.",
      "Like the rest of the Wasatch Front, Roy has strong seasonal temperature swings and generally dry conditions.",
    ],
    focusEyebrow: "Dry Air",
    focusHeading: "Handling Dry Winter Air in a Roy Home",
    focusIntro:
      "Cold winter air holds very little moisture. When your furnace heats it, the relative humidity indoors drops even further. That is a common reason for static shocks, dry skin, and scratchy throats in the middle of winter.",
    focusTips: [
      {
        title: "Know the target",
        description:
          "The EPA recommends keeping indoor humidity below 60 percent, ideally between 30 and 50 percent. An inexpensive humidity meter tells you where your home is.",
      },
      {
        title: "Whole-home humidifiers",
        description:
          "A humidifier mounted on the furnace adds moisture to the air as it is heated and distributed. Most need a water line and a drain, and all need yearly service.",
      },
      {
        title: "Watch the windows",
        description:
          "On the coldest days, too much humidity condenses on windows. The EPA says to dry condensation promptly and fix the moisture source. If you see it, turn the humidifier down.",
      },
      {
        title: "Keep it clean",
        description:
          "A humidifier pad or panel that is never changed can grow scale and mildew. Replace it on the manufacturer's schedule, usually at the fall tune-up.",
      },
    ],
    nearby: ["Clearfield", "Clinton", "Ogden", "Layton"],
    guides: [
      "hvac-tune-up-checklist",
      "furnace-short-cycling",
      "ac-running-not-cooling",
    ],
    sources: [
      wikipedia("Roy", "Roy,_Utah"),
      {
        title: "A Brief Guide to Mold, Moisture and Your Home",
        publisher: "U.S. EPA",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
    ],
  },
  {
    slug: "syracuse",
    name: "Syracuse",
    county: "Davis County",
    metaTitle: "Furnace & AC Service in Syracuse, UT",
    metaDescription:
      "AC and furnace repair, tune-ups and new equipment for Syracuse, Utah homes, plus how to keep an air conditioner healthy through a hot Syracuse summer. Veteran-owned.",
    heroDescription:
      "Air conditioner repair, furnace repair, tune-ups and new equipment for Syracuse homes, from a veteran-owned heating and air company based in Davis County.",
    aboutHeading: "Syracuse at a Glance",
    about: [
      "Syracuse is a Davis County city between the Great Salt Lake and Interstate 15, bordered by West Point to the north, Clearfield to the east, and Layton to the southeast. It is known as the Gateway to Antelope Island: the causeway to Antelope Island State Park starts from Antelope Drive (SR-127).",
      "The West Davis Highway (SR-177), which opened in January 2024, runs through Syracuse with interchanges at 2000 West and Antelope Drive.",
      "Syracuse summers are hot and fairly dry, with highs that frequently reach 95°F. Winters are snowy, with January highs averaging about 36°F.",
    ],
    focusEyebrow: "Summer Cooling",
    focusHeading: "Keeping Your AC Healthy Through a Syracuse Summer",
    focusIntro:
      "When afternoons sit in the 90s, a central air conditioner can run for hours at a stretch. Many summer problems give some warning first.",
    focusTips: [
      {
        title: "Give the outdoor unit room",
        description:
          "Keep shrubs, fences, and stored items back from the outdoor unit so it can move air. Your installation manual lists the clearances for your model.",
      },
      {
        title: "Clear what blows in",
        description:
          "Leaves, grass clippings, and seed fluff collect against the coil. Clear loose debris from the outside without opening the cabinet or bending the fins.",
      },
      {
        title: "Change the filter more in summer",
        description:
          "Long run times load a filter faster. A clogged filter cuts cooling and can freeze the indoor coil.",
      },
      {
        title: "Tune up in spring",
        description:
          "A spring tune-up checks the capacitor, contactor, coils, and refrigerant readings before the first heat wave.",
      },
      {
        title: "Know the early warnings",
        description:
          "Warm air from the vents, ice on the copper line, water near the furnace, or a hum from the outdoor unit. Turn it off and call before a small failure becomes a big one.",
      },
    ],
    nearby: ["Clearfield", "Layton", "Kaysville", "Clinton"],
    guides: [
      "ac-running-not-cooling",
      "hvac-tune-up-checklist",
      "furnace-blowing-cold-air",
    ],
    sources: [
      wikipedia("Syracuse", "Syracuse,_Utah"),
      udotWestDavis,
      {
        title: "Why Is My AC Not Blowing Cold Air?",
        publisher: "Carrier",
        url: "https://www.carrier.com/us/en/residential/hvac-resources/air-conditioners/ac-not-blowing-cold-air/",
      },
    ],
  },
];

export function getTownPage(slug: string) {
  return townPages.find((town) => town.slug === slug);
}
