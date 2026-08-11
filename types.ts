/** A charitable case eligible for sponsorship. */
export interface Case {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "Open" | "Funded" | "Closed" | string;
  goalAmount: number;
  raisedAmount: number;
  location: string;
  imageUrl: string;
}

/** A sponsor's commitment toward a specific case. */
export interface SponsorItem {
  id: string;
  caseId: string;
  caseTitle: string;
  sponsorName: string;
  amount: number;
  frequency: "One-time" | "Monthly" | "Annual" | string;
  startDate: string;
  status: "Active" | "Completed" | "Pending" | string;
}

/** A general or directed contribution record. */
export interface ContributionRecord {
  id: string;
  contributorName: string;
  email: string;
  amount: number;
  contributionType: "General" | "Case" | "Emergency" | string;
  caseId: string;
  date: string;
  notes: string;
}

/** Aggregated homepage statistics derived from sheet data. */
export interface HomePageStats {
  activeCases: number;
  totalRaised: number;
  totalContributors: number;
  fundedCases: number;
}
