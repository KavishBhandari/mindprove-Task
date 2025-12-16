const dbHelper = require("../../helper/dbHelper");

const dbTable = require("../../db/models");

const { Op } = require("sequelize");

class EmployeeHelper{
    getAllEmployee = async(query) => {
        const condition = {
            ...(query.search && {
                [Op.or]: [
                    Sequelize.where(Sequelize.fn("LOWER", Sequelize.col("salary")), {
                        [Op.eq]: `%${query.minSalary}%`
                    }),

                    Sequelize.where(Sequelize.fn("LOWER", Sequelize.col("Departments.name")), {
                        [Op.like]: `%${query.department.toLowerCase()}%`
                    }),
                ]
            }),
            deletedAt: null,
        };

        const order = [query.sortBy ? query.sortBy : 'createdAt', query.order ? query.order : 'DESC'];

        return await dbHelper.getAllData(
            dbTable.Employees,
            ["id", "name", "salary", "createdAt"],
            condition,
            [
                {
                    model: dbTable.Departments,
                    attributes: ["id", "name"]
                }
            ],
            query,
            order
        );
    };

    deleteEmployee = async (empID, transaction) => {
        await dbHelper.softDeleteData(
            dbTable.Employees,
            { id: empID },
            transaction
        );
    };

    nonDeletedEmployee = async () => {
        return await dbHelper.getData(
            dbTable.Employees,
            { deletedAt: null },
            ["id", "name", "salary"],
            false
        );
    };

    deletedEmployee = async () => {
        return await dbHelper.getData(
            dbTable.Employees,
            { deletedAt: { [Op.ne]: null } },
            ["id", "name", "salary"],
            false
        );
    };

    addEmployee = async (body, transaction) => {
        await dbHelper.createData(
            dbTable.Employees,
            {name: body.name, salary: body.salary, departmentId: body.departmentId},
            transaction
        );
        await dbHelper.createData(
            dbTable.Departments,
            {name: body.departmentName},
            transaction
        );
    };
};

module.exports = new EmployeeHelper();