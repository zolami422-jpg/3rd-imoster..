exports.handler = async (event) => {
  const roomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ roomCode })
  };
};
