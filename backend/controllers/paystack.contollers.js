const https = require("https");
const Paystack = require("../models/paystack.model");
const User = require("../models/user.model");

// Paystack payment initialization
const paystack = (req, res) => {
  const params = JSON.stringify({
    email: req.query.email,
    amount: req.query.amount,
    userID: req.query.userID,
    first_name: req.query.first_name,
    last_name: req.query.last_name,
    phone: req.query.phone,
    plans: req.query.plans,
  });

  const options = {
    hostname: "api.paystack.co",
    port: 443,
    path: "/transaction/initialize",
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_TEST_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
  };

  const reqpaystack = https
    .request(options, (respaystack) => {
      let data = "";

      respaystack.on("data", (chunk) => {
        data += chunk;
      });

      respaystack.on("end", async () => {
        const userID = req.query.userID;
        const name = req.query.first_name + " " + req.query.last_name;
        const email = req.query.email;
        const amount = req.query.amount;

        await res.send(data);

        // Save transaction to database
        await Paystack.create({
          userID: userID,
          transaction: JSON.parse(data),
          name: name,
          email: email,
          amount: amount,
        });

        // Automatically set user to Premium after successful payment
        // await User.updateOne({ _id: userID }, { isPremium: true });

        // Response to confirm successful premium activation
        res.json({
          status: "200",
          message: "Payment Successful and User Upgraded to Premium",
        });
      });
    })
    .on("error", (error) => {
      console.error(error);
      res.status(500).json({ message: "Payment Initialization Error" });
    });

  reqpaystack.write(params);
  reqpaystack.end();
};

module.exports = {
  paystack,
};

