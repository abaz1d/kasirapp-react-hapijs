const fs = require("fs").promises;
const path = require("path");

const DB_PATH = path.join(__dirname, "db.json");

class DataAccess {
  async readData() {
    try {
      const data = await fs.readFile(DB_PATH, "utf8");
      return JSON.parse(data);
    } catch (error) {
      console.error("Error reading data:", error);
      throw new Error("Failed to read data");
    }
  }

  async writeData(data) {
    try {
      await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error("Error writing data:", error);
      throw new Error("Failed to write data");
    }
  }

  // Categories methods
  async getCategories() {
    const data = await this.readData();
    return data.categories;
  }

  async getCategoryById(id) {
    const data = await this.readData();
    return data.categories.find((cat) => cat.id === parseInt(id));
  }

  async createCategory(category) {
    const data = await this.readData();
    const newId = Math.max(...data.categories.map((c) => c.id), 0) + 1;
    const newCategory = { id: newId, ...category };
    data.categories.push(newCategory);
    await this.writeData(data);
    return newCategory;
  }

  async updateCategory(id, category) {
    const data = await this.readData();
    const index = data.categories.findIndex((cat) => cat.id === parseInt(id));
    if (index === -1) return null;

    data.categories[index] = { ...data.categories[index], ...category };
    await this.writeData(data);
    return data.categories[index];
  }

  async deleteCategory(id) {
    const data = await this.readData();
    const index = data.categories.findIndex((cat) => cat.id === parseInt(id));
    if (index === -1) return false;

    data.categories.splice(index, 1);
    await this.writeData(data);
    return true;
  }

  // Products methods
  async getProducts() {
    const data = await this.readData();
    return data.products;
  }

  async getProductById(id) {
    const data = await this.readData();
    return data.products.find((prod) => prod.id === parseInt(id));
  }

  async getProductsByCategory(categoryId) {
    const data = await this.readData();
    return data.products.filter(
      (prod) => prod.category.id === parseInt(categoryId)
    );
  }

  async getProductsByCategoryName(categoryName) {
    const data = await this.readData();
    return data.products.filter((prod) => prod.category.nama === categoryName);
  }

  async createProduct(product) {
    const data = await this.readData();
    const newId = Math.max(...data.products.map((p) => p.id), 0) + 1;
    const newProduct = { id: newId, ...product };
    data.products.push(newProduct);
    await this.writeData(data);
    return newProduct;
  }

  async updateProduct(id, product) {
    const data = await this.readData();
    const index = data.products.findIndex((prod) => prod.id === parseInt(id));
    if (index === -1) return null;

    data.products[index] = { ...data.products[index], ...product };
    await this.writeData(data);
    return data.products[index];
  }

  async deleteProduct(id) {
    const data = await this.readData();
    const index = data.products.findIndex((prod) => prod.id === parseInt(id));
    if (index === -1) return false;

    data.products.splice(index, 1);
    await this.writeData(data);
    return true;
  }

  // Keranjangs methods
  async getKeranjangs() {
    const data = await this.readData();
    return data.keranjangs;
  }

  async getKeranjangById(id) {
    const data = await this.readData();
    return data.keranjangs.find((ker) => ker.id === parseInt(id));
  }

  async getKeranjangsByProductId(productId) {
    const data = await this.readData();
    return data.keranjangs.filter(
      (ker) => ker.product.id === parseInt(productId)
    );
  }

  async createKeranjang(keranjang) {
    const data = await this.readData();
    const newId = Math.max(...data.keranjangs.map((k) => k.id), 0) + 1;
    const newKeranjang = { id: newId, ...keranjang };
    data.keranjangs.push(newKeranjang);
    await this.writeData(data);
    return newKeranjang;
  }

  async updateKeranjang(id, keranjang) {
    const data = await this.readData();
    const index = data.keranjangs.findIndex((ker) => ker.id === parseInt(id));
    if (index === -1) return null;

    data.keranjangs[index] = { ...data.keranjangs[index], ...keranjang };
    await this.writeData(data);
    return data.keranjangs[index];
  }

  async deleteKeranjang(id) {
    const data = await this.readData();
    const index = data.keranjangs.findIndex((ker) => ker.id === parseInt(id));
    if (index === -1) return false;

    data.keranjangs.splice(index, 1);
    await this.writeData(data);
    return true;
  }

  async clearKeranjangs() {
    const data = await this.readData();
    data.keranjangs = [];
    await this.writeData(data);
    return true;
  }

  // Pesanans methods
  async getPesanans() {
    const data = await this.readData();
    return data.pesanans;
  }

  async getPesananById(id) {
    const data = await this.readData();
    return data.pesanans.find((pes) => pes.id === parseInt(id));
  }

  async createPesanan(pesanan) {
    const data = await this.readData();
    const newId = Math.max(...data.pesanans.map((p) => p.id), 0) + 1;
    const newPesanan = { id: newId, ...pesanan };
    data.pesanans.push(newPesanan);
    await this.writeData(data);
    return newPesanan;
  }

  async updatePesanan(id, pesanan) {
    const data = await this.readData();
    const index = data.pesanans.findIndex((pes) => pes.id === parseInt(id));
    if (index === -1) return null;

    data.pesanans[index] = { ...data.pesanans[index], ...pesanan };
    await this.writeData(data);
    return data.pesanans[index];
  }

  async deletePesanan(id) {
    const data = await this.readData();
    const index = data.pesanans.findIndex((pes) => pes.id === parseInt(id));
    if (index === -1) return false;

    data.pesanans.splice(index, 1);
    await this.writeData(data);
    return true;
  }
}

module.exports = new DataAccess();
