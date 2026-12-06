# bestbuy-product-service

Product catalog service for the Best Buy cloud-native store (CST8915 final project).
Products are stored in memory, similar to the original Algonquin Pet Store product-service.

## Tech

- Node.js 20, TypeScript, Express

## API

| Method | Path              | Description       |
| ------ | ----------------- | ----------------- |
| GET    | /health           | Health check      |
| GET    | /api/products     | List all products |
| GET    | /api/products/:id | Get one product   |
| POST   | /api/products     | Add a product     |
| PUT    | /api/products/:id | Update a product  |
| DELETE | /api/products/:id | Delete a product  |

## Environment variables

| Name | Default | Description                 |
| ---- | ------- | --------------------------- |
| PORT | 3002    | Port the service listens on |

## Run locally

npm install
npm run dev

## Docker

docker build --platform linux/amd64 -t taoludev/product-service:v1 .
docker run -p 3002:3002 taoludev/product-service:v1

## Main project

See [bestbuy-cloud-store](https://github.com/taolucloud2/bestbuy-cloud-store) for the architecture, deployment, and cost estimate.
