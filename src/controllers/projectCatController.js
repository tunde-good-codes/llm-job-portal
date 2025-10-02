const ProjectCat = require("../models/ProjectCat");
const {
  createOne,
  updateOneData,
  deleteOneData,
  getOneData,
  getAllData,
} = require("./customController");

const postProjectCat = createOne(ProjectCat);
const updateProjectCat = updateOneData(ProjectCat);
const deleteProjectCat = deleteOneData(ProjectCat);
const getAllProjectCat = getAllData(ProjectCat);
const getAProjectCat = getOneData(ProjectCat);
const getAProjectCatSlug = getOneData(ProjectCat);

module.exports = {
  postProjectCat,
  updateProjectCat,
  deleteProjectCat,
  getAProjectCat,
  getAllProjectCat,
  getAProjectCatSlug,
};
