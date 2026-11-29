// import { NextRequest, NextResponse } from "next/server";
// import { z } from "zod";

// const querySchema = z.object({
//   q: z.string().trim().min(2).max(100),
//   countryCode: z.string().trim().length(2).optional(),
// });

// interface OpenMeteoLocation {
//   id: number;
//   name: string;
//   latitude: number;
//   longitude: number;
//   timezone?: string;
//   country?: string;
//   country_code?: string;
//   admin1?: string;
//   admin2?: string;
// }

// export async function GET(request: NextRequest) {
//   try {
//     const parsed = querySchema.safeParse({
//       q: request.nextUrl.searchParams.get("q"),
//       countryCode: request.nextUrl.searchParams.get("countryCode") || undefined,
//     });

//     if (!parsed.success) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Enter at least two characters to search for a place.",
//         },
//         { status: 400 },
//       );
//     }

//     const { q, countryCode } = parsed.data;

//     const url = new URL("https://geocoding-api.open-meteo.com/v1/search");

//     url.searchParams.set("name", q);
//     url.searchParams.set("count", "8");
//     url.searchParams.set("language", "en");
//     url.searchParams.set("format", "json");

//     if (countryCode) {
//       url.searchParams.set("countryCode", countryCode.toUpperCase());
//     }

//     const response = await fetch(url, {
//       cache: "no-store",
//       signal: AbortSignal.timeout(10000),
//     });

//     if (!response.ok) {
//       console.error("Open-Meteo geocoding error:", response.status);

//       return NextResponse.json(
//         {
//           success: false,
//           message: "Location search is temporarily unavailable.",
//         },
//         { status: 502 },
//       );
//     }

//     const data: { results?: OpenMeteoLocation[] } = await response.json();

//     const locations = (data.results ?? [])
//       .filter(
//         (item) =>
//           Number.isFinite(item.latitude) &&
//           Number.isFinite(item.longitude) &&
//           Boolean(item.timezone),
//       )
//       .map((item) => ({
//         id: item.id,
//         name: item.name,
//         region: item.admin1 ?? item.admin2 ?? "",
//         country: item.country ?? "",
//         countryCode: item.country_code ?? "",
//         latitude: item.latitude,
//         longitude: item.longitude,
//         timezone: item.timezone!,
//         label: [item.name, item.admin1, item.country]
//           .filter(Boolean)
//           .join(", "),
//       }));

//     return NextResponse.json(
//       {
//         success: true,
//         locations,
//       },
//       {
//         headers: {
//           "Cache-Control": "private, no-store",
//         },
//       },
//     );
//   } catch (error) {
//     console.error("Kundali location search error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to search locations. Please try again.",
//       },
//       { status: 500 },
//     );
//   }
// }

import { connection, NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const querySchema = z.object({
  q: z.string().trim().min(2).max(100),
  countryCode: z.string().trim().length(2).optional(),
});

interface OpenMeteoLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  country?: string;
  country_code?: string;
  admin1?: string;
  admin2?: string;
}

export async function GET(request: NextRequest) {
  await connection();

  try {
    const parsed = querySchema.safeParse({
      q: request.nextUrl.searchParams.get("q"),
      countryCode: request.nextUrl.searchParams.get("countryCode") || undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter at least two characters to search for a place.",
        },
        { status: 400 },
      );
    }

    const { q, countryCode } = parsed.data;

    const url = new URL("https://geocoding-api.open-meteo.com/v1/search");

    url.searchParams.set("name", q);
    url.searchParams.set("count", "8");
    url.searchParams.set("language", "en");
    url.searchParams.set("format", "json");

    if (countryCode) {
      url.searchParams.set("countryCode", countryCode.toUpperCase());
    }

    const response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error("Open-Meteo geocoding error:", response.status);

      return NextResponse.json(
        {
          success: false,
          message: "Location search is temporarily unavailable.",
        },
        { status: 502 },
      );
    }

    const data: { results?: OpenMeteoLocation[] } = await response.json();

    const locations = (data.results ?? [])
      .filter(
        (item) =>
          Number.isFinite(item.latitude) &&
          Number.isFinite(item.longitude) &&
          Boolean(item.timezone),
      )
      .map((item) => ({
        id: item.id,
        name: item.name,
        region: item.admin1 ?? item.admin2 ?? "",
        country: item.country ?? "",
        countryCode: item.country_code ?? "",
        latitude: item.latitude,
        longitude: item.longitude,
        timezone: item.timezone!,
        label: [item.name, item.admin1, item.country]
          .filter(Boolean)
          .join(", "),
      }));

    return NextResponse.json(
      {
        success: true,
        locations,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      },
    );
  } catch (error) {
    console.error("Kundali location search error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to search locations. Please try again.",
      },
      { status: 500 },
    );
  }
}
