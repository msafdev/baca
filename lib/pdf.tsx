import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
  pdf,
} from "@react-pdf/renderer";

import type { Portfolio } from "@/types/cv";

const styles = StyleSheet.create({
  page: {
    paddingHorizontal: 48,
    paddingVertical: 48,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: "#111",
    lineHeight: 1.5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  headerLeft: {
    flex: 1,
    paddingRight: 24,
  },
  headerName: {
    fontSize: 26,
    fontFamily: "Helvetica-Bold",
    marginBottom: 6,
    color: "#000",
    letterSpacing: 0.5,
    lineHeight: 1.05,
  },
  headerTitle: {
    fontSize: 11,
    color: "#666",
    fontFamily: "Helvetica",
    letterSpacing: 0.3,
    lineHeight: 1.3,
    marginTop: 2,
  },
  contactBox: {
    paddingLeft: 0,
  },
  contactItem: {
    fontSize: 9,
    color: "#555",
    marginBottom: 5,
    lineHeight: 1.3,
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    width: "100%",
    marginVertical: 14,
  },
  section: {
    marginBottom: 16,
  },
  heading: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: "#000",
    marginBottom: 8,
  },
  workItem: {
    fontSize: 10,
    color: "#111",
    marginBottom: 10,
    lineHeight: 1.5,
  },
  workItemTitle: {
    fontFamily: "Helvetica-Bold",
    marginBottom: 3,
    fontSize: 10,
    color: "#000",
  },
  workItemLine: {
    color: "#555",
    marginBottom: 2,
    fontSize: 9,
    lineHeight: 1.3,
  },
  item: {
    fontSize: 9.5,
    color: "#111",
    marginBottom: 6,
    lineHeight: 1.5,
  },
  itemMeta: {
    color: "#555",
    fontSize: 9,
  },
  link: {
    color: "#555",
    textDecoration: "underline",
  },
});

const formatDate = (value?: string) => {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
};

const formatRange = (from: string, to?: string) => {
  const formattedFrom = formatDate(from) ?? from;
  const formattedTo = to ? (formatDate(to) ?? to) : "Present";
  return `${formattedFrom} — ${formattedTo}`;
};

const normalizeUrl = (url: string) => {
  if (!url) return "";

  const trimmed = url.trim();
  if (!trimmed) return "";

  if (trimmed.toLowerCase().startsWith("mailto:")) {
    return trimmed.slice(7).trim();
  }

  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return `https://${trimmed}`;
  }

  return trimmed;
};

