module.exports = (sequelize, DataTypes) => {
  const ProductAnalytics = sequelize.define(
    'ProductAnalytics',
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      productId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
          model: 'Products',
          key: 'id',
        },
      },
      storeId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
          model: 'Stores',
          key: 'id',
        },
      },
      views: {
        type: DataTypes.INTEGER.UNSIGNED,
        defaultValue: 0,
      },
      clicks: {
        type: DataTypes.INTEGER.UNSIGNED,
        defaultValue: 0,
      },
      purchases: {
        type: DataTypes.INTEGER.UNSIGNED,
        defaultValue: 0,
      },
      revenue: {
        type: DataTypes.DECIMAL(15, 2),
        defaultValue: 0,
      },
      date: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'ProductAnalytics',
      timestamps: false,
    }
  );

  return ProductAnalytics;
};
