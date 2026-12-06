import { Product } from "./types";

/**
 * Seed catalogue for the Best Buy store prototype.
 * `image` is a path served by the store-front (files live in its public/ folder).
 */
export function seedProducts(): Product[] {
  return [
    {
      id: 1,
      name: 'UltraBook Pro 14" Laptop',
      price: 1299.99,
      description:
        "A thin and light 14-inch laptop with a 12-core processor, 16 GB RAM and a 1 TB SSD. All-day battery life makes it ideal for students and professionals on the go.",
      image: "/laptop.jpg",
    },
    {
      id: 2,
      name: 'Vision 65" 4K QLED Smart TV',
      price: 999.99,
      description:
        "Bring the cinema home with a 65-inch 4K QLED display, HDR10+ support and built-in streaming apps. Voice control and a 120 Hz refresh rate keep sports and games smooth.",
      image: "/tv.jpg",
    },
    {
      id: 3,
      name: "QuietWave Noise-Cancelling Headphones",
      price: 349.99,
      description:
        "Over-ear wireless headphones with adaptive noise cancellation, 30-hour battery life and fast charging. Soft memory-foam cushions keep you comfortable on long flights.",
      image: "/headphones.jpg",
    },
    {
      id: 4,
      name: "Nova X 5G Smartphone (256 GB)",
      price: 1099.99,
      description:
        "A 6.7-inch OLED smartphone with a triple-lens 50 MP camera, 256 GB storage and 5G connectivity. Water-resistant design and wireless charging included.",
      image: "/smartphone.jpg",
    },
    {
      id: 5,
      name: 'SlateTab 11" Tablet',
      price: 549.99,
      description:
        "An 11-inch tablet with a vivid 2K display, quad speakers and stylus support. Perfect for note-taking, streaming and light productivity work.",
      image: "/tablet.jpg",
    },
    {
      id: 6,
      name: "PulseFit Smartwatch",
      price: 299.99,
      description:
        "Track workouts, heart rate, sleep and GPS routes with this sleek smartwatch. Receive notifications on your wrist and enjoy up to 7 days of battery life.",
      image: "/smartwatch.jpg",
    },
    {
      id: 7,
      name: "PlayCore Next-Gen Gaming Console",
      price: 649.99,
      description:
        "Experience 4K gaming at up to 120 FPS with ultra-fast SSD load times. Includes one wireless controller and 1 TB of storage for your game library.",
      image: "/console.jpg",
    },
    {
      id: 8,
      name: "BoomBox Portable Bluetooth Speaker",
      price: 179.99,
      description:
        "A rugged, waterproof Bluetooth speaker with 360-degree sound and deep bass. Up to 20 hours of playtime makes it perfect for the beach, park or backyard.",
      image: "/speaker.jpg",
    },
    {
      id: 9,
      name: "ClearShot Mirrorless Camera Kit",
      price: 1149.99,
      description:
        "A 24 MP mirrorless camera with 4K video, fast autofocus and an 18-55 mm kit lens. Compact and lightweight for travel, vlogging and everyday photography.",
      image: "/camera.jpg",
    },
    {
      id: 10,
      name: 'ViewMax 27" 1440p Gaming Monitor',
      price: 379.99,
      description:
        "A 27-inch QHD IPS monitor with a 165 Hz refresh rate and 1 ms response time. Adjustable stand and slim bezels make it great for gaming and multi-monitor setups.",
      image: "/monitor.jpg",
    },
  ];
}
