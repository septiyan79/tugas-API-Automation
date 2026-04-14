import fetch from "node-fetch";
import { expect } from "chai";
import Ajv from "ajv";
import { schema_getuser, schema_createuser } from "../schema/reqresSchema.js";

const baseURL = "https://reqres.in";
const apiKey = "pub_0b99a885761b10f1132e816f4f445c825777bcbd83c32708ec9d751b67da9647"; // jangan diganti, pakai yang baru tadi
const ajv = new Ajv();

describe("API Tests Suite", () => {

  // TEST 1: GET single user
  it("READ - Get single user", async () => {
    const response = await fetch(`${baseURL}/api/users/2`, {
      headers: { "x-api-key": apiKey }
    });

    // Cek status code
    expect(response.status).to.equal(200);

    // Ambil response body
    const body = await response.json();

    // Cek isi body
    expect(body.data.id).to.equal(2);
    expect(body.data.email).to.equal("janet.weaver@reqres.in");
    expect(body.data.first_name).to.equal("Janet");

    // Validasi JSON Schema
    const validate = ajv.compile(schema_getuser);
    const valid = validate(body);
    expect(valid, "validasi json schema ada yang salah").to.be.true;
  });

  // TEST 2: POST create user
  it("CREATE - Create User Baru", async () => {
    const newPost = {
      name: "morpheus",
      job: "leader"
    };

    const response = await fetch(`${baseURL}/api/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey
      },
      body: JSON.stringify(newPost)
    });

    // Cek status code
    expect(response.status).to.equal(201);

    // Ambil response body
    const body = await response.json();

    // Cek isi body
    expect(body.name).to.equal("morpheus");
    expect(body.job).to.equal("leader");
    expect(body).to.have.property("id");
    expect(body).to.have.property("createdAt");

    // Validasi JSON Schema
    const validate = ajv.compile(schema_createuser);
    const valid = validate(body);
    expect(valid, "validasi json schema ada yang salah").to.be.true;
  });

});