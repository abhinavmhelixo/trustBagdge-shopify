import mongoose from "mongoose";

const TrustBadgeSchema = new mongoose.Schema({
  shop: { type: String, required: true, unique: true },
  selectedBadges: [String], // e.g., ["VISA", "PAYPAL", "GOOGLEPAY"]
});

export const TrustBadge =  mongoose.model("TrustBadge", TrustBadgeSchema);