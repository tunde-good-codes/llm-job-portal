const { default: slugify } = require("slugify");
const Questions = require("../../models/qna/Questions");
const logger = require("../../utils/logger");
const Qna = require("../../models/qna/Qna");
const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../../middleware/response");
const {
  getOneData,
  getAllData,
  updateOneData,
} = require("../customController");
const Answers = require("../../models/qna/Answers");

const postQna = async (req, res) => {
  try {
    logger.info("creating a new qna");
    const { id } = req.user;
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    // we are actually creating new question
    const question = await Questions.create(req.body);
    const qna = await Qna.create({
      user: id,
      question: question?._id,
      slug: req.body.slug,
    });

    if (!question || !qna) {
      return errorResponse(res, 400, "error creating new qna");
    }
    return successResponse(res, 201, "new qna created!", qna);
  } catch (e) {
    internalServerError(res, e);
  }
};
const getQna = async (req, res) => {
  logger.info("getting a qna");

  try {
    const { slug } = req.prams;
    const qna = (await Qna.findOne({ slug })).populate("question answer");
    if (!qna) {
      return errorResponse(res, 400, "error getting qna");
    }
    return successResponse(res, 200, "qna fetched!", qna);
  } catch (e) {
    internalServerError(res, e);
  }
};

// const getQna = getOneData(Qna, "answer question");
const getAllQna = getAllData(Qna, "question answer");
const deleteQna = async (req, res) => {
  logger.info("deleting a qna");

  try {
    const { postId, quesId, ansId } = req.prams;
    const deletePost = await Qna.findByIdAndDelete(postId);
    const deleteQues = await Qna.findByIdAndDelete(quesId);
    if (ansId && ansId !== null) {
      await Answers.findByIdAndDelete(ansId);
    }

    return successResponse(res, 200, "qna deleted!", deletePost);
  } catch (e) {
    internalServerError(res, e);
  }
};
const updateQuestion = updateOneData(Questions);

// answer
const updateAnswer = updateOneData(Answers);
const postAnswer = async (req, res) => {
  try {
    logger.info("creating a new qna");
    const { id } = req.user;
    const { postId } = req.params;
    if (req.body.title) {
      req.body.slug = slugify(req.body.title.toLowerCase());
    }

    // we are actually creating new question
    const data = {
      user: id,
      ...req.body,
    };
    const answer = await Answers.create(req.body);
    const updatePost = await Qna.findByIdAndUpdate(
      postId,
      { answer: answer?._id },
      { new: true }
    );
   
    
    return successResponse(res, 201, "new answer created!", answer);
  } catch (e) {
    internalServerError(res, e);
  }
};
module.exports = {
  postQna,
  getQna,
  getAllQna,
  deleteQna,
  updateQuestion,
  updateAnswer, postAnswer 
};
