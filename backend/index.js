const express = require('express');
const invitationsRouter = require('./routes/invitations');
const rsvpsRouter = require('./routes/rsvp');

const app = express();
app.use(express.json());

app.use('/invitations', invitationsRouter);
app.use('/rsvp', rsvpsRouter);

app.listen(3001, () => console.log('Server running on port 3001'));