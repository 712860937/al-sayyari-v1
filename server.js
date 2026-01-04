const express = require('express');
const axios = require('axios');
const crypto = require('crypto');
const cors = require('cors');

const app = express();
app.use(cors());

const API_KEY = "wYms8MiLHNHp4DBlnxBhcCgBDwl0Ura5cCAVTMQnLXNIRAMVobvC91xYjk8RdZqI";
 const API_SEC = "ZRMy3ullizG6NQwbc6LEsLlDzosRVpSbRSeGwrRv5nHNcO3rzkqieJh1XXsHaefC";


app.get('/balance', async (req, res) => {
    try {
        const timestamp = Date.now();
        const query = `timestamp=${timestamp}`;
        const signature = crypto.createHmac('sha256', API_SEC).update(query).digest('hex');
        const response = await axios.get(`https://api.binance.com/api/v3/account?${query}&signature=${signature}`, {
            headers: { 'X-MBX-APIKEY': API_KEY }
        });
        const balances = response.data.balances.filter(b => parseFloat(b.free) > 0);
        res.json(balances);
    } catch (e) { 
        res.status(500).json({ error: e.message }); 
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`إمبراطورية السياري تعمل على منفذ ${PORT}`));

