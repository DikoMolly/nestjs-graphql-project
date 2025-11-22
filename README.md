Project 001

A NestJS + PostgreSQL + TypeORM + GraphQL API for managing users, departments, and sub-departments with authentication.

This project demonstrates a full backend setup with JWT authentication, department CRUD, and optional sub-department management.


Project Overview

This backend API allows you to:

Register and login users using JWT authentication.

Create, read, update, and delete departments.

Manage sub-departments (optional, full CRUD).

Secure endpoints with JWT authentication using a custom GraphQL guard.

Technologies Used

Backend Framework: NestJS

GraphQL: Apollo Server

Database: PostgreSQL (using TypeORM)

Authentication: JWT (JSON Web Tokens)

Password Hashing: bcrypt



Setup & Installation

Clone the repository

git clone <your-repo-url>
cd <project-folder>


Install dependencies

npm install


Set up PostgreSQL database (can use Supabase if preferred)

Create a database

Note your database connection string (used in .env)

Configure environment variables

Create a .env file in the project root:

DATABASE_URL=postgres://username:password@host:port/dbname
JWT_SECRET=yourSuperSecretKey
PORT=3000



Running the Project

Start the NestJS server:

npm run start:dev


The GraphQL playground will be available at:

http://localhost:3000/graphql







GraphQL Queries & Mutations
Authentication

Register a user

mutation {
  register(input: { username: "Emmanuel", password: "123456" }) {
    id
    username
  }
}


Login

mutation {
  login(input: { username: "Emmanuel", password: "123456" })
}


Returns: JWT token (use for Authorization header)

Authorization: Bearer <JWT_TOKEN>

Departments

Create Department

mutation {
  createDepartment(input: {
    name: "Finance",
    subDepartments: [
      { name: "Accounts" },
      { name: "Audit" }
    ]
  }) {
    id
    name
    subDepartments {
      id
      name
    }
  }
}


Get Departments

query {
  getDepartments {
    id
    name
    subDepartments {
      id
      name
    }
  }
}


Update Department

mutation {
  updateDepartment(input: { id: 1, name: "Finance & Accounting" }) {
    id
    name
  }
}


Delete Department

mutation {
  deleteDepartment(id: 1) {
    id
    name
  }
}

Sub-Departments (Optional CRUD)

Create Sub-Department

mutation {
  createSubDepartment(input: { name: "Payroll", departmentId: 1 }) {
    id
    name
    department {
      id
      name
    }
  }
}


Update Sub-Department

mutation {
  updateSubDepartment(input: { id: 2, name: "Internal Audit" }) {
    id
    name
    department {
      id
      name
    }
  }
}


Delete Sub-Department

mutation {
  deleteSubDepartment(id: 2) {
    id
    name
  }
}


Get Sub-Departments

query {
  getSubDepartments {
    id
    name
    department {
      id
      name
    }
  }
}

Testing

Use GraphQL Playground at /graphql

Include Authorization header for protected endpoints:

Authorization: Bearer <JWT_TOKEN>


Test all queries and mutations using the examples above.

