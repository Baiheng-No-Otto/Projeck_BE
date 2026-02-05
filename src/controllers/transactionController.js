const { success, error } = require('../utils/response');

// Generate unique transaction number
const generateTransactionNumber = async () => {
  const { Transaction, sequelize } = require('../models');
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  
  const lastTrx = await Transaction.findOne({
    where: sequelize.where(
      sequelize.fn('DATE', sequelize.col('createdAt')),
      '=',
      date.toISOString().split('T')[0]
    ),
    order: [['id', 'DESC']]
  });
  
  const sequence = (lastTrx ? parseInt(lastTrx.transactionNumber.split('_')[2]) + 1 : 1)
    .toString()
    .padStart(5, '0');
  
  return `TRX_${dateStr}_${sequence}`;
};

// Create transaction
exports.createTransaction = async (req, res) => {
  try {
    const { Transaction, Order, User } = require('../models');
    const { orderId, amount, gateway, method, type, metadata, notes } = req.body;
    const userId = req.user.id;

    // Validate order exists
    const order = await Order.findByPk(orderId, {
      include: [{ model: User, as: 'user' }]
    });

    if (!order) {
      return error(res, 'Order not found', 404);
    }

    // Verify ownership
    if (order.userId !== userId && req.user.role !== 'admin') {
      return error(res, 'Unauthorized access', 403);
    }

    // Generate transaction number
    const transactionNumber = await generateTransactionNumber();

    // Create transaction
    const transaction = await Transaction.create({
      transactionNumber,
      orderId,
      userId,
      storeId: order.storeId,
      amount: amount || order.total,
      gateway: gateway || 'demo',
      method,
      type: type || 'payment',
      status: 'pending',
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      metadata: metadata || {},
      notes
    });

    return success(res, transaction, 'Transaction created successfully', 201);
  } catch (err) {
    console.error(err);
    return error(res, err.message, 500);
  }
};

// Get all transactions (admin)
exports.getAllTransactions = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, gateway, userId, orderId } = req.query;

    if (req.user.role !== 'admin') {
      return error(res, 'Admin access required', 403);
    }

    const offset = (page - 1) * limit;
    const where = {};

    if (status) where.status = status;
    if (gateway) where.gateway = gateway;
    if (userId) where.userId = userId;
    if (orderId) where.orderId = orderId;

    const { count, rows } = await Transaction.findAndCountAll({
      where,
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: Order, as: 'order', attributes: ['id', 'status', 'total'] },
        { model: Store, as: 'store', attributes: ['id', 'name'] }
      ],
      offset,
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']]
    });

    const pagination = {
      total: count,
      pages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      perPage: parseInt(limit)
    };

    return success(res, { transactions: rows, pagination }, 'Transactions retrieved', 200);
  } catch (err) {
    console.error(err);
    return error(res, err.message, 500);
  }
};

// Get user transactions
exports.getUserTransactions = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, gateway } = req.query;
    const userId = req.user.id;

    const offset = (page - 1) * limit;
    const where = { userId };

    if (status) where.status = status;
    if (gateway) where.gateway = gateway;

    const { count, rows } = await Transaction.findAndCountAll({
      where,
      include: [
        { model: Order, as: 'order', attributes: ['id', 'status', 'total'] },
        { model: Store, as: 'store', attributes: ['id', 'name'] }
      ],
      offset,
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']]
    });

    const pagination = {
      total: count,
      pages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      perPage: parseInt(limit)
    };

    return success(res, { transactions: rows, pagination }, 'User transactions retrieved', 200);
  } catch (err) {
    console.error(err);
    return error(res, err.message, 500);
  }
};

// Get transaction by ID
exports.getTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await Transaction.findByPk(id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: Order, as: 'order' },
        { model: Store, as: 'store', attributes: ['id', 'name'] }
      ]
    });

    if (!transaction) {
      return error(res, 'Transaction not found', 404);
    }

    // Verify access
    if (transaction.userId !== req.user.id && req.user.role !== 'admin') {
      return error(res, 'Unauthorized access', 403);
    }

    return success(res, transaction, 'Transaction retrieved', 200);
  } catch (err) {
    console.error(err);
    return error(res, err.message, 500);
  }
};

// Get transaction by transaction number
exports.getByTransactionNumber = async (req, res) => {
  try {
    const { transactionNumber } = req.params;

    const transaction = await Transaction.findOne({
      where: { transactionNumber },
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: Order, as: 'order' },
        { model: Store, as: 'store', attributes: ['id', 'name'] }
      ]
    });

    if (!transaction) {
      return error(res, 'Transaction not found', 404);
    }

    // Verify access
    if (transaction.userId !== req.user.id && req.user.role !== 'admin') {
      return error(res, 'Unauthorized access', 403);
    }

    return success(res, transaction, 'Transaction retrieved', 200);
  } catch (err) {
    console.error(err);
    return error(res, err.message, 500);
  }
};

