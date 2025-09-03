const and = (...predicates) =>
  [...predicates].reduce((acc, current) => current && acc, true);

const or = (...predicates) =>
  [...predicates].reduce((acc, current) => current || acc, false);

module.exports = {
  and,
  or,
};
