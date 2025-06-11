FROM node:20-alpine

WORKDIR /workspace

# install pnpm globally
RUN npm install -g pnpm

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY packages/backend/package.json ./packages/backend/
COPY packages/tsconfig-lib/package.json ./packages/tsconfig-lib/
COPY packages/backend/prisma ./packages/backend/prisma

RUN pnpm install

COPY . .

WORKDIR /workspace/packages/backend

RUN chmod -R 777 /workspace/packages/backend/node_modules/.bin
RUN chmod 777 /workspace/packages/backend/entrypoint.sh

ENTRYPOINT ["/workspace/packages/backend/entrypoint.sh"]