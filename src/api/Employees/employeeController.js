const { sequelize } = require("../../db/models");
const responseHelper = require("../../helper/responseHelper");
const employeeHelper = require("./employeeHelper");

class EmployeeController{
    getAllEmployee = async(req, res) => {
        const employees = await employeeHelper.getAllEmployee(req.query);
        responseHelper.sendSuccessResponse(
            res,
            200,
            "Employees fetched successfully",
            employees
        );
    };

    deleteEmployee = async (req, res) => {
        req.transaction = await sequelize.transaction();
        await employeeHelper.deleteEmployee(req.params.id, req.transaction);
        const nonDeletedEmployees = await employeeHelper.nonDeletedEmployee();
        const deletedEmployees = await employeeHelper.deletedEmployee();
        responseHelper.sendSuccessResponse(
            res,
            200,
            "Employee deleted successfully",
            {
                NonDeletedEmployee : nonDeletedEmployees,
                DeletedEmployee : deletedEmployees
            }
        );
    };

    addEmployee = async( req, res) => {
        req.transaction = await sequelize.transaction();
        await employeeHelper.addEmployee(req.body, req.transaction);
        responseHelper.sendSuccessResponse(
            res,
            200,
            "Employee added successfully",
            {}
        );
    };

    
};

module.exports = new EmployeeController();