const supabase = require("../supabaseClient");

async function getInvitationByCode(code) {
  const { data: invitation, error } = await supabase
    .from("invitations")
    .select("id, code, has_dinner_access, lunch_plus_ones_allowed")
    .eq("code", code)
    .single();

  if (error || !invitation) return null;

  const { data: guests } = await supabase
    .from("invited_guests")
    .select("id, name, invited_to_dinner")
    .eq("invitation_id", invitation.id);

  return { ...invitation, guests: guests || [] };
}

module.exports = getInvitationByCode;
