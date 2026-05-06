FROM node:20-alpine

WORKDIR /app

# Копируем файлы зависимостей
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем исходный код
COPY . .

# Создаем папку static если её нет
RUN mkdir -p static

# Запускаем в dev режиме (с hot-reload)
CMD ["npm", "run", "start:dev"]
