const sequelize = require("../db");
const { DataTypes } = require("sequelize");


const User = sequelize.define("user", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
});

const Task = sequelize.define("tasks", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.STRING },
  isComplete: { type: DataTypes.BOOLEAN, defaultValue: false },
  createDate: { type: DataTypes.DATEONLY },
  deadlineDate: { type: DataTypes.DATE },
});

const Subtask = sequelize.define("sabtasks", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  body: { type: DataTypes.STRING, allowNull: false },
  isComplete: { type: DataTypes.BOOLEAN, defaultValue: false },
});

const Friend = sequelize.define("friend", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  status: { type: DataTypes.ENUM("accept", "reject", "pending") },
});

User.hasMany(Task);
Task.belongsTo(User);

Task.hasMany(Subtask);
Subtask.belongsTo(Task);

User.belongsToMany(User, {
  through: Friend,
  as: "Friends",
  foreignKey: "userId",
});

User.belongsToMany(User, {
  through: Friend,
  as: "FriendsOf",
  foreignKey: "friendId",
});

module.exports = {
  User,
  Friend,
  Task,
  Subtask,
};
