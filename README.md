# Shopping Cart Challenge

![image](image.png)


## Quick Start Guide

### Prerequisites
- Node.js (version 20 or higher)
- pnpm
- Docker

### Installation
```bash
pnpm install
```

### Running the Application
```bash
pnpm start:backend ## to run backend
pnpm start:frontend ## to run frontend
pnpm start:all ## to run all
```

### Running Tests
```bash
pnpm test ## to run backend tests
```

### Running Container
```bash
docker-compose up -d # to run backend with docker
```

## Architecture and Design Notes

### Core Components
- `Cart`: Manages shopping cart operations
- `Product`: Product data model
- `Clients`: Client data model

### Setting up environment variables

To run the backend, you need to create a `.env` file in `packages/backend/` with the required environment variables. You can use the `.env.sample` file as a template:

```zsh
cp packages/backend/.env.sample packages/backend/.env
```

Edit the `.env` file as needed, for example, to configure your database connection:

```
DATABASE_URL="postgresql://user:password@localhost:5432/app_db"
NODE_ENV=development
PORT=3000
```

> **Note:** Never commit your `.env` file with sensitive data to the repository.
