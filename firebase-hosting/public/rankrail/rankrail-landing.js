/* Rankrail landing & shared theme toggle + MCP config switcher (safe DOM APIs only). */
(function () {
  "use strict";

  var THEME_KEY = "rankrail-theme";

  function applyTheme(theme) {
    var root = document.documentElement;
    if (theme === "dark") {
      root.setAttribute("data-rr-theme", "dark");
    } else {
      root.removeAttribute("data-rr-theme");
    }
    var btns = document.querySelectorAll("[data-rr-theme-toggle]");
    for (var i = 0; i < btns.length; i++) {
      var darkLbl = btns[i].getAttribute("data-label-dark") || "Dark";
      var lightLbl = btns[i].getAttribute("data-label-light") || "Light";
      btns[i].setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btns[i].textContent = theme === "dark" ? lightLbl : darkLbl;
    }
  }

  function initTheme() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(THEME_KEY);
    } catch (_) {
      saved = null;
    }
    applyTheme(saved === "dark" ? "dark" : "light");

    var btns = document.querySelectorAll("[data-rr-theme-toggle]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-rr-theme") === "dark" ? "light" : "dark";
        try {
          window.localStorage.setItem(THEME_KEY, next);
        } catch (_) {
          // Ignore storage error
        }
        applyTheme(next);
      });
    }
  }

  var MCP_SNIPPETS = {
    claude: JSON.stringify(
      {
        mcpServers: {
          rankrail: {
            command: "npx",
            args: ["-y", "rankrail-mcp"],
            env: {
              RANKRAIL_API_BASE: "https://rankrail-api.aevobrain.workers.dev"
            }
          }
        }
      },
      null,
      2
    ),
    cursor: JSON.stringify(
      {
        mcpServers: {
          rankrail: {
            command: "npx",
            args: ["-y", "rankrail-mcp"],
            env: {
              RANKRAIL_API_BASE: "https://rankrail-api.aevobrain.workers.dev"
            }
          }
        }
      },
      null,
      2
    ),
    antigravity: JSON.stringify(
      {
        mcpServers: {
          rankrail: {
            command: "node",
            args: ["packages/rankrail-mcp/dist/index.js"],
            env: {
              RANKRAIL_API_BASE: "https://rankrail-api.aevobrain.workers.dev"
            }
          }
        }
      },
      null,
      2
    )
  };

  function initMcpBox() {
    var box = document.querySelector("[data-rr-mcp]");
    if (!box) return;
    var pre = box.querySelector("[data-rr-mcp-code]");
    var copyBtn = box.querySelector("[data-rr-mcp-copy]");
    var tabs = box.querySelectorAll("[data-rr-mcp-client]");
    var active = "claude";

    function selectClient(key) {
      if (!MCP_SNIPPETS[key]) return;
      active = key;
      if (pre) pre.textContent = MCP_SNIPPETS[key];
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].setAttribute("aria-pressed", tabs[i].getAttribute("data-rr-mcp-client") === key ? "true" : "false");
      }
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener("click", function (ev) {
        selectClient(ev.currentTarget.getAttribute("data-rr-mcp-client"));
      });
    }

    if (copyBtn) {
      var origLabel = copyBtn.textContent;
      copyBtn.addEventListener("click", function () {
        var text = MCP_SNIPPETS[active] || "";
        var done = function () {
          copyBtn.textContent = copyBtn.getAttribute("data-copied-label") || "COPIED";
          window.setTimeout(function () {
            copyBtn.textContent = origLabel;
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          done();
        }
      });
    }

    selectClient("claude");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initTheme();
      initMcpBox();
    });
  } else {
    initTheme();
    initMcpBox();
  }
})();
