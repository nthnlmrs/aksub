const express = require("express");
const { assignRole } = require("../controllers/user.controller");
const { authenticate, authorize } = require("../middleware/auth.middleware");

const router = express.Router();

router.put("/assign-role", authenticate, authorize("admin"), assignRole);

module.exports = router;
