const { Category } = require('../models');
const { Op } = require('sequelize');

// Create category (admin only)
exports.create = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Category name is required' });
    }

    // Check for duplicate
    const existing = await Category.findOne({ where: { name } });
    if (existing) {
      return res.status(400).json({ error: 'Category with this name already exists' });
    }

    const category = await Category.create({
      name,
      description: description || null,
      createdByAdmin: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: category,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all categories with pagination
exports.list = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where.name = { [Op.like]: `%${search}%` };
    }

    const { count, rows } = await Category.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single category
exports.get = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id, {
      include: ['products'],
    });

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json({
      success: true,
      data: category,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update category (admin only)
exports.update = async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    // Check for duplicate name
    if (name && name !== category.name) {
      const existing = await Category.findOne({ where: { name } });
      if (existing) {
        return res.status(400).json({ error: 'Category with this name already exists' });
      }
    }

    const updatedCategory = await category.update({
      name: name || category.name,
      description: description !== undefined ? description : category.description,
    });

    res.json({
      success: true,
      message: 'Category updated successfully',
      data: updatedCategory,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete category (admin only)
exports.remove = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    await category.destroy();

    res.json({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
