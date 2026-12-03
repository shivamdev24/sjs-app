import type { FreeKundaliChart, KundaliPlanet } from "@/types/kundali";

export type PredictionCategory =
  | "personality"
  | "mind"
  | "career"
  | "relationships"
  | "finance"
  | "education"
  | "spirituality"
  | "wellbeing";

export interface BasicPrediction {
  id: string;
  title: string;
  category: PredictionCategory;
  summary: string;
  factors: string[];
}

const SIGNS = [
  "",
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];

const SIGN_LORDS: Record<number, string> = {
  1: "Mars",
  2: "Venus",
  3: "Mercury",
  4: "Moon",
  5: "Sun",
  6: "Mercury",
  7: "Venus",
  8: "Mars",
  9: "Jupiter",
  10: "Saturn",
  11: "Saturn",
  12: "Jupiter",
};

const PLANET_MEANINGS: Record<string, string> = {
  Sun: "confidence, identity and leadership",
  Moon: "emotions, adaptability and inner life",
  Mars: "initiative, courage and decisive action",
  Mercury: "communication, analysis and learning",
  Jupiter: "knowledge, guidance and expansion",
  Venus: "relationships, harmony and creativity",
  Saturn: "discipline, responsibility and patience",
  Rahu: "ambition, unconventional interests and material desire",
  Ketu: "introspection, detachment and spiritual interests",
};

const SIGN_THEMES: Record<number, string> = {
  1: "initiative, independence and direct action",
  2: "stability, patience and practical values",
  3: "curiosity, communication and versatility",
  4: "sensitivity, care and emotional security",
  5: "creativity, confidence and self-expression",
  6: "analysis, organisation and attention to detail",
  7: "cooperation, balance and relationships",
  8: "depth, persistence and transformation",
  9: "exploration, learning and broader perspectives",
  10: "structure, ambition and responsibility",
  11: "original thinking, networks and independence",
  12: "imagination, reflection and introspection",
};

function getSignName(sign: number): string {
  return Number.isInteger(sign) && sign >= 1 && sign <= 12
    ? SIGNS[sign]
    : "Unknown sign";
}

function getHouseNumber(
  planet: KundaliPlanet,
  ascendantSign: number,
): number | null {
  if (
    !Number.isInteger(planet.current_sign) ||
    planet.current_sign < 1 ||
    planet.current_sign > 12
  ) {
    return null;
  }

  return ((planet.current_sign - ascendantSign + 12) % 12) + 1;
}

function normalizePlanetName(name: string): string {
  const normalized = name.trim().toLowerCase();

  return (
    {
      sun: "Sun",
      moon: "Moon",
      mars: "Mars",
      mercury: "Mercury",
      jupiter: "Jupiter",
      venus: "Venus",
      saturn: "Saturn",
      rahu: "Rahu",
      ketu: "Ketu",
    }[normalized] ?? name
  );
}

function getPlanet(
  planets: Record<string, KundaliPlanet>,
  name: string,
): KundaliPlanet | undefined {
  const entry = Object.entries(planets).find(
    ([key]) => normalizePlanetName(key) === name,
  );

  return entry?.[1];
}

function getPlanetsInHouse(
  planets: Record<string, KundaliPlanet>,
  houseNumber: number,
  ascendantSign: number,
): string[] {
  return Object.entries(planets)
    .filter(
      ([, planet]) => getHouseNumber(planet, ascendantSign) === houseNumber,
    )
    .map(([name]) => normalizePlanetName(name));
}

function getHouseSign(ascendantSign: number, houseNumber: number): number {
  return ((ascendantSign - 1 + houseNumber - 1) % 12) + 1;
}

function getHouseLord(
  planets: Record<string, KundaliPlanet>,
  ascendantSign: number,
  houseNumber: number,
): { name: string; planet?: KundaliPlanet; house?: number } {
  const sign = getHouseSign(ascendantSign, houseNumber);
  const name = SIGN_LORDS[sign];
  const planet = getPlanet(planets, name);

  return {
    name,
    planet,
    house: planet
      ? (getHouseNumber(planet, ascendantSign) ?? undefined)
      : undefined,
  };
}

function formatHouseLord(
  planets: Record<string, KundaliPlanet>,
  ascendantSign: number,
  houseNumber: number,
): string {
  const lord = getHouseLord(planets, ascendantSign, houseNumber);

  if (!lord.planet || !lord.house) {
    return `${lord.name} rules the ${houseNumber}${getOrdinalSuffix(houseNumber)} house; its placement is unavailable`;
  }

  return `${lord.name}, lord of the ${houseNumber}${getOrdinalSuffix(houseNumber)} house, is placed in the ${lord.house}${getOrdinalSuffix(lord.house)} house`;
}

