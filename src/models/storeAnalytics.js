module.exports = (sequelize, DataTypes) => {
  const StoreAnalytics = sequelize.define(
    'StoreAnalytics',
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      storeId: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
          model: 'Stores',
          key: 'id',
        },
      },
      totalOrders: {
        type: DataTypes.INTEGER.UNSIGNED,
        defaultValue: 0,
      },
      totalRevenue: {
        type: DataTypes.DECIMAL(15, 2),
        defaultValue: 0,
      },
      totalVisitors: {
        type: DataTypes.INTEGER.UNSIGNED,
        defaultValue: 0,
      },
      averageOrderValue: {
        type: DataTypes.DECIMAL(15, 2),
        defaultValue: 0,
      },
      conversionRate: {
        type: DataTypes.DECIMAL(5, 2),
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
      tableName: 'StoreAnalytics',
      timestamps: false,
    }
  );

  return StoreAnalytics;
};
