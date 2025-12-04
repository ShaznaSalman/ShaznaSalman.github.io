/* Renders every page from window.CONTENT (content.js).
   You shouldn't need to edit this file to change text. */
(function () {
  "use strict";
  var C = window.CONTENT || {};
  var DRAFT = C.draftMode !== false;
  var page = document.body.getAttribute("data-page");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
})();
