# Build context is the monorepo root: the pnpm lockfile lives there (ADR 0009).
#   docker build -f apps/backend/Dockerfile .
# Stage 0: pnpm (version from the root package.json's packageManager) and the workspace manifests.
FROM node:24-alpine AS base
RUN corepack enable
WORKDIR /repo
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/backend/package.json apps/backend/

# Stage 1: build — full devDependencies, compile TS, generate Prisma client.
FROM base AS build
RUN pnpm install --frozen-lockfile --filter ./apps/backend
COPY apps/backend apps/backend
WORKDIR /repo/apps/backend
RUN pnpm exec prisma generate --schema prisma/schema
RUN pnpm run build

# Stage 2: runtime — production dependencies only, no source/TS toolchain.
FROM base AS runtime
ENV NODE_ENV=production
RUN pnpm install --frozen-lockfile --prod --no-optional --filter ./apps/backend
WORKDIR /repo/apps/backend
COPY --from=build /repo/apps/backend/dist ./dist
COPY --from=build /repo/apps/backend/src/generated ./src/generated
COPY --from=build /repo/apps/backend/prisma ./prisma
EXPOSE 3000
CMD ["node", "dist/main.js"]
