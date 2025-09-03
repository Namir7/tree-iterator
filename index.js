const { Tree } = require("./trees/tree");
const { TreeNode } = require("./trees/tree-node");
const { fibonacchi, take, parallel } = require("./utils/generators");

const main = () => {
  const root = new TreeNode("A", [
    new TreeNode("B", [
      new TreeNode("E", [
        new TreeNode("J", [new TreeNode("M")]),
        new TreeNode("K"),
      ]),
      new TreeNode("F"),
    ]),
    new TreeNode("C", [new TreeNode("G")]),
    new TreeNode("D", [
      new TreeNode("H", [new TreeNode("L", [new TreeNode("N")])]),
      new TreeNode("I"),
    ]),
  ]);

  const treeDfs = new Tree(root, { iterationStrategy: "dfs" });
  const treeBfs = new Tree(root, { iterationStrategy: "bfs" });

  console.log(treeDfs.toString());

  console.log([...treeDfs]);
  console.log([...treeBfs]);

  console.log([...parallel(treeDfs, take(10, fibonacchi()))]);
};

main();
