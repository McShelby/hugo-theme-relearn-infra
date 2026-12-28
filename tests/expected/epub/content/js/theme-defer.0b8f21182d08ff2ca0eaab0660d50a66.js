(() => {
  // ns-hugo-params:js/theme-defer/core.js
  var translations = { ar: { Browser_unsupported_feature: "\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u062F\u0639\u0645 \u0647\u0630\u0647 \u0627\u0644\u0645\u064A\u0632\u0629", Change_sorting: "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0641\u0631\u0632", Close_graph: "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0631\u0633\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u064A \u0627\u0644\u0645\u0643\u0628\u0651\u0631", Copied_to_clipboard: "\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0646\u0635 \u0625\u0644\u0649 \u0627\u0644\u062D\u0627\u0641\u0638\u0629!", Copy_to_clipboard: "\u0646\u0633\u062E \u0627\u0644\u0646\u0635 \u0625\u0644\u0649 \u0627\u0644\u062D\u0627\u0641\u0638\u0629", Deleted_text_end: "\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u062D\u0630\u0648\u0641", Deleted_text_start: "\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u062D\u0630\u0648\u0641", Enlarge_graph: "\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0631\u0633\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u064A", History_cleared: "\u062A\u0645 \u0645\u0633\u062D \u0627\u0644\u0633\u062C\u0644", Inserted_text_end: "\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u064F\u062F\u0631\u062C", Inserted_text_start: "\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u064F\u062F\u0631\u062C", Link_copied_to_clipboard: "\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637 \u0625\u0644\u0649 \u0627\u0644\u062D\u0627\u0641\u0638\u0629!", N_matches_on_page: { "1": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u062A\u0637\u0627\u0628\u0642 \u0648\u0627\u062D\u062F \u0644\u0640 "{0}" \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629', "1000000": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u062A\u0637\u0627\u0628\u0642 \u0644\u0640 "{0}" \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629', "11": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u062A\u0637\u0627\u0628\u0642\u064B\u0627 \u0644\u0640 "{0}" \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629', "2": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u062A\u0637\u0627\u0628\u0642\u064A\u0646 \u0644\u0640 "{0}" \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629', "21": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u062A\u0637\u0627\u0628\u0642\u064B\u0627 \u0644\u0640 "{0}" \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629', "3": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u062A\u0637\u0627\u0628\u0642\u0627\u062A \u0644\u0640 "{0}" \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629', "6": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u062A\u0637\u0627\u0628\u0642\u0627\u062A \u0644\u0640 "{0}" \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629', "7": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u062A\u0637\u0627\u0628\u0642\u0627\u062A \u0644\u0640 "{0}" \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629' }, Reset_sorting: "\u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646 \u0627\u0644\u0641\u0631\u0632", Reset_view: "\u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646 \u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0639\u0631\u0636", Sort_key_ascending: "\u0645\u0631\u062A\u0628 \u0641\u064A \u0627\u0644\u0645\u0648\u0636\u0639 {0}\u060C \u062A\u0635\u0627\u0639\u062F\u064A", Sort_key_descending: "\u0645\u0631\u062A\u0628 \u0641\u064A \u0627\u0644\u0645\u0648\u0636\u0639 {0}\u060C \u062A\u0646\u0627\u0632\u0644\u064A", Sortable_columns: "\u0631\u0624\u0648\u0633 \u0627\u0644\u0623\u0639\u0645\u062F\u0629 \u0627\u0644\u062A\u064A \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0623\u0632\u0631\u0627\u0631 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0641\u0631\u0632.", Sorted_by_ascending: '\u062A\u0645 \u0627\u0644\u0641\u0631\u0632 \u062D\u0633\u0628 "{0}"\u060C \u062A\u0635\u0627\u0639\u062F\u064A\u064B\u0627', Sorted_by_descending: '\u062A\u0645 \u0627\u0644\u0641\u0631\u0632 \u062D\u0633\u0628 "{0}"\u060C \u062A\u0646\u0627\u0632\u0644\u064A\u064B\u0627', Sorting_reset: "\u062A\u0645\u062A \u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646 \u0627\u0644\u0641\u0631\u0632!", Unsorted_by: '\u0644\u0645 \u064A\u0639\u062F \u0645\u0641\u0631\u0648\u0632\u064B\u0627 \u062D\u0633\u0628 "{0}"', View_reset: "\u0639\u0631\u0636 \u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646!" }, en: { Browser_unsupported_feature: "This browser doesn't support this feature", Change_sorting: "Change sorting", Close_graph: "Close enlarged graph", Copied_to_clipboard: "Text copied to clipboard!", Copy_to_clipboard: "Copy text to clipboard", Deleted_text_end: "End of deleted text", Deleted_text_start: "Start of deleted text", Enlarge_graph: "Enlarge graph", History_cleared: "History cleared", Inserted_text_end: "End of inserted text", Inserted_text_start: "Start of inserted text", Link_copied_to_clipboard: "Link copied to clipboard!", N_matches_on_page: { "1": '{1} match for "{0}" on this page', "1000000": '{1} matches for "{0}" on this page', "11": '{1} matches for "{0}" on this page', "2": '{1} matches for "{0}" on this page', "21": '{1} matches for "{0}" on this page', "3": '{1} matches for "{0}" on this page', "6": '{1} matches for "{0}" on this page', "7": '{1} matches for "{0}" on this page' }, Reset_sorting: "Reset sorting", Reset_view: "Reset view", Sort_key_ascending: "sorted at position {0}, ascending", Sort_key_descending: "sorted at position {0}, descending", Sortable_columns: "Column headers with buttons are sortable.", Sorted_by_ascending: 'Sorted by "{0}", ascending', Sorted_by_descending: 'Sorted by "{0}", descending', Sorting_reset: "Sorting reset!", Unsorted_by: 'No longer sorted by "{0}"', View_reset: "View reset!" } };

  // ns-hugo-imp:js/theme-defer/core.js
  window.relearn = window.relearn || {};
  var T = translations[document.querySelector("#R-theme-page-config").dataset.languageName];
  var isPrint = document.querySelector("body").classList.contains("print");
  var isPrintPreview = false;
  window.addEventListener("beforeprint", function() {
    isPrintPreview = true;
  });
  window.addEventListener("afterprint", function() {
    isPrintPreview = false;
  });
  var isRtl = document.querySelector("html").getAttribute("dir") == "rtl";
  var dir_key_start = "ArrowLeft";
  var dir_key_end = "ArrowRight";
  var dir_scroll = 1;
  if (isRtl) {
    dir_key_start = "ArrowRight";
    dir_key_end = "ArrowLeft";
    dir_scroll = -1;
  }
  var touchsupport = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  var reducedmotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hovernone = window.matchMedia("(hover: none)");
  var formelements = "button, datalist, fieldset, input, label, legend, meter, optgroup, option, output, progress, select, textarea";
  var LINE_SCROLL = 40;
  var SCROLL_KEYS = [" ", "PageUp", "PageDown", "End", "Home", "ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"];
  var elc = document.querySelector("#R-main");
  var holds = 0;
  function holdInPlace(element, isMoving) {
    var ypos = element.getBoundingClientRect().top;
    var hold = ++holds;
    var step = function() {
      if (hold != holds) {
        return;
      }
      var yposDiff = element.getBoundingClientRect().top - ypos;
      if (yposDiff && elc) {
        elc.scrollTop += yposDiff;
      }
      isMoving() && requestAnimationFrame(step);
    };
    return step;
  }
  function loadYaml(text) {
    var docs = jsyaml.loadAll(text, { schema: jsyaml.CORE_SCHEMA.withTags(jsyaml.mergeTag) });
    if (docs.length > 1) {
      throw new jsyaml.YAMLException("expected a single document in the stream, but found more");
    }
    return docs[0] ?? {};
  }
  function storeInSession(key, value) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch (e) {
      window.sessionStorage.removeItem(key);
    }
  }
  var bus = new EventTarget();
  var COLORS_CHANGED = "colors-changed";
  var CONTENT_SHOWN = "content-shown";
  var CONTENT_CHANGING = "content-changing";
  var CONTENT_CHANGED = "content-changed";
  var SEARCH_MARKED = "search-marked";
  var NO_SCROLL_POSITION = "no-scroll-position";
  function notify(name, detail) {
    bus.dispatchEvent(new CustomEvent(name, { detail }));
  }
  var lastVariant;
  document.addEventListener("themeVariantLoaded", function(event) {
    if (lastVariant == event.detail.variant) {
      return;
    }
    lastVariant = event.detail.variant;
    notify(COLORS_CHANGED);
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function() {
    notify(COLORS_CHANGED);
  });
  function ready(fn) {
    if (document.readyState == "complete") {
      fn();
    } else {
      document.addEventListener("DOMContentLoaded", fn);
    }
  }
  function getColorValue(c) {
    return normalizeColor(getComputedStyle(document.documentElement).getPropertyValue("--INTERNAL-" + c));
  }
  function normalizeColor(c) {
    if (!c || !c.trim) {
      return c;
    }
    c = c.trim();
    c = c.replace(/\s*\(\s*/g, "( ");
    c = c.replace(/\s*\)\s*/g, " )");
    c = c.replace(/\s*,\s*/g, ", ");
    c = c.replace(/0*\./g, ".");
    c = c.replace(/ +/g, " ");
    return c;
  }

  // ns-hugo-imp:js/theme-defer/toast.js
  function showToast(message) {
    if (!message) return;
    var container = document.querySelector("#toast-container");
    if (!container) return;
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function() {
      toast.classList.add("toast-hiding");
      setTimeout(function() {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 2e3);
  }
  function initToast() {
    var container = document.querySelector("#toast-container");
    container && requestAnimationFrame(function() {
      setTimeout(function() {
        container.showPopover();
      });
    });
  }

  // ns-hugo-imp:js/theme-defer/overlay.js
  function navShortcutHandler(event) {
    if (!event.shiftKey && event.altKey && event.ctrlKey && !event.metaKey && event.which == 78) {
      toggleNav();
    }
  }
  function tocShortcutHandler(event) {
    if (!event.shiftKey && event.altKey && event.ctrlKey && !event.metaKey && event.which == 84) {
      toggleToc();
    }
  }
  function editShortcutHandler(event) {
    if (!event.shiftKey && event.altKey && event.ctrlKey && !event.metaKey && event.which == 87) {
      showEdit();
    }
  }
  function printShortcutHandler(event) {
    if (!event.shiftKey && event.altKey && event.ctrlKey && !event.metaKey && event.which == 80) {
      showPrint();
    }
  }
  function setExpanded(toggles, expanded) {
    toggles.forEach(function(e) {
      e.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }
  function focusToggle(toggle) {
    if (toggle) {
      toggle.focus();
    }
  }
  function getNavToggles() {
    return document.querySelectorAll('button[data-button-action="toggle-nav"]');
  }
  function adjustNavInert() {
    var b = document.querySelector("body");
    var covered = document.documentElement.classList.contains("menu-s-width") && b.classList.contains("sidebar-flyout");
    document.querySelectorAll("#R-body > :not(#R-body-overlay)").forEach(function(e) {
      e.inert = covered || lightboxInerted.includes(e);
    });
  }
  var lightboxes = {};
  var lightboxInerted = [];
  function setLightboxInert(kind, box) {
    if (box && document.querySelector("body").classList.contains("sidebar-flyout")) {
      closeNav();
    }
    lightboxes[kind] = box;
    var inert = [];
    Object.values(lightboxes).forEach(function(box2) {
      for (var e = box2; e && e != document.body; e = e.parentElement) {
        Array.from(e.parentElement.children).forEach(function(sibling) {
          if (sibling != e && sibling.id != "toast-container" && (!sibling.inert || lightboxInerted.includes(sibling))) {
            inert.push(sibling);
          }
        });
      }
    });
    lightboxInerted.forEach(function(e) {
      if (!inert.includes(e)) {
        e.inert = false;
      }
    });
    inert.forEach(function(e) {
      e.inert = true;
    });
    lightboxInerted = inert;
    adjustNavInert();
  }
  function openNav() {
    var hasFlyout = document.documentElement.classList.contains("menu-s-width") && document.querySelector("#R-sidebar");
    if (!hasFlyout || Object.values(lightboxes).some(Boolean)) {
      return;
    }
    closeSomeTopbarButtonFlyout();
    var b = document.querySelector("body");
    b.classList.add("sidebar-flyout");
    adjustNavInert();
    setExpanded(getNavToggles(), true);
    var a = document.querySelector("#R-sidebar a");
    if (a) {
      a.focus();
    }
  }
  function closeNav() {
    var b = document.querySelector("body");
    var wasOpen = b.classList.contains("sidebar-flyout");
    b.classList.remove("sidebar-flyout");
    adjustNavInert();
    setExpanded(getNavToggles(), false);
    if (wasOpen && document.activeElement.closest("#R-sidebar")) {
      focusToggle(getNavToggles()[0]);
    }
  }
  function toggleNav() {
    var b = document.querySelector("body");
    if (b.classList.contains("sidebar-flyout")) {
      closeNav();
    } else {
      openNav();
    }
  }
  function navEscapeHandler(event) {
    if (event.key == "Escape") {
      if (document.querySelector("body").classList.contains("sidebar-flyout")) {
        closeNav();
        focusToggle(getNavToggles()[0]);
      }
    }
  }
  function getTopbarButtonParent(e) {
    var button = e;
    while (button && !button.classList.contains("topbar-button")) {
      button = button.parentElement;
    }
    return button;
  }
  function getTopbarButtonToggles(button) {
    return button.querySelectorAll(":scope > .btn > button");
  }
  function openTopbarButtonFlyout(button) {
    closeNav();
    var body = document.querySelector("body");
    button.classList.add("topbar-flyout");
    body.classList.add("topbar-flyout");
    setExpanded(getTopbarButtonToggles(button), true);
    focusToggle(getTopbarButtonToggles(button)[0]);
  }
  function closeTopbarButtonFlyout(button) {
    var body = document.querySelector("body");
    button.classList.remove("topbar-flyout");
    body.classList.remove("topbar-flyout");
    setExpanded(getTopbarButtonToggles(button), false);
  }
  function closeSomeTopbarButtonFlyout() {
    var someButton = document.querySelector(".topbar-button.topbar-flyout");
    if (someButton) {
      closeTopbarButtonFlyout(someButton);
    }
    return someButton;
  }
  function toggleTopbarButtonFlyout(button) {
    var someButton = closeSomeTopbarButtonFlyout();
    if (button && button != someButton) {
      openTopbarButtonFlyout(button);
    }
  }
  function toggleTopbarFlyout(e) {
    var button = getTopbarButtonParent(e);
    if (!button) {
      return;
    }
    toggleTopbarButtonFlyout(button);
  }
  function toggleTopbarFlyoutEvent(event) {
    if (event.target.classList.contains("topbar-content") || event.target.classList.contains("topbar-content-wrapper")) {
      return;
    }
    toggleTopbarFlyout(event.target);
  }
  function handleTopbarButtons() {
    document.addEventListener(
      "click",
      function(event) {
        var button = event.target.closest(".btn > button[aria-expanded]");
        if (!button || ["toggle-nav", "toggle-flyout"].includes(button.dataset.buttonAction)) {
          return;
        }
        setExpanded([button], button.getAttribute("aria-expanded") != "true");
      },
      true
    );
    document.addEventListener("click", function(event) {
      var button = event.target.closest("button[data-button-action]");
      if (!button) {
        return;
      }
      var action = button.dataset.buttonAction;
      if (action == "toggle-nav") {
        toggleNav();
      } else if (action == "toggle-flyout") {
        toggleTopbarFlyout(button);
      }
    });
  }
  function topbarFlyoutEscapeHandler(event) {
    if (event.key == "Escape") {
      var target = event.target;
      var button = closeSomeTopbarButtonFlyout();
      if (button) {
        focusToggle(button.contains(target) ? getTopbarButtonToggles(button)[0] : target);
      }
    }
  }
  function toggleToc() {
    toggleTopbarButtonFlyout(document.querySelector(".topbar-button-toc"));
  }
  function showEdit() {
    var l = document.querySelector(".topbar-button-edit a");
    if (l) {
      l.click();
    }
  }
  function showPrint() {
    var l = document.querySelector(".topbar-button-print a");
    if (l) {
      l.click();
    }
  }
  function initOverlays() {
    if (isPrint) {
      return;
    }
    document.addEventListener("keydown", editShortcutHandler);
    document.addEventListener("keydown", navShortcutHandler);
    document.addEventListener("keydown", printShortcutHandler);
    document.addEventListener("keydown", tocShortcutHandler);
    document.addEventListener("keydown", navEscapeHandler);
    document.addEventListener("keydown", topbarFlyoutEscapeHandler);
    var b = document.querySelector("#R-body-overlay");
    if (b) {
      b.addEventListener("click", closeNav);
    }
    var m = document.querySelector("#R-main-overlay");
    if (m) {
      m.addEventListener("click", closeSomeTopbarButtonFlyout);
    }
    var s = document.querySelector("#R-skiplink");
    if (s) {
      s.addEventListener("click", closeNav);
    }
    var sidebar = document.querySelector("#R-sidebar");
    if (sidebar) {
      sidebar.addEventListener("click", function(event) {
        var a = event.target.closest("a[href]");
        if (a && a.hash && a.pathname == window.location.pathname && a.search == window.location.search) {
          closeNav();
        }
      });
    }
  }
  function initTopbar() {
    var html = document.documentElement;
    var body = document.querySelector("body");
    var topbar = document.querySelector("#R-topbar");
    function addTopbarButtonInfos() {
      var areas = body.querySelectorAll(".topbar-area");
      areas.forEach(function(area) {
        area.dataset.area = "area-" + area.dataset.area;
        var buttons = area.querySelectorAll(":scope > .topbar-button");
        buttons.forEach(function(button) {
          button.dataset.origin = area.dataset.area;
          button.dataset.action = "show";
          var placeholder2 = document.createElement("div");
          placeholder2.classList.add("topbar-placeholder");
          placeholder2.dataset.action = "show";
          button.insertAdjacentElement("afterend", placeholder2);
        });
        var placeholder = document.createElement("div");
        area.insertAdjacentElement("beforeend", placeholder);
        var hidden = document.createElement("div");
        hidden.classList.add("topbar-hidden");
        hidden.dataset.area = area.dataset.area;
        var hplaceholder = document.createElement("div");
        hidden.insertAdjacentElement("beforeend", hplaceholder);
        area.insertAdjacentElement("afterend", hidden);
      });
    }
    function moveAreaTopbarButtons(width) {
      topbar.querySelectorAll(".topbar-hidden .topbar-button").forEach(function(button) {
        var placeholder = button.parentNode.parentNode.querySelector(':scope > .topbar-area .topbar-placeholder[data-action="hide"]');
        placeholder.dataset.action = "show";
        button.dataset.action = "show";
        placeholder.insertAdjacentElement("beforebegin", button);
      });
      topbar.querySelectorAll(".topbar-area .topbar-button").forEach(function(button) {
        var current_area = button.dataset.action;
        var origin_area = button.dataset.origin;
        if (current_area != "show" && origin_area != current_area) {
          var placeholder = topbar.querySelector('.topbar-area[data-area="' + origin_area + '"] > .topbar-placeholder[data-action="' + current_area + '"]');
          placeholder.dataset.action = "show";
          button.dataset.action = "show";
          placeholder.insertAdjacentElement("beforebegin", button);
        }
      });
      Array.from(topbar.querySelectorAll(".topbar-area .topbar-button")).reverse().forEach(function(button) {
        var parent = button.parentElement;
        var current_area = parent.dataset.area;
        var action = button.dataset["width" + width.toUpperCase()];
        if (action == "show") {
        } else if (action == "hide") {
          var hidden = button.parentNode.parentNode.querySelector(":scope > .topbar-hidden > *");
          var placeholder = button.nextSibling;
          placeholder.dataset.action = action;
          button.dataset.action = action;
          hidden.insertAdjacentElement("beforebegin", button);
        } else if (action != current_area) {
          var dest = button.parentNode.parentNode.querySelector('.topbar-area[data-area="' + action + '"] > *');
          if (dest) {
            var placeholder = button.nextSibling;
            placeholder.dataset.action = action;
            button.dataset.action = action;
            dest.insertAdjacentElement("beforebegin", button);
          }
        }
      });
    }
    function moveTopbarButtons() {
      var isS = html.classList.contains("menu-s-width");
      var isM = html.classList.contains("menu-m-width");
      var isL = html.classList.contains("menu-l-width");
      if (isS && !isM && !isL) {
        moveAreaTopbarButtons("s");
      } else if (!isS && isM && !isL) {
        moveAreaTopbarButtons("m");
      } else if (!isS && !isM && isL) {
        moveAreaTopbarButtons("l");
      }
    }
    function adjustEmptyTopbarContents() {
      var buttons = Array.from(document.querySelectorAll(".topbar-button > .topbar-content > .topbar-content-wrapper"));
      buttons.reverse().forEach(function(wrapper) {
        var button = getTopbarButtonParent(wrapper);
        if (button) {
          var isEmpty = true;
          var area = wrapper.querySelector(":scope > .topbar-area");
          if (area) {
            var areabuttons = area.querySelectorAll(":scope > .topbar-button");
            isEmpty = true;
            areabuttons.forEach(function(ab) {
              if (ab.style.display != "none") {
                isEmpty = false;
              }
            });
          } else {
            isEmpty = !wrapper.innerHTML.trim();
          }
          button.querySelector("button").disabled = isEmpty;
          button.querySelector(".btn").classList.toggle("interactive", !isEmpty);
          button.style.display = isEmpty && button.dataset.contentEmpty == "hide" ? "none" : "inline-block";
        }
      });
    }
    function adjustBreadcrumbTabstops() {
      var isS = html.classList.contains("menu-s-width");
      topbar.querySelectorAll(".topbar-breadcrumbs li:not(.a11y-only) > a").forEach(function(a) {
        if (isS) {
          a.setAttribute("tabindex", "-1");
        } else {
          a.removeAttribute("tabindex");
        }
      });
    }
    function onWidthChange() {
      moveTopbarButtons();
      adjustEmptyTopbarContents();
      adjustBreadcrumbTabstops();
      adjustNavInert();
    }
    if (topbar) {
      document.addEventListener("themeWidthChanged", onWidthChange);
      addTopbarButtonInfos();
      moveTopbarButtons();
      adjustEmptyTopbarContents();
      adjustBreadcrumbTabstops();
    }
  }

  // ns-hugo-imp:js/theme-defer/keys.js
  function initArrowVerticalNav() {
    document.addEventListener("keydown", function(event) {
      if (event.shiftKey || event.ctrlKey || !event.altKey || event.metaKey || event.key != "ArrowUp" && event.key != "ArrowDown") {
        return;
      }
      if (event.target.matches(formelements)) {
        return;
      }
      event.preventDefault();
      var topMain = isPrint ? 0 : elc.getBoundingClientRect().top;
      var elems = Array.from(
        document.querySelectorAll(`main :not(.include.hide-first-heading) > :where(
                .article-subheading,
                :not(.article-subheading) + h1:not(.a11y-only),
                h1:not(.a11y-only):first-child,
                h2, h3, h4, h5, h6
            ),
            main .include.hide-first-heading > :where( h1, h2, h3, h4, h5, h6 ) ~ :where( h1, h2, h3, h4, h5, h6 )
        `)
      );
      if (event.key == "ArrowUp") {
        var target = isPrint ? document.querySelector("#R-body") : document.querySelector(".flex-block-wrapper");
        elems.some(function(elem, i) {
          var top = elem.getBoundingClientRect().top;
          var topBoundary = top - topMain;
          if (topBoundary > -1) {
            target.scrollIntoView();
            return true;
          }
          target = elem;
        });
      } else {
        elems.some(function(elem, i) {
          var top = elem.getBoundingClientRect().top;
          var topBoundary = top - topMain;
          if (topBoundary > -1 && topBoundary < 1) {
            if (i + 1 < elems.length) {
              var target2 = elems[i + 1];
              target2.scrollIntoView();
            }
            return true;
          }
          if (topBoundary >= 1) {
            var target2 = elem;
            target2.scrollIntoView();
            return true;
          }
        });
      }
    });
  }
  function initArrowHorizontalNav() {
    if (isPrint) {
      return;
    }
    var prev = document.querySelector(".topbar-button-prev a");
    var next = document.querySelector(".topbar-button-next a");
    var el = document.querySelector("#R-main");
    var scrollStart = 0;
    var scrollEnd = 0;
    document.addEventListener("keydown", function(event) {
      if (!event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey) {
        var f = event.target.matches(formelements);
        if (f) {
          return;
        }
        if (event.key == dir_key_start) {
          if (!scrollStart && +el.scrollLeft.toFixed() * dir_scroll <= 0) {
            prev && prev.click();
          } else if (scrollStart != -1) {
            clearTimeout(scrollStart);
          }
          scrollStart = -1;
        }
        if (event.key == dir_key_end) {
          if (!scrollEnd && +el.scrollLeft.toFixed() * dir_scroll + +el.clientWidth.toFixed() >= +el.scrollWidth.toFixed()) {
            next && next.click();
          } else if (scrollEnd != -1) {
            clearTimeout(scrollEnd);
          }
          scrollEnd = -1;
        }
      }
    });
    document.addEventListener("keyup", function(event) {
      if (!event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey) {
        var f = event.target.matches(formelements);
        if (f) {
          return;
        }
        if (event.key == dir_key_start) {
          if (scrollStart == -1) {
            scrollStart = setTimeout(function() {
              scrollStart = 0;
            }, 300);
          }
        }
        if (event.key == dir_key_end) {
          if (scrollEnd == -1) {
            scrollEnd = setTimeout(function() {
              scrollEnd = 0;
            }, 300);
          }
        }
      }
    });
  }
  function initSwipeHandler() {
    if (!touchsupport || !document.querySelector("#R-sidebar")) {
      return;
    }
    var startx = null;
    var starty = null;
    var handleStartX = function(evt) {
      startx = evt.touches[0].clientX;
      starty = evt.touches[0].clientY;
    };
    var handleMoveX = function(evt) {
      if (startx !== null) {
        var diffx = startx - evt.touches[0].clientX;
        var diffy = starty - evt.touches[0].clientY || 0.1;
        if (diffx / Math.abs(diffy) < 2) {
          startx = evt.touches[0].clientX;
        } else if (diffx > 30) {
          startx = null;
          starty = null;
          closeNav();
        }
      }
    };
    var handleEndX = function(evt) {
      startx = null;
      starty = null;
    };
    var s = document.querySelector("#R-body-overlay");
    s && s.addEventListener("touchstart", handleStartX, { capture: false, passive: true });
    document.querySelector("#R-sidebar").addEventListener("touchstart", handleStartX, { capture: false, passive: true });
    document.querySelectorAll("#R-sidebar *").forEach(function(e) {
      e.addEventListener("touchstart", handleStartX, { capture: false, passive: true });
    });
    s && s.addEventListener("touchmove", handleMoveX, { capture: false, passive: true });
    document.querySelector("#R-sidebar").addEventListener("touchmove", handleMoveX, { capture: false, passive: true });
    document.querySelectorAll("#R-sidebar *").forEach(function(e) {
      e.addEventListener("touchmove", handleMoveX, { capture: false, passive: true });
    });
    s && s.addEventListener("touchend", handleEndX, { capture: false, passive: true });
    document.querySelector("#R-sidebar").addEventListener("touchend", handleEndX, { capture: false, passive: true });
    document.querySelectorAll("#R-sidebar *").forEach(function(e) {
      e.addEventListener("touchend", handleEndX, { capture: false, passive: true });
    });
  }

  // ns-hugo-imp:js/theme-defer/scrollbar.js
  function initMenuThumb(elm) {
    if (!document.documentElement.classList.contains("classic-scrollbars")) {
      return;
    }
    var rail = document.querySelector("#R-scrollbar");
    var thumb = document.querySelector("#R-scrollbar-thumb");
    if (!elm || !rail || !thumb) {
      return;
    }
    var scrolling;
    var ticking = false;
    var scrollport = 0;
    var scrollable = 0;
    var size = 0;
    function measure() {
      scrollport = elm.clientHeight;
      scrollable = elm.scrollHeight - scrollport;
      rail.classList.toggle("scrollable", scrollable > 0);
      if (scrollable <= 0) {
        return;
      }
      rail.style.setProperty("--INTERNAL-SCROLLBAR-height", "" + scrollport + "px");
      size = Math.max(scrollport / elm.scrollHeight, Math.min(0.9, 20 / scrollport));
      thumb.style.setProperty("--INTERNAL-SCROLLBAR-THUMB-size", size);
    }
    function position() {
      if (scrollable <= 0) {
        return;
      }
      thumb.style.setProperty("--INTERNAL-SCROLLBAR-THUMB-position", elm.scrollTop / scrollable * (1 - size));
    }
    elm.addEventListener(
      "scroll",
      function() {
        if (ticking) {
          return;
        }
        ticking = true;
        window.requestAnimationFrame(function() {
          ticking = false;
          position();
          if (!hovernone.matches) {
            return;
          }
          rail.classList.add("scrolling");
          clearTimeout(scrolling);
          scrolling = setTimeout(function() {
            rail.classList.remove("scrolling");
          }, 1e3);
        });
      },
      { passive: true }
    );
    var observer = new ResizeObserver(function() {
      measure();
      position();
    });
    observer.observe(elm);
    Array.from(elm.children).forEach(function(e) {
      if (e != rail) {
        observer.observe(e);
      }
    });
    function isPrimaryButton(event) {
      return event.button == 0 && event.isPrimary;
    }
    rail.addEventListener("pointerdown", function(event) {
      if (event.target != rail) {
        return;
      }
      if (!isPrimaryButton(event)) {
        return;
      }
      var rect = thumb.getBoundingClientRect();
      var reduced = reducedmotion.matches;
      elm.scrollBy({ top: event.clientY < rect.top ? -elm.clientHeight : elm.clientHeight, behavior: reduced ? "auto" : "smooth" });
      event.preventDefault();
    });
    thumb.addEventListener("pointerdown", function(event) {
      if (!isPrimaryButton(event)) {
        return;
      }
      var pointerId = event.pointerId;
      var startY = event.clientY;
      var startTop = elm.scrollTop;
      var track = elm.clientHeight - thumb.offsetHeight;
      var range = elm.scrollHeight - elm.clientHeight;
      function move(e) {
        if (e.pointerId != pointerId) {
          return;
        }
        if (track > 0) {
          elm.scrollTop = startTop + (e.clientY - startY) * range / track;
        }
      }
      function end(e) {
        if (e.pointerId != pointerId) {
          return;
        }
        thumb.classList.remove("dragging");
        thumb.removeEventListener("pointermove", move);
        thumb.removeEventListener("pointerup", end);
        thumb.removeEventListener("pointercancel", end);
        thumb.removeEventListener("lostpointercapture", end);
      }
      thumb.classList.add("dragging");
      thumb.setPointerCapture(pointerId);
      thumb.addEventListener("pointermove", move);
      thumb.addEventListener("pointerup", end);
      thumb.addEventListener("pointercancel", end);
      thumb.addEventListener("lostpointercapture", end);
      event.preventDefault();
    });
    measure();
    position();
  }
  function initMenuScrollbar() {
    if (isPrint) {
      return;
    }
    var elm = document.querySelector("#R-content-wrapper");
    document.addEventListener("keydown", function(event) {
      if (event.shiftKey || event.altKey || event.ctrlKey || event.metaKey || !SCROLL_KEYS.includes(event.key)) {
        return;
      }
      if (event.target.matches('select, option, textarea, input:not([type="checkbox"])')) {
        return;
      }
      if (event.target.matches('[role="tab"]') && (event.key == "Home" || event.key == "End")) {
        return;
      }
      var elt = document.querySelector(".topbar-button.topbar-flyout .topbar-content-wrapper");
      var scroller = elm && elm.contains(event.target) && elm || elt && elt.contains(event.target) && elt || elc && elc.contains(event.target) && elc;
      var focused = !!scroller;
      if (!scroller) {
        if (event.target.matches(formelements)) {
          return;
        }
        var b = document.querySelector("body");
        scroller = elt && elt.matches(":hover") && elt || elm && elm.matches(":hover") && elm || elc && elc.matches(":hover") && elc || b.matches(".topbar-flyout") && elt || b.matches(".sidebar-flyout") && elm || elc;
      }
      var by = 0;
      if (event.key == "ArrowUp") {
        by = -LINE_SCROLL;
      } else if (event.key == "ArrowDown") {
        by = LINE_SCROLL;
      } else if (event.key == "PageUp") {
        by = -scroller.clientHeight;
      } else if (event.key == "PageDown" || event.key == " " && !focused) {
        by = scroller.clientHeight;
      } else if (event.key == "Home") {
        by = -scroller.scrollHeight;
      } else if (event.key == "End") {
        by = scroller.scrollHeight;
      }
      if (by) {
        scroller.scrollBy({ top: by });
        event.preventDefault();
      }
    });
    document.querySelectorAll(".topbar-button .topbar-content-wrapper").forEach(function(e) {
      e.addEventListener("click", toggleTopbarFlyoutEvent);
    });
    initMenuThumb(elm);
  }

  // ns-hugo-imp:js/theme-defer/switcher.js
  function handleLanguageSwitcher() {
    document.querySelectorAll(".R-languageswitcher select").forEach(function(select) {
      select.addEventListener("change", function(event) {
        const url = this.selectedOptions[0].dataset.url;
        this.value = this.querySelector("[data-selected]")?.value ?? select.value;
        window.location = url;
      });
    });
  }
  function handleVariantSwitcher() {
    document.querySelectorAll(".R-variantswitcher select").forEach(function(select) {
      select.addEventListener("change", function(event) {
        var variant = this.value;
        window.relearn.fadeVariant(function() {
          window.relearn.changeVariant(variant);
        });
      });
    });
  }
  function handleVersionSwitcher() {
    document.querySelectorAll(".R-versionswitcher select").forEach(function(select) {
      select.addEventListener("change", function(event) {
        const option = this.selectedOptions[0];
        const url = option.dataset.url;
        this.value = this.querySelector("[data-selected]")?.value ?? select.value;
        window.location = url;
      });
    });
  }
  function handleMenuSelectKeys() {
    document.querySelectorAll(".menu-control select").forEach(function(select) {
      select.addEventListener("keydown", function(event) {
        if (event.shiftKey || event.altKey || event.ctrlKey || event.metaKey || event.key != "ArrowUp" && event.key != "ArrowDown") {
          return;
        }
        if (select.matches(":open")) {
          return;
        }
        event.preventDefault();
        var options = Array.from(select.options).filter(function(option) {
          return !option.disabled;
        });
        var index = options.indexOf(select.selectedOptions[0]) + (event.key == "ArrowUp" ? -1 : 1);
        if (index < 0 || index >= options.length) {
          return;
        }
        select.value = options[index].value;
        select.dispatchEvent(new Event("input", { bubbles: true }));
        select.dispatchEvent(new Event("change", { bubbles: true }));
      });
    });
  }

  // ns-hugo-imp:js/theme-defer/history.js
  function clearHistory() {
    var visitedItem = window.relearn.absBaseUri + "/visited-url";
    for (var item in window.sessionStorage) {
      if (item.substring(0, visitedItem.length) === visitedItem) {
        window.sessionStorage.removeItem(item);
        var url = item.substring(visitedItem.length);
        document.querySelectorAll('[data-nav-id="' + url + '"]').forEach(function(e) {
          e.classList.remove("visited");
        });
      }
    }
  }
  function initHistory() {
    var visitedItem = window.relearn.absBaseUri + "/visited-url";
    storeInSession(visitedItem + document.querySelector("body").dataset.origin, 1);
    for (var item in window.sessionStorage) {
      if (item.substring(0, visitedItem.length) === visitedItem && window.sessionStorage.getItem(item) == 1) {
        var url = item.substring(visitedItem.length);
        document.querySelectorAll('[data-nav-id="' + url + '"]').forEach(function(e) {
          e.classList.add("visited");
        });
      }
    }
  }
  function initScrollPositionSaver() {
    var scrollPositionKey = window.relearn.absBaseUri + "/scroll-position/" + document.querySelector("body").dataset.origin;
    function savePosition(event) {
      if (isPrintPreview) {
        return;
      }
      storeInSession(scrollPositionKey, +elc.scrollTop);
    }
    elc.addEventListener("scrollend", savePosition);
    document.addEventListener("click", transferScrollToHistory);
    window.addEventListener("pagehide", transferScrollToHistory);
    window.addEventListener("beforeunload", transferScrollToHistory);
    window.addEventListener("popstate", function(event) {
      scrollToPositions();
    });
    new PerformanceObserver(function() {
      scrollToPositions();
    }).observe({ type: "navigation" });
  }
  function transferScrollToHistory(event) {
    if (isPrintPreview) {
      return;
    }
    var scrollPositionKey = window.relearn.absBaseUri + "/scroll-position/" + document.querySelector("body").dataset.origin;
    var scrollTop = window.sessionStorage.getItem(scrollPositionKey);
    if (scrollTop != null) {
      var state = window.history.state || {};
      state = Object.assign({}, typeof state === "object" ? state : {});
      state.contentScrollTop = +scrollTop;
      window.history.replaceState(state, "");
      window.sessionStorage.removeItem(scrollPositionKey);
    }
  }
  function scrollToPositions() {
    window.relearn.centerActiveMenuEntry();
    var state = window.history.state || {};
    state = typeof state === "object" ? state : {};
    if (Object.hasOwn(state, "contentScrollTop")) {
      window.setTimeout(function() {
        elc.scrollTop = +state.contentScrollTop;
      }, 10);
      return;
    }
    if (window.location.hash && window.location.hash.length > 1) {
      window.setTimeout(function() {
        try {
          var e = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
          if (e && e.scrollIntoView) {
            e.scrollIntoView();
          }
        } catch (e2) {
        }
      }, 10);
      return;
    }
    notify(NO_SCROLL_POSITION);
  }
  function handleHistoryClearer() {
    document.querySelectorAll(".R-historyclearer button").forEach(function(select) {
      select.addEventListener("click", function(event) {
        clearHistory();
        showToast(T.History_cleared);
      });
    });
  }

  // ns-hugo-imp:js/theme-defer/clipboard.js
  var pageConfig = document.querySelector("#R-theme-page-config").dataset;
  var disableInlineCopyToClipboard = "disableInlineCopyToClipboard" in pageConfig;
  var enableBlockCodeWrap = "enableBlockCodeWrap" in pageConfig;
  var isFakeClipboardCopy = false;
  function writeTextToClipboardFallback(text) {
    const fake = document.createElement("textarea");
    fake.className = "copy-to-clipboard-fake";
    fake.style.top = window.scrollY + "px";
    fake.setAttribute("readonly", "");
    fake.value = text;
    document.body.appendChild(fake);
    fake.select();
    fake.setSelectionRange(0, fake.value.length);
    let copied = false;
    isFakeClipboardCopy = true;
    try {
      copied = document.execCommand("copy");
    } catch (e) {
      copied = false;
    }
    isFakeClipboardCopy = false;
    fake.remove();
    return copied ? Promise.resolve() : Promise.reject();
  }
  function writeTextToClipboard(text, message) {
    let copy;
    if (navigator.clipboard?.writeText) {
      copy = navigator.clipboard.writeText(text).catch(function() {
        return writeTextToClipboardFallback(text);
      });
    } else {
      copy = writeTextToClipboardFallback(text);
    }
    copy.then(
      function() {
        showToast(message);
      },
      function() {
        showToast(T.Browser_unsupported_feature);
      }
    );
  }
  function initAnchorClipboard() {
    const url = document.location.origin == "null" ? `${document.location.protocol}//${document.location.host}${document.location.pathname}` : `${document.location.origin}${document.location.pathname}`;
    const anchors = Array.from(document.querySelectorAll(".anchor"));
    for (const anchor of anchors) {
      const id = encodeURIComponent(anchor.parentElement.id);
      anchor.setAttribute("data-clipboard-text", `${url}#${id}`);
      if (anchor.classList.contains("copyanchor")) {
        anchor.addEventListener("click", function() {
          this.blur();
          const text = this.getAttribute("data-clipboard-text");
          writeTextToClipboard(text, T.Link_copied_to_clipboard);
        });
      }
      if (anchor.classList.contains("scrollanchor")) {
        anchor.addEventListener("click", function() {
          this.parentElement.scrollIntoView({ behavior: reducedmotion.matches ? "auto" : "smooth" });
          let state = window.history.state || {};
          state = Object.assign({}, typeof state === "object" ? state : {});
          history.pushState({}, "", this.dataset.clipboardText);
        });
      }
    }
  }
  function initCodeClipboard() {
    function getCodeText(node) {
      var code2 = node.cloneNode(true);
      Array.from(code2.querySelectorAll("*:scope > span > span:first-child:not(:last-child)")).forEach(function(lineno) {
        lineno.remove();
      });
      var text2 = code2.textContent;
      text2 = text2.replace(/\n$/, "");
      return text2;
    }
    document.addEventListener("copy", function(ev) {
      if (isFakeClipboardCopy) {
        return;
      }
      var selection = document.getSelection();
      var node = selection.anchorNode;
      function selectionContainsLnClass(selection2) {
        for (var i2 = 0; i2 < selection2.rangeCount; i2++) {
          var range = selection2.getRangeAt(i2);
          var fragment = range.cloneContents();
          if (fragment.querySelector(".ln") || fragment.querySelector("[id]")) {
            return true;
          }
        }
        return false;
      }
      if (!selectionContainsLnClass(selection)) {
        while (node) {
          if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains("highlight")) {
            var text2 = selection.toString();
            ev.clipboardData.setData("text/plain", text2);
            ev.preventDefault();
            break;
          }
          node = node.parentNode;
        }
      }
    });
    var preOnlyElements = document.querySelectorAll("pre:not(.mermaid) > :not(code), pre:not(.mermaid):not(:has(>*))");
    for (var i = 0; i < preOnlyElements.length; i++) {
      var pre = preOnlyElements[i];
      var div = document.createElement("div");
      div.classList.add("pre-only");
      while (pre.firstChild) {
        div.appendChild(pre.firstChild);
      }
      pre.appendChild(div, pre);
    }
    var codeElements = document.querySelectorAll("code, .pre-only");
    for (var i = 0; i < codeElements.length; i++) {
      var code = codeElements[i];
      var text = getCodeText(code);
      var inPre = code.parentNode.tagName.toLowerCase() == "pre";
      var inTable = inPre && code.parentNode.parentNode.tagName.toLowerCase() == "td" && code.parentNode.parentNode.classList.contains("lntd");
      var isFirstLineCell = inTable && code.parentNode.parentNode.parentNode.querySelector("td:first-child > pre > code") == code;
      var isBlock = inTable || inPre;
      var inHeading = false;
      var parent = code.parentNode;
      while (parent && parent !== document) {
        if (/^h[1-6]$/i.test(parent.tagName)) {
          inHeading = true;
          break;
        }
        parent = parent.parentNode;
      }
      if (!isFirstLineCell && (inPre || text.length > 5)) {
        code.classList.add("copy-to-clipboard-code");
        if (inPre) {
          code.classList.add("copy-to-clipboard");
          code.parentNode.classList.add("pre-code");
        } else {
          var clone = code.cloneNode(true);
          var span = document.createElement("span");
          span.classList.add("copy-to-clipboard");
          span.setAttribute("dir", "auto");
          span.appendChild(clone);
          code.parentNode.replaceChild(span, code);
          code = clone;
        }
        var button = null;
        var insertElement = null;
        var wrapper = null;
        var actionbar = null;
        if (isBlock || !disableInlineCopyToClipboard && !inHeading) {
          button = document.createElement("button");
          button.type = "button";
          button.setAttribute("title", T.Copy_to_clipboard);
          button.setAttribute("aria-label", T.Copy_to_clipboard);
          if (isBlock) {
            button.innerHTML = '<i class="fa-fw far fa-copy" aria-hidden="true"></i>';
            wrapper = document.createElement("span");
            wrapper.classList.add("btn", "cstyle", "block-copy-to-clipboard-button", "action", "noborder", "notitle", "interactive");
            wrapper.appendChild(button);
            actionbar = document.createElement("div");
            actionbar.className = "actionbar";
            actionbar.appendChild(wrapper);
            insertElement = actionbar;
          } else {
            button.innerHTML = '<i class="fa-fw far fa-copy" aria-hidden="true"></i>';
            wrapper = document.createElement("span");
            wrapper.classList.add("btn", "cstyle", "inline-copy-to-clipboard-button", "inline", "notitle", "interactive");
            wrapper.appendChild(button);
            insertElement = wrapper;
          }
        }
        if (inTable) {
          var table = code.parentNode.parentNode.parentNode.parentNode.parentNode;
          table.dataset.code = text;
          table.parentNode.insertBefore(insertElement, table.nextSibling);
        } else if (inPre) {
          var pre = code.parentNode;
          pre.dataset.code = text;
          var p = pre.parentNode;
          while (p != document && (p.tagName.toLowerCase() != "div" || !p.classList.contains("highlight"))) {
            p = p.parentNode;
          }
          if (p == document) {
            var clone = pre.cloneNode(true);
            var div = document.createElement("div");
            div.classList.add("highlight", "actionbar-wrapper");
            if (enableBlockCodeWrap) {
              div.classList.add("wrap-code");
            }
            div.setAttribute("dir", "auto");
            div.appendChild(clone);
            pre.parentNode.replaceChild(div, pre);
            pre = clone;
          }
          pre.parentNode.insertBefore(insertElement, pre.nextSibling);
        } else {
          code.classList.add("highlight");
          code.dataset.code = text;
          if (insertElement) {
            code.parentNode.insertBefore(insertElement, code.nextSibling);
          }
        }
      }
    }
    var buttons = document.querySelectorAll(".block-copy-to-clipboard-button button, .inline-copy-to-clipboard-button button");
    buttons.forEach(function(button2) {
      button2.addEventListener("click", function() {
        var codeElement = this.closest(".actionbar") ? this.closest(".actionbar").previousElementSibling : this.parentElement.previousElementSibling;
        if (!codeElement) {
          return;
        }
        var text2 = codeElement.dataset.code || "";
        writeTextToClipboard(text2, T.Copied_to_clipboard);
      });
    });
  }

  // ns-hugo-imp:js/theme-defer/table.js
  function sortableTableCells(row) {
    var cells = [];
    Array.from(row.cells).forEach(function(cell) {
      for (var i = 0; i < cell.colSpan; ++i) {
        cells.push(cell);
      }
    });
    return cells;
  }
  function sortableTableNumber(text) {
    return /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(text) ? Number(text) : NaN;
  }
  function initSortableTables() {
    if (isPrint) {
      return;
    }
    var collator = new Intl.Collator(document.documentElement.lang || void 0, { numeric: true, sensitivity: "base" });
    var compare = function(a, b) {
      var na = sortableTableNumber(a);
      var nb = sortableTableNumber(b);
      if (!isNaN(na) && !isNaN(nb)) {
        return na - nb;
      }
      return collator.compare(a, b);
    };
    document.querySelectorAll(".sortable-table > table").forEach(function(table) {
      var wrapper = table.parentElement;
      var groups = Array.from(table.tBodies).map(function(group, index) {
        return {
          group,
          index,
          values: sortableTableCells(group.rows[0]).map(function(cell) {
            return cell.textContent.trim();
          })
        };
      });
      var keys = [];
      var caption = table.createCaption();
      caption.classList.add("a11y-only");
      caption.textContent = T.Sortable_columns;
      var headers = Array.from(table.querySelectorAll("th[data-sort-col]")).map(function(th) {
        var label = th.textContent.trim();
        var button = document.createElement("button");
        button.type = "button";
        button.title = T.Change_sorting;
        var text = document.createElement("span");
        text.classList.add("sort-caption");
        while (th.firstChild) {
          text.appendChild(th.firstChild);
        }
        button.appendChild(text);
        button.insertAdjacentHTML("beforeend", '<span class="sort-indicator" aria-hidden="true"><span class="btn cstyle action noborder notitle"><span><i class="fa-fw fas fa-sort"></i><span class="sort-rank"></span></span></span></span><span class="sort-state a11y-only"></span>');
        th.appendChild(button);
        return { th, button, col: parseInt(th.dataset.sortCol, 10), label };
      });
      wrapper.insertAdjacentHTML("beforeend", '<div class="actionbar"><span class="btn cstyle sort-reset-button action noborder notitle interactive"><button type="button" title="' + T.Reset_sorting + '" aria-label="' + T.Reset_sorting + '"><i class="fa-fw fas fa-undo-alt" aria-hidden="true"></i></button></span></div>');
      var reset = wrapper.querySelector(".sort-reset-button");
      var update = function() {
        groups.slice().sort(function(a, b) {
          for (var i = 0; i < keys.length; ++i) {
            var va = a.values[keys[i].col] || "";
            var vb = b.values[keys[i].col] || "";
            if (!va != !vb) {
              return va ? -1 : 1;
            }
            var result = compare(va, vb) * keys[i].dir;
            if (result) {
              return result;
            }
          }
          return a.index - b.index;
        }).forEach(function(g) {
          table.appendChild(g.group);
        });
        headers.forEach(function(header) {
          var k = keys.findIndex(function(key2) {
            return key2.col == header.col;
          });
          var key = keys[k];
          var icon = header.button.querySelector(".sort-indicator i");
          icon.classList.remove("fa-sort", "fa-sort-up", "fa-sort-down");
          icon.classList.add(!key ? "fa-sort" : key.dir > 0 ? "fa-sort-up" : "fa-sort-down");
          header.button.querySelector(".sort-rank").textContent = key && keys.length > 1 ? k + 1 : "";
          if (k == 0) {
            header.th.setAttribute("aria-sort", key.dir > 0 ? "ascending" : "descending");
          } else {
            header.th.removeAttribute("aria-sort");
          }
          header.button.querySelector(".sort-state").textContent = k > 0 ? (key.dir > 0 ? T.Sort_key_ascending : T.Sort_key_descending).replace("{0}", k + 1) : "";
        });
        reset.classList.toggle("sorted", keys.length > 0);
      };
      headers.forEach(function(header) {
        header.button.addEventListener("click", function() {
          var k = keys.findIndex(function(key) {
            return key.col == header.col;
          });
          var message = "";
          if (k == 0 && keys[0].dir > 0) {
            keys[0].dir = -1;
            message = T.Sorted_by_descending;
          } else if (k == 0) {
            keys.shift();
            message = T.Unsorted_by;
          } else {
            if (k > 0) {
              keys.splice(k, 1);
            }
            keys.unshift({ col: header.col, dir: 1 });
            message = T.Sorted_by_ascending;
          }
          update();
          showToast(
            message.replace("{0}", function() {
              return header.label;
            })
          );
        });
      });
      reset.querySelector("button").addEventListener("click", function() {
        var col = keys.length ? keys[0].col : -1;
        var primary = headers.find(function(header) {
          return header.col == col;
        });
        var focused = document.activeElement == this;
        keys = [];
        update();
        if (primary && focused) {
          primary.button.focus();
        }
        showToast(T.Sorting_reset);
      });
    });
  }

  // ns-hugo-imp:js/theme-defer/tabs.js
  function switchTab(tabGroup, tabId, button) {
    var holdButton = holdInPlace(button, function() {
      return animations.some(function(animation) {
        return animation.playState == "running";
      });
    });
    var activeText = function(panel) {
      return panel.querySelector(":scope > .tab-content-container > .tab-content.active > .tab-content-text");
    };
    var areas = Array.from(document.querySelectorAll('.tab-panel[data-tab-group="' + tabGroup + '"]')).map(function(panel) {
      var text = activeText(panel);
      return { panel, text, height: text ? text.getBoundingClientRect().height : 0 };
    });
    window.relearn.selectTab(tabGroup, tabId);
    notify(CONTENT_SHOWN);
    var animations = [];
    areas.forEach(function(area) {
      var text = activeText(area.panel);
      if (!text || !area.text || text == area.text || reducedmotion.matches) {
        return;
      }
      text.getAnimations().forEach(function(animation) {
        animation.cancel();
      });
      var height = text.getBoundingClientRect().height;
      if (height == area.height) {
        return;
      }
      animations.push(
        text.animate(
          [
            { height: area.height + "px", overflowY: "clip" },
            { height: height + "px", overflowY: "clip" }
          ],
          { duration: 175, easing: "ease" }
        )
      );
    });
    holdButton();
    storeTabSelection(tabGroup, tabId);
  }
  function storeTabSelection(tabGroup, tabId) {
    if (window.localStorage) {
      var selectionsJSON = window.localStorage.getItem(window.relearn.absBaseUri + "/tab-selections");
      if (selectionsJSON) {
        var tabSelections = JSON.parse(selectionsJSON);
      } else {
        var tabSelections = {};
      }
      tabSelections[tabGroup] = tabId;
      window.localStorage.setItem(window.relearn.absBaseUri + "/tab-selections", JSON.stringify(tabSelections));
    }
  }
  function handleTabs() {
    document.addEventListener("click", function(event) {
      var button = event.target.closest(".tab-nav-button[data-tab-item]");
      if (!button) {
        return;
      }
      var tabPanel = button.closest(".tab-panel[data-tab-group]");
      tabPanel && switchTab(tabPanel.dataset.tabGroup, button.dataset.tabItem, button);
    });
    document.addEventListener("beforematch", function(event) {
      var content = event.target.closest(".tab-content[data-tab-item]");
      var tabPanel = content && content.closest(".tab-panel[data-tab-group]");
      if (!tabPanel || content != event.target) {
        return;
      }
      window.relearn.selectTab(tabPanel.dataset.tabGroup, content.dataset.tabItem);
      notify(CONTENT_SHOWN);
      storeTabSelection(tabPanel.dataset.tabGroup, content.dataset.tabItem);
    });
    document.addEventListener("keydown", function(event) {
      if (event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }
      var button = event.target.closest(".tab-nav-button[data-tab-item]");
      var list = button && button.parentNode;
      if (!list) {
        return;
      }
      var buttons = Array.from(list.querySelectorAll(":scope > .tab-nav-button[data-tab-item]"));
      var index = buttons.indexOf(button);
      if (event.key == dir_key_start) {
        index = (index + buttons.length - 1) % buttons.length;
      } else if (event.key == dir_key_end) {
        index = (index + 1) % buttons.length;
      } else if (event.key == "Home") {
        index = 0;
      } else if (event.key == "End") {
        index = buttons.length - 1;
      } else {
        return;
      }
      event.preventDefault();
      buttons[index].focus();
      buttons[index].click();
    });
  }

  // ns-hugo-imp:js/theme-defer/details.js
  function handleExpanders() {
    document.addEventListener("click", function(event) {
      var label = event.target.closest("details.expand[name] > summary");
      if (!label) {
        return;
      }
      var duration = getComputedStyle(label.parentNode, "::details-content").transitionDuration.split(",").reduce(function(max, duration2) {
        return Math.max(max, parseFloat(duration2) * 1e3 || 0);
      }, 0);
      var end = 0;
      var holdLabel = holdInPlace(label, function() {
        end = end || performance.now() + duration + 50;
        return performance.now() < end;
      });
      requestAnimationFrame(holdLabel);
    });
  }
  function initDetails() {
    document.addEventListener(
      "toggle",
      function(event) {
        event.target.matches("details[open]") && notify(CONTENT_SHOWN);
      },
      true
    );
  }

  // ns-hugo-imp:js/theme-defer/image.js
  function imageKeyHandler(event) {
    var shown = document.querySelector(".lightbox-back:target");
    if (!shown) {
      return;
    }
    event.stopPropagation();
    if (event.key == "Escape") {
      shown.click();
    } else if (event.key == "Tab") {
      event.preventDefault();
      var close = shown.querySelector(".lightbox-close");
      close && close.focus();
    }
  }
  function initImage() {
    var openedHere = false;
    document.addEventListener("keydown", imageKeyHandler, true);
    document.querySelectorAll(".lightbox-back").forEach(function(e) {
      e.addEventListener("click", function(event) {
        event.preventDefault();
        var close = e.querySelector(".lightbox-close");
        var opener = close && document.querySelector(close.getAttribute("href"));
        if (openedHere) {
          history.back();
        } else if (close) {
          window.location.replace(close.getAttribute("href"));
          window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
        }
        setLightboxInert("image", null);
        opener && opener.focus();
      });
    });
    var syncShown = function() {
      var shown = document.querySelector(".lightbox-back:target");
      setLightboxInert("image", shown);
      shown && !shown.contains(document.activeElement) && shown.focus();
    };
    window.addEventListener("hashchange", function() {
      openedHere = !!document.querySelector(".lightbox-back:target");
      syncShown();
    });
    if (document.readyState == "complete") {
      syncShown();
    } else {
      window.addEventListener("load", syncShown);
    }
    window.addEventListener("beforeprint", function() {
      document.querySelectorAll(".lightbox-link[href]").forEach(function(e) {
        e.dataset.href = e.getAttribute("href");
        e.removeAttribute("href");
      });
    });
    window.addEventListener("afterprint", function() {
      document.querySelectorAll(".lightbox-link[data-href]").forEach(function(e) {
        e.setAttribute("href", e.dataset.href);
        delete e.dataset.href;
      });
    });
  }

  // ns-hugo-imp:js/theme-defer/mermaid.js
  function mermaidLightbox(box, show) {
    box.classList.toggle("lightbox", show);
    if (show) {
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
    } else {
      box.removeAttribute("role");
      box.removeAttribute("aria-modal");
    }
    setLightboxInert("graph", show ? box : null);
    var button = box.querySelector(".svg-lightbox-button button");
    if (button) {
      var label = show ? T.Close_graph : T.Enlarge_graph;
      button.setAttribute("title", label);
      button.setAttribute("aria-label", label);
      button.querySelector("i").className = "fa-fw fas " + (show ? "fa-compress" : "fa-expand");
    }
    return button;
  }
  var mermaidLightboxOpenedHere = false;
  function openMermaidLightbox(box) {
    mermaidLightbox(box, true);
    if (box.id) {
      mermaidLightboxOpenedHere = true;
      window.history.pushState(window.history.state, "", "#" + box.id);
    }
  }
  function closeMermaidLightbox() {
    var shown = document.querySelector(".mermaid.lightbox");
    if (!shown) {
      return;
    }
    var button = mermaidLightbox(shown, false);
    button && button.focus();
    if (!shown.id || window.location.hash != "#" + shown.id) {
      return;
    }
    if (mermaidLightboxOpenedHere) {
      window.history.back();
    } else {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
  }
  function syncMermaidLightbox() {
    var id = window.location.hash.slice(1);
    var target = !isPrint && id ? document.getElementById(id) : null;
    if (target && !target.matches(".mermaid-container > .mermaid.mermaid-render")) {
      target = null;
    }
    var shown = document.querySelector(".mermaid.lightbox");
    if (shown == target) {
      return;
    }
    var button = shown && mermaidLightbox(shown, false);
    if (target) {
      button = mermaidLightbox(target, true);
    }
    button && button.focus();
  }
  function mermaidLightboxKeyHandler(event) {
    var shown = document.querySelector(".mermaid.lightbox");
    if (!shown) {
      return;
    }
    if (event.key == "Escape") {
      event.stopPropagation();
      closeMermaidLightbox();
    } else if (event.key == "Tab") {
      event.preventDefault();
      event.stopPropagation();
      var stops = Array.from(shown.querySelectorAll(":scope > svg[tabindex], .actionbar button")).filter(function(e) {
        return e.getClientRects().length;
      });
      var index = stops.indexOf(document.activeElement);
      if (index == -1) {
        index = event.shiftKey ? 0 : -1;
      }
      var next = stops[(index + (event.shiftKey ? -1 : 1) + stops.length) % stops.length];
      next && next.focus();
    } else if (!shown.contains(event.target)) {
      event.stopPropagation();
    }
  }
  function mermaidLightboxClickHandler(event) {
    var shown = document.querySelector(".mermaid.lightbox");
    if (!shown || event.target != shown && shown.contains(event.target)) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    closeMermaidLightbox();
  }
  function mermaidPostRender(id) {
    var svgs = d3.selectAll("body:not(.print) .mermaid-container > .mermaid > #" + id);
    svgs.each(function() {
      var parent = this.parentElement;
      var reset = '<span class="btn cstyle svg-reset-button action noborder notitle interactive"><button type="button" title="' + T.Reset_view + '" aria-label="' + T.Reset_view + '"><i class="fa-fw fas fa-undo-alt" aria-hidden="true"></i></button></span>';
      var enlarge = '<span class="btn cstyle svg-lightbox-button action noborder notitle interactive"><button type="button" title="' + T.Enlarge_graph + '" aria-label="' + T.Enlarge_graph + '"><i class="fa-fw fas fa-expand" aria-hidden="true"></i></button></span>';
      parent.insertAdjacentHTML("beforeend", '<div class="actionbar">' + reset + enlarge + "</div>");
      var enlargeButton = parent.querySelector(".svg-lightbox-button button");
      enlargeButton.addEventListener("click", function() {
        if (parent.classList.contains("lightbox")) {
          closeMermaidLightbox();
        } else {
          openMermaidLightbox(parent);
        }
      });
      if (parent.classList.contains("lightbox")) {
        mermaidLightbox(parent, true);
        enlargeButton.focus();
      }
      var keepKey = function(event) {
        if (parent.classList.contains("lightbox")) {
          event.stopPropagation();
        }
      };
      this.addEventListener("keydown", keepKey);
      parent.querySelector(".actionbar").addEventListener("keydown", keepKey);
    });
    svgs = d3.selectAll("body:not(.print) .mermaid-container.zoomable > .mermaid > #" + id);
    svgs.each(function() {
      var parent = this.parentElement;
      var svg = d3.select(this);
      var viewBox = this.viewBox.baseVal;
      var naturalWidth = this.style.maxWidth || this.getAttribute("width") || "";
      if (viewBox && viewBox.width && parseFloat(naturalWidth) && !naturalWidth.endsWith("%")) {
        this.style.maxHeight = parseFloat(naturalWidth) * viewBox.height / viewBox.width + "px";
        this.style.maxWidth = "none";
        this.style.width = "100%";
        var container = parent.parentElement;
        var align = container.classList.contains("align-left") ? "xMin" : container.classList.contains("align-right") ? "xMax" : "xMid";
        this.setAttribute("preserveAspectRatio", align + "YMid meet");
      }
      svg.html("<g>" + svg.html() + "</g>");
      var inner = svg.select("*:scope > g");
      var wrapper = parent.querySelector(".svg-reset-button");
      var button = wrapper.querySelector("button");
      var zoom = d3.zoom().on("zoom", function(e) {
        inner.attr("transform", e.transform);
        if (e.transform.k == 1 && e.transform.x == 0 && e.transform.y == 0) {
          if (document.activeElement == button) {
            svg.node().focus();
          }
          wrapper.classList.remove("zoomed");
        } else {
          wrapper.classList.add("zoomed");
        }
      });
      button.addEventListener("click", function() {
        svg.transition().duration(350).call(zoom.transform, d3.zoomIdentity);
        showToast(T.View_reset);
      });
      svg.call(zoom);
      this.setAttribute("tabindex", "0");
      var panZoomKey = function(event) {
        if (event.altKey || event.ctrlKey || event.metaKey) {
          return;
        }
        var step = LINE_SCROLL / d3.zoomTransform(svg.node()).k;
        if (event.key == "ArrowLeft") {
          svg.call(zoom.translateBy, step, 0);
        } else if (event.key == "ArrowRight") {
          svg.call(zoom.translateBy, -step, 0);
        } else if (event.key == "ArrowUp") {
          svg.call(zoom.translateBy, 0, step);
        } else if (event.key == "ArrowDown") {
          svg.call(zoom.translateBy, 0, -step);
        } else if (event.key == "+" || event.key == "=") {
          svg.call(zoom.scaleBy, 1.25);
        } else if (event.key == "-") {
          svg.call(zoom.scaleBy, 0.8);
        } else {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
      };
      this.addEventListener("keydown", panZoomKey);
      parent.querySelector(".actionbar").addEventListener("keydown", panZoomKey);
    });
    notify(CONTENT_CHANGED);
  }
  var mermaidObserver = null;
  var mermaidQueue = [];
  var mermaidIsDrawing = false;
  var mermaidChannel = null;
  var mermaidIds = 0;
  function drawMermaidGraph(element) {
    var code = element.parentElement.querySelector(":scope > .mermaid-code");
    var source = code.textContent;
    element.dataset.processed = "true";
    var id = "mermaid-" + Date.now() + "-" + ++mermaidIds;
    var box = document.createElement("div");
    box.style.cssText = "position: absolute; top: 0; inset-inline-start: 0; visibility: hidden; width: " + element.offsetWidth + "px;";
    document.body.appendChild(box);
    return Promise.resolve().then(function() {
      if (mermaid.mermaidAPI) {
        return mermaid.render(id, source, box);
      }
      return mermaid.render(id, source, mermaid.detectType(source) == "gantt" ? { availableWidth: element.offsetWidth } : {});
    }).then(function(result) {
      if (code.textContent != source) {
        return;
      }
      element.innerHTML = result.svg;
      mermaidPostRender(id);
      if (result.bindFunctions) {
        result.bindFunctions(element);
      }
    }).finally(function() {
      box.remove();
    });
  }
  function drawMermaidNext(then) {
    var element = mermaidQueue.shift();
    while (element && element.dataset.processed) {
      element = mermaidQueue.shift();
    }
    if (!element) {
      element = document.querySelector(".mermaid.mermaid-render:not([data-processed])");
    }
    if (!element) {
      return false;
    }
    drawMermaidGraph(element).catch(function() {
    }).then(then);
    return true;
  }
  function drawMermaidQueue() {
    if (mermaidIsDrawing) {
      return;
    }
    mermaidIsDrawing = true;
    if (!mermaidChannel) {
      mermaidChannel = new MessageChannel();
    }
    var next = function() {
      mermaidIsDrawing = drawMermaidNext(function() {
        mermaidChannel.port2.postMessage(null);
      });
    };
    mermaidChannel.port1.onmessage = next;
    next();
  }
  function drawMermaidRest() {
    mermaidObserver && mermaidObserver.disconnect();
    mermaidQueue.length = 0;
    (function next() {
      drawMermaidNext(next);
    })();
  }
  function drawMermaid() {
    if (document.readyState != "complete") {
      window.addEventListener("load", drawMermaid, { once: true });
      return;
    }
    if (isPrint || !window.IntersectionObserver) {
      drawMermaidQueue();
      return;
    }
    mermaidObserver && mermaidObserver.disconnect();
    mermaidObserver = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
          if (!entry.isIntersecting) {
            return;
          }
          mermaidObserver.unobserve(entry.target);
          mermaidQueue.push(entry.target);
        });
        drawMermaidQueue();
      },
      // a viewport ahead of time, so scrolling and jumps to an anchor usually find
      // the graph drawn instead of having it grow into place under the reader
      { rootMargin: "100% 0px" }
    );
    document.querySelectorAll(".mermaid.mermaid-render:not([data-processed])").forEach(function(element) {
      mermaidObserver.observe(element);
    });
  }
  var mermaidInitialized = false;
  var mermaidConfig = null;
  function initMermaid(update, attrs) {
    if (!update) {
      var config = document.querySelector("#R-mermaid-page-config");
      if (config) {
        useMermaid(JSON.parse(config.dataset.mermaidInitialize));
      }
    }
    if (!mermaidConfig) {
      return;
    }
    var doBeside = true;
    var isImageRtl = isRtl;
    var decodeHTML = function(html) {
      var txt = document.createElement("textarea");
      txt.innerHTML = html;
      return txt.value;
    };
    var encodeHTML = function(text) {
      var html = document.createElement("textarea");
      html.textContent = text;
      return html.innerHTML;
    };
    var parseGraph = function(graph) {
      var YAML = 1;
      var INIT = 2;
      var GRAPH = 3;
      var d = /^(?:\s*[\n\r])*(?:-{3}(\s*[\n\r](?:.*?)[\n\r])-{3}(?:\s*[\n\r]+)+)?(?:\s*(?:%%\s*\{\s*\w+\s*:([^%]*?)%%\s*[\n\r]?))?(.*)$/s;
      var m = d.exec(graph);
      var yaml = {};
      var dir = {};
      var content = graph;
      if (m && m.length == 4) {
        yaml = m[YAML] ? loadYaml(m[YAML]) : yaml;
        dir = m[INIT] ? JSON.parse('{ "init": ' + m[INIT]).init : dir;
        content = m[GRAPH] ? m[GRAPH] : content;
      }
      var ret = { yaml, dir, content: content.trim() };
      return ret;
    };
    var serializeGraph = function(graph) {
      var yamlPart = "";
      if (Object.keys(graph.yaml).length) {
        yamlPart = "---\n" + jsyaml.dump(graph.yaml) + "---\n";
      }
      var dirPart = "";
      if (Object.keys(graph.dir).length) {
        dirPart = "%%{init: " + JSON.stringify(graph.dir) + "}%%\n";
      }
      return yamlPart + dirPart + graph.content;
    };
    var visibleGraphs = function(elements) {
      return new Set(Array.from(elements).filter((element) => element.offsetParent !== null));
    };
    var init_func = function(attrs2) {
      var is_initialized2 = false;
      var theme = attrs2.theme;
      var elements = document.querySelectorAll(".mermaid:not(svg)");
      var visible = visibleGraphs(elements);
      elements.forEach(function(element) {
        var parse = parseGraph(decodeHTML(element.innerHTML));
        if (parse.yaml.theme) {
          parse.yaml.relearn_user_theme = true;
        }
        if (parse.dir.theme) {
          parse.dir.relearn_user_theme = true;
        }
        if (!parse.yaml.relearn_user_theme && !parse.dir.relearn_user_theme) {
          parse.yaml.theme = theme;
        }
        is_initialized2 = true;
        var graph = encodeHTML(serializeGraph(parse));
        var new_element = document.createElement("div");
        var hasActionbarWrapper = element.classList.contains("actionbar-wrapper");
        Array.from(element.attributes).forEach(function(attr) {
          new_element.setAttribute(attr.name, attr.value);
          element.removeAttribute(attr.name);
        });
        new_element.classList.add("mermaid-container");
        new_element.classList.remove("mermaid");
        new_element.classList.remove("actionbar-wrapper");
        if (new_element.dataset.lightboxId) {
          element.id = new_element.dataset.lightboxId;
          delete new_element.dataset.lightboxId;
        }
        element.classList.add("mermaid");
        if (hasActionbarWrapper) {
          element.classList.add("actionbar-wrapper");
        }
        element.innerHTML = graph;
        if (visible.has(element)) {
          element.classList.add("mermaid-render");
        }
        new_element.innerHTML = '<div class="mermaid-code">' + graph + "</div>" + element.outerHTML;
        element.parentNode.replaceChild(new_element, element);
      });
      return is_initialized2;
    };
    var update_func = function(attrs2) {
      var is_initialized2 = false;
      var theme = attrs2.theme;
      var visible = visibleGraphs(document.querySelectorAll(".mermaid-container .mermaid:not(svg)"));
      document.querySelectorAll(".mermaid-container").forEach(function(e) {
        var element = e.querySelector(".mermaid");
        var code = e.querySelector(".mermaid-code");
        var parse = parseGraph(decodeHTML(code.innerHTML));
        if (element.classList.contains("mermaid-render")) {
          if (parse.yaml.relearn_user_theme || parse.dir.relearn_user_theme) {
            return;
          }
          if (parse.yaml.theme == theme || parse.dir.theme == theme) {
            return;
          }
        }
        if (visible.has(element)) {
          element.classList.add("mermaid-render");
        } else {
          element.classList.remove("mermaid-render");
          return;
        }
        is_initialized2 = true;
        parse.yaml.theme = theme;
        var graph = encodeHTML(serializeGraph(parse));
        element.removeAttribute("data-processed");
        code.innerHTML = graph;
      });
      return is_initialized2;
    };
    if (update && !mermaidInitialized) {
      return;
    }
    if (typeof mermaid == "undefined" || typeof mermaid.render == "undefined") {
      return;
    }
    if (!mermaidInitialized) {
      mermaidInitialized = true;
      bus.addEventListener(CONTENT_SHOWN, function() {
        initMermaid(true);
      });
      bus.addEventListener(COLORS_CHANGED, function() {
        initMermaid(true);
      });
      document.addEventListener("keydown", mermaidLightboxKeyHandler, true);
      document.addEventListener("click", mermaidLightboxClickHandler, true);
      window.addEventListener("hashchange", function() {
        syncMermaidLightbox();
        mermaidLightboxOpenedHere = !!document.querySelector(".mermaid.lightbox");
      });
      window.addEventListener("beforeprint", function() {
        if (!isPrint) {
          initMermaid(true, {
            theme: getColorValue("PRINT-MERMAID-theme")
          });
        }
        drawMermaidRest();
      });
      window.addEventListener("afterprint", function() {
        if (isPrint) {
          return;
        }
        setTimeout(function() {
          initMermaid(true);
        }, 0);
      });
    }
    attrs = attrs || {
      theme: getColorValue("MERMAID-theme")
    };
    if (update) {
      closeMermaidLightbox();
      notify(CONTENT_CHANGING);
    }
    var is_initialized = update ? update_func(attrs) : init_func(attrs);
    if (!update) {
      syncMermaidLightbox();
    }
    if (is_initialized) {
      mermaid.initialize(Object.assign({ securityLevel: "antiscript", startOnLoad: false }, mermaidConfig, { theme: attrs.theme }));
      drawMermaid();
    }
    if (update) {
      notify(CONTENT_CHANGED);
    }
  }
  var MERMAID_ICON = /(fa[bdklrs]?):fa-([\w-]+)/;
  function mermaidIcon(style, name, size, attrs) {
    var element = document.createElement("i");
    element.className = style + " fa-" + name;
    document.body.appendChild(element);
    var glyph = /^"([^"]+)"/.exec(getComputedStyle(element, "::before").content);
    var font = getComputedStyle(element);
    var family = font.fontFamily;
    var weight = font.fontWeight;
    element.remove();
    return glyph && { tag: "text", attrs: Object.assign({ "font-family": family, "font-weight": weight, "font-size": size, "text-anchor": "middle" }, attrs), children: [glyph[1]] };
  }
  var mermaidPlugin = {
    kind: "extension",
    id: "relearn",
    claims: ["icons", "callbacks"],
    // the icons in the text of a graph; one we don't know stays as it is written
    inline: [
      {
        pattern: MERMAID_ICON,
        box: function(source, request) {
          var match = MERMAID_ICON.exec(source);
          var size = request.font.size;
          var width = 1.25 * size;
          var baseline = 0.875 * size;
          var node = mermaidIcon(match[1], match[2], size, { x: width / 2, y: baseline });
          return node ? { width, height: size, baseline, node } : void 0;
        }
      }
    ],
    // the icons that are a shape of their own, like in a mindmap, drawn into a square
    glyphs: {
      glyph: function(name, request) {
        var match = /^(fa[bdklrs]?):(?:fa-)?([\w-]+)$/.exec(name);
        var size = request.size;
        return match ? mermaidIcon(match[1], match[2], 0.8 * size, { x: size / 2, y: 0.8 * size, fill: request.paint || "currentColor" }) : null;
      }
    },
    postParse: function(ast, context) {
      var callbacks = [];
      var collect = function(node) {
        if (node.callback) {
          callbacks.push(node.callback);
        }
        (node.children || []).forEach(collect);
      };
      if (context.securityLevel == "loose") {
        collect(ast);
      }
      context.state.callbacks = callbacks;
      return ast;
    },
    // called by the `bindFunctions` of a drawn graph
    afterMount: function(element, result, state) {
      (state.callbacks || []).forEach(function(callback) {
        callback.targets.forEach(function(id) {
          var args = callback.args === void 0 ? [id] : (callback.args.match(/"[^"]*"|[^,\s][^,]*/g) || []).map((arg) => arg.trim().replace(/^"(.*)"$/, "$1"));
          element.querySelectorAll('.node[data-id="' + CSS.escape(id) + '"]').forEach(function(node) {
            node.addEventListener("click", function() {
              var path = callback.name.split(".");
              var name = path.pop();
              var owner = path.reduce((object, key) => object?.[key], window);
              if (typeof owner?.[name] == "function") {
                owner[name](...args);
              }
            });
          });
        });
      });
    }
  };
  function useMermaid(config) {
    delete config.theme;
    mermaidConfig = config;
    if (typeof mermaid != "undefined" && typeof mermaid.render != "undefined") {
      mermaid.registerPlugins && mermaid.registerPlugins([mermaidPlugin]);
      mermaid.initialize(Object.assign({ securityLevel: "antiscript", startOnLoad: false }, config));
    }
  }

  // ns-hugo-imp:js/theme-defer/openapi.js
  var openapiStates = /* @__PURE__ */ new WeakMap();
  var openapiInitialized = false;
  function initOpenapi(update, attrs) {
    var config = document.querySelector("#R-openapi-page-config");
    if (!config) {
      return;
    }
    if (update && !openapiInitialized) {
      return;
    }
    if (!openapiInitialized) {
      openapiInitialized = true;
      bus.addEventListener(COLORS_CHANGED, function() {
        initOpenapi(true);
      });
      bus.addEventListener(SEARCH_MARKED, function(event) {
        openapiSearchRegex = event.detail.regex;
        markOpenapi();
      });
      window.addEventListener("beforeprint", function() {
        if (!isPrint) {
          initOpenapi(true);
        }
      });
      window.addEventListener("afterprint", function() {
        if (isPrint) {
          return;
        }
        setTimeout(function() {
          initOpenapi(true);
        }, 0);
      });
    }
    attrs = attrs || {};
    function loadStylesheet(root, url, integrity) {
      return new Promise(function(resolve) {
        var link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = url;
        if (integrity) {
          link.integrity = integrity;
        }
        link.addEventListener("load", function() {
          resolve(link);
        });
        link.addEventListener("error", function() {
          resolve(link);
        });
        root.appendChild(link);
      });
    }
    function renderOpenAPI(oc) {
      var print = isPrint || isPrintPreview;
      var swagger_theme = getColorValue(print ? "PRINT-OPENAPI-theme" : "OPENAPI-theme");
      var swagger_code_theme = getColorValue(print ? "PRINT-OPENAPI-CODE-theme" : "OPENAPI-CODE-theme");
      const openapiId = "relearn-swagger-ui";
      const openapiErrorClass = "sc-openapi-error";
      const openapiError = oc.previousElementSibling;
      if (openapiError && openapiError.classList.contains(openapiErrorClass)) {
        openapiError.remove();
      }
      var root = oc.shadowRoot;
      if (!root) {
        root = oc.attachShadow({ mode: "open" });
        root.addEventListener("click", function(event) {
          var expander = event.target.closest(".relearn-expander");
          if (!expander) {
            return;
          }
          event.preventDefault();
          expandOpenAPI(root, expander.dataset.expand == "true");
        });
        new MutationObserver(scheduleMarkOpenapi).observe(root, { childList: true, subtree: true, characterData: true });
      }
      var view = document.createElement("div");
      view.hidden = true;
      root.appendChild(view);
      var previous = openapiStates.get(oc) || {};
      var shown = previous.shown;
      if (previous.ui && !previous.print) {
        shown = previous.ui.getState().getIn(["layout", "shown"]);
      }
      var current = { ui: null, print, shown };
      openapiStates.set(oc, current);
      oc.dir = (oc.dataset.openapiDir ? oc.dataset.openapiDir == "rtl" : isRtl) ? "rtl" : "ltr";
      oc.classList.toggle("dark-mode", swagger_theme == "dark");
      loadStylesheet(view, config.dataset.openapiCssUrl, config.dataset.openapiCssIntegrity).then(function() {
        if (openapiStates.get(oc) !== current) {
          view.remove();
          return;
        }
        Array.from(root.children).forEach(function(child) {
          if (child !== view) {
            child.remove();
          }
        });
        view.hidden = false;
        [false, true].forEach(function(expand) {
          var expander = document.createElement("a");
          expander.classList.add("relearn-expander");
          expander.href = "";
          expander.dataset.expand = expand;
          expander.textContent = expand ? oc.dataset.openapiExpandAll || "Expand all" : oc.dataset.openapiCollapseAll || "Collapse all";
          view.appendChild(expander);
        });
        var mount = document.createElement("div");
        mount.id = openapiId;
        view.appendChild(mount);
        var options = {
          defaultModelsExpandDepth: 2,
          defaultModelExpandDepth: 2,
          docExpansion: isPrint || isPrintPreview ? "full" : "list",
          domNode: mount,
          filter: !(isPrint || isPrintPreview),
          layout: "BaseLayout",
          onComplete: function() {
            if (isPrint || isPrintPreview) {
              root.querySelectorAll(".model-container > .model-box > button[aria-expanded=false]").forEach(function(btn) {
                btn.click();
              });
            }
          },
          plugins: [SwaggerUIBundle.plugins.DownloadUrl],
          presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
          syntaxHighlight: {
            activated: true,
            theme: swagger_code_theme
          },
          validatorUrl: "none"
        };
        if (!oc.dataset.openapiSpec) {
          Object.assign(options, { url: oc.dataset.openapiUrl });
        }
        current.ui = SwaggerUIBundle(options);
        if (oc.dataset.openapiSpec) {
          current.ui.specActions.updateUrl("");
          current.ui.specActions.updateLoadingStatus("success");
          current.ui.specActions.updateSpec(oc.dataset.openapiSpec);
        }
        if (!print && shown) {
          shown.forEach(function(isShown, thing) {
            current.ui.layoutActions.show(thing && thing.toJS ? thing.toJS() : thing, isShown);
          });
        }
      }).catch(function(error) {
        const ed = document.createElement("div");
        ed.classList.add("sc-alert", "sc-alert-error", openapiErrorClass);
        ed.textContent = error;
        root.replaceChildren();
        oc.insertAdjacentElement("beforebegin", ed);
      });
    }
    function expandOpenAPI(doc, expand) {
      var current = expand ? "false" : "true";
      var clickAll = function(selector) {
        doc.querySelectorAll(selector).forEach(function(btn) {
          btn.click();
        });
      };
      clickAll(".expand-operation[aria-expanded=" + current + "]");
      clickAll(".models-control[aria-expanded=" + current + "]");
      clickAll(".opblock-summary-control[aria-expanded=" + current + "]");
      if (expand) {
        clickAll(".model-container > .model-box > button[aria-expanded=false]");
      } else {
        clickAll(".model-container > .model-box > .model-box > .model > span > button[aria-expanded=true]");
      }
    }
    document.querySelectorAll("pre.sc-openapi-spec").forEach(function(pre) {
      var oc = document.createElement("div");
      oc.classList.add("sc-openapi-container");
      for (var key in pre.dataset) {
        oc.dataset[key] = pre.dataset[key];
      }
      oc.dataset.openapiSpec = pre.textContent;
      pre.replaceWith(oc);
    });
    let divo = document.querySelectorAll(".sc-openapi-container");
    for (let i = 0; i < divo.length; i++) {
      renderOpenAPI(divo[i]);
    }
  }
  var openapiSearchRegex = null;
  function markOpenapi() {
    if (!window.Highlight || !CSS.highlights) {
      return;
    }
    var re = openapiSearchRegex;
    var ranges = [];
    if (re) {
      document.querySelectorAll(".sc-openapi-container").forEach(function(oc) {
        if (!oc.shadowRoot) {
          return;
        }
        var walker = document.createTreeWalker(oc.shadowRoot, NodeFilter.SHOW_TEXT);
        for (var node = walker.nextNode(); node; node = walker.nextNode()) {
          if (!node.parentElement || /^(script|style)$/i.test(node.parentElement.tagName)) {
            continue;
          }
          re.lastIndex = 0;
          for (var match = re.exec(node.data); match; match = re.exec(node.data)) {
            var range = new Range();
            range.setStart(node, match.index);
            range.setEnd(node, match.index + match[0].length);
            ranges.push(range);
          }
        }
      });
    }
    if (ranges.length) {
      CSS.highlights.set("relearn-search", new Highlight(...ranges));
    } else {
      CSS.highlights.delete("relearn-search");
    }
  }
  function scheduleMarkOpenapi() {
    if (scheduleMarkOpenapi.pending) {
      return;
    }
    scheduleMarkOpenapi.pending = true;
    requestAnimationFrame(function() {
      scheduleMarkOpenapi.pending = false;
      markOpenapi();
    });
  }

  // ns-hugo-imp:js/theme-defer/plural.js
  function pluralForm(forms, count) {
    if (typeof forms == "string") {
      return forms;
    }
    var rules = new Intl.PluralRules([document.documentElement.lang || "en", "en"]);
    var category = rules.select(count);
    var samples = Object.keys(forms);
    var sample = samples.find(function(n) {
      return rules.select(Number(n)) == category;
    });
    return forms[sample ?? samples.at(-1)];
  }

  // ns-hugo-imp:js/theme-defer/search.js
  function searchShortcutHandler(event) {
    if (!event.shiftKey && event.altKey && event.ctrlKey && !event.metaKey && event.which == 70) {
      showSearch();
    }
  }
  function showSearch() {
    var s = document.querySelector(".searchbox input.search-by");
    if (!s) {
      return;
    }
    var b = document.querySelector("body");
    if (s == document.activeElement) {
      if (b.classList.contains("sidebar-flyout")) {
        closeNav();
      }
      s.blur();
    } else {
      if (!b.classList.contains("sidebar-flyout")) {
        openNav();
      }
      s.focus();
    }
  }
  function searchValue() {
    return (window.sessionStorage.getItem(window.relearn.absBaseUri + "/search-value") ?? "").trim();
  }
  function searchMarks() {
    try {
      var terms = JSON.parse(window.sessionStorage.getItem(window.relearn.absBaseUri + "/search-marks"));
      return Array.isArray(terms) ? terms.filter((term) => Array.isArray(term) && typeof term[0] == "string" && Array.isArray(term[1]) && term[1].every((mark2) => typeof mark2 == "string")) : [];
    } catch (e) {
      return [];
    }
  }
  function searchRegex(flags) {
    var search = searchValue();
    var typed = search.split(" ").filter((word) => word.trim() != "");
    if (!typed.length) {
      return null;
    }
    var marks = (searchMarks().find((term) => term[0] == search) ?? [])[1] ?? [];
    var escape = (word) => word.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
    var longestFirst = (a, b) => b.length - a.length;
    var pattern = typed.sort(longestFirst).map(escape).join("|");
    if (marks.length) {
      pattern = "(?<![\\p{L}\\p{M}\\p{N}])(?:" + marks.slice().sort(longestFirst).map(escape).join("|") + ")(?![\\p{L}\\p{M}\\p{N}])|" + pattern;
    }
    return new RegExp(pattern, "iu" + (flags ?? ""));
  }
  window.relearn.setSearchMarks = function(value, marks) {
    value = value.trim();
    marks = marks.slice().sort();
    var terms = searchMarks();
    var known = (terms.find((term) => term[0] == value) ?? [])[1] ?? [];
    if (JSON.stringify(known) == JSON.stringify(marks)) {
      return false;
    }
    var others = terms.filter((term) => term[0] != value);
    terms = others.concat(marks.length ? [[value, marks]] : []);
    var key = window.relearn.absBaseUri + "/search-marks";
    terms = terms.slice(-20);
    for (; ; ) {
      try {
        window.sessionStorage.setItem(key, JSON.stringify(terms));
        break;
      } catch (e) {
        if (terms.length <= 1) {
          try {
            window.sessionStorage.setItem(key, JSON.stringify(others));
          } catch (e2) {
            try {
              window.sessionStorage.removeItem(key);
            } catch (e3) {
            }
          }
          break;
        }
        terms = terms.slice(1);
      }
    }
    if (searchValue() != value) {
      return false;
    }
    unmark();
    mark();
    scrollMarkedIntoView();
    announceMarked(value);
    return true;
  };
  function mark() {
    notify(SEARCH_MARKED, { regex: searchRegex("g") });
    var re = searchRegex();
    if (!re) {
      return;
    }
    var bodyInnerLinks = document.querySelectorAll("#R-main a:not(.lightbox-link):not(.btn):not(.lightbox-close)");
    for (var i = 0; i < bodyInnerLinks.length; i++) {
      bodyInnerLinks[i].classList.add("highlight");
    }
    var highlightableElements = document.querySelectorAll(".highlightable");
    highlight(highlightableElements, re, { element: "mark", className: "search" });
    var markedElements = document.querySelectorAll("mark.search");
    for (var i = 0; i < markedElements.length; i++) {
      var parent = markedElements[i].parentNode;
      while (parent && parent.classList) {
        if (parent.classList.contains("expand")) {
          if (!parent.classList.contains("expand-marked")) {
            parent.classList.add("expand-marked");
            parent.dataset.open = parent.open ? "true" : "false";
            parent.open = true;
          }
        }
        if (parent.tagName.toLowerCase() === "li" && parent.parentNode && parent.parentNode.tagName.toLowerCase() === "ul" && parent.parentNode.classList.contains("collapsible-menu")) {
          var toggleInputs = parent.querySelectorAll("input:not(.menu-marked)");
          if (toggleInputs.length) {
            toggleInputs[0].classList.add("menu-marked");
            toggleInputs[0].dataset.checked = toggleInputs[0].checked ? "true" : "false";
            toggleInputs[0].checked = true;
          }
        }
        parent = parent.parentNode;
      }
    }
  }
  window.relearn.markSearch = mark;
  function highlight(es, re, options) {
    var settings = {
      className: "highlight",
      element: "span"
    };
    Object.assign(settings, options);
    for (var i = 0; i < es.length; i++) {
      highlightNode(es[i], re, settings.element, settings.className);
    }
  }
  function highlightNode(node, re, nodeName, className) {
    if (node.nodeType === 3 && node.parentElement && node.parentElement.namespaceURI == "http://www.w3.org/1999/xhtml") {
      var match = node.data.match(re);
      if (match) {
        var highlight2 = document.createElement(nodeName || "span");
        highlight2.className = className || "highlight";
        var wordNode = node.splitText(match.index);
        wordNode.splitText(match[0].length);
        var wordClone = wordNode.cloneNode(true);
        highlight2.appendChild(wordClone);
        wordNode.parentNode.replaceChild(highlight2, wordNode);
        return 1;
      }
    } else if (node.nodeType === 1 && node.childNodes && // only element nodes that have children
    !/(script|style)/i.test(node.tagName) && // ignore script and style nodes
    !(node.tagName === nodeName.toUpperCase() && node.className === className)) {
      for (var i = 0; i < node.childNodes.length; i++) {
        i += highlightNode(node.childNodes[i], re, nodeName, className);
      }
    }
    return 0;
  }
  function unmark() {
    var markedElements = document.querySelectorAll("mark.search");
    for (var i = 0; i < markedElements.length; i++) {
      var parent = markedElements[i].parentNode;
      while (parent && parent.classList) {
        if (parent.tagName.toLowerCase() === "li" && parent.parentNode && parent.parentNode.tagName.toLowerCase() === "ul" && parent.parentNode.classList.contains("collapsible-menu")) {
          var toggleInputs = parent.querySelectorAll("input.menu-marked");
          if (toggleInputs.length) {
            toggleInputs[0].checked = toggleInputs[0].dataset.checked === "true";
            toggleInputs[0].dataset.checked = null;
            toggleInputs[0].classList.remove("menu-marked");
          }
        }
        if (parent.classList.contains("expand")) {
          if (parent.classList.contains("expand-marked")) {
            parent.open = parent.dataset.open === "true";
            parent.dataset.open = null;
            parent.classList.remove("expand-marked");
          }
        }
        parent = parent.parentNode;
      }
    }
    var highlighted = document.querySelectorAll(".highlightable");
    unhighlight(highlighted, { element: "mark", className: "search" });
    notify(SEARCH_MARKED, { regex: searchRegex("g") });
  }
  function unhighlight(es, options) {
    var settings = {
      className: "highlight",
      element: "span"
    };
    Object.assign(settings, options);
    for (var i = 0; i < es.length; i++) {
      var highlightedElements = es[i].querySelectorAll(settings.element + "." + settings.className);
      for (var j = 0; j < highlightedElements.length; j++) {
        var parent = highlightedElements[j].parentNode;
        parent.replaceChild(highlightedElements[j].firstChild, highlightedElements[j]);
        parent.normalize();
      }
    }
  }
  function elementContains(regex, e) {
    if (!e) {
      return [];
    }
    var nodes = [];
    var tree = document.createTreeWalker(
      e,
      4,
      // NodeFilter.SHOW_TEXT
      function(node2) {
        return regex.test(node2.data);
      },
      false
    );
    var node = null;
    while (node = tree.nextNode()) {
      nodes.push(node.parentElement);
    }
    return nodes;
  }
  function searchInputHandler(value) {
    window.sessionStorage.removeItem(window.relearn.absBaseUri + "/search-value");
    unmark();
    if (value.length) {
      storeInSession(window.relearn.absBaseUri + "/search-value", value);
      mark();
      scrollMarkedIntoView();
    }
    announceMarked(value);
  }
  function scrollMarkedIntoView() {
    var wrapper = document.querySelector("#R-content-wrapper");
    var marked = wrapper && wrapper.querySelector("mark.search");
    if (!marked) {
      return;
    }
    var port = wrapper.getBoundingClientRect();
    var box = marked.getBoundingClientRect();
    if (box.top >= port.top && box.bottom <= port.bottom) {
      return;
    }
    wrapper.scrollTop += box.top - port.top - (port.height - box.height) / 2;
  }
  var announceMarkedTimer;
  function announceMarked(search, delay = 1e3) {
    clearTimeout(announceMarkedTimer);
    if (!search.length || document.querySelector("#R-searchresults")) {
      return;
    }
    announceMarkedTimer = setTimeout(function() {
      var count = document.querySelectorAll("#R-main mark.search").length;
      if (count) {
        showToast(
          pluralForm(T.N_matches_on_page, count).replace("{1}", count).replace("{0}", function() {
            return search;
          })
        );
      }
    }, delay);
  }
  function loadSearch() {
    var script = document.querySelector("#R-search-page-config");
    if (!script || script.hasAttribute("src") || !script.dataset.src) {
      return;
    }
    if (script.dataset.integrity) {
      script.integrity = script.dataset.integrity;
    }
    script.src = script.dataset.src;
  }
  function initSearch() {
    if (!isPrint) {
      document.addEventListener("keydown", searchShortcutHandler);
    }
    document.querySelectorAll(".searchbox input.search-by").forEach(function(box) {
      if (box == document.activeElement) {
        loadSearch();
      }
      box.addEventListener("focus", loadSearch, { once: true });
    });
    bus.addEventListener(CONTENT_CHANGING, unmark);
    bus.addEventListener(CONTENT_CHANGED, mark);
    bus.addEventListener(NO_SCROLL_POSITION, function() {
      var re = document.querySelector("#R-searchresults") ? null : searchRegex();
      if (!re) {
        return;
      }
      var found = elementContains(re, elc);
      var searchedElem = found.length && found[0];
      if (searchedElem) {
        searchedElem.scrollIntoView();
        var scrolledY = window.scrollY;
        if (scrolledY) {
          window.scroll(0, scrolledY - 125);
        }
      }
    });
    var inputs = document.querySelectorAll("input.search-by");
    inputs.forEach(function(e) {
      e.addEventListener("keydown", function(event) {
        if (event.key == "Escape") {
          var input = event.target;
          if (!searchValue()) {
            input.blur();
          }
          searchInputHandler("");
          inputs.forEach(function(e2) {
            e2.value = "";
          });
        }
      });
      e.addEventListener("input", function(event) {
        var input = event.target;
        var value2 = input.value;
        searchInputHandler(value2);
        inputs.forEach(function(e2) {
          if (e2 != input) {
            e2.value = value2;
          }
        });
      });
    });
    document.querySelectorAll("[data-search-clear]").forEach(function(e) {
      e.addEventListener("click", function() {
        inputs.forEach(function(e2) {
          e2.value = "";
          e2.dispatchEvent(new Event("input"));
        });
        window.sessionStorage.removeItem(window.relearn.absBaseUri + "/search-value");
        unmark();
      });
    });
    var urlParams = new URLSearchParams(window.location.search);
    var value = urlParams.get("search-by");
    if (value) {
      storeInSession(window.relearn.absBaseUri + "/search-value", value);
      mark();
    }
    var search = value || window.sessionStorage.getItem(window.relearn.absBaseUri + "/search-value");
    if (search) {
      inputs.forEach(function(e) {
        e.value = search;
        e.dispatchEvent(new Event("input"));
      });
      announceMarked(search, 500);
    }
    window.relearn.isSearchInterfaceReady = true;
    window.relearn.executeInitialSearch && window.relearn.executeInitialSearch();
  }

  // ns-hugo-imp:js/theme-defer/a11y.js
  function initOverflowTitle() {
    document.addEventListener("pointerover", function(event) {
      var e = event.target.closest("[data-overflow-title]");
      if (!e) {
        return;
      }
      if (e.scrollWidth > e.clientWidth) {
        e.setAttribute("title", e.dataset.overflowTitle);
      } else {
        e.removeAttribute("title");
      }
    });
  }
  function initIcons() {
    document.querySelectorAll('i[class*="fa-"]:not([aria-hidden]):not([aria-label]):not([role]):not([title])').forEach(function(e) {
      e.setAttribute("aria-hidden", "true");
    });
  }
  function initEdits() {
    var texts = {
      "--ins-start-text": T.Inserted_text_start,
      "--ins-end-text": T.Inserted_text_end,
      "--del-start-text": T.Deleted_text_start,
      "--del-end-text": T.Deleted_text_end
    };
    Object.keys(texts).forEach(function(name) {
      document.documentElement.style.setProperty(name, JSON.stringify(" " + texts[name] + " "));
    });
  }

  // ns-hugo-imp:js/theme-defer/print.js
  function initPrintLinks() {
    if (!isPrint) {
      return;
    }
    var getKey = function(url) {
      return url.replace(/\/index\.html$/, "/");
    };
    var articles = document.querySelectorAll("article[data-r-url]");
    var pages = /* @__PURE__ */ new Map();
    articles.forEach(function(article) {
      pages.set(getKey(new URL(article.dataset.rUrl, document.baseURI).href), article);
    });
    var anchors = /* @__PURE__ */ new Map();
    var getAnchor = function(e) {
      if (e.id && document.getElementById(e.id) == e) {
        return e.id;
      }
      if (!anchors.has(e)) {
        var id = "R-print-" + anchors.size;
        anchors.set(e, id);
        if (e.id) {
          var anchor = document.createElement("span");
          anchor.id = id;
          e.prepend(anchor);
        } else {
          e.id = id;
        }
      }
      return anchors.get(e);
    };
    articles.forEach(function(article) {
      article.querySelectorAll("a[href]:not(svg *)").forEach(function(link) {
        var isLocal = link.getAttribute("href").startsWith("#");
        var parts = link.href.split("#");
        var page = isLocal ? article : pages.get(getKey(parts[0]));
        var id = parts[1];
        if (!page || isLocal && !id) {
          return;
        }
        try {
          id = id && decodeURIComponent(id);
        } catch (e) {
        }
        var target = id ? page.querySelector("#" + CSS.escape(id)) : page;
        if (target) {
          link.setAttribute("href", "#" + encodeURIComponent(getAnchor(target)));
          link.removeAttribute("target");
        }
      });
    });
  }
  function initPrintLogo() {
    var logo = document.querySelector("#R-logo");
    if (!logo) {
      return;
    }
    logo.querySelectorAll('img[loading="lazy"]:not([data-r-logo-variant]:not([data-r-logo-print]) img)').forEach(function(img) {
      img.loading = "eager";
    });
    var topbar = document.querySelector("#R-topbar");
    if (!topbar || !logo.closest("#R-sidebar")) {
      return;
    }
    var copyLogo = function() {
      var copy2 = logo.cloneNode(true);
      var suffix = "-R-print";
      var parts = copy2.querySelectorAll("svg[id], svg [id]");
      if (!parts.length) {
        return copy2;
      }
      var ids = Array.from(parts).map(function(e) {
        var id = e.id;
        e.id = id + suffix;
        return id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      });
      var reference = new RegExp("#(" + ids.join("|") + ")(?![\\w-])", "g");
      copy2.querySelectorAll("svg, svg *").forEach(function(e) {
        Array.from(e.attributes).forEach(function(a) {
          var value = a.value.replace(reference, "#$1" + suffix);
          if (value != a.value) {
            a.value = value;
          }
        });
        if (e.localName == "style") {
          e.textContent = e.textContent.replace(reference, "#$1" + suffix);
        }
      });
      return copy2;
    };
    var copy = null;
    window.addEventListener("beforeprint", function() {
      copy = copy || topbar.insertBefore(copyLogo(), topbar.firstChild);
    });
    window.addEventListener("afterprint", function() {
      copy && copy.remove();
      copy = null;
    });
  }

  // <stdin>
  ready(function() {
    initTopbar();
    initIcons();
    initArrowVerticalNav();
    initArrowHorizontalNav();
    handleHistoryClearer();
    handleMenuSelectKeys();
    handleLanguageSwitcher();
    handleVariantSwitcher();
    handleVersionSwitcher();
    initMermaid();
    initOpenapi();
    initMenuScrollbar();
    initOverlays();
    initAnchorClipboard();
    initCodeClipboard();
    initSortableTables();
    handleTabs();
    handleExpanders();
    handleTopbarButtons();
    initSwipeHandler();
    initHistory();
    initSearch();
    initImage();
    initDetails();
    initOverflowTitle();
    initScrollPositionSaver();
    initEdits();
    initPrintLinks();
    initPrintLogo();
    initToast();
  });
})();
