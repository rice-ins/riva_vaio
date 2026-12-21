FROM node:24.22-alpine
WORKDIR /app
COPY package.json .
COPY package-lock.json .
ENV NODE_OPTIONS=--max-old-space-size=4096
RUN npm i --force

COPY public /app/public
COPY . /app
RUN npm run build
CMD [ "node", "server" ]
