class DBHelper {
    getData = async (model, condition, data, findOne = true) => {
        try {
            let response = findOne
                ? await model.findOne({
                    where: condition,
                    attributes: data,
                })
                : await model.findAll({
                    where: condition,
                    attributes: data,
                });
            return findOne ? response?.dataValues : response;
        } catch (error) { }
    };

    updateData = async (model, data, condition, transaction) => {
        try {
            return await model.update(
                data,
                {
                    where: condition,
                },
                { transaction }
            );
        } catch (error) {
            console.log("Error getting in updateData:", error.message);
        }
    };

    deleteData = async (model, condition, transaction) => {
        try {
            return await model.destroy(
                {
                    where: condition,
                },
                { transaction }
            );
        } catch (error) {
            console.log("Error getting in deleteData:", error.message);
        }
    };

    createData = async (model, data, transaction, bulkCreate = false) => {
        try {
            return bulkCreate
                ? await model.bulkCreate(data, { transaction })
                : await model.create(data, { transaction });
        } catch (error) {
            console.log("Error getting in createData:", error.message);
        }
    };

    getAllData = async (
        Model,
        column,
        condition,
        join,
        query,
        order
    ) => {
        try {
            const limitAndOffset = commonHelper.getPagination(query);

            const { count, rows } = await Model.findAndCountAll({
                where: condition,
                attributes: column,
                include: join,
                order: [order],
                ...limitAndOffset,
                distinct: true,
            });
            return {
                data: rows,
                ...commonHelper.createPagination(
                    count,
                    +query.page,
                    limitAndOffset.limit
                ),
            };
        } catch (error) {
            console.error("Error fetching all data ::::::::", error);
           
        }
    };

    softDeleteData = async (Model, condition, transaction) => {
    await Model.update({ deletedAt: new Date() }, { where: condition }, { transaction });
  };
}

module.exports = new DBHelper();