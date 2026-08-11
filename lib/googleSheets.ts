import { google } from "googleapis";
import type { Case, ContributionRecord, HomePageStats, SponsorItem } from "@/types";

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets.readonly"];

function getAuthClient() {
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!clientEmail || !privateKey || !sheetId) {
    throw new Error(
      "Missing Google Sheets credentials. Set GOOGLE_SHEETS_CLIENT_EMAIL, GOOGLE_SHEETS_PRIVATE_KEY, and GOOGLE_SHEET_ID in .env.local"
    );
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: SCOPES,
  });

  return { auth, sheetId };
}

function parseNumber(value: string | undefined): number {
  if (!value) return 0;
  const parsed = Number(String(value).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function rowsToObjects<T>(
  rows: string[][],
  mapper: (row: Record<string, string>, index: number) => T
): T[] {
  if (rows.length < 2) return [];

  const headers = rows[0].map((header) => header.trim());
  return rows.slice(1).flatMap((row, index) => {
    if (row.every((cell) => !cell?.trim())) return [];

    const record: Record<string, string> = {};
    headers.forEach((header, colIndex) => {
      record[header] = row[colIndex]?.trim() ?? "";
    });

    return [mapper(record, index)];
  });
}

export async function fetchSheetRange(range: string): Promise<string[][]> {
  const { auth, sheetId } = getAuthClient();
  const sheets = google.sheets({ version: "v4", auth });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range,
  });

  return (response.data.values as string[][]) ?? [];
}

export async function fetchCases(): Promise<Case[]> {
  const rows = await fetchSheetRange("Cases!A:I");

  return rowsToObjects(rows, (row) => ({
    id: row["ID"] || row["Id"] || "",
    title: row["Title"] || "",
    description: row["Description"] || "",
    category: row["Category"] || "",
    status: row["Status"] || "Open",
    goalAmount: parseNumber(row["GoalAmount"] || row["Goal Amount"]),
    raisedAmount: parseNumber(row["RaisedAmount"] || row["Raised Amount"]),
    location: row["Location"] || "",
    imageUrl: row["ImageUrl"] || row["Image URL"] || "",
  }));
}

export async function fetchSponsorItems(): Promise<SponsorItem[]> {
  const rows = await fetchSheetRange("SponsorItems!A:H");

  return rowsToObjects(rows, (row) => ({
    id: row["ID"] || row["Id"] || "",
    caseId: row["CaseID"] || row["Case ID"] || "",
    caseTitle: row["CaseTitle"] || row["Case Title"] || "",
    sponsorName: row["SponsorName"] || row["Sponsor Name"] || "",
    amount: parseNumber(row["Amount"]),
    frequency: row["Frequency"] || "One-time",
    startDate: row["StartDate"] || row["Start Date"] || "",
    status: row["Status"] || "Active",
  }));
}

export async function fetchContributionRecords(): Promise<ContributionRecord[]> {
  const rows = await fetchSheetRange("Contributions!A:H");

  return rowsToObjects(rows, (row) => ({
    id: row["ID"] || row["Id"] || "",
    contributorName: row["ContributorName"] || row["Contributor Name"] || "",
    email: row["Email"] || "",
    amount: parseNumber(row["Amount"]),
    contributionType: row["Type"] || row["ContributionType"] || "General",
    caseId: row["CaseID"] || row["Case ID"] || "",
    date: row["Date"] || "",
    notes: row["Notes"] || "",
  }));
}

export async function fetchHomePageStats(): Promise<HomePageStats> {
  const [cases, contributions] = await Promise.all([
    fetchCases(),
    fetchContributionRecords(),
  ]);

  const activeCases = cases.filter(
    (item) => item.status.toLowerCase() === "open"
  ).length;
  const fundedCases = cases.filter(
    (item) => item.status.toLowerCase() === "funded"
  ).length;
  const totalRaised =
    cases.reduce((sum, item) => sum + item.raisedAmount, 0) +
    contributions.reduce((sum, item) => sum + item.amount, 0);
  const uniqueContributors = new Set(
    contributions.map((item) => item.contributorName.toLowerCase()).filter(Boolean)
  );

  return {
    activeCases,
    fundedCases,
    totalRaised,
    totalContributors: uniqueContributors.size,
  };
}
