const { Address, User } = require('../models');

// Create address for authenticated user
exports.create = async (req, res) => {
  try {
    const { label, recipientName, phone, addressLine, city, postalCode, isDefault } = req.body;

    if (!recipientName || !phone || !addressLine) {
      return res.status(400).json({ error: 'recipientName, phone and addressLine are required' });
    }

    // If marking default, unset other defaults
    if (isDefault) {
      await Address.update({ isDefault: false }, { where: { userId: req.user.id } });
    }

    const address = await Address.create({
      userId: req.user.id,
      label: label || null,
      recipientName,
      phone,
      addressLine,
      city: city || null,
      postalCode: postalCode || null,
      isDefault: !!isDefault,
    });

    res.status(201).json({ success: true, data: address });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// List user's addresses
exports.list = async (req, res) => {
  try {
    const addresses = await Address.findAll({ where: { userId: req.user.id }, order: [['isDefault', 'DESC'], ['createdAt', 'DESC']] });
    res.json({ success: true, data: addresses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single address (ensure ownership)
exports.get = async (req, res) => {
  try {
    const address = await Address.findByPk(req.params.id);
    if (!address) return res.status(404).json({ error: 'Address not found' });

    if (address.userId !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ error: 'You do not have permission to access this address' });
    }

    res.json({ success: true, data: address });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update address (owner only)
exports.update = async (req, res) => {
  try {
    const address = await Address.findByPk(req.params.id);
    if (!address) return res.status(404).json({ error: 'Address not found' });

    if (address.userId !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ error: 'You do not have permission to update this address' });
    }

    const { label, recipientName, phone, addressLine, city, postalCode, isDefault } = req.body;

    if (isDefault) {
      await Address.update({ isDefault: false }, { where: { userId: address.userId } });
    }

    const updated = await address.update({
      label: label !== undefined ? label : address.label,
      recipientName: recipientName !== undefined ? recipientName : address.recipientName,
      phone: phone !== undefined ? phone : address.phone,
      addressLine: addressLine !== undefined ? addressLine : address.addressLine,
      city: city !== undefined ? city : address.city,
      postalCode: postalCode !== undefined ? postalCode : address.postalCode,
      isDefault: isDefault !== undefined ? !!isDefault : address.isDefault,
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete address (owner only)
exports.remove = async (req, res) => {
  try {
    const address = await Address.findByPk(req.params.id);
    if (!address) return res.status(404).json({ error: 'Address not found' });

    if (address.userId !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ error: 'You do not have permission to delete this address' });
    }

    await address.destroy();
    res.json({ success: true, message: 'Address deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
