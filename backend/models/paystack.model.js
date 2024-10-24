const { mongoose } = require("mongoose");
const { Schema } = mongoose;

const paystackSchema = new Schema(
  {
    transaction: { type: Object },
    userID: { type: String, ref: "Users", require: true },
    name: { type: String, require: true },
    email: { type: String, require: true },
    amount: { type: String, require: true },
  },
  { timestamps: true }
); // This will automatically add createdAt and updatedAt fields

const PaystackModel = mongoose.model("Paystack", paystackSchema);

module.exports = PaystackModel;

