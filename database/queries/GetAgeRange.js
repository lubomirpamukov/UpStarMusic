const Artist = require("../models/artist");

/**
 * Finds the lowest and highest age of artists in the Artist collection
 * @return {promise} A promise that resolves with an object
 * containing the min and max ages, like { min: 16, max: 45 }.
 */
module.exports = () => {
  return Artist.aggregate([
    {
      $group: {
        _id: null,
        minAge: { $min: "$age" },
        maxAge: { $max: "$age" },
      },
    },
  ]).then((results) => {
    return { min: results[0].minAge, max: results[0].maxAge };
  });
};
