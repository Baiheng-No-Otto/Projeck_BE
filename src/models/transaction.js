module.exports = (sequelize, DataTypes) => {
  const Transaction = sequelize.define('Transaction', {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      autoIncrement: true
    },
    transactionNumber: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false,
      comment: 'Unique transaction identifier (TRX_YYYYMMDD_XXXXX)'
    },
    orderId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: 'Orders',
        key: 'id'
      },
      comment: 'Reference to Order'
    },
    paymentId: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Reference to Payment record'
    },
    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      },
      comment: 'User who made the transaction'
    },
    storeId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      references: {
        model: 'Stores',
        key: 'id'
      },
      comment: 'Store that receives the transaction'
    },
    amount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      comment: 'Transaction amount'
    },
    currency: {
      type: DataTypes.STRING(3),
      defaultValue: 'IDR',
      comment: 'Currency code (IDR, USD, etc)'
    },
    gateway: {
      type: DataTypes.ENUM('demo', 'midtrans', 'stripe', 'paypal', 'manual'),
      defaultValue: 'demo',
      comment: 'Payment gateway used'
    },
    method: {
      type: DataTypes.ENUM('credit_card', 'debit_card', 'bank_transfer', 'e_wallet', 'cash'),
      allowNull: false,
      comment: 'Payment method used'
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'succeeded', 'failed', 'cancelled'),
      defaultValue: 'pending',
      comment: 'Transaction status'
    },
    type: {
      type: DataTypes.ENUM('payment', 'refund', 'adjustment', 'chargeback'),
      defaultValue: 'payment',
      comment: 'Type of transaction'
    },
    transactionId: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Gateway transaction ID'
    },
    referenceNumber: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Bank reference number for transfers'
    },
    failureReason: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Reason for transaction failure'
    },
    metadata: {
      type: DataTypes.JSON,
      defaultValue: {},
      comment: 'Additional metadata (bank name, card last 4 digits, etc)'
    },
    ipAddress: {
      type: DataTypes.STRING(45),
      allowNull: true,
      comment: 'IP address of transaction initiator'
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'User agent of transaction initiator'
    },
    processedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'When transaction was processed'
    },
    settledAt: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'When transaction was settled'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Internal notes about transaction'
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    timestamps: true,
    tableName: 'Transactions',
    indexes: [
      { fields: ['transactionNumber'] },
      { fields: ['orderId'] },
      { fields: ['userId'] },
      { fields: ['storeId'] },
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['userId', 'createdAt'] }
    ]
  });

  return Transaction;
};
