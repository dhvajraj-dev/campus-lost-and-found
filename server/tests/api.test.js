import { describe, it, expect, beforeAll, vi } from "vitest";
import request from "supertest";
import bcrypt from "bcryptjs";

vi.mock("../config/db.js", () => {
  const state = {
    existingUser: null,
    insertedItems: [],
  };

  const makeRequest = () => ({
    input() {
      return this;
    },
    async query(queryText) {
      if (queryText.includes("SELECT * FROM Users")) {
        return {
          recordset: state.existingUser ? [state.existingUser] : [],
        };
      }

      if (queryText.includes("INSERT INTO Users")) {
        return {};
      }

      if (queryText.includes("INSERT INTO Items")) {
        state.insertedItems.push({});
        return {};
      }

      if (queryText.includes("FROM Items i")) {
        return {
          recordset: [],
        };
      }

      return {
        recordset: [],
      };
    },
  });

  return {
    default: {
      __testState: state,
    },
    sql: {
      NVarChar: () => "nvarchar",
      Int: () => "int",
      Date: () => "date",
      MAX: "max",
    },
    connectDB: async () => ({
      request: makeRequest,
    }),
  };
});

vi.mock("../middleware/auth.js", () => {
  return {
    authenticateUser: (req, res, next) => {
      const authHeader = req.headers.authorization || "";

      if (authHeader !== "Bearer valid-token") {
        return res.status(401).json({
          message: "Access token required",
        });
      }

      req.user = {
        userId: 1,
        email: "test@example.com",
        role: "User",
      };

      next();
    },
  };
});

import app from "../app.js";
import dbModule from "../config/db.js";

const testState = dbModule.__testState;

beforeAll(async () => {
  process.env.JWT_SECRET = "test-secret";

  testState.existingUser = {
    UserId: 1,
    FullName: "Test User",
    Email: "test@example.com",
    PasswordHash: await bcrypt.hash("Test@1234", 10),
    Role: "User",
  };
});

describe("CampusFind API", () => {
  it("returns a success message from the root route", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body.message).toBe(
      "Campus Lost & Found API is running"
    );
  });

  it("registers a new user with valid details", async () => {
    testState.existingUser = null;

    const response = await request(app)
      .post("/api/auth/register")
      .send({
        fullName: "Test User",
        email: "newuser@example.com",
        password: "Test@1234",
      });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe("Account created successfully");
  });

  it("rejects registration with an invalid email", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        fullName: "Test User",
        email: "not-an-email",
        password: "Test@1234",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Please enter a valid email address"
    );
  });

   it("logs in an existing user with correct details", async () => {
    testState.existingUser = {
      UserId: 1,
      FullName: "Test User",
      Email: "test@example.com",
      PasswordHash: await bcrypt.hash("Test@1234", 10),
      Role: "User",
    };

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "Test@1234",
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Login successful");
    expect(response.body.token).toBeTruthy();
    expect(response.body.user.email).toBe("test@example.com");
  });

  it("rejects login with an incorrect password", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "WrongPassword123",
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email or password");
  });

  it("allows a logged-in user to report an item", async () => {
    const response = await request(app)
      .post("/api/items")
      .set("Authorization", "Bearer valid-token")
      .send({
        itemType: "Found",
        title: "Grey Notebook",
        description: "A grey notebook found in the library",
        category: "Books",
        location: "Thunder Bay Campus Library",
        itemDate: "2026-11-30",
      });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe(
      "Found item reported successfully"
    );
    expect(testState.insertedItems.length).toBe(1);
  });

  it("rejects item reporting without authentication", async () => {
    const response = await request(app)
      .post("/api/items")
      .send({
        itemType: "Found",
        title: "Grey Notebook",
        description: "A grey notebook found in the library",
        category: "Books",
        location: "Thunder Bay Campus Library",
        itemDate: "2026-11-30",
      });

    expect(response.status).toBe(401);
  });
});