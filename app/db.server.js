import mongoose from "mongoose";
const apiKey =
  "mongodb+srv://abhinavmad4_db_user:gKZKbRulRu5EDs1S@cluster0.z9gri6o.mongodb.net/?appName=Cluster0";

export async function connect() {
  try {
    await mongoose.connect(apiKey, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("successfully connected to MongoDB");
  } catch (error) {
    console.log(error);
  }
}