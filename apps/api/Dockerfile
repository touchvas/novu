FROM node:22.22-alpine3.23

RUN apk add --no-cache g++ make py3-pip bash
WORKDIR /usr/src/app

# Install package engines globally
RUN npm --no-update-notifier --no-fund --global install pnpm@10.33.0 pm2

# Copy monorepo configuration manifests
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml nx.json tsconfig.json ./
COPY apps/api/package.json ./apps/api/
COPY libs ./libs
COPY packages ./packages

# Install workspace dependency trees with hoisting enabled
RUN pnpm install --frozen-lockfile --unsafe-perm --shamefully-hoist

# Copy source domain
COPY apps/api ./apps/api

# Compile dependency graphs and app source bundles smoothly
RUN pnpm --filter @novu/shared build --ignore-scripts && \
    pnpm --filter @novu/dal build --ignore-scripts && \
    pnpm --filter @novu/application-generic build --ignore-scripts && \
    pnpm --filter @novu/api-service build --ignore-scripts

EXPOSE 3000

# Execute the application directly via PM2
CMD ["pm2-runtime", "start", "apps/api/dist/main.js", "--name", "novu-api"]