"use client";

import React, { useMemo } from "react";
import type { FreeKundaliChart } from "@/types/kundali";
interface Props {
  chart: FreeKundaliChart;
}

const PLANETS: Record<string, string> = {
  Sun: "Su",
  Moon: "Mo",
  Mars: "Ma",
  Mercury: "Me",
  Jupiter: "Ju",
  Venus: "Ve",
  Saturn: "Sa",
  Rahu: "Ra",
  Ketu: "Ke",
};

const HOUSE_POSITIONS = [
  { x: 160, y: 100 }, // 1
  { x: 85, y: 48 }, // 2
  { x: 40, y: 95 }, // 3
  { x: 100, y: 170 }, // 4
  { x: 48, y: 240 }, // 5
  { x: 85, y: 280 }, // 6
  { x: 160, y: 220 }, // 7
  { x: 235, y: 280 }, // 8
  { x: 280, y: 230 }, // 9
  { x: 220, y: 160 }, // 10
  { x: 280, y: 80 }, // 11
  { x: 242, y: 48 }, // 12
];

// const SIGN_NAMES = [
//   "Aries",
//   "Taurus",
//   "Gemini",
//   "Cancer",
//   "Leo",
//   "Virgo",
//   "Libra",
//   "Scorpio",
//   "Sagittarius",
//   "Capricorn",
//   "Aquarius",
//   "Pisces",
// ];
const SIGN_NAMES = [
  "Ari",
  "Tau",
  "Gem",
  "Can",
  "Leo",
  "Vir",
  "Lib",
  "Sco",
  "Sag",
  "Cap",
  "Aqu",
  "Pis",
];

export default function NorthIndianChart({ chart }: Props) {
  const houses = useMemo(() => {
    const ascendantSign = chart.ascendant.current_sign;

    return Array.from({ length: 12 }, (_, index) => {
      const houseNumber = index + 1;

      const signNumber = ((ascendantSign - 1 + index) % 12) + 1;

      const planets = Object.entries(chart.planets)
        .filter(([name, planet]) => {
          return (
            PLANETS[name] &&
            ((planet.current_sign - ascendantSign + 12) % 12) + 1 ===
              houseNumber
          );
        })
        .map(([name, planet]) => ({
          name,
          abbreviation: PLANETS[name],
          retrograde: planet.isRetro === true || planet.isRetro === "true",
        }));

      return {
        houseNumber,
        signNumber,
        signName: SIGN_NAMES[signNumber - 1],
        planets,
      };
    });
  }, [chart]);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[520px] overflow-hidden rounded-xl border border-[#d8c9a7] bg-[#fffaf0] p-2 sm:p-4">
        <svg
          viewBox="0 0 320 320"
          className="h-auto w-full"
          role="img"
          aria-label="North Indian Vedic birth chart showing twelve houses and planetary placements"
        >
          <rect
            x="10"
            y="10"
            width="300"
            height="300"
            fill="#fffaf0"
            stroke="#9e7440"
            strokeWidth="1.8"
          />

          {/* Traditional North Indian diamond divisions */}
          <path
            d="M160 10 L310 160 L160 310 L10 160 Z"
            fill="none"
            stroke="#9e7440"
            strokeWidth="1.5"
          />

          <path
            d="M10 10 L310 310 M310 10 L10 310"
            fill="none"
            stroke="#9e7440"
            strokeWidth="1.5"
          />

          {/* House information */}
          {houses.map((house) => {
            const position = HOUSE_POSITIONS[house.houseNumber - 1];

            return (
              <g key={house.houseNumber}>
                <text
                  x={position.x}
                  y={position.y - 19}
                  textAnchor="middle"
                  fontSize="8"
                  fill="#a28b67"
                >
                  {house.houseNumber}
                  {house.houseNumber === 1 ? " · Lagna" : ""}
                </text>

                <text
                  x={position.x}
                  y={position.y - 5}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="600"
                  fill="#a16d32"
                >
                  {house.signNumber} · {house.signName}
                </text>

                {house.planets.length > 0 ? (
                  house.planets.map((planet, index) => (
                    <text
                      key={planet.name}
                      x={position.x}
                      y={position.y + 12 + index * 12}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#48251b"
                    >
                      {planet.abbreviation}
                      {planet.retrograde ? "ᴿ" : ""}
                    </text>
                  ))
                ) : (
                  <text
                    x={position.x}
                    y={position.y + 13}
                    textAnchor="middle"
                    fontSize="9"
                    fill="#d1c3a9"
                  >
                    —
                  </text>
                )}
              </g>
            );
          })}

          <text
            x="160"
            y="155"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#a08342"
          >
            Birth
          </text>

          <text x="160" y="168" textAnchor="middle" fontSize="9" fill="#a08342">
            Chart
          </text>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[10px] text-[#786d5d]">
        {Object.entries(PLANETS).map(([name, abbreviation]) => (
          <span key={name} className="flex items-center gap-1">
            <strong className="text-[#48251b]">{abbreviation}</strong>
            {name}
          </span>
        ))}
        <span>
          <strong>ᴿ</strong> Retrograde
        </span>
      </div>

      <p className="mt-2 text-center text-[10px] text-[#928878]">
        North Indian Vedic birth chart · Whole-sign house placement
      </p>
    </div>
  );
}
