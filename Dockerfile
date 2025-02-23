FROM node:20-alpine as builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy source files
COPY . .

# Build the application
RUN npm run build

FROM nginx:alpine
# Copy all build files and assets
COPY --from=builder /app/dist /usr/share/nginx/html
COPY --from=builder /app/public/photos /usr/share/nginx/html/photos
COPY --from=builder /app/public/Video.mp4 /usr/share/nginx/html/video.mp4
COPY --from=builder /app/public/Thumbnail.webp /usr/share/nginx/html/thumbnail.webp
COPY --from=builder /app/public/apple-touch-icon.png /usr/share/nginx/html/apple-touch-icon.png
COPY --from=builder /app/public/favicon-32x32.png /usr/share/nginx/html/favicon-32x32.png
COPY --from=builder /app/public/favicon-16x16.png /usr/share/nginx/html/favicon-16x16.png
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Set proper permissions
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chmod -R 755 /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
