// Teste de fumaça (critério de entrada do plano, seção 4.1.5):
// a API responde e todas as contas ativas da seção 2.2 conseguem entrar.
const request = require("supertest");

const API = process.env.API_URL || "http://localhost:3000";

const contas = [
  ["ADMIN", "admin@medagenda.dev", "Admin@2026"],
  ["MEDICO", "helena.costa@medagenda.dev", "Medico@2026"],
  ["SECRETARIA", "joana.lima@medagenda.dev", "Secretaria@2026"],
  ["PACIENTE", "ana.souza@email.dev", "Paciente@2026"],
];

describe("Fumaça", () => {
  test("GET /api/saude responde ok", async () => {
    const res = await request(API).get("/api/saude");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test.each(contas)("login do perfil %s retorna token", async (perfil, email, senha) => {
    const res = await request(API).post("/api/auth/login").send({ email, senha });
    expect(res.status).toBe(200);
    expect(typeof res.body.token).toBe("string");
  });

  test("rota protegida sem token retorna 401 (RNF01)", async () => {
    const res = await request(API).get("/api/medicos");
    expect(res.status).toBe(401);
  });
});
