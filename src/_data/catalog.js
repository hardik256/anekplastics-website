// Builds the product tree from products.json: adds a URL, breadcrumbs and
// parent link to every product, at any depth. Edit products.json, not this file.
const products = require("./products.json");

module.exports = function () {
  const all = [];

  function walk(items, parents) {
    return items.map((item) => {
      const path = [...parents.map((p) => p.slug), item.slug];
      const node = {
        ...item,
        url: "/products/" + path.join("/") + "/",
        parent: parents.length ? parents[parents.length - 1] : null,
        breadcrumbs: parents.map((p) => ({ name: p.name, url: p.url })),
      };
      all.push(node);
      node.children = walk(item.children || [], [...parents, node]);
      return node;
    });
  }

  const tree = walk(products, []);
  return { tree, all, leaves: all.filter((p) => !p.children.length) };
};
