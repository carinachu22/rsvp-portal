require('dotenv').config();
const ws = require('ws');
const express = require('express');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    realtime: {
      transport: ws,
    },
  }
);

app.post('/invitations/lookup', async (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ error: 'code is required' });

  const { data: invitation, error } = await supabase
    .from('invitations')
    .select('id, code, has_dinner_access, lunch_plus_ones_allowed')
    .eq('code', code)
    .single();

  if (error || !invitation) {
    return res.status(404).json({ error: 'Invalid invitation code' });
  }

  const { data: guests } = await supabase
    .from('invited_guests')
    .select('id, name, invited_to_dinner')
    .eq('invitation_id', invitation.id);

  res.json({
    hasDinnerAccess: invitation.has_dinner_access,
    lunchPlusOnesAllowed: invitation.lunch_plus_ones_allowed,
    invitedGuests: guests,
  });
});

app.listen(3001, () => console.log('Server running on port 3001'));