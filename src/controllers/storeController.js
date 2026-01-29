const { Store, User } = require('../models');

// Get user's store
exports.getMyStore = async (req, res) => {
  try {
    const store = await Store.findOne({
      where: { userId: req.user.id },
      include: ['user'],
    });

    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }

    res.json({
      success: true,
      data: store,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update user's store
exports.updateMyStore = async (req, res) => {
  try {
    const { name, description, address, phone, image } = req.body;

    let store = await Store.findOne({ where: { userId: req.user.id } });

    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }

    store = await store.update({
      name: name || store.name,
      description: description || store.description,
      address: address || store.address,
      phone: phone || store.phone,
      image: image || store.image,
    });

    res.json({
      success: true,
      message: 'Store updated successfully',
      data: store,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get store by store ID
exports.getStore = async (req, res) => {
  try {
    const { storeId } = req.params;

    const store = await Store.findByPk(storeId, {
      include: ['user', 'products'],
    });

    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }

    res.json({
      success: true,
      data: store,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all stores with pagination
exports.getAllStores = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { count, rows } = await Store.findAndCountAll({
      include: ['user'],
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
