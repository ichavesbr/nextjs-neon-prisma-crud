# Next.js, Prisma, Neon - CRUD

A CRUD application built with Next.js 16, Prisma for database management and Neon for scalable PostgreSQL storage.

## 🚀 Tech Stack

This project is built using the following technologies:

* **Framework:** [Next.js](https://nextjs.org/) (App Router)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **ORM:** [Prisma](https://www.prisma.io/)
* **Database:** [Neon](https://neon.tech/) (Serverless PostgreSQL)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)

## 📋 Pre-requisites

Before you begin, ensure you have the following installed:

* [Node.js](https://nodejs.org/) (version 18 or higher)
* [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
* A [Neon](https://neon.tech/) account (for database hosting)


## 🛠️ Getting Started

1. **Clone the repository:**
```bash
   git clone https://github.com/ichavesbr/nextjs-neon-prisma-crud.git
   cd nextjs-neon-prisma-crud
```

2. **Install dependencies:**
```bash
   npm install
```

3. **ConfigureConfigure environment variables:**
   Configure environment variables: Create a `.env` file in the root directory and add your database connection string:
```env
   DATABASE_URL="your_neon_connection_string"
```

4. **Initialize the database:**
```env
  npx prisma db push
```

5. **Start the development server:**
```env
   npm run dev
```

## 📁 Project Structure

* /app: Next.js App Router files (pages, layouts, components).
* /prisma: Database and client schema definitions.
* /public: Static files.
