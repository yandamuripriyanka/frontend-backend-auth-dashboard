// task.routes.js
const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { createTask, getTasks, deleteTask } = require("../controllers/task.controller");
router.post("/", auth, createTask);
router.get("/", auth, getTasks);
router.delete("/:id", auth, deleteTask);
module.exports = router;
