const Expense = require('../models/Expense');

// GET all expenses for logged in user
const getExpenses = async (req, res, next) => {
  try {
    const expenses = await Expense.find({ user: req.userId }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    next(err);
  }
};

// GET single expense
const getExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      const err = new Error('Expense not found');
      err.status = 404;
      throw err;
    }

    // Make sure expense belongs to logged in user
    if (expense.user.toString() !== req.userId) {
      const err = new Error('Not authorized');
      err.status = 403;
      throw err;
    }

    res.json(expense);
  } catch (err) {
    next(err);
  }
};

// CREATE expense
const createExpense = async (req, res, next) => {
  try {
    const { title, amount, category, date, notes } = req.body;

    if (!title || !amount || !category) {
      const err = new Error('Title, amount and category are required');
      err.status = 400;
      throw err;
    }

    const expense = await Expense.create({
      user: req.userId,
      title,
      amount,
      category,
      date,
      notes
    });

    res.status(201).json(expense);
  } catch (err) {
    next(err);
  }
};

// UPDATE expense
const updateExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      const err = new Error('Expense not found');
      err.status = 404;
      throw err;
    }

    if (expense.user.toString() !== req.userId) {
      const err = new Error('Not authorized');
      err.status = 403;
      throw err;
    }

    const updated = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// DELETE expense
const deleteExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      const err = new Error('Expense not found');
      err.status = 404;
      throw err;
    }

    if (expense.user.toString() !== req.userId) {
      const err = new Error('Not authorized');
      err.status = 403;
      throw err;
    }

    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getExpenses, getExpense, createExpense, updateExpense, deleteExpense };