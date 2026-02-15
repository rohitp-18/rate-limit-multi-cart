import mongoose from "mongoose"

async function connect_mongodb() {
  const link = process.env.MONGO_URL;
  if (!link) return;

  await mongoose.connect(link);
  console.log("database connected")
}

export default connect_mongodb