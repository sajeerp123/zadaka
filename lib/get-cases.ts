export interface CaseItem {
    applicationId: string;
    submittedAt: string;
    category: string;
    area: string;
    caseSummary: string;
    amount: string;
    date: string;
    action: "Interested" | "Booked" | "Completed" | string;
  }
  
  const SPREADSHEET_ID = "19yVLiwrRWfIg9PWt87KMb6xiaZMhCjOL3289DCo06fQ";
  const SHEET_NAME = "Cases";
  
  export async function fetchCases(): Promise<CaseItem[]> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // Extended timeout to 10 seconds
  
    try {
      const url = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(
        SHEET_NAME
      )}`;
  
      const response = await fetch(url, {
        signal: controller.signal,
        next: { revalidate: 30 }, // Caches data for 30s to make page loads super fast
      });
  
      clearTimeout(timeoutId);
  
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
  
      const text = await response.text();
      const jsonMatch = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);/);
      if (!jsonMatch || !jsonMatch[1]) {
        throw new Error("Invalid response format from Google Sheets");
      }
  
      const data = JSON.parse(jsonMatch[1]);
      const rows = data.table.rows || [];
  
      return rows
        .map((row: any) => {
          const c = row.c || [];
          return {
            applicationId: c[0]?.v ? String(c[0].v).trim() : "",
            submittedAt: c[1]?.v ? String(c[1].v).trim() : "",
            category: c[2]?.v ? String(c[2].v).trim() : "",
            area: c[3]?.v ? String(c[3].v).trim() : "",
            caseSummary: c[4]?.v ? String(c[4].v).trim() : "",
            amount: c[5]?.v !== undefined ? String(c[5].v).trim() : "",
            date: c[6]?.f || (c[6]?.v ? String(c[6].v).trim() : ""),
            action: c[7]?.v ? String(c[7].v).trim() : "Interested",
          };
        })
        .filter((item: CaseItem) => item.applicationId.length > 0);
    } catch (error) {
      clearTimeout(timeoutId);
      console.error("Error fetching cases from Google Sheet:", error);
      return [];
    }
  }