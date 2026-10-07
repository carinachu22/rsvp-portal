// scripts/importInvitations.js
require("dotenv").config();
const xlsx = require("xlsx");
const { createClient } = require("@supabase/supabase-js");
const ws = require("ws");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { realtime: { transport: ws } },
);

const FILE_PATH = process.argv[2] || "./invitations.xlsx";

function parseBoolean(value) {
  const normalized = String(value).trim().toLowerCase();
  return normalized === "yes" || normalized === "true" || normalized === "1";
}

function normalizeCode(rawCode) {
  return String(rawCode ?? "")
    .toUpperCase()
    .replace(/\s+/g, ""); // removes ALL whitespace, not just leading/trailing
}

async function run() {
  const workbook = xlsx.readFile(FILE_PATH);
  const sheetName = workbook.SheetNames[0];
  const rows = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

  if (rows.length === 0) {
    console.error("No rows found in the spreadsheet.");
    return;
  }

  // Group rows by invite code
  const groups = new Map();
  for (const row of rows) {
    const code = normalizeCode(row.invite_code);
    if (!code) {
      console.warn("Skipping row with no invite_code:", row);
      continue;
    }
    if (!groups.has(code)) groups.set(code, []);
    groups.get(code).push(row);
  }

  console.log(
    `Found ${groups.size} unique invitation codes across ${rows.length} rows.`,
  );

  for (const [code, guestRows] of groups) {
    // Flag (but don't fail on) inconsistent plus_ones_allowed within the same code
    const plusOnesValues = new Set(
      guestRows.map((r) => Number(r.plus_ones_allowed ?? 0)),
    );
    if (plusOnesValues.size > 1) {
      console.warn(
        `⚠ Code ${code} has inconsistent plus_ones_allowed values: ${[...plusOnesValues].join(", ")}. Using the first row's value.`,
      );
    }
    const plusOnesAllowed = Number(guestRows[0].plus_ones_allowed ?? 0);
    const hasDinnerAccess = guestRows.some((r) =>
      parseBoolean(r.invited_to_dinner),
    );

    // Skip codes that already exist, so re-running the script is safe
    const { data: existing } = await supabase
      .from("invitations")
      .select("id")
      .eq("code", code)
      .maybeSingle();

    if (existing) {
      console.log(`Skipping ${code} — already exists.`);
      continue;
    }

    const { data: invitation, error: invitationError } = await supabase
      .from("invitations")
      .insert({
        code,
        has_dinner_access: hasDinnerAccess,
        lunch_plus_ones_allowed: plusOnesAllowed,
      })
      .select("id")
      .single();

    if (invitationError) {
      console.error(
        `Failed to insert invitation ${code}:`,
        invitationError.message,
      );
      continue;
    }

    const guestInserts = guestRows.map((r) => ({
      invitation_id: invitation.id,
      name: String(r.guest_name ?? "").trim(),
      invited_to_dinner: parseBoolean(r.invited_to_dinner),
    }));

    const { error: guestsError } = await supabase
      .from("invited_guests")
      .insert(guestInserts);

    if (guestsError) {
      console.error(
        `Failed to insert guests for ${code}:`,
        guestsError.message,
      );
      continue;
    }

    console.log(`✓ Imported ${code} with ${guestInserts.length} guest(s).`);
  }

  console.log("Done.");
}

run();
