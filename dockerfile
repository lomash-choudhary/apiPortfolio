FROM oven/bun:1

WORKDIR /app

COPY ./package.json ./package.json

COPY ./bun.lockb ./bun.lockb

COPY ./tsconfig.json ./tsconfig.json

COPY . .

RUN bun install

EXPOSE 4000

CMD [ "bun", "run", "index.ts" ]