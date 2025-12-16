const indexRouter = require('express').Router();

const employeeRoutes = require("./Employees/employeeRoute");

indexRouter.use("/", employeeRoutes);

module.exports = indexRouter;