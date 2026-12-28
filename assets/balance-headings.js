/* Keep the final two words of a heading together without changing its elements or links. */
(() => {
  const selector = 'h1,h2,h3,h4,h5,h6,.fire-row>strong,.fires-bar strong,.branch-name';
  function balance(element) {
    if (element.matches('.ck-purpose h1,.branch h3,.guide-hero:has(> .ck-art-hero) > h1') || !element.firstChild) return;
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let full = '', node;
    while ((node = walker.nextNode())) {
      nodes.push([node, full.length]);
      full += node.data;
    }
    const pair = /\S([\t\n\r ]+)\S+\s*$/.exec(full);
    if (!pair) return;
    const index = pair.index + 1;
    for (const [text, start] of nodes) {
      if (index >= start && index < start + text.length) {
        text.replaceData(index-start, Math.min(pair[1].length,text.length-(index-start)), '\u00a0');
        break;
      }
    }
  }
  function apply(root) {
    if (root.nodeType !== 1) return;
    if (root.matches(selector)) balance(root);
    root.querySelectorAll(selector).forEach(balance);
  }
  apply(document.documentElement);
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(apply)))
    .observe(document.body, {childList:true, subtree:true});
})();
