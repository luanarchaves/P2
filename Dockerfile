FROM node:22

# Disable React Native DevTools early to prevent Electron installation
ENV EXPO_NO_DEVTOOLS=1
ENV ELECTRON_NO_SANDBOX=1

# Install native dependencies required by Expo runtime
RUN apt-get update && apt-get install -y \
	libnss3 \
	libnspr4 \
	libdbus-1-3 \
	libatk1.0-0 \
	libgtk-3-0 \
	libx11-6 \
	libxss1 \
	libasound2 \
	libgconf-2-4 \
	libxcb1 \
	libxtst6 \
	libgbm1 \
	libgl1-mesa-dri \
	libgl1-mesa-glx \
	libfontconfig1 \
	libfreetype6 \
	&& rm -rf /var/lib/apt/lists/*

# Set the project folder inside the container
WORKDIR /app

# Copy package files and install dependencies with env variables set
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copy the rest of the project into the container
COPY . .

# Disable React Native DevTools to avoid Electron errors when running as root
ENV EXPO_NO_DEVTOOLS=1
ENV ELECTRON_NO_SANDBOX=1

CMD ["npm", "start"]