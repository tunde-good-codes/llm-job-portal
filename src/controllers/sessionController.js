const Session = require("../models/Session");
const {
  createOne,
  updateOneData,
  deleteOneData,
  getOneData,
  getAllData,
} = require("./customController");

const postSession = createOne(Session);
const updateSession = updateOneData(Session);
const deleteSession = deleteOneData(Session);
const getAllSession = getAllData(Session);
const getASession = getOneData(Session);
const getASessionSlug = getOneData(Session);

module.exports = {
  postSession,
  updateSession,
  deleteSession,
  getASession,
  getAllSession,
  getASessionSlug,
};
