FROM node:20-slim AS deps

WORKDIR /app

# Dependencies first, so this layer is reused until the lockfile changes.
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

FROM deps AS build

# Vite inlines both at build time; changing either needs a rebuild.
ARG VITE_BASE_URL
ARG BASE_PATH=/
ENV VITE_BASE_URL=$VITE_BASE_URL BASE_PATH=$BASE_PATH

COPY . .
RUN yarn build

FROM nginx:1.27-alpine AS prod

ARG BASE_PATH=/
# Served from the same path the bundle was built for, so the reverse proxy
# can forward the public path through unchanged.
COPY --from=build /app/dist /usr/share/nginx/html$BASE_PATH
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 80

# Last stage on purpose: a build with no target gets dev.
FROM deps AS dev

COPY . .

EXPOSE 5173

# --host makes Vite listen on 0.0.0.0; on the default 127.0.0.1 it would be
# unreachable from outside the container.
CMD ["yarn", "dev", "--host", "0.0.0.0"]
