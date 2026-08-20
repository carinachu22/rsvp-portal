const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');
const getInvitationByCode = require('../lib/getInvitationByCode');
const validateRsvpPayload = require('../lib/validateRsvpPayload');
const writeRsvp = require('../lib/writeRsvp');

router.get('/:code', async (req, res) => {
  const invitation = await getInvitationByCode(req.params.code);
  if (!invitation) return res.status(404).json({ error: 'Invalid invitation code' });

  const { data: rsvp, error } = await supabase
    .from('rsvps')
    .select('id, submitter_name, submitter_email, submitter_phone, attending_mass, submitted_at, updated_at')
    .eq('invitation_id', invitation.id)
    .maybeSingle();

  if (error) return res.status(500).json({ error: 'Failed to fetch RSVP' });
  if (!rsvp) return res.status(404).json({ error: 'No RSVP submitted yet' });

  const { data: lunchAttendees } = await supabase
    .from('rsvp_lunch_attendees')
    .select('id, invited_guest_id, name, is_plus_one, dietary_preference')
    .eq('rsvp_id', rsvp.id);

  const { data: dinnerAttendees } = await supabase
    .from('rsvp_dinner_attendees')
    .select('id, invited_guest_id, dietary_preference')
    .eq('rsvp_id', rsvp.id);

  res.json({
    submitterName: rsvp.submitter_name,
    submitterEmail: rsvp.submitter_email,
    submitterPhone: rsvp.submitter_phone,
    attendingMass: rsvp.attending_mass,
    attendingLunch: lunchAttendees.length > 0,
    attendingDinner: dinnerAttendees.length > 0,
    lunchAttendees: lunchAttendees.map(a => ({
      id: a.id, invitedGuestId: a.invited_guest_id, name: a.name,
      isPlusOne: a.is_plus_one, dietaryPreference: a.dietary_preference,
    })),
    dinnerAttendees: dinnerAttendees.map(a => ({
      id: a.id, invitedGuestId: a.invited_guest_id, dietaryPreference: a.dietary_preference,
    })),
    submittedAt: rsvp.submitted_at,
    updatedAt: rsvp.updated_at,
  });
});

router.post('/:code', async (req, res) => {
  const invitation = await getInvitationByCode(req.params.code);
  if (!invitation) return res.status(404).json({ error: 'Invalid invitation code' });

  const { data: existing } = await supabase
    .from('rsvps').select('id').eq('invitation_id', invitation.id).maybeSingle();
  if (existing) return res.status(409).json({ error: 'RSVP already exists. Use PUT to update it.' });

  const errors = validateRsvpPayload(invitation, req.body);
  if (errors.length > 0) return res.status(400).json({ errors });

  const { submitterName, submitterEmail, submitterPhone, attendingMass } = req.body;

  const { data: newRsvp, error } = await supabase
    .from('rsvps')
    .insert({
      invitation_id: invitation.id,
      submitter_name: submitterName,
      submitter_email: submitterEmail,
      submitter_phone: submitterPhone,
      attending_mass: attendingMass,
    })
    .select('id').single();

  if (error) return res.status(500).json({ error: 'Failed to create RSVP' });

  await writeRsvp(newRsvp.id, invitation.guests, req.body);
  res.status(201).json({ message: 'RSVP submitted' });
});

router.put('/:code', async (req, res) => {
  const invitation = await getInvitationByCode(req.params.code);
  if (!invitation) return res.status(404).json({ error: 'Invalid invitation code' });

  const { data: existing } = await supabase
    .from('rsvps').select('id').eq('invitation_id', invitation.id).maybeSingle();
  if (!existing) return res.status(404).json({ error: 'No RSVP exists yet. Use POST to create one.' });

  const errors = validateRsvpPayload(invitation, req.body);
  if (errors.length > 0) return res.status(400).json({ errors });

  const { submitterName, submitterEmail, submitterPhone, attendingMass } = req.body;

  await supabase
    .from('rsvps')
    .update({
      submitter_name: submitterName,
      submitter_email: submitterEmail,
      submitter_phone: submitterPhone,
      attending_mass: attendingMass,
      updated_at: new Date().toISOString(),
    })
    .eq('id', existing.id);

  await writeRsvp(existing.id, invitation.guests, req.body);
  res.json({ message: 'RSVP updated' });
});

module.exports = router;