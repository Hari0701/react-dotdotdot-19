'use strict';

// Clamping edits the DOM that React rendered. This records it first, so it can be put back
// exactly (same node objects) before React updates it or before it is measured again.
function snapshot(element) {
  var nodes = [];
  (function walk(node) {
    nodes.push({ node: node, text: node.nodeValue, children: Array.prototype.slice.call(node.childNodes) });
    Array.prototype.forEach.call(node.childNodes, walk);
  })(element);
  var style = element.getAttribute('style');

  return function restore() {
    nodes.forEach((saved) => {
      var node = saved.node;
      if (saved.text !== null) {
        if (node.nodeValue !== saved.text) node.nodeValue = saved.text;
        return;
      }
      var same = node.childNodes.length === saved.children.length &&
        saved.children.every((child, i) => node.childNodes[i] === child);
      if (same) return;
      while (node.firstChild) node.removeChild(node.firstChild);
      saved.children.forEach((child) => node.appendChild(child));
    });
    if (style === null) element.removeAttribute('style');
    else element.setAttribute('style', style);
  };
}

module.exports = snapshot;
