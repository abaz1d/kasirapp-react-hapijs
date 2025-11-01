const pesananHandlers = require("../handlers/pesananHandlers");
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

const menuSchema = Joi.object({
  id: Joi.number().required(),
  jumlah: Joi.number().integer().positive().required(),
  total_harga: Joi.number().required(),
  product: productSchema.required(),
  keterangan: Joi.string().allow("").optional(),
});

const pesananSchema = Joi.object({
  id: Joi.number().required(),
  total_bayar: Joi.number().required(),
  menus: Joi.array().items(menuSchema).required(),
});

const pesananRoutes = [
  {
    method: "GET",
    path: "/pesanans",
    handler: pesananHandlers.getAllPesanans,
    options: {
      description: "Get all pesanans (orders)",
      tags: ["api", "pesanans"],
      response: {
        schema: Joi.array().items(pesananSchema),
      },
    },
  },
  {
    method: "GET",
    path: "/pesanans/{id}",
    handler: pesananHandlers.getPesananById,
    options: {
      description: "Get pesanan by ID",
      tags: ["api", "pesanans"],
      validate: {
        params: Joi.object({
          id: Joi.number().integer().positive().required(),
        }),
      },
      response: {
        schema: pesananSchema,
      },
    },
  },
  {
    method: "POST",
    path: "/pesanans",
    handler: pesananHandlers.createPesanan,
    options: {
      description: "Create a new pesanan (order)",
      tags: ["api", "pesanans"],
      // Temporarily disable validation for debugging
      // validate: {
      //   payload: Joi.object({
      //     total_bayar: Joi.number().optional(),
      //     menus: Joi.array().min(1).required(),
      //   }),
      // },
      // response: {
      //   schema: pesananSchema,
      // },
    },
  },
  {
    method: "PUT",
    path: "/pesanans/{id}",
    handler: pesananHandlers.updatePesanan,
    options: {
      description: "Update pesanan by ID",
      tags: ["api", "pesanans"],
      validate: {
        params: Joi.object({
          id: Joi.number().integer().positive().required(),
        }),
        payload: Joi.object({
          menus: Joi.array()
            .items(
              Joi.object({
                id: Joi.number().optional(),
                jumlah: Joi.number().integer().positive().required(),
                total_harga: Joi.number().required(),
                product: productSchema.required(),
                keterangan: Joi.string().allow("").optional(),
              })
            )
            .min(1)
            .optional(),
        }),
      },
      response: {
        schema: pesananSchema,
      },
    },
  },
  {
    method: "DELETE",
    path: "/pesanans/{id}",
    handler: pesananHandlers.deletePesanan,
    options: {
      description: "Delete pesanan by ID",
      tags: ["api", "pesanans"],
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

module.exports = pesananRoutes;
