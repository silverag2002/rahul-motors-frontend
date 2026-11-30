# rahulmotors.in — Next.js standalone server on port 3000.
# Built by .github/workflows/deploy.yml and run on the shop server behind nginx.
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# npm ci is strict about the npm version that wrote the lock file;
# if it refuses, npm install still follows the lock file.
RUN npm ci --no-audit --no-fund || npm install --no-audit --no-fund

FROM node:22-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# The build reads the public parts list from the shop's API and pre-builds every page.
RUN npm run build

FROM node:22-alpine
# Links the image to this repo on GitHub, so the workflow token can push and pull it.
LABEL org.opencontainers.image.source=https://github.com/silverag2002/rahul-motors-frontend
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
