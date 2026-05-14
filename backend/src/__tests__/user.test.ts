
import request from "supertest";
import app from "../app";
import AppDataSource from "../config/db";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  await AppDataSource.initialize();
});

afterAll(async () => {
  await AppDataSource.destroy();
});

describe("CREER Users", () => {
  it("✅ Créer un utilisateur", async () => {
    const response = await request(app)
      .post("/api/users/register")
      .send({ email: "alice@example.com", password: "securePassword123" });

    expect(response.status).toBe(201);
    expect(response.body.email).toBe("alice@example.com");
  });
  it("❌ Créer un utilisateur: email manquant", async () => {
    const response = await request(app)
      .post("/api/users/register")
      .send({ password: "securePassword123" });
    expect(response.status).toBe(400);
  });
  it("❌ Créer un utilisateur: password manquant", async () => {
    const response = await request(app)
      .post("/api/users/register")
      .send({ email: "alice@example.com" });
    expect(response.status).toBe(400);
  });
  it("❌ Créer un utilisateur: password trop court", async () => {
    const response = await request(app)
      .post("/api/users/register")
      .send({ email: "alice@example.com", password: "123" });
    expect(response.status).toBe(400);
  });
  it("❌ Créer un utilisateur avec email existant", async () => {
    const response = await request(app)
      .post("/api/users/register")
      .send({ email: "alice@example.com", password: "securePassword123" });
    expect(response.status).toBe(400);
  });
});
describe("LOGIN Users", () => {
  it("✅ Se connecter: utilisateur existant", async () => {
    const response = await request(app)
      .post("/api/users/login")
      .send({ email: "alice@example.com", password: "securePassword123" });

    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined;
  });
  it("❌ Se connecter: email non existant", async () => {
    const response = await request(app)
      .post("/api/users/login")
      .send({ email: "alan@example.com", password: "securePassword123" });
    expect(response.status).toBe(404);
  });
  it("❌ Se connecter: password faux", async () => {
    const response = await request(app)
      .post("/api/users/login")
      .send({ email: "alice@example.com", password: "mauvaispassword" });
    expect(response.status).toBe(401);
  });
});
describe("LISTER Users", () => {
  it("✅ Lister les utilisateurs: token correct", async () => {
    dotenv.config({ path: ".env" });
    const token = jwt.sign({ id_user: 1, email: "alice@example.com" }, process.env.JWT_SECRET as string, { expiresIn: "1h" });
    const response = await request(app)
      .get("/api/users/").set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
  });
  it("❌ Lister les utilisateurs: token incorrect", async () => {
    dotenv.config({ path: ".env" });
    const token = "token_incorrect pour_test";
    const response = await request(app)
      .get("/api/users/").set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(403);
  });
  it("❌ Lister les utilisateurs: token manquant", async () => {
    dotenv.config({ path: ".env" });
    const response = await request(app)
      .get("/api/users/")
    expect(response.status).toBe(401);
  });
});
describe("READ User", () => {
  it("✅ lire un utilisateur: token correct", async () => {
    dotenv.config({ path: ".env" });
    const token = jwt.sign({ id_user: 1, email: "alice@example.com" }, process.env.JWT_SECRET as string, { expiresIn: "1h" });
    const response = await request(app)
      .get("/api/users/1").set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(200);
  });
  it("❌ lire un utilisateur: token incorrect", async () => {
    dotenv.config({ path: ".env" });
    const token = "token_incorrect pour_test";
    const response = await request(app)
      .get("/api/users/1").set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(403);
  });
  it("❌ lire un utilisateur: token manquant", async () => {
    dotenv.config({ path: ".env" });
    const response = await request(app)
      .get("/api/users/1")
    expect(response.status).toBe(401);
  });
  it("❌ lire un utilisateur: token correct mais non existant", async () => {
    dotenv.config({ path: ".env" });
    const token = jwt.sign({ id_user: 1, email: "alice@example.com" }, process.env.JWT_SECRET as string, { expiresIn: "1h" });
    const response = await request(app)
      .get("/api/users/66667").set("Authorization", `Bearer ${token}`);
    expect(response.status).toBe(404);
  });
});
  describe("UPDATE User", () => {
    it("✅ Mettre à jour un utilisateur: token correct", async () => {
      dotenv.config({ path: ".env" });
      const token = jwt.sign({ id_user: 1, email: "alice@example.com" }, process.env.JWT_SECRET as string, { expiresIn: "1h" });
      const response = await request(app)
        .put("/api/users/1").set("Authorization", `Bearer ${token}`)
        .send({ email: "alice@example.com", password: "newSecurePassword456" });
      expect(response.status).toBe(200);
    });
    it("❌ Mettre à jour un utilisateur: token incorrect", async () => {
      dotenv.config({ path: ".env" });
      const token = "token_incorrect pour_test";
      const response = await request(app)
        .put("/api/users/1").set("Authorization", `Bearer ${token}`)
        .send({ email: "alice@example.com", password: "newSecurePassword456" });
      expect(response.status).toBe(403);
    });
    it("❌ Mettre à jour un utilisateur: token manquant", async () => {
      dotenv.config({ path: ".env" });
      const response = await request(app)
        .put("/api/users/1")
        .send({ email: "alice@example.com", password: "newSecurePassword456" });
      expect(response.status).toBe(401);
    });
    it("❌ Mettre à jour un utilisateur: token correct mais non existant", async () => {
      dotenv.config({ path: ".env" });
      const token = jwt.sign({ id_user: 1, email: "alice@example.com" }, process.env.JWT_SECRET as string, { expiresIn: "1h" });
      const response = await request(app)
        .put("/api/users/66667").set("Authorization", `Bearer ${token}`)
        .send({ email: "alice@example.com", password: "newSecurePassword456" });
      expect(response.status).toBe(404);
    });
  });
  describe("DELETE User", () => {
    it("❌ Supprimer un utilisateur: token incorrect", async () => {
      dotenv.config({ path: ".env" });
      const token = "token_incorrect pour_test";
      const response = await request(app)
        .delete("/api/users/1").set("Authorization", `Bearer ${token}`);
      expect(response.status).toBe(403);
    });
    it("❌ Supprimer un utilisateur: token manquant", async () => {
      dotenv.config({ path: ".env" });
      const response = await request(app)
        .delete("/api/users/1")
      expect(response.status).toBe(401);
    });
    it("❌ Supprimer un utilisateur: token correct mais non existant", async () => {
      dotenv.config({ path: ".env" });
      const token = jwt.sign({ id_user: 1, email: "alice@example.com" }, process.env.JWT_SECRET as string, { expiresIn: "1h" });
      const response = await request(app)
        .delete("/api/users/66667").set("Authorization", `Bearer ${token}`);
      expect(response.status).toBe(404);
    });
    it("✅ Supprimer un utilisateur: token correct", async () => {
      dotenv.config({ path: ".env" });
      const token = jwt.sign({ id_user: 1, email: "alice@example.com" }, process.env.JWT_SECRET as string, { expiresIn: "1h" });
      const response = await request(app)
        .delete("/api/users/1").set("Authorization", `Bearer ${token}`);
      expect(response.status).toBe(200);
    });
  });
