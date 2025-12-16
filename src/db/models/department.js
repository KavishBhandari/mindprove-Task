'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Department extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Department.hasMany(models.Employees, {
        foreignKey: 'departmentId',
      });
    }
  }
  Department.init({
    name: { type: DataTypes.STRING, allowNull: false },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  }, {
    sequelize,
    modelName: 'Departments',
    tableName: 'Departments',
  });
  return Department;
};