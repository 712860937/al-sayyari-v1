const functions = require("firebase-functions");
const admin = require("firebase-admin");
const crypto = require("crypto");
const axios = require("axios");

admin.initializeApp();

const API_KEY = "wYms8MiLHNHp4DBlnxBhcCgBDwl0Ura5cCAVTMQnLXNIRAMVobvC91xYjk8RdZqI";
const API_SEC = "ZRMy3ullizG6NQwbc6LEsLlDzosRVpSbRSeGwrRv5nHNcO3rzkqieJh1XXsHaefC";

exports.getBinanceBalance = functions.https.onRequest(async (req, res) => {
    res.set('Access-Control-Allow-Origin', '*'); 
    try {
        const timestamp = Date.now();
        const query = `timestamp=${timestamp}`;
        const signature = crypto.createHmac("sha256", API_SEC).update(query).digest("hex");

        const response = await axios.get(`https://api.binance.com/api/v3/account?${query}&signature=${signature}`, {
            headers: { "X-MBX-APIKEY": API_KEY }
        });

        const balances = response.data.balances.filter(b => parseFloat(b.free) > 0);
        res.status(200).json(balances);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

