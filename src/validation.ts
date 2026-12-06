import { Product } from "./types";

type ValidationResult =
  | { ok: true; product: Product }
  | { ok: false; error: string };

/**
 * Check that a request body is a valid product.
 * Replaces the optional WASM rules engine of the Rust version.
 */
export function validateProduct(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Request body must be a JSON object" };
  }
  const b = body as Record<string, unknown>;

  const name = typeof b.name === "string" ? b.name.trim() : "";
  const description =
    typeof b.description === "string" ? b.description.trim() : "";
  const image =
    typeof b.image === "string" && b.image.trim()
      ? b.image.trim()
      : "/placeholder.png";
  const price = Number(b.price);
  const id = Number(b.id) || 0;

  if (!name) return { ok: false, error: "Product name is required" };
  if (!Number.isFinite(price) || price <= 0)
    return { ok: false, error: "Price must be a positive number" };
  if (description.length < 10)
    return { ok: false, error: "Description must be at least 10 characters" };

  return {
    ok: true,
    product: {
      id,
      name,
      price: Math.round(price * 100) / 100,
      description,
      image,
    },
  };
}