// Update transaction status
exports.updateTransactionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, transactionId, referenceNumber, failureReason, notes } = req.body;

    if (req.user.role !== 'admin') {
      return error(res, 'Admin access required', 403);
    }

    const transaction = await Transaction.findByPk(id);

    if (!transaction) {
      return error(res, 'Transaction not found', 404);
    }

    // Update transaction
    await transaction.update({
      status,
      transactionId: transactionId || transaction.transactionId,
      referenceNumber: referenceNumber || transaction.referenceNumber,
      failureReason: failureReason || transaction.failureReason,
      notes: notes || transaction.notes,
      processedAt: status !== 'pending' ? new Date() : transaction.processedAt,
      settledAt: status === 'succeeded' ? new Date() : transaction.settledAt
    });

    // Auto-update order status if transaction succeeded
    if (status === 'succeeded') {
      const order = await Order.findByPk(transaction.orderId);
      if (order && order.status === 'pending') {
        await order.update({ status: 'confirmed' });
      }
    }

    // Auto-update order status if transaction failed
    if (status === 'failed' || status === 'cancelled') {
      const order = await Order.findByPk(transaction.orderId);
      if (order && order.status === 'pending') {
        await order.update({ status: 'cancelled' });
      }
    }

    const updated = await Transaction.findByPk(id, {
      include: [
        { model: Order, as: 'order' },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] }
      ]
    });

    return success(res, updated, 'Transaction status updated', 200);
  } catch (err) {
    console.error(err);
    return error(res, err.message, 500);
  }
};

// Get transaction statistics
exports.getStatistics = async (req, res) => {
  try {
    const { startDate, endDate, gateway, status } = req.query;
    const userId = req.user.id;

    const where = { userId };

    if (startDate && endDate) {
      where.createdAt = sequelize.where(
        sequelize.col('createdAt'),
        'BETWEEN',
        new Date(startDate),
        new Date(endDate)
      );
    }

    if (gateway) where.gateway = gateway;
    if (status) where.status = status;

    // Get transactions
    const transactions = await Transaction.findAll({ where });

    // Calculate statistics
    const stats = {
      totalTransactions: transactions.length,
      totalAmount: transactions.reduce((sum, t) => sum + parseFloat(t.amount), 0),
      succeededAmount: transactions
        .filter(t => t.status === 'succeeded')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0),
      failedAmount: transactions
        .filter(t => t.status === 'failed')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0),
      byStatus: {},
      byGateway: {},
      byMethod: {}
    };

    // Count by status
    ['pending', 'processing', 'succeeded', 'failed', 'cancelled'].forEach(s => {
      stats.byStatus[s] = transactions.filter(t => t.status === s).length;
    });

    // Count by gateway
    ['demo', 'midtrans', 'stripe', 'paypal', 'manual'].forEach(g => {
      stats.byGateway[g] = transactions.filter(t => t.gateway === g).length;
    });

    // Count by method
    ['credit_card', 'debit_card', 'bank_transfer', 'e_wallet', 'cash'].forEach(m => {
      stats.byMethod[m] = transactions.filter(t => t.method === m).length;
    });

    stats.successRate = transactions.length > 0 
      ? ((stats.byStatus.succeeded / transactions.length) * 100).toFixed(2) + '%'
      : '0%';

    return success(res, stats, 'Transaction statistics retrieved', 200);
  } catch (err) {
    console.error(err);
    return error(res, err.message, 500);
  }
};

// Get transaction by order
exports.getOrderTransactions = async (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user.id;

    // Verify order ownership
    const order = await Order.findByPk(orderId);
    if (!order) {
      return error(res, 'Order not found', 404);
    }

    if (order.userId !== userId && req.user.role !== 'admin') {
      return error(res, 'Unauthorized access', 403);
    }

    const transactions = await Transaction.findAll({
      where: { orderId },
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: Store, as: 'store', attributes: ['id', 'name'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    return success(res, transactions, 'Order transactions retrieved', 200);
  } catch (err) {
    console.error(err);
    return error(res, err.message, 500);
  }
};

// Delete transaction (admin only)
exports.deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== 'admin') {
      return error(res, 'Admin access required', 403);
    }

    const transaction = await Transaction.findByPk(id);

    if (!transaction) {
      return error(res, 'Transaction not found', 404);
    }

    // Only allow deleting pending transactions
    if (transaction.status !== 'pending') {
      return error(res, 'Can only delete pending transactions', 400);
    }

    await transaction.destroy();

    return success(res, null, 'Transaction deleted', 200);
  } catch (err) {
    console.error(err);
    return error(res, err.message, 500);
  }
};
