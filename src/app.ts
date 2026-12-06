import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { config } from "./config";
import { seedProducts } from "./data";
import { Product } from "./types";
import { validateProduct } from "./validation";

/** Build the Express app. Products are kept in memory, like the Rust version. */
export function createApp() {
  const app = express();
  let products: Product[] = seedProducts();

  // ---- Middleware -----------------------------------------------------------
  app.use(cors()); // permissive CORS, same as Cors::permissive() in Rust
  app.use(express.json({ limit: "256kb" })); // same max payload size as the Rust service

  // Add the version header and log every request
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader("X-Version", config.appVersion);
    const started = Date.now();
    res.on("finish", () => {
      console.log(
        `${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - started}ms`,
      );
    });
    next();
  });

  // ---- Health ---------------------------------------------------------------
  app.get("/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", version: config.appVersion });
  });

  // ---- AI service proxy -----------------------------------------------------
  // Registered before "/:productId" so these paths are not treated as product ids.
  async function forwardToAi(res: Response, path: string, init: RequestInit) {
    try {
      const response = await fetch(`${config.aiServiceUrl}${path}`, {
        ...init,
        signal: AbortSignal.timeout(config.aiTimeoutMs),
      });
      const body = await response.text();
      res.status(response.status).type("application/json").send(body);
    } catch {
      res.status(502).json({ error: "Could not reach the AI service" });
    }
  }

  app.get("/ai/health", async (_req: Request, res: Response) => {
    await forwardToAi(res, "/health", { method: "GET" });
  });

  app.post("/ai/generate/description", async (req: Request, res: Response) => {
    await forwardToAi(res, "/generate/description", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
  });

  app.post("/ai/generate/image", async (req: Request, res: Response) => {
    await forwardToAi(res, "/generate/image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
  });

  // ---- Products -------------------------------------------------------------

  /** GET / - list all products */
  app.get("/", (_req: Request, res: Response) => {
    res.json(products);
  });

  /** GET /:productId - get one product */
  app.get("/:productId", (req: Request, res: Response) => {
    const id = Number(req.params.productId);
    const product = products.find((p) => p.id === id);
    if (!product) {
      res.status(404).send("Product not found");
      return;
    }
    res.json(product);
  });

  /** POST / - add a product (the id in the body is ignored and a new one is assigned) */
  app.post("/", (req: Request, res: Response) => {
    const result = validateProduct(req.body);
    if (!result.ok) {
      res.status(400).send(result.error);
      return;
    }
    // Use max id + 1 so ids stay unique even after deletes
    const newId = products.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    const product = { ...result.product, id: newId };
    products.push(product);
    res.json(product);
  });

  /** PUT / - update a product (the id is taken from the body) */
  app.put("/", (req: Request, res: Response) => {
    const result = validateProduct(req.body);
    if (!result.ok) {
      res.status(400).send(result.error);
      return;
    }
    const index = products.findIndex((p) => p.id === result.product.id);
    if (index === -1) {
      res.status(404).send("Product not found");
      return;
    }
    products[index] = result.product;
    res.json(result.product);
  });

  /** DELETE /:productId - delete a product */
  app.delete("/:productId", (req: Request, res: Response) => {
    const id = Number(req.params.productId);
    const before = products.length;
    products = products.filter((p) => p.id !== id);
    if (products.length === before) {
      res.status(404).send("Product not found");
      return;
    }
    res.status(200).send("");
  });

  // ---- Error handler (e.g. invalid JSON body) -------------------------------
  app.use(
    (
      err: Error & { status?: number },
      _req: Request,
      res: Response,
      _next: NextFunction,
    ) => {
      console.error(err.message);
      res
        .status(err.status || 500)
        .send(
          err.status === 400 ? "Invalid JSON body" : "Internal server error",
        );
    },
  );

  return app;
}
