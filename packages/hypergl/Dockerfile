# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm@9

# Copy package files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/hypergl/package.json ./packages/hypergl/
COPY packages/ui/package.json ./packages/ui/

# Install dependencies
RUN pnpm install --frozen-lockfile --filter=@belentani/hypergl...

# Copy source code
COPY packages/hypergl ./packages/hypergl
COPY packages/ui ./packages/ui

# Build hypergl
RUN pnpm build:hypergl

# Production stage (nginx for static files)
FROM nginx:alpine AS runner

# Copy built files
COPY --from=builder /app/packages/hypergl/dist /usr/share/nginx/html

# Copy nginx config
COPY packages/hypergl/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]