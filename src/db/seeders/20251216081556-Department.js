'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Departments', [{
      name: 'Web',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      name: 'mobile',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      name: 'Android',
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  async down(queryInterface, Sequelize) {
    
  }
};