const getUrlDisplay = (url: string) => {
  if (!url) return "";
  const normalized = normalizeUrl(url);

  if (normalized.includes("@") && !normalized.startsWith("http")) {
    return normalized;
  }

  try {
    const urlObj = new URL(normalized);
    const host = urlObj.hostname.replace(/^www\./, "");
    const path = urlObj.pathname === "/" ? "" : urlObj.pathname;
    const search = urlObj.search || "";
    const result = `${host}${path}${search}`;
    return result || host;
  } catch {
    return normalized.replace(/^https?:\/\//, "");
  }
};

const shortenUrl = (url: string, maxLength = 40) => {
  if (!url || url.length <= maxLength) return url;

  const parts = url.split("/");
  let text = parts[0];

  for (let i = 1; i < parts.length; i++) {
    const next = `${text}/${parts[i]}`;
    if (next.length + 3 > maxLength) break;
    text = next;
  }

  return text.length < url.length
    ? `${text}...`
    : url.substring(0, maxLength - 3) + "...";
};

const getContactDisplayText = (entry: Portfolio["contact"][number]) => {
  const label = entry.label || "Contact";
  const rawValue = entry.value?.trim() ?? "";
  const rawUrl = entry.url?.trim() ?? "";
  const source = rawUrl || rawValue;

  if (!source) {
    return null;
  }

  return { label, source };
};

const renderContactLine = (
  contact: ReturnType<typeof getContactDisplayText>,
) => {
  if (!contact) {
    return null;
  }

  const displayValue = shortenUrl(getUrlDisplay(contact.source));

  return (
    <Text style={styles.contactItem} key={contact.label}>
      {contact.label}: {displayValue}
    </Text>
  );
};

const createDocument = (portfolio: Portfolio) => {
  const profile = portfolio.profile;
  const contactData = portfolio.contact
    .map(getContactDisplayText)
    .filter(Boolean);

  const buildBlock = (
    title: string,
    items: Array<{ title: string; lines: string[] }>,
  ) => (
    <View style={styles.section} key={title}>
      <Text style={styles.heading}>{title}</Text>
      {items.map((item) => (
        <View style={styles.workItem} key={`${title}-${item.title}`}>
          <Text style={styles.workItemTitle}>{item.title}</Text>
          {item.lines.map((line, index) => (
            <Text style={styles.workItemLine} key={`${item.title}-${index}`}>
              {line}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );

  const workItems = portfolio.work.slice(0, 6).map((entry) => ({
    title: `${entry.role} @ ${entry.company}`,
    lines: [
      formatRange(entry.range.from, entry.range.to),
      entry.location || "",
      entry.url ? shortenUrl(getUrlDisplay(entry.url)) : "",
    ].filter(Boolean),
  }));

  const educationItems = portfolio.education.slice(0, 6).map((entry) => ({
    title: `${entry.degree}, ${entry.school}`,
    lines: [
      `Duration: ${formatRange(entry.range.from, entry.range.to)}`,
      entry.location ? `Location: ${entry.location}` : "",
    ].filter(Boolean),
  }));

  const projectItems = portfolio.sideProjects.slice(0, 6).map((entry) => ({
    title: `${entry.title} (${entry.year})`,
    lines: [
      entry.subtitle || "",
      entry.url ? shortenUrl(getUrlDisplay(entry.url)) : "",
    ].filter(Boolean),
  }));

  const writingItems = portfolio.writing.slice(0, 6).map((entry) => ({
    title: `${entry.title} (${entry.year})`,
    lines: [
      entry.subtitle || "",
      entry.url ? shortenUrl(getUrlDisplay(entry.url)) : "",
    ].filter(Boolean),
  }));

  const speakingItems = portfolio.speaking.slice(0, 6).map((entry) => ({
    title: `${entry.title}`,
    lines: [
      `Date: ${formatDate(entry.date) ?? entry.date}`,
      entry.location ? `Location: ${entry.location}` : "",
      entry.subtitle || "",
      entry.url ? shortenUrl(getUrlDisplay(entry.url)) : "",
    ].filter(Boolean),
  }));

  return (
    <Document>
      <Page size="A4" wrap style={styles.page}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerName}>
              {profile.name || "Untitled Portfolio"}
            </Text>
            {profile.title ? (
              <Text style={styles.headerTitle}>{profile.title}</Text>
            ) : null}
          </View>
          <View style={styles.contactBox}>
            {contactData.map((contact) => renderContactLine(contact))}
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.heading}>About</Text>
          <Text style={styles.item}>{profile.about}</Text>
        </View>

        {workItems.length > 0 ? buildBlock("Experience", workItems) : null}
        {educationItems.length > 0
          ? buildBlock("Education", educationItems)
          : null}
        {projectItems.length > 0 ? buildBlock("Projects", projectItems) : null}
        {writingItems.length > 0 ? buildBlock("Writing", writingItems) : null}
        {speakingItems.length > 0
          ? buildBlock("Speaking", speakingItems)
          : null}
      </Page>
    </Document>
  );
};

export async function generatePortfolioPdf(
  portfolio: Portfolio,
): Promise<Uint8Array> {
  const document = createDocument(portfolio);
  const instance = pdf(document);
  const stream = await instance.toBuffer();

  // Collect chunks from the stream
  const chunks: Uint8Array[] = [];

  for await (const chunk of stream as AsyncIterable<Uint8Array>) {
    chunks.push(new Uint8Array(chunk));
  }

  // Combine chunks into a single Uint8Array
  const totalLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }

  return result;
}
