// Schema untuk response GET single user
export const schema_getuser = {
  type: "object",
  properties: {
    data: {
      type: "object",
      properties: {
        id: { type: "number" },
        email: { type: "string" },
        first_name: { type: "string" },
        last_name: { type: "string" },
        avatar: { type: "string" }
      },
      required: ["id", "email", "first_name", "last_name", "avatar"]
    }
  },
  required: ["data"]
};

// Schema untuk response POST create user
export const schema_createuser = {
  type: "object",
  properties: {
    name: { type: "string" },
    job: { type: "string" },
    id: { type: "string" },
    createdAt: { type: "string" }
  },
  required: ["name", "job", "id", "createdAt"]
};