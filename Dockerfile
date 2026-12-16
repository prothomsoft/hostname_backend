# Stage 1: Build the frontend
FROM node:18-alpine AS frontend-build

ARG REACT_APP_PRODUCTION_HOST=https://sk.99foto.pl/api

WORKDIR /usr/frontend

COPY ./frontend/package.json ./frontend/package-lock.json ./

RUN npm install

COPY ./frontend .

# CRA bakes env vars at build time; NODE_ENV=production is set by "npm run build"
ENV REACT_APP_PRODUCTION_HOST=$REACT_APP_PRODUCTION_HOST
ENV NODE_OPTIONS=--openssl-legacy-provider

RUN npm run build

# Stage 2: Backend with built frontend
FROM node:22-alpine

WORKDIR /usr/app

COPY ./backend/package.json .

RUN npm install --production

COPY ./backend .

# Copy the frontend build into the backend's static directory
COPY --from=frontend-build /usr/frontend/build ./public/build

EXPOSE 5000

CMD ["node", "index.js"]