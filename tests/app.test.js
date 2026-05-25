const request = require("supertest");
const app = require("../app");

describe("App endpoints", () => {
  test("GET / should return message", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("GitHub Actions CI/CD Demo");
  });

  test("GET /health should return OK", async () => {
    const res = await request(app).get("/health");

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("OK");
  });
});

