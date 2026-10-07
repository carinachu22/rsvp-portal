function validateRsvpPayload(invitation, body) {
  const errors = [];
  const { lunchAttendees = [], dinnerAttendees = [] } = body;
  const attendingDinner = dinnerAttendees.length > 0;

  if (attendingDinner && !invitation.has_dinner_access) {
    errors.push("This invitation does not have dinner access.");
  }

  const guestIds = new Set(invitation.guests.map((g) => g.id));
  const dinnerEligibleIds = new Set(
    invitation.guests.filter((g) => g.invited_to_dinner).map((g) => g.id),
  );

  for (const attendee of dinnerAttendees) {
    if (!guestIds.has(attendee.invitedGuestId)) {
      errors.push("Dinner attendee is not part of this invitation.");
    } else if (!dinnerEligibleIds.has(attendee.invitedGuestId)) {
      errors.push(
        "Dinner attendee is not eligible for dinner (likely a lunch +1).",
      );
    }
  }

  const plusOneCount = lunchAttendees.filter((a) => a.isPlusOne).length;
  if (plusOneCount > invitation.lunch_plus_ones_allowed) {
    errors.push(
      `Too many lunch +1s: ${plusOneCount} submitted, ${invitation.lunch_plus_ones_allowed} allowed.`,
    );
  }

  for (const attendee of lunchAttendees) {
    if (!attendee.isPlusOne && !guestIds.has(attendee.invitedGuestId)) {
      errors.push("Lunch attendee is not part of this invitation.");
    }
    if (attendee.isPlusOne && !attendee.name) {
      errors.push("+1 lunch attendees must have a name.");
    }
  }

  return errors;
}

module.exports = validateRsvpPayload;
