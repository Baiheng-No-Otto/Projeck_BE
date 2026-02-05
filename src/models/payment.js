module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define(
    'Payment',
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      orderId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
          model: 'Orders',
          key: 'id',
        },
      },
      userId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
      },
      amount: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false,
      },
      currency: {
        type: DataTypes.STRING(3),
        allowNull: false,
        defaultValue: 'IDR',
      },
      method: {
        type: DataTypes.ENUM('credit_card', 'debit_card', 'bank_transfer', 'e_wallet', 'cash'),
        allowNull: false,
        defaultValue: 'bank_transfer',
      },
      gateway: {
        type: DataTypes.ENUM('stripe', 'midtrans', 'paypal', 'manual', 'demo'),
        allowNull: false,
        defaultValue: 'demo',
      },
      status: {
        type: DataTypes.ENUM('pending', 'processing', 'succeeded', 'failed', 'cancelled'),
        allowNull: false,
        defaultValue: 'pending',
      },
      transactionId: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true,
      },
      paymentUrl: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      reference: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      metadata: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      failureReason: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      paidAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'Payments',
      timestamps: true,
    }
  );

  return Payment;
};
