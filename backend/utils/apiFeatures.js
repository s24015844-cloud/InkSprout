class APIFeatures {
    constructor(query, queryStr) {
        this.query = query;
        this.queryStr = queryStr;
    }

    search() {
        let keyword = this.queryStr.keyword ? {
            $or: [
                { title: { $regex: this.queryStr.keyword, $options: 'i' } },
                { author: { $regex: this.queryStr.keyword, $options: 'i' } },
                { description: { $regex: this.queryStr.keyword, $options: 'i' } },
                { language: { $regex: this.queryStr.keyword, $options: 'i' } },
                { category: { $regex: this.queryStr.keyword, $options: 'i' } },
                { format: { $regex: this.queryStr.keyword, $options: 'i' } },
                { publisher: { $regex: this.queryStr.keyword, $options: 'i' } }
            ]
        } : {};

        this.query = this.query.find({...keyword});
        return this;
    }



    filter() {
        const queryStrCopy = {...this.queryStr};

        const removeFields = ['sort', 'limit', 'page', 'keyword'];
        removeFields.forEach(field => delete queryStrCopy[field]);

        const filterQuery = {}
        for (const key in queryStrCopy) {
            const value = queryStrCopy[key];
            const match = key.match(/^(.*)\[(gt|gte|lt|lte)\]$/);
            if (match) {
                const field = match[1];
                const operator = `$${match[2]}`;
                if (!filterQuery[field]) {
                    filterQuery[field] = {};
                }
                filterQuery[field][operator] = value;
            } else {
                filterQuery[key] = value;
            }
        }
        // console.log(filterQuery);
        this.query.find(filterQuery)
        return this;
    }

    sort() {
        if (this.queryStr.sort) {
            const fields = this.queryStr.sort.match(/[\+\-]?[a-zA-Z0-9_]+/g);
            if (fields) {
                const formattedSort = fields
                    .map(field => field.startsWith('+') ? field.slice(1) : field)
                    .join(' ');

                this.query = this.query.sort(formattedSort);
            }
        } else {
            // Default Newest documents first
            this.query = this.query.sort('-createdAt');
        }

        return this;
    }

    paginate(resPerPage) {
        const currentPage = Number(this.queryStr.page) || 1;
        const skip = resPerPage * (currentPage - 1)
        this.query.limit(resPerPage).skip(skip);
        return this;
    }
}

module.exports = APIFeatures;