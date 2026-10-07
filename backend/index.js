const express = require("express");
const cors = require("cors");
const invitationsRouter = require("./routes/invitations");
const rsvpsRouter = require("./routes/rsvp");
const bookRecommendationsRouter = require("./routes/bookRecommendations");

const app = express();
app.use(express.json());
app.use(cors());

app.get("/health", (req, res) => res.status(200).send("OK"));
app.use("/invitations", invitationsRouter);
app.use("/rsvp", rsvpsRouter);
app.use("/book-recommendations", bookRecommendationsRouter);

app.listen(3001, () => console.log("Server running on port 3001"));
