const Hapi = require("@hapi/hapi");
const Inert = require("@hapi/inert");
const Vision = require("@hapi/vision");
const HapiSwagger = require("hapi-swagger");

// Import routes
const categoryRoutes = require("./src/routes/categories");
const productRoutes = require("./src/routes/products");
const keranjangRoutes = require("./src/routes/keranjangs");
const pesananRoutes = require("./src/routes/pesanans");

const init = async () => {
  const server = Hapi.server({
    port: 3001,
    host: "localhost",
    routes: {
      cors: {
        origin: ["*"], // Allow all origins for development
        headers: ["Accept", "Authorization", "Content-Type", "If-None-Match"],
        credentials: true,
      },
    },
  });

  // Register plugins
  const swaggerOptions = {
    info: {
      title: "Kasir App API Documentation",
      version: "1.0.0",
      description: "API documentation for Kasir App backend",
    },
    tags: [
      {
        name: "categories",
        description: "Category management operations",
      },
      {
        name: "products",
        description: "Product management operations",
      },
      {
        name: "keranjangs",
        description: "Shopping cart operations",
      },
      {
        name: "pesanans",
        description: "Order management operations",
      },
    ],
  };

  await server.register([
    Inert,
    Vision,
    {
      plugin: HapiSwagger,
      options: swaggerOptions,
    },
  ]);

  // Register routes
  server.route(categoryRoutes);
  server.route(productRoutes);
  server.route(keranjangRoutes);
  server.route(pesananRoutes);

  // Add basic health check route
  server.route({
    method: "GET",
    path: "/",
    handler: (request, h) => {
      return {
        message: "Kasir App Backend API is running!",
        timestamp: new Date().toISOString(),
        version: "1.0.0",
      };
    },
    options: {
      description: "Health check endpoint",
      tags: ["api", "health"],
    },
  });

  await server.start();
  console.log("Server running on %s", server.info.uri);
  console.log(
    "API Documentation available at %s/documentation",
    server.info.uri
  );
};

process.on("unhandledRejection", (err) => {
  console.log(err);
  process.exit(1);
});

init();
