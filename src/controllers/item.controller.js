const Item = require('../models/item.model');

// GET /items - Returns a list of all items
exports.getAllItems = async (req, res, next) => {
  try {
    const items = await Item.find();
    res.status(200).json(items);
  } catch (error) {
    next(error);
  }
};

// GET /items/:id - Returns details of a specific item by ID
exports.getItemById = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.status(200).json(item);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Item not found' });
    }
    next(error);
  }
};

// POST /items - Creates a new item
exports.createItem = async (req, res, next) => {
  try {
    const { name, description, price } = req.body;
    const newItem = await Item.create({ name, description, price });
    res.status(201).json(newItem);
  } catch (error) {
    next(error);
  }
};

// PUT /items/:id - Updates an existing item
exports.updateItem = async (req, res, next) => {
  try {
    const { name, description, price } = req.body;
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      { name, description, price },
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.status(200).json(updatedItem);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Item not found' });
    }
    next(error);
  }
};

// DELETE /items/:id - Deletes an item
exports.deleteItem = async (req, res, next) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.status(204).send();
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Item not found' });
    }
    next(error);
  }
};
