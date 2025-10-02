const {
  errorResponse,
  successResponse,
  internalServerError,
} = require("../middleware/response");
const { default: slugify } = require("slugify");
const logger = require("../utils/logger");
const Contact = require("../models/Contact");

const createContact = async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    if (!contact) {
      return errorResponse(res, 400, "error creating new Contact");
    }

    return successResponse(res, 201, "new Contact created", contact);
  } catch (e) {
    internalServerError(res, e);
  }
};

const getAllContact = async (req, res) => {
  try {
    logger.info("getting all contacts");
    const contacts = await Contact.find();
    if (!contacts) return errorResponse(res, 400, "error fetching contacts");
    const data = {
      total: contacts.length,

      contacts,
    };
    return successResponse(res, 200, "all contact fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const getAContact = async (req, res) => {
  const { id } = req.params;
  try {
    logger.info("getting a contact");
    const contact = await Contact.findById(id);

    if (!contact) return errorResponse(res, 400, "error fetching Contact ");

    const data = {
      totalContact: contact.length,

      contact,
    };
    return successResponse(res, 200, "all Contact data fetched!", data);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const deleteAContact = async (req, res) => {
  try {
    logger.info("deleting a Contact");
    const { id } = req.params;
    const contact = await Contact.findByIdAndDelete(id);
    if (!contact) return errorResponse(res, 400, "error deleting contact");

    return successResponse(res, 200, "all contact deleted!", contact);
  } catch (e) {
    return internalServerError(res, e);
  }
};
const updateAContact = async (req, res) => {
  try {
    logger.info("updating a contact");
    const { id } = req.params;

    const updatedContact = await Contact.findByIdAndUpdate(
      id,
      { status: req.body.status },
      {
        new: true,
      }
    );

    if (!updatedContact)
      return errorResponse(res, 400, "error updating contact");

    return successResponse(
      res,
      200,
      "contact updated successfully!",
      updatedContact
    );
  } catch (e) {
    return internalServerError(res, e);
  }
};

module.exports = {
  createContact,
  getAllContact,
  getAContact,
  updateAContact,
  deleteAContact,
};
