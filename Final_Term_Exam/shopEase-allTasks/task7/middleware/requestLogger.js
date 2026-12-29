// Logs: METHOD URL STATUS time
function requestLogger(req, res, next) {
  const start = process.hrtime.bigint();

  // 'finish' fires after the response has been sent
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${ms.toFixed(1)} ms`);
  });
  next();
}

module.exports = requestLogger;
