FROM node:24-slim

ENV CONFIG_OFFLINE_MODE=true

WORKDIR /usr/app

COPY ./package*.json ./
COPY .husky/ .husky/
RUN npm ci
COPY . .

ENTRYPOINT ["node", "--require", "ts-node/register", "./node_modules/typeorm/cli.js"]
CMD ["migration:run"]
