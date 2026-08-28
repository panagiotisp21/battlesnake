FROM node:26

ENV NODE_ENV=production

WORKDIR /app

COPY . .
RUN npm install --production

CMD [ "node", "index.js" ]
