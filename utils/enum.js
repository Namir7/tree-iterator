const validateEnum = (cadidate, available) => {
  const isValid = available.includes(cadidate);

  if (!isValid) {
    throw new TypeError(
      `Invalid enum provided: ${cadidate}. Available: ${available}`
    );
  }
};

module.exports = {
  validateEnum,
};
