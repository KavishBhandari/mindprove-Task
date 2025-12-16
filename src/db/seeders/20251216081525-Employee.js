'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.bulkInsert('Employees', [{
      name: 'John Doe',
      salary: 50000,
      departmentId: 1,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      name: 'Ram',
      salary: 50000,
      departmentId: 1,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      name: 'Raja',
      salary: 50000,
      departmentId: 1,
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down(queryInterface, Sequelize) {
  }
};
