const { TreeNode } = require("./tree-node");
const { validateEnum } = require("../utils/enum");
const { treeNodeAscii } = require("../utils/ascii");
const {
  TreeDfsIterator,
  treeDfsGenerator,
} = require("./iterators/tree.dfs-iterator");
const {
  TreeBfsIterator,
  treeBfsGenerator,
} = require("./iterators/tree.bfs-iterator");

function Tree(root, options) {
  TreeNode.validate(root);

  const iterationStrategy = options?.iterationStrategy || "dfs";
  Tree.validateIterationStrategy(iterationStrategy);

  this.root = root;
  this.meta = {
    iterationStrategy,
  };
}

Tree.ITERATION_STRATEGIES = ["dfs", "bfs"];
Tree.validateIterationStrategy = function (candidate) {
  validateEnum(candidate, Tree.ITERATION_STRATEGIES);
};

Tree.prototype.toString = function () {
  return treeNodeAscii(this.root);
};

Tree.prototype[Symbol.iterator] = function () {
  switch (this.meta.iterationStrategy) {
    case "dfs":
      return treeDfsGenerator(this);
    // return new TreeDfsIterator(this);
    case "bfs":
      return treeBfsGenerator(this);
    // return new TreeBfsIterator(this)
  }

  return new TreeDfsIterator();
};

module.exports = {
  Tree,
};