function getOrdinalSuffix(value: number): string {
  if (value % 100 >= 11 && value % 100 <= 13) return "th";

  switch (value % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

function describeHouse(
  planets: Record<string, KundaliPlanet>,
  ascendantSign: number,
  houseNumber: number,
): string {
  const sign = getHouseSign(ascendantSign, houseNumber);
  const occupants = getPlanetsInHouse(planets, houseNumber, ascendantSign);

  const placement = occupants.length
    ? `Planets in this house: ${occupants.join(", ")}`
    : "No major planet is placed in this house";

  return `${houseNumber}${getOrdinalSuffix(houseNumber)} house (${getSignName(sign)}): ${placement}`;
}

function describePlanet(name: string, planet?: KundaliPlanet): string | null {
  if (!planet) return null;

  const sign = planet.zodiac_sign_name || getSignName(planet.current_sign);

  const retrograde =
    planet.isRetro === true || planet.isRetro === "true" ? " · Retrograde" : "";

  return `${name} in ${sign}${retrograde}`;
}

function getPlacementMeaning(
  planets: Record<string, KundaliPlanet>,
  houseNumber: number,
  ascendantSign: number,
): string {
  const occupants = getPlanetsInHouse(planets, houseNumber, ascendantSign);

  if (!occupants.length) {
    return "The house has no major planet placed in it. Its sign and ruling planet are still considered in a traditional reading.";
  }

  const meanings = occupants
    .map((name) => {
      const meaning = PLANET_MEANINGS[name];
      return meaning ? `${name} (${meaning})` : name;
    })
    .join("; ");

  return `Traditional planetary themes in this house include ${meanings}.`;
}

export function getBasicPredictions(
  chart: FreeKundaliChart,
): BasicPrediction[] {
  const ascendantSign = chart.ascendant?.current_sign;

  if (
    !Number.isInteger(ascendantSign) ||
    ascendantSign < 1 ||
    ascendantSign > 12
  ) {
    return [];
  }

  const planets = chart.planets ?? {};
  const ascendantName =
    chart.ascendant.zodiac_sign_name || getSignName(ascendantSign);

  const moon = getPlanet(planets, "Moon");
  const sun = getPlanet(planets, "Sun");
  const venus = getPlanet(planets, "Venus");
  const jupiter = getPlanet(planets, "Jupiter");

  const moonHouse = moon ? getHouseNumber(moon, ascendantSign) : null;

  const ascendantFactors = [
    `Ascendant: ${ascendantName}`,
    `Ascendant sign theme: ${SIGN_THEMES[ascendantSign]}`,
    chart.ascendant.nakshatra_name
      ? `Ascendant Nakshatra: ${chart.ascendant.nakshatra_name}${
          chart.ascendant.nakshatra_pada
            ? `, Pada ${chart.ascendant.nakshatra_pada}`
            : ""
        }`
      : null,
    describePlanet("Sun", sun),
  ].filter((value): value is string => Boolean(value));

  const moonFactors = [
    describePlanet("Moon", moon),
    moon?.nakshatra_name
      ? `Moon Nakshatra: ${moon.nakshatra_name}${
          moon.nakshatra_pada ? `, Pada ${moon.nakshatra_pada}` : ""
        }`
      : null,
    moonHouse
      ? `Moon is in the ${moonHouse}${getOrdinalSuffix(moonHouse)} house`
      : null,
  ].filter((value): value is string => Boolean(value));

  const careerLord = getHouseLord(planets, ascendantSign, 10);
  const relationshipLord = getHouseLord(planets, ascendantSign, 7);
  const secondLord = getHouseLord(planets, ascendantSign, 2);
  const eleventhLord = getHouseLord(planets, ascendantSign, 11);
  const fifthLord = getHouseLord(planets, ascendantSign, 5);
  const ninthLord = getHouseLord(planets, ascendantSign, 9);

  const careerOccupants = getPlanetsInHouse(planets, 10, ascendantSign);
  const relationshipOccupants = getPlanetsInHouse(planets, 7, ascendantSign);
  const secondOccupants = getPlanetsInHouse(planets, 2, ascendantSign);
  const eleventhOccupants = getPlanetsInHouse(planets, 11, ascendantSign);

  const predictions: BasicPrediction[] = [
    {
      id: "personality",
      title: "Personality & nature",
      category: "personality",
      summary: `Your ${ascendantName} Ascendant is traditionally associated with ${SIGN_THEMES[ascendantSign]}. In Vedic astrology, the Ascendant is used as an important starting point for understanding temperament, approach to life and personal expression. ${
        chart.ascendant.nakshatra_name
          ? `Your Ascendant Nakshatra, ${chart.ascendant.nakshatra_name}, adds another layer to this traditional interpretation.`
          : ""
      }`,
      factors: ascendantFactors,
    },
    {
      id: "mind",
      title: "Mind & emotions",
      category: "mind",
      summary: moon
        ? `Your Moon is in ${moon.zodiac_sign_name || getSignName(moon.current_sign)}. The Moon is traditionally associated with emotional responses, habits and the inner world. ${
            moon.nakshatra_name
              ? `${moon.nakshatra_name} Nakshatra is also considered in traditional interpretations of mental patterns and personal preferences.`
              : "Its sign and house placement provide the main available context for this introductory reading."
          }`
        : "The Moon placement is not available in this chart response, so a meaningful Moon-based interpretation cannot be generated.",
      factors: moonFactors.length
        ? moonFactors
        : ["Moon placement unavailable"],
    },
    {
      id: "career",
      title: "Career & profession",
      category: "career",
      summary: `The 10th house is traditionally examined for profession, responsibilities and public contribution. ${
        careerOccupants.length
          ? `Its planetary occupants (${careerOccupants.join(", ")}) add themes of ${careerOccupants
              .map((name) => PLANET_MEANINGS[name])
              .filter(Boolean)
              .join("; ")}.`
          : "There are no major planetary occupants in the 10th house, so its sign and ruling planet are especially relevant."
      } ${formatHouseLord(planets, ascendantSign, 10)}. This is a broad traditional indication, not a prediction of a guaranteed occupation or career outcome.`,
      factors: [
        describeHouse(planets, ascendantSign, 10),
        formatHouseLord(planets, ascendantSign, 10),
        describePlanet("Saturn", getPlanet(planets, "Saturn")),
        describePlanet("Jupiter", jupiter),
      ].filter((value): value is string => Boolean(value)),
    },
    {
      id: "relationships",
      title: "Love & relationships",
      category: "relationships",
      summary: `The 7th house is traditionally associated with partnership and committed relationships, while Venus is considered for affection, harmony and relationship preferences. ${
        relationshipOccupants.length
          ? `The 7th-house placements (${relationshipOccupants.join(", ")}) add their traditional themes to this area.`
          : "No major planet is placed in the 7th house; its sign and ruling planet remain important."
      } ${formatHouseLord(planets, ascendantSign, 7)}. These placements describe traditional themes rather than determining relationship outcomes.`,
      factors: [
        describeHouse(planets, ascendantSign, 7),
        formatHouseLord(planets, ascendantSign, 7),
        describePlanet("Venus", venus),
      ].filter((value): value is string => Boolean(value)),
    },
    {
      id: "finance",
      title: "Wealth & finances",
      category: "finance",
      summary: `The 2nd and 11th houses are traditionally considered when examining resources, savings, income and gains. ${
        secondOccupants.length || eleventhOccupants.length
          ? `Your chart has planetary placements in these houses: ${[
              ...secondOccupants.map((name) => `${name} in the 2nd house`),
              ...eleventhOccupants.map((name) => `${name} in the 11th house`),
            ].join(", ")}.`
          : "Neither house has a major planetary occupant, so their signs and ruling planets are useful starting points."
      } The placements alone cannot establish actual wealth or financial outcomes.`,
      factors: [
        describeHouse(planets, ascendantSign, 2),
        formatHouseLord(planets, ascendantSign, 2),
        describeHouse(planets, ascendantSign, 11),
        formatHouseLord(planets, ascendantSign, 11),
      ],
    },
    {
      id: "education",
      title: "Education & learning",
      category: "education",
      summary: `The 4th and 5th houses are traditionally examined for foundational learning, education, creativity and intellectual interests. ${
        fifthLord.planet
          ? `${fifthLord.name}, the 5th-house lord, is placed in the ${fifthLord.house ?? "unknown"} house.`
          : "The 5th-house lord's planetary placement is unavailable."
      } ${formatHouseLord(planets, ascendantSign, 4)}. This reading describes traditional learning-related themes, not academic results.`,
      factors: [
        describeHouse(planets, ascendantSign, 4),
        formatHouseLord(planets, ascendantSign, 4),
        describeHouse(planets, ascendantSign, 5),
        formatHouseLord(planets, ascendantSign, 5),
        describePlanet("Mercury", getPlanet(planets, "Mercury")),
        describePlanet("Jupiter", jupiter),
      ].filter((value): value is string => Boolean(value)),
    },
    {
      id: "spirituality",
      title: "Spirituality & personal growth",
      category: "spirituality",
      summary: `The 9th and 12th houses are traditionally associated with belief systems, higher learning, reflection and spiritual interests. ${
        ninthLord.planet
          ? `${ninthLord.name}, the 9th-house lord, is placed in the ${ninthLord.house ?? "unknown"} house.`
          : "The 9th-house lord's placement is unavailable."
      } These are symbolic astrological themes and should be understood as reflective interpretations.`,
      factors: [
        describeHouse(planets, ascendantSign, 9),
        formatHouseLord(planets, ascendantSign, 9),
        describeHouse(planets, ascendantSign, 12),
        describePlanet("Jupiter", jupiter),
        describePlanet("Ketu", getPlanet(planets, "Ketu")),
      ].filter((value): value is string => Boolean(value)),
    },
    {
      id: "wellbeing",
      title: "Daily balance & routines",
      category: "wellbeing",
      summary:
        "The 6th and 12th houses are traditionally considered when reflecting on daily routines, responsibilities, rest and balance. This section is symbolic and is not a health assessment or medical prediction.",
      factors: [
        describeHouse(planets, ascendantSign, 6),
        formatHouseLord(planets, ascendantSign, 6),
        describeHouse(planets, ascendantSign, 12),
        formatHouseLord(planets, ascendantSign, 12),
      ],
    },
  ];

  return predictions;
}
