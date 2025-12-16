class CommonHelper {
    getPagination = (query) => {
        const limit = query.limit ? parseInt(query.limit) : 10;
        const offset = query.page ? (parseInt(query.page) - 1) * limit : 0;
        return { limit, offset };
    };

    createPagination = (totalRecord, page, limit) => {

        const currentPage = totalRecord > 0 ? page : null;

        const totalPage = Math.ceil(totalRecord / limit);

        if (currentPage <= totalPage) {
            return {
                pagination: {
                    totalRecord,
                    currentPage: page,
                    totalPage: Math.ceil(totalRecord / limit),
                    nextPage: totalRecord - limit * page > 0 ? page + 1 : 0,
                }
            };
        }
    };
};

module.exports = new CommonHelper();