const dataAccess = require("../data/dataAccess");

const categoryHandlers = {
  getAllCategories: async (request, h) => {
    try {
      const categories = await dataAccess.getCategories();
      return h.response(categories).code(200);
    } catch (error) {
      console.error("Error getting categories:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  getCategoryById: async (request, h) => {
    try {
      const { id } = request.params;
      const category = await dataAccess.getCategoryById(id);

      if (!category) {
        return h.response({ error: "Category not found" }).code(404);
      }

      return h.response(category).code(200);
    } catch (error) {
      console.error("Error getting category:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  createCategory: async (request, h) => {
    try {
      const categoryData = request.payload;
      const newCategory = await dataAccess.createCategory(categoryData);
      return h.response(newCategory).code(201);
    } catch (error) {
      console.error("Error creating category:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  updateCategory: async (request, h) => {
    try {
      const { id } = request.params;
      const categoryData = request.payload;
      const updatedCategory = await dataAccess.updateCategory(id, categoryData);

      if (!updatedCategory) {
        return h.response({ error: "Category not found" }).code(404);
      }

      return h.response(updatedCategory).code(200);
    } catch (error) {
      console.error("Error updating category:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  deleteCategory: async (request, h) => {
    try {
      const { id } = request.params;
      const deleted = await dataAccess.deleteCategory(id);

      if (!deleted) {
        return h.response({ error: "Category not found" }).code(404);
      }

      return h.response({ message: "Category deleted successfully" }).code(200);
    } catch (error) {
      console.error("Error deleting category:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },
};

module.exports = categoryHandlers;
