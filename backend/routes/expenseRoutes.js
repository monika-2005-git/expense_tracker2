const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// ➕ Add Expense
router.post("/add", async (req, res) => {
  try {
    const expense = await Expense.create(req.body);
    res.json(expense);
  } catch (err) {
    res.status(500).json(err);
  }
});

// 📥 Get Expenses
router.get("/", async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
});

// ❌ Delete Expense
router.delete("/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;