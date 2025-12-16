class ResponseHelper {
    sendSuccessResponse = (res, statusCode, message = "Success", data = {}) => {
        return res.status(statusCode).send({
            success: true,
            message,
            data
        });

    };

    sendErrorResponse = (res, statusCode, message = "Error", data = {}) => {
        return res.status(statusCode).send({
            success: false,
            message,
            data
        });
    };
};
module.exports = new ResponseHelper();