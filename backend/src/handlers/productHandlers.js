const dataAccess = require("../data/dataAccess");

const productHandlers = {
  getAllProducts: async (request, h) => {
    try {
      const products = await dataAccess.getProducts();
      return h.response(products).code(200);
    } catch (error) {
      console.error("Error getting products:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  getProductById: async (request, h) => {
    try {
      const { id } = request.params;
      const product = await dataAccess.getProductById(id);

      if (!product) {
        return h.response({ error: "Product not found" }).code(404);
      }

      return h.response(product).code(200);
    } catch (error) {
      console.error("Error getting product:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  getProductsByCategory: async (request, h) => {
    try {
      const { categoryId, "category.nama": categoryNama } = request.query;

      if (categoryId) {
        const products = await dataAccess.getProductsByCategory(categoryId);
        return h.response(products).code(200);
      }

      if (categoryNama) {
        const products = await dataAccess.getProductsByCategoryName(
          categoryNama
        );
        return h.response(products).code(200);
      }

      const products = await dataAccess.getProducts();
      return h.response(products).code(200);
    } catch (error) {
      console.error("Error getting products by category:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  createProduct: async (request, h) => {
    try {
      const productData = request.payload;
      const newProduct = await dataAccess.createProduct(productData);
      return h.response(newProduct).code(201);
    } catch (error) {
      console.error("Error creating product:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  updateProduct: async (request, h) => {
    try {
      const { id } = request.params;
      const productData = request.payload;
      const updatedProduct = await dataAccess.updateProduct(id, productData);

      if (!updatedProduct) {
        return h.response({ error: "Product not found" }).code(404);
      }

      return h.response(updatedProduct).code(200);
    } catch (error) {
      console.error("Error updating product:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  deleteProduct: async (request, h) => {
    try {
      const { id } = request.params;
      const deleted = await dataAccess.deleteProduct(id);

      if (!deleted) {
        return h.response({ error: "Product not found" }).code(404);
      }

      return h.response({ message: "Product deleted successfully" }).code(200);
    } catch (error) {
      console.error("Error deleting product:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },
};

module.exports = productHandlers;
