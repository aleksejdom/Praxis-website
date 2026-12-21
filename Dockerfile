FROM node:22-alpine AS build
RUN apk add --no-cache ffmpeg
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG SITE_URL
ENV SITE_URL=$SITE_URL
ARG PUBLIC_GTM_ID
ENV PUBLIC_GTM_ID=$PUBLIC_GTM_ID
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321 DATA_DIR=/app/data
COPY --from=build /app/package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
RUN mkdir -p /app/data
VOLUME /app/data
EXPOSE 4321
CMD ["node", "./dist/server/entry.mjs"]
