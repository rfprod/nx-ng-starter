# Agent app image.

# Define image.
FROM rfprod/nx-ng-starter:base-latest
# Set environment variables.
ENV DEBIAN_FRONTEND=noninteractive \
  DIAGNOSTIC_EVENTS_PORT=8082
# Create app directory.
WORKDIR /app
# Copy sources.
COPY /dist/apps/agent ./dist
COPY /apps/agent/package.json .
# Install dependencies.
RUN npm i \
  && npm cache clean --force
# Set user.
USER appuser
# Configure exposed port.
EXPOSE 8079 8082
# Set up a health check.
HEALTHCHECK --interval=5m --timeout=3s CMD curl --fail http://localhost:8079 || exit 1
# Define startup command.
CMD [ "node", "./dist/main.js" ]
