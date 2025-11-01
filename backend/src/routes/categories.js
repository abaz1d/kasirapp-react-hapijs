const categoryHandlers = require("../handlers/categoryHandlers");
const Joi = require("@hapi/joi");

const categoryRoutes = [
  {
    method: "GET",
    path: "/categories",
    handler: categoryHandlers.getAllCategories,
    options: {
      description: "Get all categories",
      tags: ["api", "categories"],
      response: {
        schema: Joi.array().items(
          Joi.object({
            id: Joi.number().required(),
            nama: Joi.string().required(),
          })
        ),
      },
    },
  },
  {
    method: "GET",
    path: "/categories/{id}",
    handler: categoryHandlers.getCategoryById,
    options: {
      description: "Get category by ID",
      tags: ["api", "categories"],
      validate: {
        params: Joi.object({
          id: Joi.number().integer().positive().required(),
        }),
      },
      response: {
        schema: Joi.object({
          id: Joi.number().required(),
          nama: Joi.string().required(),
        }),
      },
    },
  },
  {
    method: "POST",
    path: "/categories",
    handler: categoryHandlers.createCategory,
    options: {
      description: "Create a new category",
      tags: ["api", "categories"],
      validate: {
        payload: Joi.object({
          nama: Joi.string().min(1).max(100).required(),
        }),
      },
      response: {
        schema: Joi.object({
          id: Joi.number().required(),
          nama: Joi.string().required(),
        }),
      },
    },
  },
  {
    method: "PUT",
    path: "/categories/{id}",
    handler: categoryHandlers.updateCategory,
    options: {
      description: "Update category by ID",
      tags: ["api", "categories"],
      validate: {
        params: Joi.object({
          id: Joi.number().integer().positive().required(),
        }),
        payload: Joi.object({
          nama: Joi.string().min(1).max(100).required(),
        }),
      },
      response: {
        schema: Joi.object({
          id: Joi.number().required(),
          nama: Joi.string().required(),
        }),
      },
    },
  },
  {
    method: "DELETE",
    path: "/categories/{id}",
    handler: categoryHandlers.deleteCategory,
    options: {
      description: "Delete category by ID",
      tags: ["api", "categories"],
      validate: {
        params: Joi.object({
          id: Joi.number().integer().positive().required(),
        }),
      },
      response: {
        schema: Joi.object({
          message: Joi.string().required(),
        }),
      },
    },
  },
];

module.exports = categoryRoutes;
