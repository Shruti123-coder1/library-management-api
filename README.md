# 📚 Library Management API

A RESTful Library Management API built using **NestJS**. This project demonstrates CRUD operations, Swagger API documentation, DTO validation, environment configuration, and REST API best practices without using a database. All book data is stored in an in-memory array.

---

## 🚀 Features

- Add a new book
- Get all books
- Get book by ID
- Search books by category
- Update book details
- Delete a book
- DTO validation using `class-validator`
- Global Validation Pipe
- Swagger API Documentation
- Environment configuration using `@nestjs/config`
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
library-management-api/
├── src/
│   ├── books/
│   │   ├── dto/
│   │   │   └── create-book.dto.ts
│   │   ├── books.controller.ts
│   │   ├── books.module.ts
│   │   ├── books.service.ts
│   │   ├── books.controller.spec.ts
│   │   └── books.service.spec.ts
│   ├── config/
│   │   └── config.controller.ts
│   ├── app.module.ts
│   ├── app.controller.ts
│   ├── app.service.ts
│   ├── app.controller.spec.ts
│   ├── main.ts
│   └── ...
├── test/
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
├── .env.development
├── .env.production
├── package.json
├── tsconfig.json
├── tsconfig.build.json
├── nest-cli.json
├── eslint.config.mjs
├── README.md
├── .gitignore
└── .eslintrc.js
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/library-management-api.git
```

Navigate to the project folder:

```bash
cd library-management-api
```

Install dependencies:

```bash
npm install
```

---

## ▶️ Run the Application

Development Mode

```bash
npm run start:dev
```

Production Mode

```bash
npm run start:prod
```

---

## 🌐 Application URLs

Application

```text
http://localhost:3000
```

Swagger Documentation

```text
http://localhost:3000/api
```

---

## 📌 REST API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get book by ID |
| GET | `/books?category=Programming` | Search books by category |
| POST | `/books` | Add a new book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |
| GET | `/config` | Get application configuration |

---

## 📝 Sample Request Body

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "category": "Programming",
  "price": 599,
  "quantity": 10,
  "publishedYear": 2008
}
```

---

## 📦 Environment Variables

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

```text
http://localhost:3000/api
```

Test the following features:

- Add Book
- Get All Books
- Get Book By ID
- Search Books by Category
- Update Book
- Delete Book
- DTO Validation
- Route Parameters
- Query Parameters
- Environment Configuration

---

## 📚 Assignment Objectives Covered

- ✔️ NestJS Project Setup
- ✔️ Module, Controller and Service
- ✔️ Swagger Integration
- ✔️ DTO Creation
- ✔️ Validation using `class-validator`
- ✔️ Global Validation Pipe
- ✔️ CRUD REST APIs
- ✔️ Route Parameters
- ✔️ Query Parameters
- ✔️ Environment Variables
- ✔️ ConfigService
- ✔️ Swagger Testing
- ✔️ No Database (Array Storage)

---

## 👩‍💻 Author

**Shruti Pailwan**

Bachelor of Technology (Information Technology)

---

## 📄 License

This project was developed for educational and learning purposes using NestJS.
