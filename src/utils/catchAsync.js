const responseHelper = require("../helper/responseHelper");


const catchAsync = (fn) => {
  return async (req, res, next) => {
    Promise.resolve(fn(req, res, next)).then(async () => {
      req.transaction && (await req.transaction.commit());
    }).catch(async (error) => {
        console.log("Error caught in catchAsync:", error.message);
        req.transaction && (await req.transaction.rollback());
        return responseHelper.sendErrorResponse(
            res,
            error.statusCode ? error.statusCode : 500,
            error.message ? error.message : "Internal Server Error",
            {}
        );
    });
  };
};
module.exports = catchAsync;