const catchAsync = require("../../utils/catchAsync");

const employeeController = require("./employeeController");

const employeeRouter = require('express').Router();

employeeRouter.get("/employees", catchAsync(employeeController.getAllEmployee));

employeeRouter.delete("/employees/:id", catchAsync(employeeController.deleteEmployee));

employeeRouter.post("/addEmployee", catchAsync(employeeController.addEmployee));

module.exports = employeeRouter;


