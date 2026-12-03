const express = require("express");
const {
  registerUser,
  fetchUsers,
  loginUser,
  getUserById,
  updateUser,
} = require("../controllers/user.controller");
const verifyAuth = require("../middleware/auth.middleware");
const router = express.Router();

router.post("/register", registerUser);
router.get("/getUsers", verifyAuth, fetchUsers);
router.get("/getUser/:id", getUserById);
router.post("/login", loginUser);
router.put("/updateUser/:id", updateUser);
module.exports = router;

