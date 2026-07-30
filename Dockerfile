# Dockerfile
FROM node:22-alpine

WORKDIR /app

# Copy package files from root and frontend
COPY package*.json ./
COPY frontend/package*.json ./frontend/

# Install backend dependencies
RUN npm install

# Install frontend dependencies
RUN cd frontend && npm install

# Copy all source code
COPY . .

# Build the frontend
RUN cd frontend && npm run build

# Expose the port
EXPOSE 3000

# Start the backend server
CMD ["npm", "start"]