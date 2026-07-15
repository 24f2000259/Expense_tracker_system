const express = require("express");
const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const {

    addSaving,
    getSavings,
    updateSaving
} = require("../controllers/savingController");
router.post(
    "/",
    authMiddleware,
    addSaving
);
router.get(
    "/",
    authMiddleware,
    getSavings
);
router.put(
    "/:id",
    authMiddleware,
    updateSaving
);
module.exports = router;