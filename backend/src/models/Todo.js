import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Todo = sequelize.define(
  "Todo",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      defaultValue: "",
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: "Not Started",
    },
    priority: {
      type: DataTypes.STRING,
      defaultValue: "Medium",
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    progress: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: "todos",
  },
);

export default Todo;
