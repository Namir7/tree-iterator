/*
└── A
    ├── B
    │   ├── D
    │   └── E
    └── C
*/

const treeNodeAscii = (node, prefix = "", isLast = true) => {
  // текущая строка для этого узла
  let result = prefix + (isLast ? "└── " : "├── ") + node.value + "\n";

  // вычисляем отступы для детей
  const childPrefix = prefix + (isLast ? "    " : "│   ");

  node.children.forEach((child, index) => {
    const last = index === node.children.length - 1;
    result += treeNodeAscii(child, childPrefix, last);
  });

  return result;
};

module.exports = {
  treeNodeAscii,
};
