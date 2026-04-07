import bcrypt from "bcrypt";

export const users = [
  {
    id: 1,
    username: "john",
    passwordHash: bcrypt.hashSync("password123", 10),
  },
  {
    id: 2,
    username: "maria",
    passwordHash: bcrypt.hashSync("mypassword", 10),
  },
];

let nextId = 3;
export const getNextUserId = () => nextId++;
