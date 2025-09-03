function TreeDfsIterator(target) {
  this.stack = [[target.root]];
}

TreeDfsIterator.prototype.next = function () {
  if (this.stack.length === 0) {
    return { done: true };
  }

  const breadth = this.stack[0];
  const node = breadth[0];

  if (breadth.length === 1) {
    this.stack.shift();
  } else {
    this.stack[0] = breadth.slice(1);
  }

  if (node.children.length > 0) {
    this.stack.unshift(node.children);
  }

  return { value: node.value, done: false };
};

TreeDfsIterator.prototype[Symbol.iterator] = function () {
  return this;
};

// ###############################################################

function treeDfsGenerator(target) {
  return (function* _generator(node) {
    yield node.value;

    for (const child of node.children) {
      yield* _generator(child);
    }
  })(target.root);
}

module.exports = {
  TreeDfsIterator,
  treeDfsGenerator,
};
