import sequelize from "./config/database.js";
import Todo from "./models/Todo.js";

const todos = [
  {
    title: "Renew electricity bill",
    description:
      "Pay the pending bill online before the due date to avoid a late fee.",
    status: "At Risk",
    priority: "Urgent",
    startDate: "2026-10-28",
    endDate: "2026-11-03",
    progress: 20,
  },
  {
    title: "Clean and organise room",
    description:
      "Sort the wardrobe, clear the desk and donate clothes I don't wear.",
    status: "Not Started",
    priority: "Low",
    startDate: "2026-11-07",
    endDate: "2026-11-09",
    progress: 0,
  },
  {
    title: "Book dentist appointment",
    description: "Call the clinic and fix a slot for a regular check-up.",
    status: "On Hold",
    priority: "Medium",
    startDate: "2026-11-12",
    endDate: "2026-11-20",
    progress: 10,
  },
  {
    title: "Read one book this month",
    description:
      "Finish the book on my shelf by reading around 20 pages a day.",
    status: "On Track",
    priority: "Low",
    startDate: "2026-11-01",
    endDate: "2026-11-30",
    progress: 35,
  },
];

const seed = async () => {
  try {
    await sequelize.sync({ force: true }); // this deletes old data
    await Todo.bulkCreate(todos);
    console.log("Dummy data added");
  } catch (error) {
    console.log("Seeding failed", error.message);
  }
  await sequelize.close();
};

seed();
