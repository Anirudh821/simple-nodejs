FROM node:24-alpine AS builder
WORKDIR /app
COPY package*.json .
RUN npm ci --omit=dev 

FROM node:24-alpine 
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --chown=node:node . .
USER node
EXPOSE 3000
CMD [ "node","server.js" ]
