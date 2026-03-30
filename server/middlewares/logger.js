const loggerMiddleware = (req, res, next) => {
  const start = Date.now();

  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;

  console.log(`\n [${timestamp}] ${method} ${url}`);

  res.on("finish", () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    const statusIcon = status >= 400 ? "❌" : "✅";

    console.log(
      `${statusIcon} [${timestamp}] ${method} ${url} - Status: ${status} - ${duration}ms`,
    );
  });

  next();
};

module.exports = { loggerMiddleware };
