import { app } from "./app.js";
import dotenv from "dotenv";
dotenv.config();

app.listen(process.env.PORT || 8000, () => {
  console.log(`Server is running at port: ${process.env.PORT}`);
});

// connectDB()
//   .then(() => {
//     app.listen(process.env.PORT || 8000, () => {
//       console.log(`Server is running at port : ${process.env.PORT}`);
//     });
//   })
//   .catch((error) => {
//     console.error("Error connecting to MongoDB:", error);
//   });
