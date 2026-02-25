import mongoose from "mongoose";

const QRSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    name: { type: String },
    qrUrl: { type: String },

    design: {
      primaryColor: { type: String, default: "#000000" },
      secondaryColor: { type: String, default: "#ffffff" },
      logo: { type: String },
      font: { type: String },
    },

    data: { type: mongoose.Schema.Types.Mixed },
    content: { type: mongoose.Schema.Types.Mixed },

    userId: { type: String },
    ownerId: { type: String },

    id: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.QR || mongoose.model("QR", QRSchema);
