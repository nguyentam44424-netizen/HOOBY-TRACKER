import mongoose from "mongoose";

const HobbyLogSchema = new mongoose.Schema({
  date: { type: String, required: true },
  hobby: { type: String, required: true },
  duration: Number,
  satisfaction: Number,
  note: String
});

export default mongoose.model("HobbyLog", HobbyLogSchema);
