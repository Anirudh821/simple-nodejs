FROM node:24-alpine AS builder
WORKDIR /app
COPY package*.json .
RUN npm ci --omit=dev && mkdir -p node_modules

FROM node:24-alpine 
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules 
COPY . .
USER node
EXPOSE 3000
CMD [ "node","server.js" ]
