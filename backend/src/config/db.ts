// POSTGRES_USER=boiler-user
// POSTGRES_PASSWORD=XIaYJUJJGH79899NGfEPTAvMOlA
// POSTGRES_DB=boiler
// POSTGRES_HOST=boiler_postgres
// POSTGRES_PORT=5432
import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./../models/user";
import dotenv from "dotenv";

dotenv.config()

const isTest = process.env.NODE_ENV === "test";

const AppDataSource = new DataSource(
  isTest
    ? {
        type: "sqlite",
        database: ":memory:",
        synchronize: true,
        entities: [User],
      }
    : {
        type: "postgres",
        host: process.env.POSTGRES_HOST,
        port: parseInt(process.env.POSTGRES_PORT || "5432"),
        username: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        database: process.env.POSTGRES_DB,
        synchronize: false, // en prod, utiliser migrations
        entities: [User],
      }
);
export default AppDataSource;
