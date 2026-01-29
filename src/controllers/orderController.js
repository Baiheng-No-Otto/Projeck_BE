const { Order, OrderItem, Product, User, ProductLog, sequelize } = require('../models');

// Create order (user order for products)
exports.create = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must include items' });
    }

    // Calculate total and validate items
    let total = 0;
    const itemsWithPrice = [];

    for (const it of items) {
      const product = await Product.findByPk(it.productId);
      if (!product) {
        return res.status(400).json({ error: `Product ${it.productId} not found` });
      }

      const quantity = parseInt(it.quantity, 10) || 1;
      if (quantity > product.stock) {
        return res.status(400).json({ error: `Product ${product.name} has insufficient stock` });
      }

      const price = parseFloat(product.price);
      total += price * quantity;
      itemsWithPrice.push({
        productId: product.id,
        quantity,
        price,
        product,
      });
    }

    // Create order
    const order = await Order.create({
      userId: req.user.id,
      total,
      status: 'pending',
    });

    // Create order items and product logs
    for (const it of itemsWithPrice) {
      await OrderItem.create({
        orderId: order.id,
        productId: it.productId,
        quantity: it.quantity,
        price: it.price,
      });

      // Log product data at time of transaction
      await ProductLog.create({
        productId: it.productId,
        orderId: order.id,
        name: it.product.name,
        description: it.product.description,
        price: it.price,
        quantity: it.quantity,
      });

      // Update product stock
      await it.product.update({
        stock: it.product.stock - it.quantity,
      });
    }

    const createdOrder = await Order.findByPk(order.id, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }],
        },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
      ],
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: createdOrder,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all orders (user sees only theirs, admin sees all)
exports.list = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;

    const where = {};

    // If not admin, only show user's own orders
    if (!req.user?.isAdmin) {
      where.userId = req.user.id;
    }

    if (status) {
      where.status = status;
    }

    const { count, rows } = await Order.findAndCountAll({
      where,
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }],
        },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
      ],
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

// Get single order
exports.get = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }],
        },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: ProductLog, as: 'logs' },
      ],
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check ownership (user can only see their own orders)
    if (order.userId !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ error: 'You do not have permission to view this order' });
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update order status (admin only)
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(', ')}` });
    }

    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const updatedOrder = await order.update({ status });

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: updatedOrder,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get product logs for specific order
exports.getOrderLogs = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findByPk(orderId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check ownership
    if (order.userId !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ error: 'You do not have permission to view this order' });
    }

    const logs = await ProductLog.findAll({
      where: { orderId: parseInt(orderId) },
      include: [{ model: Product, as: 'product' }],
      order: [['loggedAt', 'DESC']],
    });

    res.json({
      success: true,
      data: logs,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
