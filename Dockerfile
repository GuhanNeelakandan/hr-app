# -- BUILD --
FROM node:latest AS build
ENV NODE_ENV production
# Add a work directory
WORKDIR /app
# Cache and Install dependencies
COPY package.json .
COPY yarn.lock .

# RUN npm install -g yarn
RUN yarn install

# Copy app files
COPY . .
# Build the app
RUN npm run build

# -- RELEASE --
FROM nginx:stable-alpine as release

ENV NODE_ENV production
ENV SERVICE_BASE_URL=http://ripe-dev.kmine.com:8001

COPY --from=build /app/build /usr/share/nginx/html
# copy .env.example as .env to the relase build
COPY --from=build /app/.env.example /usr/share/nginx/html/.env
COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf

RUN apk add --update nodejs
RUN apk add --update npm
RUN npm i -g runtime-env-cra@0.2.0

WORKDIR /usr/share/nginx/html

EXPOSE 80

CMD ["/bin/sh", "-c", "runtime-env-cra && nginx -g \"daemon off;\""]
