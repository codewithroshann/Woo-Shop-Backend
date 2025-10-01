import express, { urlencoded } from "express";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173", // front-end origin
    methods: ["POST"],
  })
);

const PHP_API_URL = "http://coupon.tritonsportsline.in/api/v1/status";
app.post("/api/info", async (req, res) => {
    const { email, secretKey, couponCode, couponPin } = req.body;
    if (!email || !secretKey || !couponCode || !couponPin) {
        return res.status(400).json({ error: "Missing required fields: email_id, secret, couponcode, or pin." });
    }

    try {
        console.log(`Sending POST request to external PHP API: ${PHP_API_URL}`);
        const phpResponse = await fetch(PHP_API_URL, {
            method: "POST",
            headers: {
                "email_id": email,
                "secret": secretKey
            },
            body: new URLSearchParams({ "coupon":couponCode, "pin": couponPin })
        });

        if (!phpResponse.ok) {
          const respo = await phpResponse.json();
          console.log(respo);
          return res.status(401).json(respo)
        }

        const data = await phpResponse.json();  
        console.log(data)     // or .json() if always JSON
      return  res.status(phpResponse.status).json(data);


    } catch (error) {
        console.log(error);
    }
});

app.listen(3000, () => {
    console.log("Server Running!");
});
