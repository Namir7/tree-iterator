const { and } = require("../utils/predicates");

function TreeNode(value, children = []) {
  children.forEach((child) => TreeNode.validate(child));

  this.value = value;
  this.children = children;
}

TreeNode.validate = function (candidate) {
  const isObject = typeof candidate === "object";
  const isInstance = candidate instanceof TreeNode;

  const isValid = and(isObject, isInstance);

  if (!isValid) {
    throw new TypeError(`[TreeNode] Invalid type provided: ${candidate}`);
  }
};

module.exports = {
  TreeNode,
};
