// backend/config/redis.js
const { createClient } = require("redis"); // ✅ only import createClient

const redisClient = createClient({
  socket: {
    host: "127.0.0.1",
    port: 6379,
  },
});

redisClient.on("error", (err) => {
  console.log("Redis Error:", err);
});

(async () => {
  await redisClient.connect();
  console.log("Redis Connected");
})();

module.exports = redisClient;
