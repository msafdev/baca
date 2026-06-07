import { formatYear } from "@/lib/date";
import { selectAvatarSource } from "@/lib/utils";
import { COUNTRIES } from "@/types/country";
import type { ContactEntry, DateRange, Portfolio } from "@/types/cv";

export const formatDateRange = (
  range: DateRange,
  presentLabel = "Now",
): string => {
  if (!range.from) return "";

  const fromYear = formatYear(range.from);
  const toYear = range.to ? formatYear(range.to) : presentLabel;

  return `${fromYear} - ${toYear}`;
};

type ProfileBasics = {
  location: string | null;
  avatarSrc?: string;
  avatarAlt: string;
  initials: string;
  summary: string;
};

export const getProfileBasics = (
  profile: Portfolio["profile"],
): ProfileBasics => {
  const country =
    COUNTRIES.find((candidate) => candidate.value === profile.location) ?? null;
  const location = country?.label ?? profile.location ?? null;

  const avatar = selectAvatarSource(profile.avatar);
  const avatarSrc =
    avatar?.src && avatar.src.trim().length > 0 ? avatar.src : undefined;
  const avatarAlt =
    avatar?.alt && avatar.alt.trim().length > 0 ? avatar.alt : profile.name;

  const initials =
    profile.name
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("")
      .slice(0, 2) || "??";

  const summary = typeof profile.about === "string" ? profile.about.trim() : "";

  return { location, avatarSrc, avatarAlt, initials, summary };
};

export const normalizeContactEntries = (
  contact: Portfolio["contact"],
): ContactEntry[] => {
  if (!Array.isArray(contact)) return [];

  return contact.filter(
    (entry) =>
      entry && typeof entry.value === "string" && entry.value.trim().length > 0,
  );
};

export const normalizeExternalUrl = (url?: string) => {
  if (!url) return undefined;
  if (url.startsWith("http") || url.startsWith("mailto:")) return url;
  return `https://${url}`;
};

export const formatIntToRoman = (num: number): string => {
  const values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  const symbols = [
    "M",
    "CM",
    "D",
    "CD",
    "C",
    "XC",
    "L",
    "XL",
    "X",
    "IX",
    "V",
    "IV",
    "I",
  ];

  let result = "";

  for (let i = 0; i < values.length; i++) {
    while (num >= values[i]) {
      result += symbols[i];
      num -= values[i];
    }
  }

  return result;
};

export const hasPortfolioEntries = <T>(entries?: T[] | null): entries is T[] =>
  Array.isArray(entries) && entries.length > 0;
