const { forEach } = require("lodash");
const Artist = require("../models/artist");

/**
 * Searches through the Artist collection
 * @param {object} criteria An object with a name, age, and yearsActive
 * @param {string} sortProperty The property to sort the results by
 * @param {integer} offset How many records to skip in the result set
 * @param {integer} limit How many records to return in the result set
 * @return {promise} A promise that resolves with the artists, count, offset, and limit
 */
module.exports = (criteria, sortProperty, offset = 0, limit = 20) => {

  const query = Artist.find(buildQuery(criteria))
    .sort(sortProperty)
    .skip(offset)
    .limit(limit);

  const countQuery = Artist.find(buildQuery(criteria)).countDocuments();

  return Promise.all([query, countQuery]).then((results) => {
    return {
      all: results[0],
      count: results[1],
      offset: offset,
      limit: limit,
    };
  });
};


function buildQuery(criteria) {
    let filter = {}
    if(criteria.age && (criteria.age.min != null || criteria.age.max != null)) {
        filter.age = {}
        if(criteria.age.min != null) filter.age.$gte = Number(criteria.age.min);
        if(criteria.age.max != null) filter.age.$lte = Number(criteria.age.max);
            console.log(filter)
    }

    if(criteria.yearsActive && (criteria.yearsActive.min != null || criteria.yearsActive.max != null)) {
        filter.yearsActive = {};
        if (criteria.yearsActive.min != null) filter.yearsActive.$gte = Number(criteria.yearsActive.min);
        if (criteria.yearsActive.max != null) filter.yearsActive.$lte = Number(criteria.yearsActive.max);
        console.log(filter)
    }

    if(criteria.name || criteria.name !=='') {
        filter.name = { $regex: String(criteria.name).trim(), $options: 'i'};
    }

    return filter;
}