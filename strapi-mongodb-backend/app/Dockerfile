# Strapi 3.6.11 only supports up to Node 14.x.x
FROM node:14-bullseye-slim

WORKDIR /srv/app
ENV NODE_ENV=production

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .
RUN yarn build

EXPOSE 1337
CMD ["yarn", "start"]
