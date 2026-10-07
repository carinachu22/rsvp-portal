const supabase = require("../supabaseClient");

async function writeRsvp(rsvpId, invitationGuests, body) {
  const { lunchAttendees = [], dinnerAttendees = [] } = body;
  console.log("Lunch attendees", lunchAttendees);

  await supabase.from("rsvp_lunch_attendees").delete().eq("rsvp_id", rsvpId);
  await supabase.from("rsvp_dinner_attendees").delete().eq("rsvp_id", rsvpId);

  if (lunchAttendees.length > 0) {
    const { error: lunchError } = await supabase
      .from("rsvp_lunch_attendees")
      .insert(
        lunchAttendees.map((a) => {
          const invitedGuest = invitationGuests.find(
            (g) => g.id === a.invitedGuestId,
          );
          return {
            rsvp_id: rsvpId,
            invited_guest_id: a.isPlusOne ? null : a.invitedGuestId,
            name: a.isPlusOne ? a.name : invitedGuest?.name,
            is_plus_one: !!a.isPlusOne,
            dietary_preference: a.dietaryPreference || null,
          };
        }),
      );
    if (lunchError)
      console.error(
        "Lunch attendee insert failed:",
        JSON.stringify(lunchError, null, 2),
      );
  }

  if (dinnerAttendees.length > 0) {
    const { error: dinnerError } = await supabase
      .from("rsvp_dinner_attendees")
      .insert(
        dinnerAttendees.map((a) => {
          const invitedGuest = invitationGuests.find(
            (g) => g.id === a.invitedGuestId,
          );
          return {
            rsvp_id: rsvpId,
            invited_guest_id: a.invitedGuestId,
            name: invitedGuest?.name,
            dietary_preference: a.dietaryPreference || null,
          };
        }),
      );
    if (dinnerError)
      console.error(
        "Dinner attendee insert failed:",
        JSON.stringify(dinnerError, null, 2),
      );
  }
}

module.exports = writeRsvp;
