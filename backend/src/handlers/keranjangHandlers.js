const dataAccess = require("../data/dataAccess");

const keranjangHandlers = {
  getAllKeranjangs: async (request, h) => {
    try {
      const { "product.id": productId } = request.query;

      if (productId) {
        const keranjangs = await dataAccess.getKeranjangsByProductId(productId);
        return h.response(keranjangs).code(200);
      }

      const keranjangs = await dataAccess.getKeranjangs();
      return h.response(keranjangs).code(200);
    } catch (error) {
      console.error("Error getting keranjangs:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  getKeranjangById: async (request, h) => {
    try {
      const { id } = request.params;
      const keranjang = await dataAccess.getKeranjangById(id);

      if (!keranjang) {
        return h.response({ error: "Keranjang not found" }).code(404);
      }

      return h.response(keranjang).code(200);
    } catch (error) {
      console.error("Error getting keranjang:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  createKeranjang: async (request, h) => {
    try {
      console.log(
        "Received keranjang payload:",
        JSON.stringify(request.payload, null, 2)
      );
      const keranjangData = request.payload;

      // Calculate total_harga based on product price and quantity
      if (keranjangData.product && keranjangData.jumlah) {
        keranjangData.total_harga =
          keranjangData.product.harga * keranjangData.jumlah;
      }

      const newKeranjang = await dataAccess.createKeranjang(keranjangData);
      return h.response(newKeranjang).code(201);
    } catch (error) {
      console.error("Error creating keranjang:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  updateKeranjang: async (request, h) => {
    try {
      const { id } = request.params;
      const keranjangData = request.payload;

      // Recalculate total_harga if jumlah is updated
      if (keranjangData.jumlah) {
        const existingKeranjang = await dataAccess.getKeranjangById(id);
        if (existingKeranjang && existingKeranjang.product) {
          keranjangData.total_harga =
            existingKeranjang.product.harga * keranjangData.jumlah;
        }
      }

      const updatedKeranjang = await dataAccess.updateKeranjang(
        id,
        keranjangData
      );

      if (!updatedKeranjang) {
        return h.response({ error: "Keranjang not found" }).code(404);
      }

      return h.response(updatedKeranjang).code(200);
    } catch (error) {
      console.error("Error updating keranjang:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  deleteKeranjang: async (request, h) => {
    try {
      const { id } = request.params;
      const deleted = await dataAccess.deleteKeranjang(id);

      if (!deleted) {
        return h.response({ error: "Keranjang not found" }).code(404);
      }

      return h
        .response({ message: "Keranjang deleted successfully" })
        .code(200);
    } catch (error) {
      console.error("Error deleting keranjang:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  clearKeranjangs: async (request, h) => {
    try {
      await dataAccess.clearKeranjangs();
      return h
        .response({ message: "All keranjangs cleared successfully" })
        .code(200);
    } catch (error) {
      console.error("Error clearing keranjangs:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },
};

module.exports = keranjangHandlers;
