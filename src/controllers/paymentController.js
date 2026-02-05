const { Payment, Order, User, sequelize } = require('../models');
const { Op } = require('sequelize');

/**
 * Create payment for order
 * POST /api/payments
 */
exports.createPayment = async (req, res) => {
  try {
    const { orderId, method = 'bank_transfer', gateway = 'demo' } = req.body;

    if (!orderId) {
      return res.status(400).json({ error: 'Order ID is required' });
    }

    // Get order
    const order = await Order.findByPk(orderId, { include: ['user'] });
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check authorization (user can only pay their own orders)
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    // Check if order already has successful payment
    const existingPayment = await Payment.findOne({
      where: { orderId, status: 'succeeded' },
    });

    if (existingPayment) {
      return res.status(400).json({ error: 'Order already has successful payment' });
    }

    // Create payment record
    const payment = await Payment.create({
      orderId,
      userId: req.user.id,
      amount: order.total,
      method,
      gateway,
      status: 'pending',
      reference: `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    });

    // Generate payment URL based on gateway
    let paymentData = { ...payment.get() };

    if (gateway === 'demo') {
      // Demo gateway - generate approval URL
      paymentData.paymentUrl = `${process.env.APP_URL || 'http://localhost:3000'}/api/payments/${payment.id}/approve?token=${Buffer.from(payment.id.toString()).toString('base64')}`;
    } else if (gateway === 'midtrans') {
      // Midtrans integration (stub)
      paymentData.paymentUrl = `https://app.sandbox.midtrans.com/payment/...`;
    } else if (gateway === 'stripe') {
      // Stripe integration (stub)
      paymentData.paymentUrl = `https://checkout.stripe.com/...`;
    }

    // Save payment URL
    payment.paymentUrl = paymentData.paymentUrl;
    await payment.save();

    res.status(201).json({
      success: true,
      message: 'Payment created successfully',
      data: payment,
      paymentUrl: payment.paymentUrl,
    });
  } catch (err) {
    console.error('Error creating payment:', err.message);
    res.status(400).json({ error: err.message });
  }
};

/**
 * Get payment by ID
 * GET /api/payments/:id
 */
exports.getPayment = async (req, res) => {
  try {
    const { id } = req.params;

    const payment = await Payment.findByPk(id, {
      include: [
        { model: Order, as: 'order' },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
      ],
    });

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    // Check authorization
    if (payment.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    res.json({
      success: true,
      data: payment,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * Get order payment
 * GET /api/payments/order/:orderId
 */
exports.getOrderPayment = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findByPk(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check authorization
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const payments = await Payment.findAll({
      where: { orderId },
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: payments,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * Approve payment (Demo gateway)
 * GET /api/payments/:id/approve
 */
exports.approvePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { token } = req.query;

    const payment = await Payment.findByPk(id);
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    // Update payment status
    payment.status = 'succeeded';
    payment.transactionId = `TXN-${Date.now()}`;
    payment.paidAt = new Date();
    await payment.save();

    // Update order status to confirmed
    const order = await Order.findByPk(payment.orderId);
    if (order) {
      order.status = 'confirmed';
      await order.save();
    }

    res.json({
      success: true,
      message: 'Payment approved successfully',
      data: {
        payment,
        order,
      },
    });
  } catch (err) {
    console.error('Error approving payment:', err.message);
    res.status(400).json({ error: err.message });
  }
};

/**
 * Handle payment webhook (from payment gateway)
 * POST /api/payments/webhook
 */
exports.handleWebhook = async (req, res) => {
  try {
    const { gateway } = req.body;
    const webhookData = req.body;

    console.log(`Received webhook from ${gateway}:`, webhookData);

    let paymentId, status, transactionId;

    if (gateway === 'midtrans') {
      // Midtrans webhook format
      paymentId = webhookData.order_id;
      transactionId = webhookData.transaction_id;
      status = webhookData.transaction_status === 'settlement' ? 'succeeded' : 'failed';
    } else if (gateway === 'stripe') {
      // Stripe webhook format
      const event = webhookData;
      if (event.type === 'charge.succeeded') {
        transactionId = event.data.object.id;
        status = 'succeeded';
        paymentId = event.data.object.metadata.payment_id;
      } else if (event.type === 'charge.failed') {
        status = 'failed';
        paymentId = event.data.object.metadata.payment_id;
      }
    }

    if (!paymentId) {
      return res.status(400).json({ error: 'Invalid webhook data' });
    }

    // Update payment
    const payment = await Payment.findByPk(paymentId);
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    payment.status = status;
    if (transactionId) payment.transactionId = transactionId;
    if (status === 'succeeded') {
      payment.paidAt = new Date();
    }
    await payment.save();

    // Update order if payment succeeded
    if (status === 'succeeded') {
      const order = await Order.findByPk(payment.orderId);
      if (order) {
        order.status = 'confirmed';
        await order.save();
      }
    }

    res.json({
      success: true,
      message: 'Webhook processed successfully',
    });
  } catch (err) {
    console.error('Error processing webhook:', err.message);
    res.status(400).json({ error: err.message });
  }
};

/**
 * Check payment status
 * GET /api/payments/:id/status
 */
exports.checkStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const payment = await Payment.findByPk(id, {
      include: [{ model: Order, as: 'order' }],
    });

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    // Check authorization
    if (payment.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const order = payment.order || (await Order.findByPk(payment.orderId));

    res.json({
      success: true,
      data: {
        paymentId: payment.id,
        paymentStatus: payment.status,
        orderStatus: order?.status || null,
        amount: payment.amount,
        transactionId: payment.transactionId,
        paidAt: payment.paidAt,
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * Cancel payment
 * POST /api/payments/:id/cancel
 */
exports.cancelPayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const payment = await Payment.findByPk(id);
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    // Check authorization
    if (payment.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    // Only cancel if not already succeeded
    if (payment.status === 'succeeded') {
      return res.status(400).json({ error: 'Cannot cancel completed payment' });
    }

    payment.status = 'cancelled';
    payment.failureReason = reason || 'Payment cancelled by user';
    await payment.save();

    res.json({
      success: true,
      message: 'Payment cancelled successfully',
      data: payment,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * Get user payments
 * GET /api/payments
 */
exports.getUserPayments = async (req, res) => {
  try {
    const { status, limit = 20, offset = 0 } = req.query;

    let whereClause = { userId: req.user.id };
    if (status) whereClause.status = status;

    const { count, rows } = await Payment.findAndCountAll({
      where: whereClause,
      include: [
        { model: Order, as: 'order' },
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        limit: parseInt(limit),
        offset: parseInt(offset),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * Get all payments (Admin only)
 * GET /api/payments/admin/all
 */
exports.getAllPayments = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin only' });
    }

    const { status, gateway, limit = 50, offset = 0 } = req.query;

    let whereClause = {};
    if (status) whereClause.status = status;
    if (gateway) whereClause.gateway = gateway;

    const { count, rows } = await Payment.findAndCountAll({
      where: whereClause,
      include: [
        { model: Order, as: 'order' },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        limit: parseInt(limit),
        offset: parseInt(offset),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
