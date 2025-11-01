const keranjangHandlers = require("../handlers/keranjangHandlers");
const Joi = require("@hapi/joi");

const categorySchema = Joi.object({
  id: Joi.number().required(),
  nama: Joi.string().required(),
});

const productSchema = Joi.object({
  id: Joi.number().required(),
  kode: Joi.string().required(),
  nama: Joi.string().required(),
  harga: Joi.number().positive().required(),
  is_ready: Joi.boolean().required(),
  gambar: Joi.string().required(),
  category: categorySchema.required(),
});

const keranjangSchema = Joi.object({
  id: Joi.number().required(),
  jumlah: Joi.number().integer().positive().required(),
  total_harga: Joi.number().required(),
  product: productSchema.required(),
  keterangan: Joi.string().allow("").optional(),
});

const keranjangRoutes = [
  {
    method: "GET",
    path: "/keranjangs",
    handler: keranjangHandlers.getAllKeranjangs,
    options: {
      description: "Get all keranjangs (cart items)",
      tags: ["api", "keranjangs"],
      validate: {
        query: Joi.object({
          "product.id": Joi.number().integer().positive().optional(),
        }),
      },
      response: {
        schema: Joi.array().items(keranjangSchema),
      },
    },
  },
  {
    method: "GET",
    path: "/keranjangs/{id}",
    handler: keranjangHandlers.getKeranjangById,
    options: {
      description: "Get keranjang by ID",
      tags: ["api", "keranjangs"],
      validate: {
        params: Joi.object({
          id: Joi.number().integer().positive().required(),
        }),
      },
      response: {
        schema: keranjangSchema,
      },
    },
  },
  {
    method: "POST",
    path: "/keranjangs",
    handler: keranjangHandlers.createKeranjang,
    options: {
      description: "Add item to keranjang (cart)",
      tags: ["api", "keranjangs"],
      validate: {
        payload: Joi.object({
          jumlah: Joi.number().required(),
          total_harga: Joi.number().optional(),
          product: Joi.object().required(),
          keterangan: Joi.string().optional(),
        }),
      },
      response: {
        schema: keranjangSchema,
      },
    },
  },
  {
    method: "PUT",
    path: "/keranjangs/{id}",
    handler: keranjangHandlers.updateKeranjang,
    options: {
      description: "Update keranjang item by ID",
      tags: ["api", "keranjangs"],
      validate: {
        params: Joi.object({
          id: Joi.number().integer().positive().required(),
        }),
        payload: Joi.object({
          jumlah: Joi.number().integer().positive().optional(),
          product: productSchema.optional(),
          keterangan: Joi.string().allow("").optional(),
        }),
      },
      response: {
        schema: keranjangSchema,
      },
    },
  },
  {
    method: "DELETE",
    path: "/keranjangs/{id}",
    handler: keranjangHandlers.deleteKeranjang,
    options: {
      description: "Delete keranjang item by ID",
      tags: ["api", "keranjangs"],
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
  {
    method: "DELETE",
    path: "/keranjangs",
    handler: keranjangHandlers.clearKeranjangs,
    options: {
      description: "Clear all keranjangs (empty cart)",
      tags: ["api", "keranjangs"],
      response: {
        schema: Joi.object({
          message: Joi.string().required(),
        }),
      },
    },
  },
];

module.exports = keranjangRoutes;
