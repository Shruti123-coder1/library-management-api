# 📚 Library Management API

A RESTful Library Management API built using **NestJS**. This project demonstrates CRUD operations, Swagger API documentation, DTO validation, environment configuration, and REST API best practices without using a database. All data is stored in an in-memory array.

---

## 🚀 Features

- Add a new book
- Get all books
- Get book by ID
- Search books by category
- Update book details
- Delete a book
- DTO validation using `class-validator`
- Swagger API documentation
- Environment configuration using `@nestjs/config`
- Global Validation Pipe
- In-memory data storage (No Database)

---

## 🛠️ Tech Stack

- NestJS
- TypeScript
- Node.js
- Swagger
- Class Validator
- Config Module

---

## 📂 Project Structure

```text
src/
├── books/
│   ├── dto/
│   │   └── create-book.dto.ts
│   ├── books.controller.ts
│   ├── books.module.ts
│   └── books.service.ts
├── config/
│   └── config.controller.ts
├── app.module.ts
├── app.controller.ts
├── app.service.ts
└── main.ts
```

---

## ⚙️ Installation

```bash
git clone <repository-url>
cd library-management-api
npm install
```

---

## ▶️ Run the Application

```bash
npm run start:dev
```

Application:

```
http://localhost:3000
```

Swagger Documentation:

```
http://localhost:3000/api
```

---

## 📌 Available APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /books | Get all books |
| GET | /books/:id | Get book by ID |
| GET | /books?category=Programming | Search books by category |
| POST | /books | Add a new book |
| PUT | /books/:id | Update a book |
| DELETE | /books/:id | Delete a book |
| GET | /config | Get application configuration |

---

## 📦 Environment Variables

Create the following files:

### `.env.development`

```env
PORT=3000
APP_NAME=Library Management API
LIBRARY_NAME=Central Library
API_VERSION=v1
```

### `.env.production`

```env
PORT=5000
APP_NAME=Library Management API
LIBRARY_NAME=Production Library
API_VERSION=v1
```

---

## 🧪 Testing

Run the application and open Swagger:

```
http://localhost:3000/api
```

Use Swagger UI to test all REST APIs.

---

## 👨‍💻 Author

**Shruti Pailwan**

---

## 📄 License

This project is developed for educational purposes.
