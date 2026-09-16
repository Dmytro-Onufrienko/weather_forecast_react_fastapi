FROM node:20-slim

WORKDIR /app

# Dependencies first, so this layer is reused until the lockfile changes.
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .

EXPOSE 5173

# --host makes Vite listen on 0.0.0.0; on the default 127.0.0.1 it would be
# unreachable from outside the container.
CMD ["yarn", "dev", "--host", "0.0.0.0"]
