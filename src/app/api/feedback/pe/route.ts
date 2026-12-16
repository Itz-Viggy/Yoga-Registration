import { NextRequest, NextResponse } from "next/server";
import { Common, google } from "googleapis";

export async function POST(req: NextRequest) {
  const feedback = await req.json().catch(() => null);
  if (!feedback || typeof feedback !== "object" || Array.isArray(feedback)) {
    return NextResponse.json({ error: "Invalid feedback request." }, { status: 400 });
  }

  const { GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID } = process.env;
  if (!GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) {
    console.error("PE feedback is missing Google Sheets configuration", {
      hasClientEmail: Boolean(GOOGLE_CLIENT_EMAIL),
      hasPrivateKey: Boolean(GOOGLE_PRIVATE_KEY),
      hasSpreadsheetId: Boolean(GOOGLE_SHEET_ID),
    });
    return NextResponse.json({ error: "Unable to save feedback." }, { status: 500 });
  }

  const { name, gender, likedBest, improvements, rating, suggestions } = feedback;
  const submissionDate = new Date().toLocaleString("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: GOOGLE_CLIENT_EMAIL,
        private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });
    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEET_ID,
      range: "'PE Feedback'!A2:G",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[submissionDate, name, gender, likedBest, improvements, rating, suggestions]],
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    // Google request errors may include credentials and submitted feedback.
    console.error("PE feedback Google Sheets append failed", {
      status: error instanceof Common.GaxiosError ? error.response?.status : undefined,
      code: error instanceof Error && "code" in error ? error.code : undefined,
    });
    return NextResponse.json({ error: "Unable to save feedback." }, { status: 500 });
  }
}
