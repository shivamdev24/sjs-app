export interface KundaliLocation {
  id: number;
  name: string;
  region: string;
  country: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  timezone: string;
  label: string;
}

export interface KundaliLocationResponse {
  success: boolean;
  locations?: KundaliLocation[];
  message?: string;
}

export interface FreeKundaliInput {
  birthDate: string;
  birthTime: string;
  latitude: number;
  longitude: number;
  timezone: number;
}

export interface KundaliPlanet {
  current_sign: number;
  fullDegree: number;
  normDegree: number;
  isRetro: boolean | string;
  house_number?: number;
  localized_name?: string;
  zodiac_sign_name?: string;
  zodiac_sign_lord?: string;
  nakshatra_name?: string;
  nakshatra_number?: number;
  nakshatra_pada?: number;
  degrees?: number;
  minutes?: number;
  seconds?: number;
}

export interface FreeKundaliChart {
  ascendant: KundaliPlanet;
  planets: Record<string, KundaliPlanet>;
  longitudes?: Record<string, number>;
  reference_sign?: string;
  julian_day_ut?: number;
  utc_datetime?: string;
}

export interface FreeKundaliResponse {
  success: boolean;
  chart?: FreeKundaliChart;
  message?: string;
}
