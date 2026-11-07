import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  "postgres://postgres:root@localhost:5433/to-do",
  {
    dialect: "postgres",
    logging: false,
  },
);
export default sequelize;
