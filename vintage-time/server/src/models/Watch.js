import mongoose from "mongoose";

const watchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: {
      type: String,
      required: true,
      enum: ["Casio", "Seiko", "Roamer", "Timex", "Camy", "Zeenat", "Zenith"]
    },
    era: { type: String, required: true },
    movement: { type: String, required: true },
    condition: { type: String, default: "Collector Grade" },
    price: { type: Number, required: true },
    stock: { type: Number, default: 1 },
    image: { type: String, required: true },
    description: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Watch", watchSchema);
