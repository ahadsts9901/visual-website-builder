import mongoose from "mongoose";

const pageSchema = new mongoose.Schema({
  name: String,
  content: Object,
});

export default mongoose.model("Page", pageSchema);
