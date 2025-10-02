import Tags from "../../models/qna/Tags";
import {
  createOne,
  deleteOneData,
  getAllData,
  getOneData,
  updateOneData,
} from "../customController";

const postTag = createOne(Tags);
const updateTag = updateOneData(Tags);
const getATag = getOneData(Tags);
const getAllTags = getAllData(Tags);
const deleteTag = deleteOneData(Tags);

module.exports = { postTag, updateTag, getATag, getAllTags, deleteTag };
