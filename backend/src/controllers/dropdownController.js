const Data = require("../models/Data");


// Helper function to get distinct values and remove empty strings
const getDistinctValues = async (field) => {
  const values = await Data.distinct(field);
  return values.filter((v) => v !== "" && v !== null);
};


// GET all dropdown values
module.exports.getDropdowns = async (req, res) => {
  try {
    const [
      endYears,
      topics,
      sectors,
      regions,
      countries,
      pestles,
      sources,
      likelihoods,
      relevances,
      intensities
    ] = await Promise.all([
      getDistinctValues("end_year"),
      getDistinctValues("topic"),
      getDistinctValues("sector"),
      getDistinctValues("region"),
      getDistinctValues("country"),
      getDistinctValues("pestle"),
      getDistinctValues("source"),
      getDistinctValues("likelihood"),
      getDistinctValues("relevance"),
      getDistinctValues("intensity"),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        endYears,
        topics,
        sectors,
        regions,
        countries,
        pestles,
        sources,
        likelihoods,
        relevances,
        intensities,
      }
    });
  } catch (error) {
    console.error("Dropdown API Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch dropdown values",
    });
  }
};
