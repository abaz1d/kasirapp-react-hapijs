const productHandlers = require("../handlers/productHandlers");
const Joi = require("@hapi/joi");

const categorySchema = Joi.object({
  id: Joi.number().required(),
  nama: Joi.string().required(),
});

const productSchema = Joi.object({
  id: Joi.number().required(),
  kode: Joi.string().required(),
  nama: Joi.string().required(),
  harga: Joi.number().required(),
  is_ready: Joi.boolean().required(),
  gambar: Joi.string().required(),
  category: categorySchema.required(),
});

const productRoutes = [
  {
    method: "GET",
    path: "/products",
    handler: productHandlers.getProductsByCategory,
    options: {
      description: "Get all products or filter by category",
      tags: ["api", "products"],
      validate: {
        query: Joi.object({
          categoryId: Joi.number().integer().positive().optional(),
          "category.nama": Joi.string().optional(),
        }),
      },
      response: {
        schema: Joi.array().items(productSchema),
      },
    },
  },
  {
    method: "GET",
    path: "/products/{id}",
    handler: productHandlers.getProductById,
    options: {
      description: "Get product by ID",
      tags: ["api", "products"],
      validate: {
        params: Joi.object({
          id: Joi.number().integer().positive().required(),
        }),
      },
      response: {
        schema: productSchema,
      },
    },
  },
  {
    method: "POST",
    path: "/products",
    handler: productHandlers.createProduct,
    options: {
      description: "Create a new product",
      tags: ["api", "products"],
      validate: {
        payload: Joi.object({
          kode: Joi.string().min(1).max(20).required(),
          nama: Joi.string().min(1).max(100).required(),
          harga: Joi.number().positive().required(),
          is_ready: Joi.boolean().default(true),
          gambar: Joi.string().min(1).max(255).required(),
          category: categorySchema.required(),
        }),
      },
      response: {
        schema: productSchema,
      },
    },
  },
  {
    method: "PUT",
    path: "/products/{id}",
    handler: productHandlers.updateProduct,
    options: {
      description: "Update product by ID",
      tags: ["api", "products"],
      validate: {
        params: Joi.object({
          id: Joi.number().integer().positive().required(),
        }),
        payload: Joi.object({
          kode: Joi.string().min(1).max(20).optional(),
          nama: Joi.string().min(1).max(100).optional(),
          harga: Joi.number().positive().optional(),
          is_ready: Joi.boolean().optional(),
          gambar: Joi.string().min(1).max(255).optional(),
          category: categorySchema.optional(),
        }),
      },
      response: {
        schema: productSchema,
      },
    },
  },
  {
    method: "DELETE",
    path: "/products/{id}",
    handler: productHandlers.deleteProduct,
    options: {
      description: "Delete product by ID",
      tags: ["api", "products"],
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

module.exports = productRoutes;
