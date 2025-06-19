FROM node:24.2-alpine3.22 AS build

ARG BUILD_CONFIG=docker

WORKDIR /app

COPY ./package*.json .
RUN npm install --legacy-peer-deps

COPY . .
RUN node_modules/.bin/ng build --configuration $BUILD_CONFIG

FROM nginx:latest

COPY --from=build /app/dist/front-end /usr/share/nginx/html/
COPY ./nginx.conf /etc/nginx/conf.d/default.conf