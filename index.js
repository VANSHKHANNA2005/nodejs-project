import dotenv from "dotenv";
dotenv.config();
console.log("environment variables value is:");
console.log(process.env.MYNAME);
console.log(process.env.STATE);
console.log(process.env.COLLEGE);