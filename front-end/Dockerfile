FROM node:24.2-alpine3.22 AS build

ARG BUILD_CONFIG_ENV
ENV BUILD_CONFIG_ENV=${BUILD_CONFIG_ENV}

WORKDIR /app

COPY ./package*.json .
RUN npm install --legacy-peer-deps

COPY . .
RUN node_modules/.bin/ng build --configuration $BUILD_CONFIG_ENV

FROM nginx:latest

COPY --from=build /app/dist/front-end /usr/share/nginx/html/
COPY ./nginx.conf /etc/nginx/conf.d/default.conf