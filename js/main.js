/**
 * Homepage: render tool cards from UTILITY_HUB_TOOLS.
 */
(function () {
  var grid = document.getElementById("tools-grid");
  if (!grid || typeof UTILITY_HUB_TOOLS === "undefined") return;

  grid.innerHTML = UTILITY_HUB_TOOLS.map(function (tool) {
    return (
      '<a href="' + tool.href + '" class="tool-card">' +
        '<span class="tool-card__icon">' + (tool.icon || "◆") + "</span>" +
        '<span class="tool-card__title">' + escapeHtml(tool.title) + "</span>" +
        '<span class="tool-card__desc">' + escapeHtml(tool.description) + "</span>" +
      "</a>"
    );
  }).join("");
})();

function escapeHtml(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
