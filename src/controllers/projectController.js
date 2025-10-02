const Project = require("../models/Project");
const {
  createOne,
  updateOneData,
  deleteOneData,
  getOneData,
  getAllData,
} = require("./customController");

const postProject = createOne(Project);
const updateProject = updateOneData(Project);
const deleteProject = deleteOneData(Project);
const getAllProject = getAllData(Project);
const getAProject = getOneData(Project);
const getAProjectSlug = getOneData(Project);

module.exports = {
  postProject,
  updateProject,
  deleteProject,
  getAProject,
  getAllProject,
  getAProjectSlug,
};
