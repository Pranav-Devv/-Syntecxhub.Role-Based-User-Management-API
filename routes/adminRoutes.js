const express = require("express");
const router = express.Router();
const User = require("../models/User");

const auth = require("../middleware/auth");
const role = require("../middleware/role");

// Block user
router.put("/block/:id", auth, role("admin"), async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { isBlocked: true });
  res.send("User blocked");
});

// Promote to admin
router.put("/promote/:id", auth, role("admin"), async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { role: "admin" });
  res.send("User promoted");
});

module.exports = router;