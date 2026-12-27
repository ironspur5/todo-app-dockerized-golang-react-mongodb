FROM node:24-alpine AS build
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY index.html ./
COPY public ./public
COPY src ./src
RUN npm run build && chmod -R a+rX build

FROM caddy:2-alpine
COPY --from=build /usr/src/app/build /srv
USER 65534:65534
EXPOSE 3000
CMD ["caddy", "file-server", "--root", "/srv", "--listen", ":3000"]
