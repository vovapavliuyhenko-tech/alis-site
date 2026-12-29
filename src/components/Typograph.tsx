"use client";

import { useEffect } from "react";

// Lookbehind keeps adjacent short words together in one pass, e.g. «и в отеле».
const SHORT = /(?<![\p{L}\p{N}_])(?:[a-zа-яё]{1,2}|для|как|что|это|или|под|над|без|про|при|уже|обо|ото|из-за|из-под|подо|надо|через|перед|после|между|около|ради|кроме|вместо|вдоль|среди|либо|чтобы|если|the|and|for|are|you|with|from|into|but|not)[ ]+/giu;
const SKIP = "script,style,textarea,input,code,pre,noscript,svg,[contenteditable],[data-no-typograph]";

function fixText(node: Text) {
  const parent = node.parentElement;
  if (!parent || !node.data.includes(" ") || parent.closest(SKIP)) return;
  const fixed = node.data.replace(SHORT, word => word.trimEnd() + "\u00a0");
  if (fixed !== node.data) node.data = fixed;
}

function applyTypography(root: Node) {
  if (root instanceof Text) return fixText(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    fixText(node as Text);
  }
}

export default function Typograph() {
  useEffect(() => {
    applyTypography(document.body);
    // React replaces text on navigation, language switches and interactive steps.
    // Only visit changed nodes, including dialogs mounted outside main.
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData") applyTypography(record.target);
        else record.addedNodes.forEach(applyTypography);
      }
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
