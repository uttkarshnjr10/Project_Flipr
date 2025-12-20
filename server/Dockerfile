
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Create the temp folder for image uploads 
RUN mkdir -p public/temp

# Expose the port your app runs on
EXPOSE 8000

# Define the command to run your app
CMD ["npm", "start"]