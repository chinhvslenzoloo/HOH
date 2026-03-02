[
    .env
    DATABASE_URL="mysql://root:99444192@localhost:3306/huts2"
    DATABASE_HOST="localhost"
    DATABASE_USER="root"
    DATABASE_PASSWORD="99444192"
    DATABASE_NAME="huts2"
    DATABASE_PORT=3306
]
[
    PRISMA.JS CONFIG
    const { prisma } = require("./lib/prisma.js");

        const resolvers = {
        users: async () => await prisma.user.findMany(),
        user: async ({ id }) => await prisma.user.findUnique({ where: { id } }),
        createUser: async ({ name, email }) =>
            await prisma.user.create({ data: { name, email } }),
        updateUser: async ({ id, name, email }) =>
            await prisma.user.update({ where: { id }, data: { name, email } }),
        deleteUser: async ({ id }) => await prisma.user.delete({ where: { id } }),
        };

    module.exports = resolvers;
]
[
    tsconfig.json:
        {
    "compilerOptions": {
        "target": "ES2022",
        "module": "commonjs",
        "strict": true,
        "esModuleInterop": true,
        "skipLibCheck": true,
        "forceConsistentCasingInFileNames": true,
        "types": ["node"]  // <--- энэ мөр чухал
    }
        }
]
[
    prisma.config.ts
            import "dotenv/config";
            import { defineConfig } from "prisma/config";

            export default defineConfig({
                schema: "prisma/schema.prisma",
                migrations: {
                    path: "prisma/migrations",
                },
                datasource: {
                    url: process.env["DATABASE_URL"],
                },
            });

]
[
    server.js 
        // parse incoming JSON payloads so graphqlHTTP can read req.body
        app.use(express.json());
]
[
    GET: METHOD
        http://localhost:4000/graphql 
        {
        "query": "{ user(id: 1) { id name email } }"
        }
        {
        "query": "{ users { id name email } }"
        }
    POST: METHOD
        http://localhost:4000/graphql
        {
        "query": "mutation { createUser(name: \"chinasslen\", email: \"chinhsadoloo@gmail.com\") { id name email } }"
        }
    DELETE: METHOD
        http://localhost:4000/graphql
        {
            "query": "mutation { deleteUser(id: 1) { id name email } }"
        }
    UPDATE: METHOD
        http://localhost:4000/graphql
        {
            "query": "mutation { updateUser(id: 1, name: \"shinener\") { id name email } }"
        }
]