const express = require("express");
const router = express.Router();
const getInvitationByCode = require("../lib/getInvitationByCode");

router.get("/:code", async (req, res) => {
  const invitation = await getInvitationByCode(req.params.code);
  if (!invitation)
    return res.status(404).json({ error: "Invalid invitation code" });

  res.json({
    hasDinnerAccess: invitation.has_dinner_access,
    lunchPlusOnesAllowed: invitation.lunch_plus_ones_allowed,
    invitedGuests: invitation.guests,
  });
});

module.exports = router;
