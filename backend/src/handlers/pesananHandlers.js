const dataAccess = require("../data/dataAccess");

const pesananHandlers = {
  getAllPesanans: async (request, h) => {
    try {
      const pesanans = await dataAccess.getPesanans();
      return h.response(pesanans).code(200);
    } catch (error) {
      console.error("Error getting pesanans:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  getPesananById: async (request, h) => {
    try {
      const { id } = request.params;
      const pesanan = await dataAccess.getPesananById(id);

      if (!pesanan) {
        return h.response({ error: "Pesanan not found" }).code(404);
      }

      return h.response(pesanan).code(200);
    } catch (error) {
      console.error("Error getting pesanan:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  createPesanan: async (request, h) => {
    try {
      console.log(
        "Received payload:",
        JSON.stringify(request.payload, null, 2)
      );
      const pesananData = request.payload;

      // Clean menu items - remove id field from keranjang items and assign new IDs
      if (pesananData.menus && Array.isArray(pesananData.menus)) {
        pesananData.menus = pesananData.menus.map((menu, index) => {
          const cleanMenu = {
            id: index + 1, // Assign sequential ID for menu items
            jumlah: menu.jumlah,
            total_harga: menu.total_harga,
            product: menu.product,
            keterangan: menu.keterangan || "",
          };
          return cleanMenu;
        });

        // Calculate total_bayar from menus
        pesananData.total_bayar = pesananData.menus.reduce((total, menu) => {
          return total + (menu.total_harga || 0);
        }, 0);
      }

      const newPesanan = await dataAccess.createPesanan(pesananData);
      return h.response(newPesanan).code(201);
    } catch (error) {
      console.error("Error creating pesanan:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  updatePesanan: async (request, h) => {
    try {
      const { id } = request.params;
      const pesananData = request.payload;

      // Recalculate total_bayar if menus are updated
      if (pesananData.menus && Array.isArray(pesananData.menus)) {
        pesananData.total_bayar = pesananData.menus.reduce((total, menu) => {
          return total + (menu.total_harga || 0);
        }, 0);
      }

      const updatedPesanan = await dataAccess.updatePesanan(id, pesananData);

      if (!updatedPesanan) {
        return h.response({ error: "Pesanan not found" }).code(404);
      }

      return h.response(updatedPesanan).code(200);
    } catch (error) {
      console.error("Error updating pesanan:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },

  deletePesanan: async (request, h) => {
    try {
      const { id } = request.params;
      const deleted = await dataAccess.deletePesanan(id);

      if (!deleted) {
        return h.response({ error: "Pesanan not found" }).code(404);
      }

      return h.response({ message: "Pesanan deleted successfully" }).code(200);
    } catch (error) {
      console.error("Error deleting pesanan:", error);
      return h.response({ error: "Internal server error" }).code(500);
    }
  },
};

module.exports = pesananHandlers;
