export const logger = (req, res, next) => {
  console.log("This is just a logging middleware");
  next();
};
