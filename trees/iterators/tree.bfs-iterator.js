function TreeBfsIterator(target) {
  this.rest = [target.root];
}

TreeBfsIterator.prototype.next = function () {
  if (this.rest.length === 0) {
    return { done: true };
  }

  const node = this.rest[0];
  this.rest.shift();
  this.rest.push(...node.children);

  return { value: node.value, done: false };
};

TreeBfsIterator.prototype[Symbol.iterator] = function () {
  return this;
};

// ###############################################################

function treeBfsGenerator(target) {
  return (function* _generator(node) {
    const rest = [node];

    while (rest.length) {
      const node = rest.shift();
      yield node.value;
      rest.push(...node.children);
    }
  })(target.root);
}

module.exports = {
  TreeBfsIterator,
  treeBfsGenerator,
};
