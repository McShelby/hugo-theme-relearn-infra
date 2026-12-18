
;
(() => {
  // ns-hugo-params:C:\Daten\Sören\repos\hugo-theme-relearn\assets\js\theme-boot\config.js
  var forceDefaultThemeVariant = false;
  var themeVariants = [{ auto: ["relearn-light", "relearn-dark"], identifier: "auto", name: "Auto", params: {} }];

  // ns-hugo-imp:C:\Daten\Sören\repos\hugo-theme-relearn\assets\js\theme-boot\config.js
  var themeVariants2 = themeVariants;
  var forceDefaultThemeVariant2 = forceDefaultThemeVariant;
  var themevariants = themeVariants2.filter(function(variant) {
    return !variant.hidden;
  }).map(function(variant) {
    return variant.identifier;
  });
  var absBaseUri;
  function init() {
    absBaseUri = new URL("..", document.currentScript.src).href.replace(/\/+$/, "");
    window.relearn = window.relearn || {};
    window.relearn.absBaseUri = absBaseUri;
    window.relearn.themevariants = themevariants;
  }

  // ns-hugo-imp:C:\Daten\Sören\repos\hugo-theme-relearn\assets\js\theme-boot\styles.js
  function init2() {
    document.querySelectorAll("link.R-async-style").forEach(function(link) {
      var apply = function() {
        link.media = "all";
      };
      if (link.sheet) {
        apply();
      } else {
        link.addEventListener("load", apply, { once: true });
      }
    });
  }

  // ns-hugo-imp:C:\Daten\Sören\repos\hugo-theme-relearn\assets\js\theme-boot\icons.js
  function init3() {
    var root = document.documentElement;
    var isLoaded = false;
    window.addEventListener(
      "load",
      function() {
        isLoaded = true;
      },
      { once: true }
    );
    var watch = function() {
      var isLoading = Array.from(document.fonts).some(function(face) {
        return /Font Awesome/.test(face.family) && face.status == "loading";
      });
      if (isLoading) {
        if (root.dataset.rIcons != "loading") {
          root.dataset.rIcons = "loading";
        }
      } else if (root.dataset.rIcons == "loading") {
        root.dataset.rIcons = "fading";
        setTimeout(function() {
          delete root.dataset.rIcons;
        }, 400);
        return;
      } else if (isLoaded) {
        return;
      }
      requestAnimationFrame(watch);
    };
    requestAnimationFrame(watch);
  }

  // ns-hugo-imp:C:\Daten\Sören\repos\hugo-theme-relearn\assets\js\theme-boot\transitions.js
  function finishTransitions() {
    document.getAnimations().forEach(function(animation) {
      if (animation instanceof CSSTransition) {
        animation.finish();
      }
    });
  }
  function init4() {
    document.addEventListener("visibilitychange", function() {
      if (document.visibilityState != "visible") {
        return;
      }
      window.requestAnimationFrame(finishTransitions);
    });
  }

  // ns-hugo-imp:C:\Daten\Sören\repos\hugo-theme-relearn\assets\js\theme-boot\variant.js
  var variantChannel;
  var cookieStorage;
  function createCookieStorage() {
    var prefix = "relearn-";
    var path = new URL(absBaseUri + "/").pathname;
    var own = prefix + encodeURIComponent(absBaseUri);
    var name = function(key) {
      return prefix + encodeURIComponent(key);
    };
    var entries = function() {
      return document.cookie.split("; ").filter(function(cookie) {
        return cookie.startsWith(own);
      }).map(function(cookie) {
        var index = cookie.indexOf("=");
        return [decodeURIComponent(cookie.slice(prefix.length, index)), decodeURIComponent(cookie.slice(index + 1))];
      });
    };
    return {
      get length() {
        return entries().length;
      },
      key: function(index) {
        var entry = entries()[index];
        return entry ? entry[0] : null;
      },
      getItem: function(key) {
        var entry = entries().find(function(entry2) {
          return entry2[0] === String(key);
        });
        return entry ? entry[1] : null;
      },
      setItem: function(key, value) {
        document.cookie = name(key) + "=" + encodeURIComponent(value) + "; path=" + path + "; SameSite=Lax";
      },
      removeItem: function(key) {
        document.cookie = name(key) + "=; path=" + path + "; SameSite=Lax; max-age=0";
      },
      clear: function() {
        entries().forEach(function(entry) {
          this.removeItem(entry[0]);
        }, this);
      }
    };
  }
  var variantStorage;
  function createVariantStorage() {
    if (window.location.protocol != "file:") {
      return forceDefaultThemeVariant2 ? window.sessionStorage : window.localStorage;
    }
    var cookies = cookieStorage;
    var probe = absBaseUri + "/probe";
    cookies.setItem(probe, "1");
    var isSupported = cookies.getItem(probe) === "1";
    cookies.removeItem(probe);
    return isSupported ? cookies : window.localStorage;
  }
  function storeVariant(variant) {
    variantStorage.setItem(absBaseUri + "/variant", variant);
    variantChannel.postMessage(variant);
  }
  function scriptVariant(variant) {
    return themeVariants2.find(function(config) {
      return config.identifier == variant && config.script;
    });
  }
  function resolveVariant(variant) {
    var identifiers = themeVariants2.map(function(config2) {
      return config2.identifier;
    });
    var asked = /* @__PURE__ */ new Set();
    var config;
    while (config = scriptVariant(variant)) {
      var script = config.script;
      asked.add(variant);
      try {
        var target = window.relearn.variantScripts[script](themeVariants2, config);
        if (!identifiers.includes(target)) {
          console.warn('variant script "' + script + '" chose "' + target + '" for variant "' + variant + '", which is none of the configured variants');
          break;
        }
        if (asked.has(target)) {
          console.warn('variant script "' + script + '" chose "' + target + '" for variant "' + variant + '", which was already asked for');
          break;
        }
        variant = target;
      } catch (error) {
        console.warn('variant script "' + script + '" failed for variant "' + variant + '"', error);
        break;
      }
    }
    if (!config) {
      return variant;
    }
    var targets = themeVariants2.filter(function(target2) {
      return !target2.script;
    }).map(function(target2) {
      return target2.identifier;
    });
    return themevariants.find(function(identifier) {
      return targets.includes(identifier);
    }) ?? targets[0];
  }
  function changeVariant(selection) {
    var oldVariant = document.documentElement.dataset.rThemeVariant;
    storeVariant(selection);
    var variant = resolveVariant(selection);
    document.documentElement.dataset.rThemeVariant = variant;
    if (oldVariant != variant) {
      document.dispatchEvent(new CustomEvent("themeVariantLoaded", { detail: { variant, oldVariant } }));
      markVariant();
    }
  }
  function customVariants() {
    return JSON.parse(window.localStorage.getItem(absBaseUri + "/customvariants") || "{}");
  }
  var customVariantSheets = [];
  function applyCustomVariants() {
    var sheets = Object.values(customVariants()).map(function(customVariant) {
      var sheet = new CSSStyleSheet();
      sheet.replaceSync(customVariant.stylesheet);
      return sheet;
    });
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => !customVariantSheets.includes(sheet)).concat(sheets);
    customVariantSheets = sheets;
  }
  function markVariant() {
    var variant = variantStorage.getItem(absBaseUri + "/variant");
    var stored = customVariants();
    document.querySelectorAll(".R-variantswitcher select").forEach((select) => {
      Array.from(select.options).forEach((option) => {
        if (!themevariants.includes(option.value) && !Object.hasOwn(stored, option.value)) {
          option.remove();
        }
      });
      var group = select.querySelector("optgroup.R-custom-variants");
      if (select.nextSibling || document.readyState != "loading") {
        Object.keys(stored).forEach((identifier) => {
          if (!Array.from(select.options).some((option) => option.value == identifier)) {
            if (!group) {
              group = document.createElement("optgroup");
              group.className = "R-custom-variants";
              group.label = "Custom";
              select.appendChild(group);
            }
            group.appendChild(new Option(stored[identifier].name, identifier));
          }
        });
      }
      if (group && !group.children.length) {
        group.remove();
      }
      select.value = variant;
    });
  }
  function adoptVariantParam() {
    var url = new URL(window.location.href);
    var variant = url.searchParams.get("variant");
    if (variant === null) {
      return;
    }
    if (themevariants.includes(variant) || Object.hasOwn(customVariants(), variant)) {
      storeVariant(variant);
    }
    url.searchParams.delete("variant");
    window.history.replaceState(window.history.state, "", url);
  }
  function initVariant() {
    var variant = variantStorage.getItem(absBaseUri + "/variant") ?? "";
    if (!themevariants.includes(variant) && !Object.hasOwn(customVariants(), variant)) {
      variant = themevariants[0];
      variantStorage.setItem(absBaseUri + "/variant", variant);
    }
    document.documentElement.dataset.rThemeVariant = resolveVariant(variant);
  }
  function fadeVariant(update) {
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      update();
      return;
    }
    document.startViewTransition(function() {
      update();
      return backgroundImagesLoaded(1e3);
    });
  }
  function backgroundImagesLoaded(timeout) {
    var urls = /* @__PURE__ */ new Set();
    document.querySelectorAll("*").forEach(function(element) {
      [null, "::before", "::after"].forEach(function(pseudo) {
        var image = getComputedStyle(element, pseudo).backgroundImage;
        if (image == "none") {
          return;
        }
        for (var match of image.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)) {
          urls.add(match[2]);
        }
      });
    });
    var loads = Array.from(urls).map(function(url) {
      var image = new Image();
      image.src = url;
      return image.decode();
    });
    return Promise.race([
      Promise.allSettled(loads),
      new Promise(function(resolve) {
        setTimeout(resolve, timeout);
      })
    ]);
  }
  function init5() {
    variantChannel = new BroadcastChannel(absBaseUri + "/variant");
    cookieStorage = createCookieStorage();
    variantStorage = createVariantStorage();
    applyCustomVariants();
    adoptVariantParam();
    initVariant();
    window.addEventListener("pageshow", function(event) {
      if (!event.persisted) {
        return;
      }
      var oldVariant = document.documentElement.dataset.rThemeVariant;
      applyCustomVariants();
      initVariant();
      markVariant();
      var variant = document.documentElement.dataset.rThemeVariant;
      if (oldVariant != variant) {
        document.dispatchEvent(new CustomEvent("themeVariantLoaded", { detail: { variant, oldVariant } }));
      }
      finishTransitions();
    });
    window.relearn.variantStorage = variantStorage;
    window.relearn.scriptVariant = scriptVariant;
    window.relearn.customVariants = customVariants;
    window.relearn.applyCustomVariants = applyCustomVariants;
    window.relearn.markVariant = markVariant;
    window.relearn.changeVariant = changeVariant;
    window.relearn.fadeVariant = fadeVariant;
  }

  // ns-hugo-imp:C:\Daten\Sören\repos\hugo-theme-relearn\assets\js\theme-boot\tabs.js
  function selectTab(tabGroup, tabId) {
    var tabs = Array.from(document.querySelectorAll('.tab-panel[data-tab-group="' + tabGroup + '"]')).filter(function(e) {
      return !!e.querySelector('[data-tab-item="' + tabId + '"]');
    });
    tabs.forEach(function(tab) {
      Array.from(tab.querySelectorAll("[data-tab-item]")).filter(function(e) {
        return e.closest(".tab-panel") == tab;
      }).forEach(function(e) {
        var active = e.dataset.tabItem == tabId;
        e.classList.toggle("active", active);
        if (!e.classList.contains("tab-nav-button")) {
          e.hidden = active ? false : "until-found";
          return;
        }
        e.setAttribute("aria-selected", active ? "true" : "false");
        e.setAttribute("tabindex", active ? "0" : "-1");
      });
    });
  }
  function init6() {
    window.relearn.selectTab = selectTab;
  }

  // ns-hugo-imp:C:\Daten\Sören\repos\hugo-theme-relearn\assets\js\theme-boot\menu.js
  function centerActiveMenuEntry() {
    var e = document.querySelector("#R-content-wrapper li.active a");
    if (e) {
      var wrapper = document.querySelector("#R-content-wrapper");
      var port = wrapper.getBoundingClientRect();
      var box = e.getBoundingClientRect();
      wrapper.scrollTop += box.top - port.top - (port.height - box.height) / 2;
    }
  }
  function init7() {
    window.relearn.centerActiveMenuEntry = centerActiveMenuEntry;
  }

  // ns-hugo-imp:C:\Daten\Sören\repos\hugo-theme-relearn\assets\js\theme-boot\restore.js
  function init8() {
    var tabSelections = JSON.parse(window.localStorage.getItem(absBaseUri + "/tab-selections") || "{}");
    var isMenuComplete = false;
    var restoreSelections = function() {
      markVariant();
      Object.keys(tabSelections).forEach(function(tabGroup) {
        selectTab(tabGroup, tabSelections[tabGroup]);
      });
      if (!isMenuComplete) {
        isMenuComplete = !!document.querySelector("#R-body");
        centerActiveMenuEntry();
      }
    };
    var observer = new MutationObserver(restoreSelections);
    observer.observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener(
      "DOMContentLoaded",
      function() {
        observer.disconnect();
        restoreSelections();
      },
      { once: true }
    );
  }

  // ns-hugo-imp:C:\Daten\Sören\repos\hugo-theme-relearn\assets\js\theme-boot\layout.js
  function init9() {
    var scrollbarSize = (function() {
      var scrollDiv = document.createElement("div");
      scrollDiv.className = "scrollbar-measure";
      var parent = document.body || document.documentElement;
      parent.appendChild(scrollDiv);
      var size = scrollDiv.offsetWidth - scrollDiv.clientWidth;
      parent.removeChild(scrollDiv);
      return size;
    })();
    if (scrollbarSize) {
      document.documentElement.classList.add("classic-scrollbars");
    }
    if (document.documentElement.dataset.rOutputFormat == "print") {
      return;
    }
    var widths = {
      s: "(width < 48rem)",
      m: "(48rem <= width < 60rem)",
      l: "(60rem <= width)"
    };
    Object.keys(widths).forEach(function(width) {
      var mq = window.matchMedia(widths[width]);
      var setWidth = function() {
        document.documentElement.classList.toggle("menu-" + width + "-width", mq.matches);
      };
      setWidth();
      mq.addEventListener("change", function() {
        setWidth();
        document.dispatchEvent(new CustomEvent("themeWidthChanged"));
      });
    });
  }

  // <stdin>
  init();
  init2();
  init3();
  init5();
  init4();
  init6();
  init7();
  init8();
  init9();
})();
