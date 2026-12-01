module.exports = () => {
  const now = new Date();
  return { year: now.getFullYear(), date: now.toISOString().slice(0, 10), v: now.getTime().toString(36) };
};
