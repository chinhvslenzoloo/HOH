// src/schema.js
const { buildSchema } = require("graphql");

module.exports = buildSchema(`
  type User {
    id: Int
    name: String
    email: String
  }

  type Query {
    users: [User]
    user(id: Int!): User
  }

  type Mutation {
    createUser(name: String!, email: String!): User
    updateUser(id: Int!, name: String, email: String): User
    deleteUser(id: Int!): User
  }
`);
// type user hereglegchiin datag todorhoilood baigaam FIELD-UUD : ID NAME EMAIL TOROL INT STRING
// type  query ni data awah queryg todorhoilj ogch baigaa user : [user] bvh users list user(id: Int!):user neg user awah,
// type mutation Graphql schemad ogogdol buyu data oorchlolt hiih mutantioniig todorhoilj ogd baina
// ! temdeg ni zaawal baih ystoi gsn vg required ym
