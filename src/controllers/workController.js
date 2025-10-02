
const WorkWithUs = require("../models/WorkWithUs");
const { createOne, updateOneData, deleteOneData, getOneData, getAllData } = require("./customController");

const postWorkWithUs = createOne(WorkWithUs);
const updateWorkWithUs = updateOneData(WorkWithUs)
const deleteWorkWithUs = deleteOneData(WorkWithUs)
const getAllWorkWithUs = getAllData(WorkWithUs)
const getAWorkWithUs = getOneData(WorkWithUs)
const getAWorkWithUsSlug = getOneData(WorkWithUs)


module.exports = {
postWorkWithUs, updateWorkWithUs, deleteWorkWithUs, getAWorkWithUs, 
getAllWorkWithUs};
