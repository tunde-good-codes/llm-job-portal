const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const Blog = require("../models/Blog");

const postBlog = async (req, res) => {
  if (req.body.title) {
    req.body.slug = slugify(req.body.title.toLowerCase());
  }

  try {
    const blog = await Blog.create(req.body);
    if (!blog) {
      return errorResponse(res, 400, "error creating new blog");
    }

    return successResponse(res, 201, "new blog created", blog);
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllBlog = async (req, res) => {
  try {
    logger.info("getting all Blogs");
    const blogs = await Blog.find();
    if (!blogs) return errorResponse(res, 400, "error fetching blogs");
    const data = {
      total: blogs.length,
      blogs,
    };
    return successResponse(res, 200, "all Blog fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getABlog = async (req, res) => {
  const { slug } = req.params;
  try {
    logger.info("getting a Blog");
    const blog = await Blog.findOne({ slug });

    if (!blog) return errorResponse(res, 400, "error fetching blog ");

    const data = {
      totalblog: blog.length,
      blog,
    };
    return successResponse(res, 200, "all Blog data fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteABlog = async (req, res) => {
  try {
    logger.info("deleting a Blog");
    const { id } = req.params;
    const blog = await Blog.findByIdAndDelete(id);
    if (!blog) return errorResponse(res, 400, "error deleting Blog");

    return successResponse(res, 200, "all Blog deleted!", blog);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateABlog = async (req, res) => {
  if (req.body.title) {
    req.body.slug = slugify(req.body.title.toLowerCase());
  }

  try {
    logger.info("updating a Blog");
    const { id } = req.params;

    const updatedBlog = await Blog.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedBlog) return errorResponse(res, 400, "error updating Blog");

    return successResponse(res, 200, "Blog updated successfully!", updatedBlog);
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = {
  postBlog,
  getAllBlog,
  getABlog,
  updateABlog,
  deleteABlog,
};
