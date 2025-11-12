const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("LEAD CAPTURED:", req.body);

    return res.status(200).json({
      success: true,
      message: "Lead captured successfully!",
    });
  } catch (error) {
    console.error("Lead capture error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;
