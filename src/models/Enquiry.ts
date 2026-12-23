import { model, models, Schema } from "mongoose";

const schema = new Schema(
  {
    service: String, projectType: String, description: String,
    budget: String, timeline: String,
    name: String, email: String, company: String,
  },
  { timestamps: true }
);

export default models.Enquiry || model("Enquiry", schema);