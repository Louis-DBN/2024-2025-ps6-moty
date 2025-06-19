FROM node:24.2-alpine3.22 AS build

ARG PORT
WORKDIR /usr/local/app

COPY .editorconfig angular.json default.conf package*.json tsconfig*.json ./
COPY ./src ./src

COPY ./ .
RUN npm install --legacy-peer-deps
RUN node_modules/.bin/ng build --configuration $BUILD_CONFIG

EXPOSE 4200

CMD ["nginx", "-g", "daemon off;"]
