// routes/bookRecommendations.js
const express = require("express");
const multer = require("multer");
const router = express.Router();
const supabase = require("../supabaseClient");

const upload = multer({
  storage: multer.memoryStorage(), // keep the file in memory, never touch Render's disk
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB cap, reasonable for a cover photo
});

router.post("/", upload.single("coverImage"), async (req, res) => {
  const { bookTitle, thoughts, submittedBy, isAnonymous } = req.body;
  const file = req.file;

  if (!bookTitle) {
    return res.status(400).json({ error: "bookTitle is required" });
  }

  let coverImageUrl = null;

  if (file) {
    const fileExt = file.originalname.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("book-covers")
      .upload(fileName, file.buffer, { contentType: file.mimetype });

    if (uploadError) {
      return res.status(500).json({ error: "Failed to upload cover image" });
    }

    const { data: publicUrlData } = supabase.storage
      .from("book-covers")
      .getPublicUrl(fileName);

    coverImageUrl = publicUrlData.publicUrl;
  }

  const anonymous = isAnonymous === "true" || isAnonymous === true;

  const { error: insertError } = await supabase
    .from("book_recommendations")
    .insert({
      book_title: bookTitle,
      cover_image_url: coverImageUrl,
      thoughts: thoughts || null,
      submitted_by: anonymous ? null : submittedBy || null,
      is_anonymous: anonymous,
    });

  if (insertError) {
    return res.status(500).json({ error: "Failed to save recommendation" });
  }

  res.status(201).json({ message: "Thanks for the recommendation!" });
});

router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("book_recommendations")
    .select(
      "id, book_title, cover_image_url, thoughts, submitted_by, is_anonymous, created_at",
    )
    .order("created_at", { ascending: false });

  if (error)
    return res.status(500).json({ error: "Failed to fetch recommendations" });

  res.json(
    data.map((r) => ({
      id: r.id,
      bookTitle: r.book_title,
      coverImageUrl: r.cover_image_url,
      thoughts: r.thoughts,
      submittedBy: r.is_anonymous ? null : r.submitted_by, // never leaks an anonymous name
      createdAt: r.created_at,
    })),
  );
});

module.exports = router;
