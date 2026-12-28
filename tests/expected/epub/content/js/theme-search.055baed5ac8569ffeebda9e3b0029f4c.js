(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ns-hugo-imp:js/auto-complete/auto-complete.js
  var require_auto_complete = __commonJS({
    "ns-hugo-imp:js/auto-complete/auto-complete.js"(exports, module) {
      var autoComplete2 = /* @__PURE__ */ (function() {
        var instances = 0;
        function autoComplete3(options) {
          if (!document.querySelector) return;
          function hasClass(el, className) {
            return el.classList ? el.classList.contains(className) : new RegExp("\\b" + className + "\\b").test(el.className);
          }
          function addEvent(el, type, handler) {
            if (el.attachEvent) el.attachEvent("on" + type, handler);
            else el.addEventListener(type, handler);
          }
          function removeEvent(el, type, handler) {
            if (el.detachEvent) el.detachEvent("on" + type, handler);
            else el.removeEventListener(type, handler);
          }
          function live(elClass, event, cb, context) {
            addEvent(context || document, event, function(e) {
              var found, el = e.target || e.srcElement;
              while (el && !(found = hasClass(el, elClass))) el = el.parentElement;
              if (found) cb.call(el, e);
            });
          }
          var o = {
            selector: 0,
            source: 0,
            minChars: 3,
            delay: 150,
            offsetLeft: 0,
            offsetTop: 1,
            cache: 1,
            menuClass: "",
            selectorToInsert: 0,
            renderItem: function(item, search2) {
              search2 = search2.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
              var re = new RegExp("(" + search2.split(" ").join("|") + ")", "gi");
              return '<div class="autocomplete-suggestion" data-val="' + item + '">' + item.replace(re, "<b>$1</b>") + "</div>";
            },
            onSelect: function(e, term, item) {
            },
            onUpdate: function(term) {
            }
          };
          for (var k in options) {
            if (options.hasOwnProperty(k)) o[k] = options[k];
          }
          var elems = typeof o.selector == "object" ? [o.selector] : document.querySelectorAll(o.selector);
          for (var i = 0; i < elems.length; i++) {
            var that = elems[i];
            that.sc = document.createElement("div");
            that.sc.className = "autocomplete-suggestions " + o.menuClass;
            that.autocompleteAttr = that.getAttribute("autocomplete");
            that.setAttribute("autocomplete", "off");
            that.cache = /* @__PURE__ */ Object.create(null);
            that.last_val = "";
            that.sc.id = "autocomplete-" + ++instances + "-suggestions";
            that.sc.setAttribute("role", "listbox");
            var label = that.getAttribute("aria-label") || (that.labels && that.labels.length ? that.labels[0].textContent.replace(/^\s+|\s+$/g, "") : "");
            if (label) that.sc.setAttribute("aria-label", label);
            that.setAttribute("role", "combobox");
            that.setAttribute("aria-autocomplete", "list");
            that.setAttribute("aria-controls", that.sc.id);
            that.setAttribute("aria-expanded", "false");
            var hide = function() {
              that.sc.style.display = "none";
              that.setAttribute("aria-expanded", "false");
              that.removeAttribute("aria-activedescendant");
            };
            var clear = function() {
              that.sc.innerHTML = "";
              hide();
            };
            var select = function(el) {
              el.className += " selected";
              el.setAttribute("aria-selected", "true");
              that.setAttribute("aria-activedescendant", el.id);
            };
            var deselect = function(el) {
              el.className = el.className.replace("selected", "");
              el.setAttribute("aria-selected", "false");
              if (that.getAttribute("aria-activedescendant") == el.id) that.removeAttribute("aria-activedescendant");
            };
            var parentElement;
            if (typeof o.selectorToInsert === "string") {
              var insertInto = that.closest(o.selectorToInsert) || document.querySelector(o.selectorToInsert);
              if (insertInto instanceof HTMLElement) parentElement = insertInto;
            }
            that.updateSC = function(resize, next) {
              var rect = that.getBoundingClientRect();
              var parentOffsetLeft = 0;
              var parentOffsetTop = 0;
              var pageXOffset = 0;
              var pageYOffset = 0;
              if (parentElement != false) {
                parentOffsetLeft = parentElement.getBoundingClientRect().left;
                parentOffsetTop = parentElement.getBoundingClientRect().top;
              } else {
                pageXOffset = window.pageXOffset || document.documentElement.scrollLeft;
                pageYOffset = window.pageYOffset || document.documentElement.scrollTop;
              }
              if (!resize) {
                that.sc.style.display = "block";
                that.setAttribute("aria-expanded", "true");
                fit();
                that.sc.maxHeight = parseInt((window.getComputedStyle ? getComputedStyle(that.sc, null) : that.sc.currentStyle).maxHeight);
                if (!that.sc.suggestionHeight) that.sc.suggestionHeight = that.sc.querySelector(".autocomplete-suggestion").offsetHeight;
                if (that.sc.suggestionHeight)
                  if (!next) that.sc.scrollTop = 0;
                  else {
                    var scrTop = that.sc.scrollTop, selTop = next.getBoundingClientRect().top - that.sc.getBoundingClientRect().top;
                    if (selTop + that.sc.suggestionHeight - that.sc.maxHeight > 0)
                      that.sc.scrollTop = selTop + that.sc.suggestionHeight + scrTop - that.sc.maxHeight;
                    else if (selTop < 0)
                      that.sc.scrollTop = selTop + scrTop;
                  }
              } else if (that.sc.style.display == "block") fit();
            };
            var fit = function() {
              var viewport = window.visualViewport;
              that.sc.style.setProperty("--autocomplete-visible-height", Math.floor(viewport.offsetTop + viewport.height - that.sc.getBoundingClientRect().top) + "px");
            };
            addEvent(window, "resize", that.updateSC);
            addEvent(window.visualViewport, "resize", that.updateSC);
            addEvent(window.visualViewport, "scroll", that.updateSC);
            if (parentElement) {
              parentElement.appendChild(that.sc);
            } else {
              document.body.appendChild(that.sc);
            }
            live("autocomplete-suggestion", "mouseleave", function(e) {
              var sel = that.sc.querySelector(".autocomplete-suggestion.selected");
              if (sel) setTimeout(function() {
                deselect(sel);
              }, 20);
            }, that.sc);
            live("autocomplete-suggestion", "mouseover", function(e) {
              var sel = that.sc.querySelector(".autocomplete-suggestion.selected");
              if (sel) deselect(sel);
              select(this);
            }, that.sc);
            live("autocomplete-suggestion", "mousedown", function(e) {
              if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
              if (hasClass(this, "autocomplete-suggestion")) {
                var v = this.getAttribute("data-val");
                if (v !== null) that.value = v;
                o.onSelect(e, v, this);
                hide();
              }
            }, that.sc);
            that.blurHandler = function() {
              try {
                var over_sb = document.querySelector(".autocomplete-suggestions:hover");
              } catch (e) {
                var over_sb = 0;
              }
              if (!over_sb) {
                that.last_val = that.value;
                hide();
                setTimeout(function() {
                  hide();
                }, 350);
              } else if (that !== document.activeElement) setTimeout(function() {
                that.focus();
              }, 20);
            };
            addEvent(that, "blur", that.blurHandler);
            var suggest2 = function(data, val) {
              if (val === void 0) val = that.value;
              that.cache[val] = data;
              if (val != that.value || that !== document.activeElement) return;
              if (data.length && val.length >= o.minChars) {
                var s = "";
                for (var i2 = 0; i2 < data.length; i2++) s += o.renderItem(data[i2], val);
                that.sc.innerHTML = s;
                var items = that.sc.querySelectorAll(".autocomplete-suggestion");
                for (var j = 0; j < items.length; j++) {
                  items[j].id = that.sc.id + "-" + j;
                  items[j].setAttribute("role", "option");
                  items[j].setAttribute("aria-selected", "false");
                }
                that.removeAttribute("aria-activedescendant");
                that.updateSC(0);
              } else
                clear();
              o.onUpdate(val);
            };
            that.keydownHandler = function(e) {
              var key = window.event ? e.keyCode : e.which;
              if ((key == 40 || key == 38) && that.sc.innerHTML) {
                e.preventDefault();
                var next, sel = that.sc.querySelector(".autocomplete-suggestion.selected");
                if (!sel) {
                  next = key == 40 ? that.sc.querySelector(".autocomplete-suggestion") : that.sc.childNodes[that.sc.childNodes.length - 1];
                  select(next);
                  if (next.getAttribute("data-val")) that.value = next.getAttribute("data-val");
                } else {
                  next = key == 40 ? sel.nextSibling : sel.previousSibling;
                  if (next) {
                    deselect(sel);
                    select(next);
                    if (next.getAttribute("data-val")) that.value = next.getAttribute("data-val");
                  } else {
                    deselect(sel);
                    that.value = that.last_val;
                    next = 0;
                  }
                }
                that.updateSC(0, next);
                return false;
              } else if (key == 27) {
                if (that.sc.style.display != "none") {
                  e.preventDefault();
                  e.stopImmediatePropagation();
                  hide();
                  var sel = that.sc.querySelector(".autocomplete-suggestion.selected");
                  if (sel) {
                    that.focus();
                  }
                } else {
                  that.value = "";
                  clear();
                  o.onUpdate("");
                }
              } else if (key == 13 || key == 9) {
                var sel = that.sc.querySelector(".autocomplete-suggestion.selected");
                if (sel && that.sc.style.display != "none") {
                  o.onSelect(e, sel.getAttribute("data-val"), sel);
                  setTimeout(function() {
                    hide();
                  }, 20);
                }
              }
            };
            addEvent(that, "keydown", that.keydownHandler);
            that.keyupHandler = function(e) {
              var key = window.event ? e.keyCode : e.which;
              if (!key || (key < 35 || key > 40) && key != 13 && key != 27) {
                var val = that.value;
                if (val.length >= o.minChars) {
                  if (val != that.last_val) {
                    that.last_val = val;
                    clearTimeout(that.timer);
                    if (o.cache && val in that.cache) {
                      suggest2(that.cache[val]);
                      return;
                    }
                    that.timer = setTimeout(function() {
                      o.source(val, function(data) {
                        suggest2(data, val);
                      });
                    }, o.delay);
                  }
                } else {
                  that.last_val = val;
                  clear();
                  o.onUpdate(val);
                }
              }
            };
            addEvent(that, "keyup", that.keyupHandler);
            that.inputHandler = function(e) {
              if (e.isTrusted || !that.value) that.keyupHandler(e);
            };
            addEvent(that, "input", that.inputHandler);
            that.focusHandler = function(e) {
              that.last_val = "\n";
              that.keyupHandler(e);
            };
            addEvent(that, "focus", that.focusHandler);
          }
          this.destroy = function() {
            for (var i2 = 0; i2 < elems.length; i2++) {
              var that2 = elems[i2];
              removeEvent(window, "resize", that2.updateSC);
              removeEvent(window.visualViewport, "resize", that2.updateSC);
              removeEvent(window.visualViewport, "scroll", that2.updateSC);
              removeEvent(that2, "blur", that2.blurHandler);
              removeEvent(that2, "focus", that2.focusHandler);
              removeEvent(that2, "keydown", that2.keydownHandler);
              removeEvent(that2, "keyup", that2.keyupHandler);
              removeEvent(that2, "input", that2.inputHandler);
              if (that2.autocompleteAttr)
                that2.setAttribute("autocomplete", that2.autocompleteAttr);
              else
                that2.removeAttribute("autocomplete");
              try {
                that2.sc.parentNode.removeChild(that2.sc);
              } catch (error) {
                console.log("Destroying error: can't find target selector", error);
                throw error;
              }
              that2 = null;
            }
          };
        }
        return autoComplete3;
      })();
      (function() {
        if (typeof define === "function" && define.amd)
          define("autoComplete", function() {
            return autoComplete2;
          });
        else if (typeof module !== "undefined" && module.exports)
          module.exports = autoComplete2;
        else
          window.autoComplete = autoComplete2;
      })();
    }
  });

  // ns-hugo-imp:js/lunr/lunr.min.js
  var require_lunr_min = __commonJS({
    "ns-hugo-imp:js/lunr/lunr.min.js"(exports, module) {
      !(function() {
        var e = function(t) {
          var r = new e.Builder();
          return r.pipeline.add(e.trimmer, e.stopWordFilter, e.stemmer), r.searchPipeline.add(e.stemmer), t.call(r, r), r.build();
        };
        e.version = "2.3.9", e.utils = {}, e.utils.warn = /* @__PURE__ */ (function(e2) {
          return function(t) {
            e2.console && console.warn && console.warn(t);
          };
        })(this), e.utils.asString = function(e2) {
          return void 0 === e2 || null === e2 ? "" : e2.toString();
        }, e.utils.clone = function(e2) {
          if (null === e2 || void 0 === e2) return e2;
          for (var t = /* @__PURE__ */ Object.create(null), r = Object.keys(e2), i = 0; i < r.length; i++) {
            var n = r[i], s = e2[n];
            if (Array.isArray(s)) t[n] = s.slice();
            else {
              if ("string" != typeof s && "number" != typeof s && "boolean" != typeof s) throw new TypeError("clone is not deep and does not support nested objects");
              t[n] = s;
            }
          }
          return t;
        }, e.FieldRef = function(e2, t, r) {
          this.docRef = e2, this.fieldName = t, this._stringValue = r;
        }, e.FieldRef.joiner = "/", e.FieldRef.fromString = function(t) {
          var r = t.indexOf(e.FieldRef.joiner);
          if (r === -1) throw "malformed field ref string";
          var i = t.slice(0, r), n = t.slice(r + 1);
          return new e.FieldRef(n, i, t);
        }, e.FieldRef.prototype.toString = function() {
          return void 0 == this._stringValue && (this._stringValue = this.fieldName + e.FieldRef.joiner + this.docRef), this._stringValue;
        }, e.Set = function(e2) {
          if (this.elements = /* @__PURE__ */ Object.create(null), e2) {
            this.length = e2.length;
            for (var t = 0; t < this.length; t++) this.elements[e2[t]] = true;
          } else this.length = 0;
        }, e.Set.complete = { intersect: function(e2) {
          return e2;
        }, union: function() {
          return this;
        }, contains: function() {
          return true;
        } }, e.Set.empty = { intersect: function() {
          return this;
        }, union: function(e2) {
          return e2;
        }, contains: function() {
          return false;
        } }, e.Set.prototype.contains = function(e2) {
          return !!this.elements[e2];
        }, e.Set.prototype.intersect = function(t) {
          var r, i, n, s = [];
          if (t === e.Set.complete) return this;
          if (t === e.Set.empty) return t;
          this.length < t.length ? (r = this, i = t) : (r = t, i = this), n = Object.keys(r.elements);
          for (var o = 0; o < n.length; o++) {
            var a = n[o];
            a in i.elements && s.push(a);
          }
          return new e.Set(s);
        }, e.Set.prototype.union = function(t) {
          return t === e.Set.complete ? e.Set.complete : t === e.Set.empty ? this : new e.Set(Object.keys(this.elements).concat(Object.keys(t.elements)));
        }, e.idf = function(e2, t) {
          var r = 0;
          for (var i in e2) "_index" != i && (r += Object.keys(e2[i]).length);
          var n = (t - r + 0.5) / (r + 0.5);
          return Math.log(1 + Math.abs(n));
        }, e.Token = function(e2, t) {
          this.str = e2 || "", this.metadata = t || {};
        }, e.Token.prototype.toString = function() {
          return this.str;
        }, e.Token.prototype.update = function(e2) {
          return this.str = e2(this.str, this.metadata), this;
        }, e.Token.prototype.clone = function(t) {
          return t = t || function(e2) {
            return e2;
          }, new e.Token(t(this.str, this.metadata), this.metadata);
        }, e.tokenizer = function(t, r) {
          if (null == t || void 0 == t) return [];
          if (Array.isArray(t)) return t.map(function(t2) {
            return new e.Token(e.utils.asString(t2).toLowerCase(), e.utils.clone(r));
          });
          for (var i = t.toString().toLowerCase(), n = i.length, s = [], o = 0, a = 0; o <= n; o++) {
            var u = i.charAt(o), l = o - a;
            if (u.match(e.tokenizer.separator) || o == n) {
              if (l > 0) {
                var c = e.utils.clone(r) || {};
                c.position = [a, l], c.index = s.length, s.push(new e.Token(i.slice(a, o), c));
              }
              a = o + 1;
            }
          }
          return s;
        }, e.tokenizer.separator = /[\s\-]+/, e.Pipeline = function() {
          this._stack = [];
        }, e.Pipeline.registeredFunctions = /* @__PURE__ */ Object.create(null), e.Pipeline.registerFunction = function(t, r) {
          r in this.registeredFunctions && e.utils.warn("Overwriting existing registered function: " + r), t.label = r, e.Pipeline.registeredFunctions[t.label] = t;
        }, e.Pipeline.warnIfFunctionNotRegistered = function(t) {
          var r = t.label && t.label in this.registeredFunctions;
          r || e.utils.warn("Function is not registered with pipeline. This may cause problems when serialising the index.\n", t);
        }, e.Pipeline.load = function(t) {
          var r = new e.Pipeline();
          return t.forEach(function(t2) {
            var i = e.Pipeline.registeredFunctions[t2];
            if (!i) throw new Error("Cannot load unregistered function: " + t2);
            r.add(i);
          }), r;
        }, e.Pipeline.prototype.add = function() {
          var t = Array.prototype.slice.call(arguments);
          t.forEach(function(t2) {
            e.Pipeline.warnIfFunctionNotRegistered(t2), this._stack.push(t2);
          }, this);
        }, e.Pipeline.prototype.after = function(t, r) {
          e.Pipeline.warnIfFunctionNotRegistered(r);
          var i = this._stack.indexOf(t);
          if (i == -1) throw new Error("Cannot find existingFn");
          i += 1, this._stack.splice(i, 0, r);
        }, e.Pipeline.prototype.before = function(t, r) {
          e.Pipeline.warnIfFunctionNotRegistered(r);
          var i = this._stack.indexOf(t);
          if (i == -1) throw new Error("Cannot find existingFn");
          this._stack.splice(i, 0, r);
        }, e.Pipeline.prototype.remove = function(e2) {
          var t = this._stack.indexOf(e2);
          t != -1 && this._stack.splice(t, 1);
        }, e.Pipeline.prototype.run = function(e2) {
          for (var t = this._stack.length, r = 0; r < t; r++) {
            for (var i = this._stack[r], n = [], s = 0; s < e2.length; s++) {
              var o = i(e2[s], s, e2);
              if (null !== o && void 0 !== o && "" !== o) if (Array.isArray(o)) for (var a = 0; a < o.length; a++) n.push(o[a]);
              else n.push(o);
            }
            e2 = n;
          }
          return e2;
        }, e.Pipeline.prototype.runString = function(t, r) {
          var i = new e.Token(t, r);
          return this.run([i]).map(function(e2) {
            return e2.toString();
          });
        }, e.Pipeline.prototype.reset = function() {
          this._stack = [];
        }, e.Pipeline.prototype.toJSON = function() {
          return this._stack.map(function(t) {
            return e.Pipeline.warnIfFunctionNotRegistered(t), t.label;
          });
        }, e.Vector = function(e2) {
          this._magnitude = 0, this.elements = e2 || [];
        }, e.Vector.prototype.positionForIndex = function(e2) {
          if (0 == this.elements.length) return 0;
          for (var t = 0, r = this.elements.length / 2, i = r - t, n = Math.floor(i / 2), s = this.elements[2 * n]; i > 1 && (s < e2 && (t = n), s > e2 && (r = n), s != e2); ) i = r - t, n = t + Math.floor(i / 2), s = this.elements[2 * n];
          return s == e2 ? 2 * n : s > e2 ? 2 * n : s < e2 ? 2 * (n + 1) : void 0;
        }, e.Vector.prototype.insert = function(e2, t) {
          this.upsert(e2, t, function() {
            throw "duplicate index";
          });
        }, e.Vector.prototype.upsert = function(e2, t, r) {
          this._magnitude = 0;
          var i = this.positionForIndex(e2);
          this.elements[i] == e2 ? this.elements[i + 1] = r(this.elements[i + 1], t) : this.elements.splice(i, 0, e2, t);
        }, e.Vector.prototype.magnitude = function() {
          if (this._magnitude) return this._magnitude;
          for (var e2 = 0, t = this.elements.length, r = 1; r < t; r += 2) {
            var i = this.elements[r];
            e2 += i * i;
          }
          return this._magnitude = Math.sqrt(e2);
        }, e.Vector.prototype.dot = function(e2) {
          for (var t = 0, r = this.elements, i = e2.elements, n = r.length, s = i.length, o = 0, a = 0, u = 0, l = 0; u < n && l < s; ) o = r[u], a = i[l], o < a ? u += 2 : o > a ? l += 2 : o == a && (t += r[u + 1] * i[l + 1], u += 2, l += 2);
          return t;
        }, e.Vector.prototype.similarity = function(e2) {
          return this.dot(e2) / this.magnitude() || 0;
        }, e.Vector.prototype.toArray = function() {
          for (var e2 = new Array(this.elements.length / 2), t = 1, r = 0; t < this.elements.length; t += 2, r++) e2[r] = this.elements[t];
          return e2;
        }, e.Vector.prototype.toJSON = function() {
          return this.elements;
        }, e.stemmer = (function() {
          var e2 = { ational: "ate", tional: "tion", enci: "ence", anci: "ance", izer: "ize", bli: "ble", alli: "al", entli: "ent", eli: "e", ousli: "ous", ization: "ize", ation: "ate", ator: "ate", alism: "al", iveness: "ive", fulness: "ful", ousness: "ous", aliti: "al", iviti: "ive", biliti: "ble", logi: "log" }, t = { icate: "ic", ative: "", alize: "al", iciti: "ic", ical: "ic", ful: "", ness: "" }, r = "[^aeiou]", i = "[aeiouy]", n = r + "[^aeiouy]*", s = i + "[aeiou]*", o = "^(" + n + ")?" + s + n, a = "^(" + n + ")?" + s + n + "(" + s + ")?$", u = "^(" + n + ")?" + s + n + s + n, l = "^(" + n + ")?" + i, c = new RegExp(o), h = new RegExp(u), d = new RegExp(a), f = new RegExp(l), p = /^(.+?)(ss|i)es$/, y = /^(.+?)([^s])s$/, m = /^(.+?)eed$/, v = /^(.+?)(ed|ing)$/, g = /.$/, x = /(at|bl|iz)$/, w = new RegExp("([^aeiouylsz])\\1$"), Q = new RegExp("^" + n + i + "[^aeiouwxy]$"), k = /^(.+?[^aeiou])y$/, S = /^(.+?)(ational|tional|enci|anci|izer|bli|alli|entli|eli|ousli|ization|ation|ator|alism|iveness|fulness|ousness|aliti|iviti|biliti|logi)$/, E = /^(.+?)(icate|ative|alize|iciti|ical|ful|ness)$/, L = /^(.+?)(al|ance|ence|er|ic|able|ible|ant|ement|ment|ent|ou|ism|ate|iti|ous|ive|ize)$/, b = /^(.+?)(s|t)(ion)$/, P = /^(.+?)e$/, T2 = /ll$/, O = new RegExp("^" + n + i + "[^aeiouwxy]$"), I = function(r2) {
            var i2, n2, s2, o2, a2, u2, l2;
            if (r2.length < 3) return r2;
            if (s2 = r2.substr(0, 1), "y" == s2 && (r2 = s2.toUpperCase() + r2.substr(1)), o2 = p, a2 = y, o2.test(r2) ? r2 = r2.replace(o2, "$1$2") : a2.test(r2) && (r2 = r2.replace(a2, "$1$2")), o2 = m, a2 = v, o2.test(r2)) {
              var I2 = o2.exec(r2);
              o2 = c, o2.test(I2[1]) && (o2 = g, r2 = r2.replace(o2, ""));
            } else if (a2.test(r2)) {
              var I2 = a2.exec(r2);
              i2 = I2[1], a2 = f, a2.test(i2) && (r2 = i2, a2 = x, u2 = w, l2 = Q, a2.test(r2) ? r2 += "e" : u2.test(r2) ? (o2 = g, r2 = r2.replace(o2, "")) : l2.test(r2) && (r2 += "e"));
            }
            if (o2 = k, o2.test(r2)) {
              var I2 = o2.exec(r2);
              i2 = I2[1], r2 = i2 + "i";
            }
            if (o2 = S, o2.test(r2)) {
              var I2 = o2.exec(r2);
              i2 = I2[1], n2 = I2[2], o2 = c, o2.test(i2) && (r2 = i2 + e2[n2]);
            }
            if (o2 = E, o2.test(r2)) {
              var I2 = o2.exec(r2);
              i2 = I2[1], n2 = I2[2], o2 = c, o2.test(i2) && (r2 = i2 + t[n2]);
            }
            if (o2 = L, a2 = b, o2.test(r2)) {
              var I2 = o2.exec(r2);
              i2 = I2[1], o2 = h, o2.test(i2) && (r2 = i2);
            } else if (a2.test(r2)) {
              var I2 = a2.exec(r2);
              i2 = I2[1] + I2[2], a2 = h, a2.test(i2) && (r2 = i2);
            }
            if (o2 = P, o2.test(r2)) {
              var I2 = o2.exec(r2);
              i2 = I2[1], o2 = h, a2 = d, u2 = O, (o2.test(i2) || a2.test(i2) && !u2.test(i2)) && (r2 = i2);
            }
            return o2 = T2, a2 = h, o2.test(r2) && a2.test(r2) && (o2 = g, r2 = r2.replace(o2, "")), "y" == s2 && (r2 = s2.toLowerCase() + r2.substr(1)), r2;
          };
          return function(e3) {
            return e3.update(I);
          };
        })(), e.Pipeline.registerFunction(e.stemmer, "stemmer"), e.generateStopWordFilter = function(e2) {
          var t = e2.reduce(function(e3, t2) {
            return e3[t2] = t2, e3;
          }, {});
          return function(e3) {
            if (e3 && t[e3.toString()] !== e3.toString()) return e3;
          };
        }, e.stopWordFilter = e.generateStopWordFilter(["a", "able", "about", "across", "after", "all", "almost", "also", "am", "among", "an", "and", "any", "are", "as", "at", "be", "because", "been", "but", "by", "can", "cannot", "could", "dear", "did", "do", "does", "either", "else", "ever", "every", "for", "from", "get", "got", "had", "has", "have", "he", "her", "hers", "him", "his", "how", "however", "i", "if", "in", "into", "is", "it", "its", "just", "least", "let", "like", "likely", "may", "me", "might", "most", "must", "my", "neither", "no", "nor", "not", "of", "off", "often", "on", "only", "or", "other", "our", "own", "rather", "said", "say", "says", "she", "should", "since", "so", "some", "than", "that", "the", "their", "them", "then", "there", "these", "they", "this", "tis", "to", "too", "twas", "us", "wants", "was", "we", "were", "what", "when", "where", "which", "while", "who", "whom", "why", "will", "with", "would", "yet", "you", "your"]), e.Pipeline.registerFunction(e.stopWordFilter, "stopWordFilter"), e.trimmer = function(e2) {
          return e2.update(function(e3) {
            return e3.replace(/^\W+/, "").replace(/\W+$/, "");
          });
        }, e.Pipeline.registerFunction(e.trimmer, "trimmer"), e.TokenSet = function() {
          this["final"] = false, this.edges = {}, this.id = e.TokenSet._nextId, e.TokenSet._nextId += 1;
        }, e.TokenSet._nextId = 1, e.TokenSet.fromArray = function(t) {
          for (var r = new e.TokenSet.Builder(), i = 0, n = t.length; i < n; i++) r.insert(t[i]);
          return r.finish(), r.root;
        }, e.TokenSet.fromClause = function(t) {
          return "editDistance" in t ? e.TokenSet.fromFuzzyString(t.term, t.editDistance) : e.TokenSet.fromString(t.term);
        }, e.TokenSet.fromFuzzyString = function(t, r) {
          for (var i = new e.TokenSet(), n = [{ node: i, editsRemaining: r, str: t }]; n.length; ) {
            var s = n.pop();
            if (s.str.length > 0) {
              var o, a = s.str.charAt(0);
              a in s.node.edges ? o = s.node.edges[a] : (o = new e.TokenSet(), s.node.edges[a] = o), 1 == s.str.length && (o["final"] = true), n.push({ node: o, editsRemaining: s.editsRemaining, str: s.str.slice(1) });
            }
            if (0 != s.editsRemaining) {
              if ("*" in s.node.edges) var u = s.node.edges["*"];
              else {
                var u = new e.TokenSet();
                s.node.edges["*"] = u;
              }
              if (0 == s.str.length && (u["final"] = true), n.push({ node: u, editsRemaining: s.editsRemaining - 1, str: s.str }), s.str.length > 1 && n.push({ node: s.node, editsRemaining: s.editsRemaining - 1, str: s.str.slice(1) }), 1 == s.str.length && (s.node["final"] = true), s.str.length >= 1) {
                if ("*" in s.node.edges) var l = s.node.edges["*"];
                else {
                  var l = new e.TokenSet();
                  s.node.edges["*"] = l;
                }
                1 == s.str.length && (l["final"] = true), n.push({ node: l, editsRemaining: s.editsRemaining - 1, str: s.str.slice(1) });
              }
              if (s.str.length > 1) {
                var c, h = s.str.charAt(0), d = s.str.charAt(1);
                d in s.node.edges ? c = s.node.edges[d] : (c = new e.TokenSet(), s.node.edges[d] = c), 1 == s.str.length && (c["final"] = true), n.push({ node: c, editsRemaining: s.editsRemaining - 1, str: h + s.str.slice(2) });
              }
            }
          }
          return i;
        }, e.TokenSet.fromString = function(t) {
          for (var r = new e.TokenSet(), i = r, n = 0, s = t.length; n < s; n++) {
            var o = t[n], a = n == s - 1;
            if ("*" == o) r.edges[o] = r, r["final"] = a;
            else {
              var u = new e.TokenSet();
              u["final"] = a, r.edges[o] = u, r = u;
            }
          }
          return i;
        }, e.TokenSet.prototype.toArray = function() {
          for (var e2 = [], t = [{ prefix: "", node: this }]; t.length; ) {
            var r = t.pop(), i = Object.keys(r.node.edges), n = i.length;
            r.node["final"] && (r.prefix.charAt(0), e2.push(r.prefix));
            for (var s = 0; s < n; s++) {
              var o = i[s];
              t.push({ prefix: r.prefix.concat(o), node: r.node.edges[o] });
            }
          }
          return e2;
        }, e.TokenSet.prototype.toString = function() {
          if (this._str) return this._str;
          for (var e2 = this["final"] ? "1" : "0", t = Object.keys(this.edges).sort(), r = t.length, i = 0; i < r; i++) {
            var n = t[i], s = this.edges[n];
            e2 = e2 + n + s.id;
          }
          return e2;
        }, e.TokenSet.prototype.intersect = function(t) {
          for (var r = new e.TokenSet(), i = void 0, n = [{ qNode: t, output: r, node: this }]; n.length; ) {
            i = n.pop();
            for (var s = Object.keys(i.qNode.edges), o = s.length, a = Object.keys(i.node.edges), u = a.length, l = 0; l < o; l++) for (var c = s[l], h = 0; h < u; h++) {
              var d = a[h];
              if (d == c || "*" == c) {
                var f = i.node.edges[d], p = i.qNode.edges[c], y = f["final"] && p["final"], m = void 0;
                d in i.output.edges ? (m = i.output.edges[d], m["final"] = m["final"] || y) : (m = new e.TokenSet(), m["final"] = y, i.output.edges[d] = m), n.push({ qNode: p, output: m, node: f });
              }
            }
          }
          return r;
        }, e.TokenSet.Builder = function() {
          this.previousWord = "", this.root = new e.TokenSet(), this.uncheckedNodes = [], this.minimizedNodes = {};
        }, e.TokenSet.Builder.prototype.insert = function(t) {
          var r, i = 0;
          if (t < this.previousWord) throw new Error("Out of order word insertion");
          for (var n = 0; n < t.length && n < this.previousWord.length && t[n] == this.previousWord[n]; n++) i++;
          this.minimize(i), r = 0 == this.uncheckedNodes.length ? this.root : this.uncheckedNodes[this.uncheckedNodes.length - 1].child;
          for (var n = i; n < t.length; n++) {
            var s = new e.TokenSet(), o = t[n];
            r.edges[o] = s, this.uncheckedNodes.push({ parent: r, "char": o, child: s }), r = s;
          }
          r["final"] = true, this.previousWord = t;
        }, e.TokenSet.Builder.prototype.finish = function() {
          this.minimize(0);
        }, e.TokenSet.Builder.prototype.minimize = function(e2) {
          for (var t = this.uncheckedNodes.length - 1; t >= e2; t--) {
            var r = this.uncheckedNodes[t], i = r.child.toString();
            i in this.minimizedNodes ? r.parent.edges[r["char"]] = this.minimizedNodes[i] : (r.child._str = i, this.minimizedNodes[i] = r.child), this.uncheckedNodes.pop();
          }
        }, e.Index = function(e2) {
          this.invertedIndex = e2.invertedIndex, this.fieldVectors = e2.fieldVectors, this.tokenSet = e2.tokenSet, this.fields = e2.fields, this.pipeline = e2.pipeline;
        }, e.Index.prototype.search = function(t) {
          return this.query(function(r) {
            var i = new e.QueryParser(t, r);
            i.parse();
          });
        }, e.Index.prototype.query = function(t) {
          for (var r = new e.Query(this.fields), i = /* @__PURE__ */ Object.create(null), n = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null), a = /* @__PURE__ */ Object.create(null), u = 0; u < this.fields.length; u++) n[this.fields[u]] = new e.Vector();
          t.call(r, r);
          for (var u = 0; u < r.clauses.length; u++) {
            var l = r.clauses[u], c = null, h = e.Set.empty;
            c = l.usePipeline ? this.pipeline.runString(l.term, { fields: l.fields }) : [l.term];
            for (var d = 0; d < c.length; d++) {
              var f = c[d];
              l.term = f;
              var p = e.TokenSet.fromClause(l), y = this.tokenSet.intersect(p).toArray();
              if (0 === y.length && l.presence === e.Query.presence.REQUIRED) {
                for (var m = 0; m < l.fields.length; m++) {
                  var v = l.fields[m];
                  o[v] = e.Set.empty;
                }
                break;
              }
              for (var g = 0; g < y.length; g++) for (var x = y[g], w = this.invertedIndex[x], Q = w._index, m = 0; m < l.fields.length; m++) {
                var v = l.fields[m], k = w[v], S = Object.keys(k), E = x + "/" + v, L = new e.Set(S);
                if (l.presence == e.Query.presence.REQUIRED && (h = h.union(L), void 0 === o[v] && (o[v] = e.Set.complete)), l.presence != e.Query.presence.PROHIBITED) {
                  if (n[v].upsert(Q, l.boost, function(e2, t2) {
                    return e2 + t2;
                  }), !s[E]) {
                    for (var b = 0; b < S.length; b++) {
                      var P, T2 = S[b], O = new e.FieldRef(T2, v), I = k[T2];
                      void 0 === (P = i[O]) ? i[O] = new e.MatchData(x, v, I) : P.add(x, v, I);
                    }
                    s[E] = true;
                  }
                } else void 0 === a[v] && (a[v] = e.Set.empty), a[v] = a[v].union(L);
              }
            }
            if (l.presence === e.Query.presence.REQUIRED) for (var m = 0; m < l.fields.length; m++) {
              var v = l.fields[m];
              o[v] = o[v].intersect(h);
            }
          }
          for (var R = e.Set.complete, F = e.Set.empty, u = 0; u < this.fields.length; u++) {
            var v = this.fields[u];
            o[v] && (R = R.intersect(o[v])), a[v] && (F = F.union(a[v]));
          }
          var C = Object.keys(i), N = [], _ = /* @__PURE__ */ Object.create(null);
          if (r.isNegated()) {
            C = Object.keys(this.fieldVectors);
            for (var u = 0; u < C.length; u++) {
              var O = C[u], j = e.FieldRef.fromString(O);
              i[O] = new e.MatchData();
            }
          }
          for (var u = 0; u < C.length; u++) {
            var j = e.FieldRef.fromString(C[u]), D = j.docRef;
            if (R.contains(D) && !F.contains(D)) {
              var A, B = this.fieldVectors[j], V = n[j.fieldName].similarity(B);
              if (void 0 !== (A = _[D])) A.score += V, A.matchData.combine(i[j]);
              else {
                var z = { ref: D, score: V, matchData: i[j] };
                _[D] = z, N.push(z);
              }
            }
          }
          return N.sort(function(e2, t2) {
            return t2.score - e2.score;
          });
        }, e.Index.prototype.toJSON = function() {
          var t = Object.keys(this.invertedIndex).sort().map(function(e2) {
            return [e2, this.invertedIndex[e2]];
          }, this), r = Object.keys(this.fieldVectors).map(function(e2) {
            return [e2, this.fieldVectors[e2].toJSON()];
          }, this);
          return { version: e.version, fields: this.fields, fieldVectors: r, invertedIndex: t, pipeline: this.pipeline.toJSON() };
        }, e.Index.load = function(t) {
          var r = {}, i = {}, n = t.fieldVectors, s = /* @__PURE__ */ Object.create(null), o = t.invertedIndex, a = new e.TokenSet.Builder(), u = e.Pipeline.load(t.pipeline);
          t.version != e.version && e.utils.warn("Version mismatch when loading serialised index. Current version of lunr '" + e.version + "' does not match serialized index '" + t.version + "'");
          for (var l = 0; l < n.length; l++) {
            var c = n[l], h = c[0], d = c[1];
            i[h] = new e.Vector(d);
          }
          for (var l = 0; l < o.length; l++) {
            var c = o[l], f = c[0], p = c[1];
            a.insert(f), s[f] = p;
          }
          return a.finish(), r.fields = t.fields, r.fieldVectors = i, r.invertedIndex = s, r.tokenSet = a.root, r.pipeline = u, new e.Index(r);
        }, e.Builder = function() {
          this._ref = "id", this._fields = /* @__PURE__ */ Object.create(null), this._documents = /* @__PURE__ */ Object.create(null), this.invertedIndex = /* @__PURE__ */ Object.create(null), this.fieldTermFrequencies = {}, this.fieldLengths = {}, this.tokenizer = e.tokenizer, this.pipeline = new e.Pipeline(), this.searchPipeline = new e.Pipeline(), this.documentCount = 0, this._b = 0.75, this._k1 = 1.2, this.termIndex = 0, this.metadataWhitelist = [];
        }, e.Builder.prototype.ref = function(e2) {
          this._ref = e2;
        }, e.Builder.prototype.field = function(e2, t) {
          if (/\//.test(e2)) throw new RangeError("Field '" + e2 + "' contains illegal character '/'");
          this._fields[e2] = t || {};
        }, e.Builder.prototype.b = function(e2) {
          e2 < 0 ? this._b = 0 : e2 > 1 ? this._b = 1 : this._b = e2;
        }, e.Builder.prototype.k1 = function(e2) {
          this._k1 = e2;
        }, e.Builder.prototype.add = function(t, r) {
          var i = t[this._ref], n = Object.keys(this._fields);
          this._documents[i] = r || {}, this.documentCount += 1;
          for (var s = 0; s < n.length; s++) {
            var o = n[s], a = this._fields[o].extractor, u = a ? a(t) : t[o], l = this.tokenizer(u, { fields: [o] }), c = this.pipeline.run(l), h = new e.FieldRef(i, o), d = /* @__PURE__ */ Object.create(null);
            this.fieldTermFrequencies[h] = d, this.fieldLengths[h] = 0, this.fieldLengths[h] += c.length;
            for (var f = 0; f < c.length; f++) {
              var p = c[f];
              if (void 0 == d[p] && (d[p] = 0), d[p] += 1, void 0 == this.invertedIndex[p]) {
                var y = /* @__PURE__ */ Object.create(null);
                y._index = this.termIndex, this.termIndex += 1;
                for (var m = 0; m < n.length; m++) y[n[m]] = /* @__PURE__ */ Object.create(null);
                this.invertedIndex[p] = y;
              }
              void 0 == this.invertedIndex[p][o][i] && (this.invertedIndex[p][o][i] = /* @__PURE__ */ Object.create(null));
              for (var v = 0; v < this.metadataWhitelist.length; v++) {
                var g = this.metadataWhitelist[v], x = p.metadata[g];
                void 0 == this.invertedIndex[p][o][i][g] && (this.invertedIndex[p][o][i][g] = []), this.invertedIndex[p][o][i][g].push(x);
              }
            }
          }
        }, e.Builder.prototype.calculateAverageFieldLengths = function() {
          for (var t = Object.keys(this.fieldLengths), r = t.length, i = {}, n = {}, s = 0; s < r; s++) {
            var o = e.FieldRef.fromString(t[s]), a = o.fieldName;
            n[a] || (n[a] = 0), n[a] += 1, i[a] || (i[a] = 0), i[a] += this.fieldLengths[o];
          }
          for (var u = Object.keys(this._fields), s = 0; s < u.length; s++) {
            var l = u[s];
            i[l] = i[l] / n[l];
          }
          this.averageFieldLength = i;
        }, e.Builder.prototype.createFieldVectors = function() {
          for (var t = {}, r = Object.keys(this.fieldTermFrequencies), i = r.length, n = /* @__PURE__ */ Object.create(null), s = 0; s < i; s++) {
            for (var o = e.FieldRef.fromString(r[s]), a = o.fieldName, u = this.fieldLengths[o], l = new e.Vector(), c = this.fieldTermFrequencies[o], h = Object.keys(c), d = h.length, f = this._fields[a].boost || 1, p = this._documents[o.docRef].boost || 1, y = 0; y < d; y++) {
              var m, v, g, x = h[y], w = c[x], Q = this.invertedIndex[x]._index;
              void 0 === n[x] ? (m = e.idf(this.invertedIndex[x], this.documentCount), n[x] = m) : m = n[x], v = m * ((this._k1 + 1) * w) / (this._k1 * (1 - this._b + this._b * (u / this.averageFieldLength[a])) + w), v *= f, v *= p, g = Math.round(1e3 * v) / 1e3, l.insert(Q, g);
            }
            t[o] = l;
          }
          this.fieldVectors = t;
        }, e.Builder.prototype.createTokenSet = function() {
          this.tokenSet = e.TokenSet.fromArray(Object.keys(this.invertedIndex).sort());
        }, e.Builder.prototype.build = function() {
          return this.calculateAverageFieldLengths(), this.createFieldVectors(), this.createTokenSet(), new e.Index({ invertedIndex: this.invertedIndex, fieldVectors: this.fieldVectors, tokenSet: this.tokenSet, fields: Object.keys(this._fields), pipeline: this.searchPipeline });
        }, e.Builder.prototype.use = function(e2) {
          var t = Array.prototype.slice.call(arguments, 1);
          t.unshift(this), e2.apply(this, t);
        }, e.MatchData = function(e2, t, r) {
          for (var i = /* @__PURE__ */ Object.create(null), n = Object.keys(r || {}), s = 0; s < n.length; s++) {
            var o = n[s];
            i[o] = r[o].slice();
          }
          this.metadata = /* @__PURE__ */ Object.create(null), void 0 !== e2 && (this.metadata[e2] = /* @__PURE__ */ Object.create(null), this.metadata[e2][t] = i);
        }, e.MatchData.prototype.combine = function(e2) {
          for (var t = Object.keys(e2.metadata), r = 0; r < t.length; r++) {
            var i = t[r], n = Object.keys(e2.metadata[i]);
            void 0 == this.metadata[i] && (this.metadata[i] = /* @__PURE__ */ Object.create(null));
            for (var s = 0; s < n.length; s++) {
              var o = n[s], a = Object.keys(e2.metadata[i][o]);
              void 0 == this.metadata[i][o] && (this.metadata[i][o] = /* @__PURE__ */ Object.create(null));
              for (var u = 0; u < a.length; u++) {
                var l = a[u];
                void 0 == this.metadata[i][o][l] ? this.metadata[i][o][l] = e2.metadata[i][o][l] : this.metadata[i][o][l] = this.metadata[i][o][l].concat(e2.metadata[i][o][l]);
              }
            }
          }
        }, e.MatchData.prototype.add = function(e2, t, r) {
          if (!(e2 in this.metadata)) return this.metadata[e2] = /* @__PURE__ */ Object.create(null), void (this.metadata[e2][t] = r);
          if (!(t in this.metadata[e2])) return void (this.metadata[e2][t] = r);
          for (var i = Object.keys(r), n = 0; n < i.length; n++) {
            var s = i[n];
            s in this.metadata[e2][t] ? this.metadata[e2][t][s] = this.metadata[e2][t][s].concat(r[s]) : this.metadata[e2][t][s] = r[s];
          }
        }, e.Query = function(e2) {
          this.clauses = [], this.allFields = e2;
        }, e.Query.wildcard = new String("*"), e.Query.wildcard.NONE = 0, e.Query.wildcard.LEADING = 1, e.Query.wildcard.TRAILING = 2, e.Query.presence = { OPTIONAL: 1, REQUIRED: 2, PROHIBITED: 3 }, e.Query.prototype.clause = function(t) {
          return "fields" in t || (t.fields = this.allFields), "boost" in t || (t.boost = 1), "usePipeline" in t || (t.usePipeline = true), "wildcard" in t || (t.wildcard = e.Query.wildcard.NONE), t.wildcard & e.Query.wildcard.LEADING && t.term.charAt(0) != e.Query.wildcard && (t.term = "*" + t.term), t.wildcard & e.Query.wildcard.TRAILING && t.term.slice(-1) != e.Query.wildcard && (t.term = "" + t.term + "*"), "presence" in t || (t.presence = e.Query.presence.OPTIONAL), this.clauses.push(t), this;
        }, e.Query.prototype.isNegated = function() {
          for (var t = 0; t < this.clauses.length; t++) if (this.clauses[t].presence != e.Query.presence.PROHIBITED) return false;
          return true;
        }, e.Query.prototype.term = function(t, r) {
          if (Array.isArray(t)) return t.forEach(function(t2) {
            this.term(t2, e.utils.clone(r));
          }, this), this;
          var i = r || {};
          return i.term = t.toString(), this.clause(i), this;
        }, e.QueryParseError = function(e2, t, r) {
          this.name = "QueryParseError", this.message = e2, this.start = t, this.end = r;
        }, e.QueryParseError.prototype = new Error(), e.QueryLexer = function(e2) {
          this.lexemes = [], this.str = e2, this.length = e2.length, this.pos = 0, this.start = 0, this.escapeCharPositions = [];
        }, e.QueryLexer.prototype.run = function() {
          for (var t = e.QueryLexer.lexText; t; ) t = t(this);
        }, e.QueryLexer.prototype.sliceString = function() {
          for (var e2 = [], t = this.start, r = this.pos, i = 0; i < this.escapeCharPositions.length; i++) r = this.escapeCharPositions[i], e2.push(this.str.slice(t, r)), t = r + 1;
          return e2.push(this.str.slice(t, this.pos)), this.escapeCharPositions.length = 0, e2.join("");
        }, e.QueryLexer.prototype.emit = function(e2) {
          this.lexemes.push({ type: e2, str: this.sliceString(), start: this.start, end: this.pos }), this.start = this.pos;
        }, e.QueryLexer.prototype.escapeCharacter = function() {
          this.escapeCharPositions.push(this.pos - 1), this.pos += 1;
        }, e.QueryLexer.prototype.next = function() {
          if (this.pos >= this.length) return e.QueryLexer.EOS;
          var t = this.str.charAt(this.pos);
          return this.pos += 1, t;
        }, e.QueryLexer.prototype.width = function() {
          return this.pos - this.start;
        }, e.QueryLexer.prototype.ignore = function() {
          this.start == this.pos && (this.pos += 1), this.start = this.pos;
        }, e.QueryLexer.prototype.backup = function() {
          this.pos -= 1;
        }, e.QueryLexer.prototype.acceptDigitRun = function() {
          var t, r;
          do
            t = this.next(), r = t.charCodeAt(0);
          while (r > 47 && r < 58);
          t != e.QueryLexer.EOS && this.backup();
        }, e.QueryLexer.prototype.more = function() {
          return this.pos < this.length;
        }, e.QueryLexer.EOS = "EOS", e.QueryLexer.FIELD = "FIELD", e.QueryLexer.TERM = "TERM", e.QueryLexer.EDIT_DISTANCE = "EDIT_DISTANCE", e.QueryLexer.BOOST = "BOOST", e.QueryLexer.PRESENCE = "PRESENCE", e.QueryLexer.lexField = function(t) {
          return t.backup(), t.emit(e.QueryLexer.FIELD), t.ignore(), e.QueryLexer.lexText;
        }, e.QueryLexer.lexTerm = function(t) {
          if (t.width() > 1 && (t.backup(), t.emit(e.QueryLexer.TERM)), t.ignore(), t.more()) return e.QueryLexer.lexText;
        }, e.QueryLexer.lexEditDistance = function(t) {
          return t.ignore(), t.acceptDigitRun(), t.emit(e.QueryLexer.EDIT_DISTANCE), e.QueryLexer.lexText;
        }, e.QueryLexer.lexBoost = function(t) {
          return t.ignore(), t.acceptDigitRun(), t.emit(e.QueryLexer.BOOST), e.QueryLexer.lexText;
        }, e.QueryLexer.lexEOS = function(t) {
          t.width() > 0 && t.emit(e.QueryLexer.TERM);
        }, e.QueryLexer.termSeparator = e.tokenizer.separator, e.QueryLexer.lexText = function(t) {
          for (; ; ) {
            var r = t.next();
            if (r == e.QueryLexer.EOS) return e.QueryLexer.lexEOS;
            if (92 != r.charCodeAt(0)) {
              if (":" == r) return e.QueryLexer.lexField;
              if ("~" == r) return t.backup(), t.width() > 0 && t.emit(e.QueryLexer.TERM), e.QueryLexer.lexEditDistance;
              if ("^" == r) return t.backup(), t.width() > 0 && t.emit(e.QueryLexer.TERM), e.QueryLexer.lexBoost;
              if ("+" == r && 1 === t.width()) return t.emit(e.QueryLexer.PRESENCE), e.QueryLexer.lexText;
              if ("-" == r && 1 === t.width()) return t.emit(e.QueryLexer.PRESENCE), e.QueryLexer.lexText;
              if (r.match(e.QueryLexer.termSeparator)) return e.QueryLexer.lexTerm;
            } else t.escapeCharacter();
          }
        }, e.QueryParser = function(t, r) {
          this.lexer = new e.QueryLexer(t), this.query = r, this.currentClause = {}, this.lexemeIdx = 0;
        }, e.QueryParser.prototype.parse = function() {
          this.lexer.run(), this.lexemes = this.lexer.lexemes;
          for (var t = e.QueryParser.parseClause; t; ) t = t(this);
          return this.query;
        }, e.QueryParser.prototype.peekLexeme = function() {
          return this.lexemes[this.lexemeIdx];
        }, e.QueryParser.prototype.consumeLexeme = function() {
          var e2 = this.peekLexeme();
          return this.lexemeIdx += 1, e2;
        }, e.QueryParser.prototype.nextClause = function() {
          var e2 = this.currentClause;
          this.query.clause(e2), this.currentClause = {};
        }, e.QueryParser.parseClause = function(t) {
          var r = t.peekLexeme();
          if (void 0 != r) switch (r.type) {
            case e.QueryLexer.PRESENCE:
              return e.QueryParser.parsePresence;
            case e.QueryLexer.FIELD:
              return e.QueryParser.parseField;
            case e.QueryLexer.TERM:
              return e.QueryParser.parseTerm;
            default:
              var i = "expected either a field or a term, found " + r.type;
              throw r.str.length >= 1 && (i += " with value '" + r.str + "'"), new e.QueryParseError(i, r.start, r.end);
          }
        }, e.QueryParser.parsePresence = function(t) {
          var r = t.consumeLexeme();
          if (void 0 != r) {
            switch (r.str) {
              case "-":
                t.currentClause.presence = e.Query.presence.PROHIBITED;
                break;
              case "+":
                t.currentClause.presence = e.Query.presence.REQUIRED;
                break;
              default:
                var i = "unrecognised presence operator'" + r.str + "'";
                throw new e.QueryParseError(i, r.start, r.end);
            }
            var n = t.peekLexeme();
            if (void 0 == n) {
              var i = "expecting term or field, found nothing";
              throw new e.QueryParseError(i, r.start, r.end);
            }
            switch (n.type) {
              case e.QueryLexer.FIELD:
                return e.QueryParser.parseField;
              case e.QueryLexer.TERM:
                return e.QueryParser.parseTerm;
              default:
                var i = "expecting term or field, found '" + n.type + "'";
                throw new e.QueryParseError(i, n.start, n.end);
            }
          }
        }, e.QueryParser.parseField = function(t) {
          var r = t.consumeLexeme();
          if (void 0 != r) {
            if (t.query.allFields.indexOf(r.str) == -1) {
              var i = t.query.allFields.map(function(e2) {
                return "'" + e2 + "'";
              }).join(", "), n = "unrecognised field '" + r.str + "', possible fields: " + i;
              throw new e.QueryParseError(n, r.start, r.end);
            }
            t.currentClause.fields = [r.str];
            var s = t.peekLexeme();
            if (void 0 == s) {
              var n = "expecting term, found nothing";
              throw new e.QueryParseError(n, r.start, r.end);
            }
            switch (s.type) {
              case e.QueryLexer.TERM:
                return e.QueryParser.parseTerm;
              default:
                var n = "expecting term, found '" + s.type + "'";
                throw new e.QueryParseError(n, s.start, s.end);
            }
          }
        }, e.QueryParser.parseTerm = function(t) {
          var r = t.consumeLexeme();
          if (void 0 != r) {
            t.currentClause.term = r.str.toLowerCase(), r.str.indexOf("*") != -1 && (t.currentClause.usePipeline = false);
            var i = t.peekLexeme();
            if (void 0 == i) return void t.nextClause();
            switch (i.type) {
              case e.QueryLexer.TERM:
                return t.nextClause(), e.QueryParser.parseTerm;
              case e.QueryLexer.FIELD:
                return t.nextClause(), e.QueryParser.parseField;
              case e.QueryLexer.EDIT_DISTANCE:
                return e.QueryParser.parseEditDistance;
              case e.QueryLexer.BOOST:
                return e.QueryParser.parseBoost;
              case e.QueryLexer.PRESENCE:
                return t.nextClause(), e.QueryParser.parsePresence;
              default:
                var n = "Unexpected lexeme type '" + i.type + "'";
                throw new e.QueryParseError(n, i.start, i.end);
            }
          }
        }, e.QueryParser.parseEditDistance = function(t) {
          var r = t.consumeLexeme();
          if (void 0 != r) {
            var i = parseInt(r.str, 10);
            if (isNaN(i)) {
              var n = "edit distance must be numeric";
              throw new e.QueryParseError(n, r.start, r.end);
            }
            t.currentClause.editDistance = i;
            var s = t.peekLexeme();
            if (void 0 == s) return void t.nextClause();
            switch (s.type) {
              case e.QueryLexer.TERM:
                return t.nextClause(), e.QueryParser.parseTerm;
              case e.QueryLexer.FIELD:
                return t.nextClause(), e.QueryParser.parseField;
              case e.QueryLexer.EDIT_DISTANCE:
                return e.QueryParser.parseEditDistance;
              case e.QueryLexer.BOOST:
                return e.QueryParser.parseBoost;
              case e.QueryLexer.PRESENCE:
                return t.nextClause(), e.QueryParser.parsePresence;
              default:
                var n = "Unexpected lexeme type '" + s.type + "'";
                throw new e.QueryParseError(n, s.start, s.end);
            }
          }
        }, e.QueryParser.parseBoost = function(t) {
          var r = t.consumeLexeme();
          if (void 0 != r) {
            var i = parseInt(r.str, 10);
            if (isNaN(i)) {
              var n = "boost must be numeric";
              throw new e.QueryParseError(n, r.start, r.end);
            }
            t.currentClause.boost = i;
            var s = t.peekLexeme();
            if (void 0 == s) return void t.nextClause();
            switch (s.type) {
              case e.QueryLexer.TERM:
                return t.nextClause(), e.QueryParser.parseTerm;
              case e.QueryLexer.FIELD:
                return t.nextClause(), e.QueryParser.parseField;
              case e.QueryLexer.EDIT_DISTANCE:
                return e.QueryParser.parseEditDistance;
              case e.QueryLexer.BOOST:
                return e.QueryParser.parseBoost;
              case e.QueryLexer.PRESENCE:
                return t.nextClause(), e.QueryParser.parsePresence;
              default:
                var n = "Unexpected lexeme type '" + s.type + "'";
                throw new e.QueryParseError(n, s.start, s.end);
            }
          }
        }, (function(e2, t) {
          "function" == typeof define && define.amd ? define(t) : "object" == typeof exports ? module.exports = t() : e2.lunr = t();
        })(this, function() {
          return e;
        });
      })();
    }
  });

  // ns-hugo-imp:js/lunr/lunr.stemmer.support.min.js
  var require_lunr_stemmer_support_min = __commonJS({
    "ns-hugo-imp:js/lunr/lunr.stemmer.support.min.js"(exports, module) {
      !(function(r, i) {
        "function" == typeof define && define.amd ? define(i) : "object" == typeof exports ? module.exports = i() : i()(r.lunr);
      })(exports, function() {
        return function(r) {
          r.stemmerSupport = { Among: function(r2, i, t, e) {
            if (this.toCharArray = function(r3) {
              for (var i2 = r3.length, t2 = new Array(i2), e2 = 0; e2 < i2; e2++) t2[e2] = r3.charCodeAt(e2);
              return t2;
            }, !r2 && "" != r2 || !i && 0 != i || !t) throw "Bad Among initialisation: s:" + r2 + ", substring_i: " + i + ", result: " + t;
            this.s_size = r2.length, this.s = this.toCharArray(r2), this.substring_i = i, this.result = t, this.method = e;
          }, SnowballProgram: function() {
            var r2;
            return { bra: 0, ket: 0, limit: 0, cursor: 0, limit_backward: 0, setCurrent: function(i) {
              r2 = i, this.cursor = 0, this.limit = i.length, this.limit_backward = 0, this.bra = this.cursor, this.ket = this.limit;
            }, getCurrent: function() {
              var i = r2;
              return r2 = null, i;
            }, in_grouping: function(i, t, e) {
              if (this.cursor < this.limit) {
                var s = r2.charCodeAt(this.cursor);
                if (s <= e && s >= t && (s -= t, i[s >> 3] & 1 << (7 & s))) return this.cursor++, true;
              }
              return false;
            }, in_grouping_b: function(i, t, e) {
              if (this.cursor > this.limit_backward) {
                var s = r2.charCodeAt(this.cursor - 1);
                if (s <= e && s >= t && (s -= t, i[s >> 3] & 1 << (7 & s))) return this.cursor--, true;
              }
              return false;
            }, out_grouping: function(i, t, e) {
              if (this.cursor < this.limit) {
                var s = r2.charCodeAt(this.cursor);
                if (s > e || s < t) return this.cursor++, true;
                if (s -= t, !(i[s >> 3] & 1 << (7 & s))) return this.cursor++, true;
              }
              return false;
            }, out_grouping_b: function(i, t, e) {
              if (this.cursor > this.limit_backward) {
                var s = r2.charCodeAt(this.cursor - 1);
                if (s > e || s < t) return this.cursor--, true;
                if (s -= t, !(i[s >> 3] & 1 << (7 & s))) return this.cursor--, true;
              }
              return false;
            }, eq_s: function(i, t) {
              if (this.limit - this.cursor < i) return false;
              for (var e = 0; e < i; e++) if (r2.charCodeAt(this.cursor + e) != t.charCodeAt(e)) return false;
              return this.cursor += i, true;
            }, eq_s_b: function(i, t) {
              if (this.cursor - this.limit_backward < i) return false;
              for (var e = 0; e < i; e++) if (r2.charCodeAt(this.cursor - i + e) != t.charCodeAt(e)) return false;
              return this.cursor -= i, true;
            }, find_among: function(i, t) {
              for (var e = 0, s = t, n = this.cursor, u = this.limit, o = 0, a = 0, c = false; ; ) {
                for (var h = e + (s - e >> 1), l = 0, f = o < a ? o : a, d = i[h], p = f; p < d.s_size; p++) {
                  if (n + f == u) {
                    l = -1;
                    break;
                  }
                  if (l = r2.charCodeAt(n + f) - d.s[p]) break;
                  f++;
                }
                if (l < 0 ? (s = h, a = f) : (e = h, o = f), s - e <= 1) {
                  if (e > 0 || s == e || c) break;
                  c = true;
                }
              }
              for (; ; ) {
                var d = i[e];
                if (o >= d.s_size) {
                  if (this.cursor = n + d.s_size, !d.method) return d.result;
                  var m = d.method();
                  if (this.cursor = n + d.s_size, m) return d.result;
                }
                if ((e = d.substring_i) < 0) return 0;
              }
            }, find_among_b: function(i, t) {
              for (var e = 0, s = t, n = this.cursor, u = this.limit_backward, o = 0, a = 0, c = false; ; ) {
                for (var h = e + (s - e >> 1), l = 0, f = o < a ? o : a, d = i[h], p = d.s_size - 1 - f; p >= 0; p--) {
                  if (n - f == u) {
                    l = -1;
                    break;
                  }
                  if (l = r2.charCodeAt(n - 1 - f) - d.s[p]) break;
                  f++;
                }
                if (l < 0 ? (s = h, a = f) : (e = h, o = f), s - e <= 1) {
                  if (e > 0 || s == e || c) break;
                  c = true;
                }
              }
              for (; ; ) {
                var d = i[e];
                if (o >= d.s_size) {
                  if (this.cursor = n - d.s_size, !d.method) return d.result;
                  var m = d.method();
                  if (this.cursor = n - d.s_size, m) return d.result;
                }
                if ((e = d.substring_i) < 0) return 0;
              }
            }, replace_s: function(i, t, e) {
              var s = e.length - (t - i), n = r2.substring(0, i), u = r2.substring(t);
              return r2 = n + e + u, this.limit += s, this.cursor >= t ? this.cursor += s : this.cursor > i && (this.cursor = i), s;
            }, slice_check: function() {
              if (this.bra < 0 || this.bra > this.ket || this.ket > this.limit || this.limit > r2.length) throw "faulty slice operation";
            }, slice_from: function(r3) {
              this.slice_check(), this.replace_s(this.bra, this.ket, r3);
            }, slice_del: function() {
              this.slice_from("");
            }, insert: function(r3, i, t) {
              var e = this.replace_s(r3, i, t);
              r3 <= this.bra && (this.bra += e), r3 <= this.ket && (this.ket += e);
            }, slice_to: function() {
              return this.slice_check(), r2.substring(this.bra, this.ket);
            }, eq_v_b: function(r3) {
              return this.eq_s_b(r3.length, r3);
            } };
          }, addQueryParserWildcardNormalizer: function(r2, i) {
            if (r2.Index && r2.Index.prototype && r2.Index.prototype.query && r2.QueryParser && r2.QueryParser.parseTerm && r2.QueryLexer) {
              this.queryParserWildcardNormalizers || (this.queryParserWildcardNormalizers = []);
              for (var t = 0; t < this.queryParserWildcardNormalizers.length; t++) if (this.queryParserWildcardNormalizers[t].label === i.label) return;
              if (this.queryParserWildcardNormalizers.push(i), !this.queryParserWildcardNormalizerApplied) {
                var e = this, s = r2.Index.prototype.query, n = r2.QueryParser.parseTerm;
                r2.Index.prototype.query = function(r3) {
                  var i2 = this;
                  return s.call(this, function(t2) {
                    return t2._lunrLanguagesSearchPipeline = i2.pipeline, r3.call(this, t2);
                  });
                }, r2.QueryParser.parseTerm = function(i2) {
                  var t2 = i2.consumeLexeme;
                  i2.consumeLexeme = function() {
                    var s2 = t2.call(i2);
                    return s2 && s2.type === r2.QueryLexer.TERM && -1 !== s2.str.indexOf("*") ? { type: s2.type, str: e.applyQueryParserWildcardNormalizers(s2.str, i2.query), start: s2.start, end: s2.end } : s2;
                  };
                  try {
                    return n(i2);
                  } finally {
                    i2.consumeLexeme = t2;
                  }
                }, this.queryParserWildcardNormalizerApplied = true;
              }
            }
          }, applyQueryParserWildcardNormalizers: function(r2, i) {
            for (var t = this.queryParserWildcardNormalizers || [], e = i && i._lunrLanguagesSearchPipeline, s = 0; s < t.length; s++) e && !this.pipelineContainsFunction(e, t[s].pipelineFunctionLabel) || (r2 = t[s](r2));
            return r2;
          }, pipelineContainsFunction: function(r2, i) {
            if (!i) return true;
            if (!r2._stack) return false;
            for (var t = 0; t < r2._stack.length; t++) if (r2._stack[t].label === i) return true;
            return false;
          } }, r.trimmerSupport = { generateTrimmer: function(r2) {
            var i = r2 + "0-9", t = new RegExp("^[^" + i + "]+"), e = new RegExp("[^" + i + "]+$");
            return function(r3) {
              return "function" == typeof r3.update ? r3.update(function(r4) {
                return r4.replace(t, "").replace(e, "");
              }) : r3.replace(t, "").replace(e, "");
            };
          } };
        };
      });
    }
  });

  // ns-hugo-imp:js/lunr/lunr.ar.min.js
  var require_lunr_ar_min = __commonJS({
    "ns-hugo-imp:js/lunr/lunr.ar.min.js"(exports, module) {
      !(function(e, r) {
        "function" == typeof define && define.amd ? define(r) : "object" == typeof exports ? module.exports = r() : r()(e.lunr);
      })(exports, function() {
        return function(e) {
          if (void 0 === e) throw new Error("Lunr is not present. Please include / require Lunr before this script.");
          if (void 0 === e.stemmerSupport) throw new Error("Lunr stemmer support is not present. Please include / require Lunr stemmer support before this script.");
          e.ar = function() {
            this.pipeline.reset(), this.pipeline.add(e.ar.trimmer, e.ar.stopWordFilter, e.ar.stemmer), this.searchPipeline && (this.searchPipeline.reset(), this.searchPipeline.add(e.ar.stemmer));
          }, e.ar.wordCharacters = "\u0621-\u065B\u0671\u0640", e.ar.trimmer = e.trimmerSupport.generateTrimmer(e.ar.wordCharacters), e.Pipeline.registerFunction(e.ar.trimmer, "trimmer-ar"), e.ar.stemmer = (function() {
            var e2 = this;
            return e2.result = false, e2.preRemoved = false, e2.sufRemoved = false, e2.pre = { pre1: "\u0641 \u0643 \u0628 \u0648 \u0633 \u0644 \u0646 \u0627 \u064A \u062A", pre2: "\u0627\u0644 \u0644\u0644", pre3: "\u0628\u0627\u0644 \u0648\u0627\u0644 \u0641\u0627\u0644 \u062A\u0627\u0644 \u0643\u0627\u0644 \u0648\u0644\u0644", pre4: "\u0641\u0628\u0627\u0644 \u0643\u0628\u0627\u0644 \u0648\u0628\u0627\u0644 \u0648\u0643\u0627\u0644" }, e2.suf = { suf1: "\u0647 \u0643 \u062A \u0646 \u0627 \u064A", suf2: "\u0646\u0643 \u0646\u0647 \u0647\u0627 \u0648\u0643 \u064A\u0627 \u0627\u0647 \u0648\u0646 \u064A\u0646 \u062A\u0646 \u062A\u0645 \u0646\u0627 \u0648\u0627 \u0627\u0646 \u0643\u0645 \u0643\u0646 \u0646\u064A \u0646\u0646 \u0645\u0627 \u0647\u0645 \u0647\u0646 \u062A\u0643 \u062A\u0647 \u0627\u062A \u064A\u0647", suf3: "\u062A\u064A\u0646 \u0643\u0647\u0645 \u0646\u064A\u0647 \u0646\u0647\u0645 \u0648\u0646\u0647 \u0648\u0647\u0627 \u064A\u0647\u0645 \u0648\u0646\u0627 \u0648\u0646\u0643 \u0648\u0646\u064A \u0648\u0647\u0645 \u062A\u0643\u0645 \u062A\u0646\u0627 \u062A\u0647\u0627 \u062A\u0646\u064A \u062A\u0647\u0645 \u0643\u0645\u0627 \u0643\u0647\u0627 \u0646\u0627\u0647 \u0646\u0643\u0645 \u0647\u0646\u0627 \u062A\u0627\u0646 \u064A\u0647\u0627", suf4: "\u0643\u0645\u0648\u0647 \u0646\u0627\u0647\u0627 \u0648\u0646\u0646\u064A \u0648\u0646\u0647\u0645 \u062A\u0643\u0645\u0627 \u062A\u0645\u0648\u0647 \u062A\u0643\u0627\u0647 \u0643\u0645\u0627\u0647 \u0646\u0627\u0643\u0645 \u0646\u0627\u0647\u0645 \u0646\u064A\u0647\u0627 \u0648\u0646\u0646\u0627" }, e2.patterns = JSON.parse('{"pt43":[{"pt":[{"c":"\u0627","l":1}]},{"pt":[{"c":"\u0627,\u062A,\u0646,\u064A","l":0}],"mPt":[{"c":"\u0641","l":0,"m":1},{"c":"\u0639","l":1,"m":2},{"c":"\u0644","l":2,"m":3}]},{"pt":[{"c":"\u0648","l":2}],"mPt":[{"c":"\u0641","l":0,"m":0},{"c":"\u0639","l":1,"m":1},{"c":"\u0644","l":2,"m":3}]},{"pt":[{"c":"\u0627","l":2}]},{"pt":[{"c":"\u064A","l":2}],"mPt":[{"c":"\u0641","l":0,"m":0},{"c":"\u0639","l":1,"m":1},{"c":"\u0627","l":2},{"c":"\u0644","l":3,"m":3}]},{"pt":[{"c":"\u0645","l":0}]}],"pt53":[{"pt":[{"c":"\u062A","l":0},{"c":"\u0627","l":2}]},{"pt":[{"c":"\u0627,\u0646,\u062A,\u064A","l":0},{"c":"\u062A","l":2}],"mPt":[{"c":"\u0627","l":0},{"c":"\u0641","l":1,"m":1},{"c":"\u062A","l":2},{"c":"\u0639","l":3,"m":3},{"c":"\u0627","l":4},{"c":"\u0644","l":5,"m":4}]},{"pt":[{"c":"\u0627","l":0},{"c":"\u0627","l":2}],"mPt":[{"c":"\u0627","l":0},{"c":"\u0641","l":1,"m":1},{"c":"\u0639","l":2,"m":3},{"c":"\u0644","l":3,"m":4},{"c":"\u0627","l":4},{"c":"\u0644","l":5,"m":4}]},{"pt":[{"c":"\u0627","l":0},{"c":"\u0627","l":3}],"mPt":[{"c":"\u0641","l":0,"m":1},{"c":"\u0639","l":1,"m":2},{"c":"\u0644","l":2,"m":4}]},{"pt":[{"c":"\u0627","l":3},{"c":"\u0646","l":4}]},{"pt":[{"c":"\u062A","l":0},{"c":"\u064A","l":3}]},{"pt":[{"c":"\u0645","l":0},{"c":"\u0648","l":3}]},{"pt":[{"c":"\u0627","l":1},{"c":"\u0648","l":3}]},{"pt":[{"c":"\u0648","l":1},{"c":"\u0627","l":2}]},{"pt":[{"c":"\u0645","l":0},{"c":"\u0627","l":3}]},{"pt":[{"c":"\u0645","l":0},{"c":"\u064A","l":3}]},{"pt":[{"c":"\u0627","l":2},{"c":"\u0646","l":3}]},{"pt":[{"c":"\u0645","l":0},{"c":"\u0646","l":1}],"mPt":[{"c":"\u0627","l":0},{"c":"\u0646","l":1},{"c":"\u0641","l":2,"m":2},{"c":"\u0639","l":3,"m":3},{"c":"\u0627","l":4},{"c":"\u0644","l":5,"m":4}]},{"pt":[{"c":"\u0645","l":0},{"c":"\u062A","l":2}],"mPt":[{"c":"\u0627","l":0},{"c":"\u0641","l":1,"m":1},{"c":"\u062A","l":2},{"c":"\u0639","l":3,"m":3},{"c":"\u0627","l":4},{"c":"\u0644","l":5,"m":4}]},{"pt":[{"c":"\u0645","l":0},{"c":"\u0627","l":2}]},{"pt":[{"c":"\u0645","l":1},{"c":"\u0627","l":3}]},{"pt":[{"c":"\u064A,\u062A,\u0627,\u0646","l":0},{"c":"\u062A","l":1}],"mPt":[{"c":"\u0641","l":0,"m":2},{"c":"\u0639","l":1,"m":3},{"c":"\u0627","l":2},{"c":"\u0644","l":3,"m":4}]},{"pt":[{"c":"\u062A,\u064A,\u0627,\u0646","l":0},{"c":"\u062A","l":2}],"mPt":[{"c":"\u0627","l":0},{"c":"\u0641","l":1,"m":1},{"c":"\u062A","l":2},{"c":"\u0639","l":3,"m":3},{"c":"\u0627","l":4},{"c":"\u0644","l":5,"m":4}]},{"pt":[{"c":"\u0627","l":2},{"c":"\u064A","l":3}]},{"pt":[{"c":"\u0627,\u064A,\u062A,\u0646","l":0},{"c":"\u0646","l":1}],"mPt":[{"c":"\u0627","l":0},{"c":"\u0646","l":1},{"c":"\u0641","l":2,"m":2},{"c":"\u0639","l":3,"m":3},{"c":"\u0627","l":4},{"c":"\u0644","l":5,"m":4}]},{"pt":[{"c":"\u0627","l":3},{"c":"\u0621","l":4}]}],"pt63":[{"pt":[{"c":"\u0627","l":0},{"c":"\u062A","l":2},{"c":"\u0627","l":4}]},{"pt":[{"c":"\u0627,\u062A,\u0646,\u064A","l":0},{"c":"\u0633","l":1},{"c":"\u062A","l":2}],"mPt":[{"c":"\u0627","l":0},{"c":"\u0633","l":1},{"c":"\u062A","l":2},{"c":"\u0641","l":3,"m":3},{"c":"\u0639","l":4,"m":4},{"c":"\u0627","l":5},{"c":"\u0644","l":6,"m":5}]},{"pt":[{"c":"\u0627,\u0646,\u062A,\u064A","l":0},{"c":"\u0648","l":3}]},{"pt":[{"c":"\u0645","l":0},{"c":"\u0633","l":1},{"c":"\u062A","l":2}],"mPt":[{"c":"\u0627","l":0},{"c":"\u0633","l":1},{"c":"\u062A","l":2},{"c":"\u0641","l":3,"m":3},{"c":"\u0639","l":4,"m":4},{"c":"\u0627","l":5},{"c":"\u0644","l":6,"m":5}]},{"pt":[{"c":"\u064A","l":1},{"c":"\u064A","l":3},{"c":"\u0627","l":4},{"c":"\u0621","l":5}]},{"pt":[{"c":"\u0627","l":0},{"c":"\u0646","l":1},{"c":"\u0627","l":4}]}],"pt54":[{"pt":[{"c":"\u062A","l":0}]},{"pt":[{"c":"\u0627,\u064A,\u062A,\u0646","l":0}],"mPt":[{"c":"\u0627","l":0},{"c":"\u0641","l":1,"m":1},{"c":"\u0639","l":2,"m":2},{"c":"\u0644","l":3,"m":3},{"c":"\u0631","l":4,"m":4},{"c":"\u0627","l":5},{"c":"\u0631","l":6,"m":4}]},{"pt":[{"c":"\u0645","l":0}],"mPt":[{"c":"\u0627","l":0},{"c":"\u0641","l":1,"m":1},{"c":"\u0639","l":2,"m":2},{"c":"\u0644","l":3,"m":3},{"c":"\u0631","l":4,"m":4},{"c":"\u0627","l":5},{"c":"\u0631","l":6,"m":4}]},{"pt":[{"c":"\u0627","l":2}]},{"pt":[{"c":"\u0627","l":0},{"c":"\u0646","l":2}]}],"pt64":[{"pt":[{"c":"\u0627","l":0},{"c":"\u0627","l":4}]},{"pt":[{"c":"\u0645","l":0},{"c":"\u062A","l":1}]}],"pt73":[{"pt":[{"c":"\u0627","l":0},{"c":"\u0633","l":1},{"c":"\u062A","l":2},{"c":"\u0627","l":5}]}],"pt75":[{"pt":[{"c":"\u0627","l":0},{"c":"\u0627","l":5}]}]}'), e2.execArray = ["cleanWord", "removeDiacritics", "cleanAlef", "removeStopWords", "normalizeHamzaAndAlef", "removeStartWaw", "removePre432", "removeEndTaa", "wordCheck"], e2.stem = function() {
              var r = 0;
              for (e2.result = false, e2.preRemoved = false, e2.sufRemoved = false; r < e2.execArray.length && 1 != e2.result; ) e2.result = e2[e2.execArray[r]](), r++;
            }, e2.setCurrent = function(r) {
              e2.word = r;
            }, e2.getCurrent = function() {
              return e2.word;
            }, e2.cleanWord = function() {
              var r = new RegExp("[^\u0621-\u065B\u0671\u0640]");
              return e2.word = e2.word.replace(new RegExp("\u0640", "g"), ""), !!r.test("");
            }, e2.removeDiacritics = function() {
              new RegExp("[\u064B-\u065B]");
              return e2.word = e2.word.replace(/[\u064b-\u065b]/gi, ""), false;
            }, e2.cleanAlef = function() {
              var r = new RegExp("[\u0622\u0623\u0625\u0671\u0649]");
              return e2.word = e2.word.replace(r, "\u0627"), false;
            }, e2.removeStopWords = function() {
              if ("\u060C \u0627\u0636 \u0627\u0645\u064A\u0646 \u0627\u0647 \u0627\u0647\u0627 \u0627\u064A \u0627 \u0627\u0628 \u0627\u062C\u0644 \u0627\u062C\u0645\u0639 \u0627\u062E \u0627\u062E\u0630 \u0627\u0635\u0628\u062D \u0627\u0636\u062D\u0649 \u0627\u0642\u0628\u0644 \u0627\u0642\u0644 \u0627\u0643\u062B\u0631 \u0627\u0644\u0627 \u0627\u0645 \u0627\u0645\u0627 \u0627\u0645\u0627\u0645\u0643 \u0627\u0645\u0627\u0645\u0643 \u0627\u0645\u0633\u0649 \u0627\u0645\u0627 \u0627\u0646 \u0627\u0646\u0627 \u0627\u0646\u062A \u0627\u0646\u062A\u0645 \u0627\u0646\u062A\u0645\u0627 \u0627\u0646\u062A\u0646 \u0627\u0646\u062A \u0627\u0646\u0634\u0627 \u0627\u0646\u0649 \u0627\u0648 \u0627\u0648\u0634\u0643 \u0627\u0648\u0644\u0626\u0643 \u0627\u0648\u0644\u0626\u0643\u0645 \u0627\u0648\u0644\u0627\u0621 \u0627\u0648\u0644\u0627\u0644\u0643 \u0627\u0648\u0647 \u0627\u064A \u0627\u064A\u0627 \u0627\u064A\u0646 \u0627\u064A\u0646\u0645\u0627 \u0627\u064A \u0627\u0646 \u0627\u064A \u0627\u0641 \u0627\u0630 \u0627\u0630\u0627 \u0627\u0630\u0627 \u0627\u0630\u0645\u0627 \u0627\u0630\u0646 \u0627\u0644\u0649 \u0627\u0644\u064A\u0643\u0645 \u0627\u0644\u064A\u0643\u0645\u0627 \u0627\u0644\u064A\u0643\u0646 \u0627\u0644\u064A\u0643 \u0627\u0644\u064A\u0643 \u0627\u0644\u0627 \u0627\u0645\u0627 \u0627\u0646 \u0627\u0646\u0645\u0627 \u0627\u064A \u0627\u064A\u0627\u0643 \u0627\u064A\u0627\u0643\u0645 \u0627\u064A\u0627\u0643\u0645\u0627 \u0627\u064A\u0627\u0643\u0646 \u0627\u064A\u0627\u0646\u0627 \u0627\u064A\u0627\u0647 \u0627\u064A\u0627\u0647\u0627 \u0627\u064A\u0627\u0647\u0645 \u0627\u064A\u0627\u0647\u0645\u0627 \u0627\u064A\u0627\u0647\u0646 \u0627\u064A\u0627\u064A \u0627\u064A\u0647 \u0627\u0646 \u0627 \u0627\u0628\u062A\u062F\u0627 \u0627\u062B\u0631 \u0627\u062C\u0644 \u0627\u062D\u062F \u0627\u062E\u0631\u0649 \u0627\u062E\u0644\u0648\u0644\u0642 \u0627\u0630\u0627 \u0627\u0631\u0628\u0639\u0629 \u0627\u0631\u062A\u062F \u0627\u0633\u062A\u062D\u0627\u0644 \u0627\u0637\u0627\u0631 \u0627\u0639\u0627\u062F\u0629 \u0627\u0639\u0644\u0646\u062A \u0627\u0641 \u0627\u0643\u062B\u0631 \u0627\u0643\u062F \u0627\u0644\u0627\u0644\u0627\u0621 \u0627\u0644\u0627\u0644\u0649 \u0627\u0644\u0627 \u0627\u0644\u0627\u062E\u064A\u0631\u0629 \u0627\u0644\u0627\u0646 \u0627\u0644\u0627\u0648\u0644 \u0627\u0644\u0627\u0648\u0644\u0649 \u0627\u0644\u062A\u0649 \u0627\u0644\u062A\u064A \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u064A\u0629 \u0627\u0644\u0630\u0627\u062A\u064A \u0627\u0644\u0630\u0649 \u0627\u0644\u0630\u064A \u0627\u0644\u0630\u064A\u0646 \u0627\u0644\u0633\u0627\u0628\u0642 \u0627\u0644\u0641 \u0627\u0644\u0644\u0627\u0626\u064A \u0627\u0644\u0644\u0627\u062A\u064A \u0627\u0644\u0644\u062A\u0627\u0646 \u0627\u0644\u0644\u062A\u064A\u0627 \u0627\u0644\u0644\u062A\u064A\u0646 \u0627\u0644\u0644\u0630\u0627\u0646 \u0627\u0644\u0644\u0630\u064A\u0646 \u0627\u0644\u0644\u0648\u0627\u062A\u064A \u0627\u0644\u0645\u0627\u0636\u064A \u0627\u0644\u0645\u0642\u0628\u0644 \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0649 \u0627\u0644\u064A\u0648\u0645 \u0627\u0645\u0627 \u0627\u0645\u0627\u0645 \u0627\u0645\u0633 \u0627\u0646 \u0627\u0646\u0628\u0631\u0649 \u0627\u0646\u0642\u0644\u0628 \u0627\u0646\u0647 \u0627\u0646\u0647\u0627 \u0627\u0648 \u0627\u0648\u0644 \u0627\u064A \u0627\u064A\u0627\u0631 \u0627\u064A\u0627\u0645 \u0627\u064A\u0636\u0627 \u0628 \u0628\u0627\u062A \u0628\u0627\u0633\u0645 \u0628\u0627\u0646 \u0628\u062E \u0628\u0631\u0633 \u0628\u0633\u0628\u0628 \u0628\u0633 \u0628\u0634\u0643\u0644 \u0628\u0636\u0639 \u0628\u0637\u0627\u0646 \u0628\u0639\u062F \u0628\u0639\u0636 \u0628\u0643 \u0628\u0643\u0645 \u0628\u0643\u0645\u0627 \u0628\u0643\u0646 \u0628\u0644 \u0628\u0644\u0649 \u0628\u0645\u0627 \u0628\u0645\u0627\u0630\u0627 \u0628\u0645\u0646 \u0628\u0646 \u0628\u0646\u0627 \u0628\u0647 \u0628\u0647\u0627 \u0628\u064A \u0628\u064A\u062F \u0628\u064A\u0646 \u0628\u0633 \u0628\u0644\u0647 \u0628\u0626\u0633 \u062A\u0627\u0646 \u062A\u0627\u0646\u0643 \u062A\u0628\u062F\u0644 \u062A\u062C\u0627\u0647 \u062A\u062D\u0648\u0644 \u062A\u0644\u0642\u0627\u0621 \u062A\u0644\u0643 \u062A\u0644\u0643\u0645 \u062A\u0644\u0643\u0645\u0627 \u062A\u0645 \u062A\u064A\u0646\u0643 \u062A\u064A\u0646 \u062A\u0647 \u062A\u064A \u062B\u0644\u0627\u062B\u0629 \u062B\u0645 \u062B\u0645 \u062B\u0645\u0629 \u062B\u0645 \u062C\u0639\u0644 \u062C\u0644\u0644 \u062C\u0645\u064A\u0639 \u062C\u064A\u0631 \u062D\u0627\u0631 \u062D\u0627\u0634\u0627 \u062D\u0627\u0644\u064A\u0627 \u062D\u0627\u064A \u062D\u062A\u0649 \u062D\u0631\u0649 \u062D\u0633\u0628 \u062D\u0645 \u062D\u0648\u0627\u0644\u0649 \u062D\u0648\u0644 \u062D\u064A\u062B \u062D\u064A\u062B\u0645\u0627 \u062D\u064A\u0646 \u062D\u064A \u062D\u0628\u0630\u0627 \u062D\u062A\u0649 \u062D\u0630\u0627\u0631 \u062E\u0644\u0627 \u062E\u0644\u0627\u0644 \u062F\u0648\u0646 \u062F\u0648\u0646\u0643 \u0630\u0627 \u0630\u0627\u062A \u0630\u0627\u0643 \u0630\u0627\u0646\u0643 \u0630\u0627\u0646 \u0630\u0644\u0643 \u0630\u0644\u0643\u0645 \u0630\u0644\u0643\u0645\u0627 \u0630\u0644\u0643\u0646 \u0630\u0648 \u0630\u0648\u0627 \u0630\u0648\u0627\u062A\u0627 \u0630\u0648\u0627\u062A\u064A \u0630\u064A\u062A \u0630\u064A\u0646\u0643 \u0630\u064A\u0646 \u0630\u0647 \u0630\u064A \u0631\u0627\u062D \u0631\u062C\u0639 \u0631\u0648\u064A\u062F\u0643 \u0631\u064A\u062B \u0631\u0628 \u0632\u064A\u0627\u0631\u0629 \u0633\u0628\u062D\u0627\u0646 \u0633\u0631\u0639\u0627\u0646 \u0633\u0646\u0629 \u0633\u0646\u0648\u0627\u062A \u0633\u0648\u0641 \u0633\u0648\u0649 \u0633\u0627\u0621 \u0633\u0627\u0621\u0645\u0627 \u0634\u0628\u0647 \u0634\u062E\u0635\u0627 \u0634\u0631\u0639 \u0634\u062A\u0627\u0646 \u0635\u0627\u0631 \u0635\u0628\u0627\u062D \u0635\u0641\u0631 \u0635\u0647 \u0635\u0647 \u0636\u062F \u0636\u0645\u0646 \u0637\u0627\u0642 \u0637\u0627\u0644\u0645\u0627 \u0637\u0641\u0642 \u0637\u0642 \u0638\u0644 \u0639\u0627\u062F \u0639\u0627\u0645 \u0639\u0627\u0645\u0627 \u0639\u0627\u0645\u0629 \u0639\u062F\u0627 \u0639\u062F\u0629 \u0639\u062F\u062F \u0639\u062F\u0645 \u0639\u0633\u0649 \u0639\u0634\u0631 \u0639\u0634\u0631\u0629 \u0639\u0644\u0642 \u0639\u0644\u0649 \u0639\u0644\u064A\u0643 \u0639\u0644\u064A\u0647 \u0639\u0644\u064A\u0647\u0627 \u0639\u0644 \u0639\u0646 \u0639\u0646\u062F \u0639\u0646\u062F\u0645\u0627 \u0639\u0648\u0636 \u0639\u064A\u0646 \u0639\u062F\u0633 \u0639\u0645\u0627 \u063A\u062F\u0627 \u063A\u064A\u0631  \u0641 \u0641\u0627\u0646 \u0641\u0644\u0627\u0646 \u0641\u0648 \u0641\u0649 \u0641\u064A \u0641\u064A\u0645 \u0641\u064A\u0645\u0627 \u0641\u064A\u0647 \u0641\u064A\u0647\u0627 \u0642\u0627\u0644 \u0642\u0627\u0645 \u0642\u0628\u0644 \u0642\u062F \u0642\u0637 \u0642\u0644\u0645\u0627 \u0642\u0648\u0629 \u0643\u0627\u0646\u0645\u0627 \u0643\u0627\u064A\u0646 \u0643\u0627\u064A \u0643\u0627\u064A\u0646 \u0643\u0627\u062F \u0643\u0627\u0646 \u0643\u0627\u0646\u062A \u0643\u0630\u0627 \u0643\u0630\u0644\u0643 \u0643\u0631\u0628 \u0643\u0644 \u0643\u0644\u0627 \u0643\u0644\u0627\u0647\u0645\u0627 \u0643\u0644\u062A\u0627 \u0643\u0644\u0645 \u0643\u0644\u064A\u0643\u0645\u0627 \u0643\u0644\u064A\u0647\u0645\u0627 \u0643\u0644\u0645\u0627 \u0643\u0644\u0627 \u0643\u0645 \u0643\u0645\u0627 \u0643\u064A \u0643\u064A\u062A \u0643\u064A\u0641 \u0643\u064A\u0641\u0645\u0627 \u0643\u0627\u0646 \u0643\u062E \u0644\u0626\u0646 \u0644\u0627 \u0644\u0627\u062A \u0644\u0627\u0633\u064A\u0645\u0627 \u0644\u062F\u0646 \u0644\u062F\u0649 \u0644\u0639\u0645\u0631 \u0644\u0642\u0627\u0621 \u0644\u0643 \u0644\u0643\u0645 \u0644\u0643\u0645\u0627 \u0644\u0643\u0646 \u0644\u0643\u0646\u0645\u0627 \u0644\u0643\u064A \u0644\u0643\u064A\u0644\u0627 \u0644\u0644\u0627\u0645\u0645 \u0644\u0645 \u0644\u0645\u0627 \u0644\u0645\u0627 \u0644\u0646 \u0644\u0646\u0627 \u0644\u0647 \u0644\u0647\u0627 \u0644\u0648 \u0644\u0648\u0643\u0627\u0644\u0629 \u0644\u0648\u0644\u0627 \u0644\u0648\u0645\u0627 \u0644\u064A \u0644\u0633\u062A \u0644\u0633\u062A \u0644\u0633\u062A\u0645 \u0644\u0633\u062A\u0645\u0627 \u0644\u0633\u062A\u0646 \u0644\u0633\u062A \u0644\u0633\u0646 \u0644\u0639\u0644 \u0644\u0643\u0646 \u0644\u064A\u062A \u0644\u064A\u0633 \u0644\u064A\u0633\u0627 \u0644\u064A\u0633\u062A\u0627 \u0644\u064A\u0633\u062A \u0644\u064A\u0633\u0648\u0627 \u0644\u0633\u0646\u0627 \u0645\u0627 \u0645\u0627\u0627\u0646\u0641\u0643 \u0645\u0627\u0628\u0631\u062D \u0645\u0627\u062F\u0627\u0645 \u0645\u0627\u0630\u0627 \u0645\u0627\u0632\u0627\u0644 \u0645\u0627\u0641\u062A\u0626 \u0645\u0627\u064A\u0648 \u0645\u062A\u0649 \u0645\u062B\u0644 \u0645\u0630 \u0645\u0633\u0627\u0621 \u0645\u0639 \u0645\u0639\u0627\u0630 \u0645\u0642\u0627\u0628\u0644 \u0645\u0643\u0627\u0646\u0643\u0645 \u0645\u0643\u0627\u0646\u0643\u0645\u0627 \u0645\u0643\u0627\u0646\u0643\u0646 \u0645\u0643\u0627\u0646\u0643 \u0645\u0644\u064A\u0627\u0631 \u0645\u0644\u064A\u0648\u0646 \u0645\u0645\u0627 \u0645\u0645\u0646 \u0645\u0646 \u0645\u0646\u0630 \u0645\u0646\u0647\u0627 \u0645\u0647 \u0645\u0647\u0645\u0627 \u0645\u0646 \u0645\u0646 \u0646\u062D\u0646 \u0646\u062D\u0648 \u0646\u0639\u0645 \u0646\u0641\u0633 \u0646\u0641\u0633\u0647 \u0646\u0647\u0627\u064A\u0629 \u0646\u062E \u0646\u0639\u0645\u0627 \u0646\u0639\u0645 \u0647\u0627 \u0647\u0627\u0624\u0645 \u0647\u0627\u0643 \u0647\u0627\u0647\u0646\u0627 \u0647\u0628 \u0647\u0630\u0627 \u0647\u0630\u0647 \u0647\u0643\u0630\u0627 \u0647\u0644 \u0647\u0644\u0645 \u0647\u0644\u0627 \u0647\u0645 \u0647\u0645\u0627 \u0647\u0646 \u0647\u0646\u0627 \u0647\u0646\u0627\u0643 \u0647\u0646\u0627\u0644\u0643 \u0647\u0648 \u0647\u064A \u0647\u064A\u0627 \u0647\u064A\u062A \u0647\u064A\u0627 \u0647\u0624\u0644\u0627\u0621 \u0647\u0627\u062A\u0627\u0646 \u0647\u0627\u062A\u064A\u0646 \u0647\u0627\u062A\u0647 \u0647\u0627\u062A\u064A \u0647\u062C \u0647\u0630\u0627 \u0647\u0630\u0627\u0646 \u0647\u0630\u064A\u0646 \u0647\u0630\u0647 \u0647\u0630\u064A \u0647\u064A\u0647\u0627\u062A \u0648 \u0648\u0627 \u0648\u0627\u062D\u062F \u0648\u0627\u0636\u0627\u0641 \u0648\u0627\u0636\u0627\u0641\u062A \u0648\u0627\u0643\u062F \u0648\u0627\u0646 \u0648\u0627\u0647\u0627 \u0648\u0627\u0648\u0636\u062D \u0648\u0631\u0627\u0621\u0643 \u0648\u0641\u064A \u0648\u0642\u0627\u0644 \u0648\u0642\u0627\u0644\u062A \u0648\u0642\u062F \u0648\u0642\u0641 \u0648\u0643\u0627\u0646 \u0648\u0643\u0627\u0646\u062A \u0648\u0644\u0627 \u0648\u0644\u0645 \u0648\u0645\u0646 \u0648\u0647\u0648 \u0648\u0647\u064A \u0648\u064A\u0643\u0627\u0646 \u0648\u064A \u0648\u0634\u0643\u0627\u0646 \u064A\u0643\u0648\u0646 \u064A\u0645\u0643\u0646 \u064A\u0648\u0645 \u0627\u064A\u0627\u0646".split(" ").indexOf(e2.word) >= 0) return true;
            }, e2.normalizeHamzaAndAlef = function() {
              return e2.word = e2.word.replace("\u0624", "\u0621"), e2.word = e2.word.replace("\u0626", "\u0621"), e2.word = e2.word.replace(/([\u0627])\1+/gi, "\u0627"), false;
            }, e2.removeEndTaa = function() {
              return !(e2.word.length > 2) || (e2.word = e2.word.replace(/[\u0627]$/, ""), e2.word = e2.word.replace("\u0629", ""), false);
            }, e2.removeStartWaw = function() {
              return e2.word.length > 3 && "\u0648" == e2.word[0] && "\u0648" == e2.word[1] && (e2.word = e2.word.slice(1)), false;
            }, e2.removePre432 = function() {
              var r = e2.word;
              if (e2.word.length >= 7) {
                var t = new RegExp("^(" + e2.pre.pre4.split(" ").join("|") + ")");
                e2.word = e2.word.replace(t, "");
              }
              if (e2.word == r && e2.word.length >= 6) {
                var c = new RegExp("^(" + e2.pre.pre3.split(" ").join("|") + ")");
                e2.word = e2.word.replace(c, "");
              }
              if (e2.word == r && e2.word.length >= 5) {
                var l = new RegExp("^(" + e2.pre.pre2.split(" ").join("|") + ")");
                e2.word = e2.word.replace(l, "");
              }
              return r != e2.word && (e2.preRemoved = true), false;
            }, e2.patternCheck = function(r) {
              for (var t = 0; t < r.length; t++) {
                for (var c = true, l = 0; l < r[t].pt.length; l++) {
                  var n = r[t].pt[l].c.split(","), o = false;
                  if (n.forEach(function(c2) {
                    e2.word[r[t].pt[l].l] == c2 && (o = true);
                  }), !o) {
                    c = false;
                    break;
                  }
                }
                if (1 == c) {
                  if (r[t].mPt) {
                    for (var p = [], m = 0; m < r[t].mPt.length; m++) null != r[t].mPt[m].m ? p[r[t].mPt[m].l] = e2.word[r[t].mPt[m].m] : p[r[t].mPt[m].l] = r[t].mPt[m].c;
                    e2.word = p.join("");
                  }
                  e2.result = true;
                  break;
                }
              }
            }, e2.removePre1 = function() {
              var r = e2.word;
              if (0 == e2.preRemoved && e2.word.length > 3) {
                var t = new RegExp("^(" + e2.pre.pre1.split(" ").join("|") + ")");
                e2.word = e2.word.replace(t, "");
              }
              return r != e2.word && (e2.preRemoved = true), false;
            }, e2.removeSuf1 = function() {
              var r = e2.word;
              if (0 == e2.sufRemoved && e2.word.length > 3) {
                var t = new RegExp("(" + e2.suf.suf1.split(" ").join("|") + ")$");
                e2.word = e2.word.replace(t, "");
              }
              return r != e2.word && (e2.sufRemoved = true), false;
            }, e2.removeSuf432 = function() {
              var r = e2.word;
              if (e2.word.length >= 6) {
                var t = new RegExp("(" + e2.suf.suf4.split(" ").join("|") + ")$");
                e2.word = e2.word.replace(t, "");
              }
              if (e2.word == r && e2.word.length >= 5) {
                var c = new RegExp("(" + e2.suf.suf3.split(" ").join("|") + ")$");
                e2.word = e2.word.replace(c, "");
              }
              if (e2.word == r && e2.word.length >= 4) {
                var l = new RegExp("(" + e2.suf.suf2.split(" ").join("|") + ")$");
                e2.word = e2.word.replace(l, "");
              }
              return r != e2.word && (e2.sufRemoved = true), false;
            }, e2.wordCheck = function() {
              for (var r = (e2.word, [e2.removeSuf432, e2.removeSuf1, e2.removePre1]), t = 0, c = false; e2.word.length >= 7 && !e2.result && t < r.length; ) 7 != e2.word.length || c ? (r[t](), t++, c = false) : (e2.checkPattern73(), c = true);
              var l = [e2.checkPattern63, e2.removeSuf432, e2.removeSuf1, e2.removePre1, e2.checkPattern64];
              for (t = 0; 6 == e2.word.length && !e2.result && t < l.length; ) l[t](), t++;
              var n = [e2.checkPattern53, e2.removeSuf432, e2.removeSuf1, e2.removePre1, e2.checkPattern54];
              for (t = 0; 5 == e2.word.length && !e2.result && t < n.length; ) n[t](), t++;
              var o = [e2.checkPattern43, e2.removeSuf1, e2.removePre1, e2.removeSuf432];
              for (t = 0; 4 == e2.word.length && !e2.result && t < o.length; ) o[t](), t++;
              return true;
            }, e2.checkPattern43 = function() {
              e2.patternCheck(e2.patterns.pt43);
            }, e2.checkPattern53 = function() {
              e2.patternCheck(e2.patterns.pt53);
            }, e2.checkPattern54 = function() {
              e2.patternCheck(e2.patterns.pt54);
            }, e2.checkPattern63 = function() {
              e2.patternCheck(e2.patterns.pt63);
            }, e2.checkPattern64 = function() {
              e2.patternCheck(e2.patterns.pt64);
            }, e2.checkPattern73 = function() {
              e2.patternCheck(e2.patterns.pt73);
            }, function(r) {
              return "function" == typeof r.update ? r.update(function(r2) {
                return e2.setCurrent(r2), e2.stem(), e2.getCurrent();
              }) : (e2.setCurrent(r), e2.stem(), e2.getCurrent());
            };
          })(), e.Pipeline.registerFunction(e.ar.stemmer, "stemmer-ar"), e.ar.stopWordFilter = e.generateStopWordFilter("\u060C \u0627\u0636 \u0627\u0645\u064A\u0646 \u0627\u0647 \u0627\u0647\u0627 \u0627\u064A \u0627 \u0627\u0628 \u0627\u062C\u0644 \u0627\u062C\u0645\u0639 \u0627\u062E \u0627\u062E\u0630 \u0627\u0635\u0628\u062D \u0627\u0636\u062D\u0649 \u0627\u0642\u0628\u0644 \u0627\u0642\u0644 \u0627\u0643\u062B\u0631 \u0627\u0644\u0627 \u0627\u0645 \u0627\u0645\u0627 \u0627\u0645\u0627\u0645\u0643 \u0627\u0645\u0627\u0645\u0643 \u0627\u0645\u0633\u0649 \u0627\u0645\u0627 \u0627\u0646 \u0627\u0646\u0627 \u0627\u0646\u062A \u0627\u0646\u062A\u0645 \u0627\u0646\u062A\u0645\u0627 \u0627\u0646\u062A\u0646 \u0627\u0646\u062A \u0627\u0646\u0634\u0627 \u0627\u0646\u0649 \u0627\u0648 \u0627\u0648\u0634\u0643 \u0627\u0648\u0644\u0626\u0643 \u0627\u0648\u0644\u0626\u0643\u0645 \u0627\u0648\u0644\u0627\u0621 \u0627\u0648\u0644\u0627\u0644\u0643 \u0627\u0648\u0647 \u0627\u064A \u0627\u064A\u0627 \u0627\u064A\u0646 \u0627\u064A\u0646\u0645\u0627 \u0627\u064A \u0627\u0646 \u0627\u064A \u0627\u0641 \u0627\u0630 \u0627\u0630\u0627 \u0627\u0630\u0627 \u0627\u0630\u0645\u0627 \u0627\u0630\u0646 \u0627\u0644\u0649 \u0627\u0644\u064A\u0643\u0645 \u0627\u0644\u064A\u0643\u0645\u0627 \u0627\u0644\u064A\u0643\u0646 \u0627\u0644\u064A\u0643 \u0627\u0644\u064A\u0643 \u0627\u0644\u0627 \u0627\u0645\u0627 \u0627\u0646 \u0627\u0646\u0645\u0627 \u0627\u064A \u0627\u064A\u0627\u0643 \u0627\u064A\u0627\u0643\u0645 \u0627\u064A\u0627\u0643\u0645\u0627 \u0627\u064A\u0627\u0643\u0646 \u0627\u064A\u0627\u0646\u0627 \u0627\u064A\u0627\u0647 \u0627\u064A\u0627\u0647\u0627 \u0627\u064A\u0627\u0647\u0645 \u0627\u064A\u0627\u0647\u0645\u0627 \u0627\u064A\u0627\u0647\u0646 \u0627\u064A\u0627\u064A \u0627\u064A\u0647 \u0627\u0646 \u0627 \u0627\u0628\u062A\u062F\u0627 \u0627\u062B\u0631 \u0627\u062C\u0644 \u0627\u062D\u062F \u0627\u062E\u0631\u0649 \u0627\u062E\u0644\u0648\u0644\u0642 \u0627\u0630\u0627 \u0627\u0631\u0628\u0639\u0629 \u0627\u0631\u062A\u062F \u0627\u0633\u062A\u062D\u0627\u0644 \u0627\u0637\u0627\u0631 \u0627\u0639\u0627\u062F\u0629 \u0627\u0639\u0644\u0646\u062A \u0627\u0641 \u0627\u0643\u062B\u0631 \u0627\u0643\u062F \u0627\u0644\u0627\u0644\u0627\u0621 \u0627\u0644\u0627\u0644\u0649 \u0627\u0644\u0627 \u0627\u0644\u0627\u062E\u064A\u0631\u0629 \u0627\u0644\u0627\u0646 \u0627\u0644\u0627\u0648\u0644 \u0627\u0644\u0627\u0648\u0644\u0649 \u0627\u0644\u062A\u0649 \u0627\u0644\u062A\u064A \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u064A\u0629 \u0627\u0644\u0630\u0627\u062A\u064A \u0627\u0644\u0630\u0649 \u0627\u0644\u0630\u064A \u0627\u0644\u0630\u064A\u0646 \u0627\u0644\u0633\u0627\u0628\u0642 \u0627\u0644\u0641 \u0627\u0644\u0644\u0627\u0626\u064A \u0627\u0644\u0644\u0627\u062A\u064A \u0627\u0644\u0644\u062A\u0627\u0646 \u0627\u0644\u0644\u062A\u064A\u0627 \u0627\u0644\u0644\u062A\u064A\u0646 \u0627\u0644\u0644\u0630\u0627\u0646 \u0627\u0644\u0644\u0630\u064A\u0646 \u0627\u0644\u0644\u0648\u0627\u062A\u064A \u0627\u0644\u0645\u0627\u0636\u064A \u0627\u0644\u0645\u0642\u0628\u0644 \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0649 \u0627\u0644\u064A\u0648\u0645 \u0627\u0645\u0627 \u0627\u0645\u0627\u0645 \u0627\u0645\u0633 \u0627\u0646 \u0627\u0646\u0628\u0631\u0649 \u0627\u0646\u0642\u0644\u0628 \u0627\u0646\u0647 \u0627\u0646\u0647\u0627 \u0627\u0648 \u0627\u0648\u0644 \u0627\u064A \u0627\u064A\u0627\u0631 \u0627\u064A\u0627\u0645 \u0627\u064A\u0636\u0627 \u0628 \u0628\u0627\u062A \u0628\u0627\u0633\u0645 \u0628\u0627\u0646 \u0628\u062E \u0628\u0631\u0633 \u0628\u0633\u0628\u0628 \u0628\u0633 \u0628\u0634\u0643\u0644 \u0628\u0636\u0639 \u0628\u0637\u0627\u0646 \u0628\u0639\u062F \u0628\u0639\u0636 \u0628\u0643 \u0628\u0643\u0645 \u0628\u0643\u0645\u0627 \u0628\u0643\u0646 \u0628\u0644 \u0628\u0644\u0649 \u0628\u0645\u0627 \u0628\u0645\u0627\u0630\u0627 \u0628\u0645\u0646 \u0628\u0646 \u0628\u0646\u0627 \u0628\u0647 \u0628\u0647\u0627 \u0628\u064A \u0628\u064A\u062F \u0628\u064A\u0646 \u0628\u0633 \u0628\u0644\u0647 \u0628\u0626\u0633 \u062A\u0627\u0646 \u062A\u0627\u0646\u0643 \u062A\u0628\u062F\u0644 \u062A\u062C\u0627\u0647 \u062A\u062D\u0648\u0644 \u062A\u0644\u0642\u0627\u0621 \u062A\u0644\u0643 \u062A\u0644\u0643\u0645 \u062A\u0644\u0643\u0645\u0627 \u062A\u0645 \u062A\u064A\u0646\u0643 \u062A\u064A\u0646 \u062A\u0647 \u062A\u064A \u062B\u0644\u0627\u062B\u0629 \u062B\u0645 \u062B\u0645 \u062B\u0645\u0629 \u062B\u0645 \u062C\u0639\u0644 \u062C\u0644\u0644 \u062C\u0645\u064A\u0639 \u062C\u064A\u0631 \u062D\u0627\u0631 \u062D\u0627\u0634\u0627 \u062D\u0627\u0644\u064A\u0627 \u062D\u0627\u064A \u062D\u062A\u0649 \u062D\u0631\u0649 \u062D\u0633\u0628 \u062D\u0645 \u062D\u0648\u0627\u0644\u0649 \u062D\u0648\u0644 \u062D\u064A\u062B \u062D\u064A\u062B\u0645\u0627 \u062D\u064A\u0646 \u062D\u064A \u062D\u0628\u0630\u0627 \u062D\u062A\u0649 \u062D\u0630\u0627\u0631 \u062E\u0644\u0627 \u062E\u0644\u0627\u0644 \u062F\u0648\u0646 \u062F\u0648\u0646\u0643 \u0630\u0627 \u0630\u0627\u062A \u0630\u0627\u0643 \u0630\u0627\u0646\u0643 \u0630\u0627\u0646 \u0630\u0644\u0643 \u0630\u0644\u0643\u0645 \u0630\u0644\u0643\u0645\u0627 \u0630\u0644\u0643\u0646 \u0630\u0648 \u0630\u0648\u0627 \u0630\u0648\u0627\u062A\u0627 \u0630\u0648\u0627\u062A\u064A \u0630\u064A\u062A \u0630\u064A\u0646\u0643 \u0630\u064A\u0646 \u0630\u0647 \u0630\u064A \u0631\u0627\u062D \u0631\u062C\u0639 \u0631\u0648\u064A\u062F\u0643 \u0631\u064A\u062B \u0631\u0628 \u0632\u064A\u0627\u0631\u0629 \u0633\u0628\u062D\u0627\u0646 \u0633\u0631\u0639\u0627\u0646 \u0633\u0646\u0629 \u0633\u0646\u0648\u0627\u062A \u0633\u0648\u0641 \u0633\u0648\u0649 \u0633\u0627\u0621 \u0633\u0627\u0621\u0645\u0627 \u0634\u0628\u0647 \u0634\u062E\u0635\u0627 \u0634\u0631\u0639 \u0634\u062A\u0627\u0646 \u0635\u0627\u0631 \u0635\u0628\u0627\u062D \u0635\u0641\u0631 \u0635\u0647 \u0635\u0647 \u0636\u062F \u0636\u0645\u0646 \u0637\u0627\u0642 \u0637\u0627\u0644\u0645\u0627 \u0637\u0641\u0642 \u0637\u0642 \u0638\u0644 \u0639\u0627\u062F \u0639\u0627\u0645 \u0639\u0627\u0645\u0627 \u0639\u0627\u0645\u0629 \u0639\u062F\u0627 \u0639\u062F\u0629 \u0639\u062F\u062F \u0639\u062F\u0645 \u0639\u0633\u0649 \u0639\u0634\u0631 \u0639\u0634\u0631\u0629 \u0639\u0644\u0642 \u0639\u0644\u0649 \u0639\u0644\u064A\u0643 \u0639\u0644\u064A\u0647 \u0639\u0644\u064A\u0647\u0627 \u0639\u0644 \u0639\u0646 \u0639\u0646\u062F \u0639\u0646\u062F\u0645\u0627 \u0639\u0648\u0636 \u0639\u064A\u0646 \u0639\u062F\u0633 \u0639\u0645\u0627 \u063A\u062F\u0627 \u063A\u064A\u0631  \u0641 \u0641\u0627\u0646 \u0641\u0644\u0627\u0646 \u0641\u0648 \u0641\u0649 \u0641\u064A \u0641\u064A\u0645 \u0641\u064A\u0645\u0627 \u0641\u064A\u0647 \u0641\u064A\u0647\u0627 \u0642\u0627\u0644 \u0642\u0627\u0645 \u0642\u0628\u0644 \u0642\u062F \u0642\u0637 \u0642\u0644\u0645\u0627 \u0642\u0648\u0629 \u0643\u0627\u0646\u0645\u0627 \u0643\u0627\u064A\u0646 \u0643\u0627\u064A \u0643\u0627\u064A\u0646 \u0643\u0627\u062F \u0643\u0627\u0646 \u0643\u0627\u0646\u062A \u0643\u0630\u0627 \u0643\u0630\u0644\u0643 \u0643\u0631\u0628 \u0643\u0644 \u0643\u0644\u0627 \u0643\u0644\u0627\u0647\u0645\u0627 \u0643\u0644\u062A\u0627 \u0643\u0644\u0645 \u0643\u0644\u064A\u0643\u0645\u0627 \u0643\u0644\u064A\u0647\u0645\u0627 \u0643\u0644\u0645\u0627 \u0643\u0644\u0627 \u0643\u0645 \u0643\u0645\u0627 \u0643\u064A \u0643\u064A\u062A \u0643\u064A\u0641 \u0643\u064A\u0641\u0645\u0627 \u0643\u0627\u0646 \u0643\u062E \u0644\u0626\u0646 \u0644\u0627 \u0644\u0627\u062A \u0644\u0627\u0633\u064A\u0645\u0627 \u0644\u062F\u0646 \u0644\u062F\u0649 \u0644\u0639\u0645\u0631 \u0644\u0642\u0627\u0621 \u0644\u0643 \u0644\u0643\u0645 \u0644\u0643\u0645\u0627 \u0644\u0643\u0646 \u0644\u0643\u0646\u0645\u0627 \u0644\u0643\u064A \u0644\u0643\u064A\u0644\u0627 \u0644\u0644\u0627\u0645\u0645 \u0644\u0645 \u0644\u0645\u0627 \u0644\u0645\u0627 \u0644\u0646 \u0644\u0646\u0627 \u0644\u0647 \u0644\u0647\u0627 \u0644\u0648 \u0644\u0648\u0643\u0627\u0644\u0629 \u0644\u0648\u0644\u0627 \u0644\u0648\u0645\u0627 \u0644\u064A \u0644\u0633\u062A \u0644\u0633\u062A \u0644\u0633\u062A\u0645 \u0644\u0633\u062A\u0645\u0627 \u0644\u0633\u062A\u0646 \u0644\u0633\u062A \u0644\u0633\u0646 \u0644\u0639\u0644 \u0644\u0643\u0646 \u0644\u064A\u062A \u0644\u064A\u0633 \u0644\u064A\u0633\u0627 \u0644\u064A\u0633\u062A\u0627 \u0644\u064A\u0633\u062A \u0644\u064A\u0633\u0648\u0627 \u0644\u0633\u0646\u0627 \u0645\u0627 \u0645\u0627\u0627\u0646\u0641\u0643 \u0645\u0627\u0628\u0631\u062D \u0645\u0627\u062F\u0627\u0645 \u0645\u0627\u0630\u0627 \u0645\u0627\u0632\u0627\u0644 \u0645\u0627\u0641\u062A\u0626 \u0645\u0627\u064A\u0648 \u0645\u062A\u0649 \u0645\u062B\u0644 \u0645\u0630 \u0645\u0633\u0627\u0621 \u0645\u0639 \u0645\u0639\u0627\u0630 \u0645\u0642\u0627\u0628\u0644 \u0645\u0643\u0627\u0646\u0643\u0645 \u0645\u0643\u0627\u0646\u0643\u0645\u0627 \u0645\u0643\u0627\u0646\u0643\u0646 \u0645\u0643\u0627\u0646\u0643 \u0645\u0644\u064A\u0627\u0631 \u0645\u0644\u064A\u0648\u0646 \u0645\u0645\u0627 \u0645\u0645\u0646 \u0645\u0646 \u0645\u0646\u0630 \u0645\u0646\u0647\u0627 \u0645\u0647 \u0645\u0647\u0645\u0627 \u0645\u0646 \u0645\u0646 \u0646\u062D\u0646 \u0646\u062D\u0648 \u0646\u0639\u0645 \u0646\u0641\u0633 \u0646\u0641\u0633\u0647 \u0646\u0647\u0627\u064A\u0629 \u0646\u062E \u0646\u0639\u0645\u0627 \u0646\u0639\u0645 \u0647\u0627 \u0647\u0627\u0624\u0645 \u0647\u0627\u0643 \u0647\u0627\u0647\u0646\u0627 \u0647\u0628 \u0647\u0630\u0627 \u0647\u0630\u0647 \u0647\u0643\u0630\u0627 \u0647\u0644 \u0647\u0644\u0645 \u0647\u0644\u0627 \u0647\u0645 \u0647\u0645\u0627 \u0647\u0646 \u0647\u0646\u0627 \u0647\u0646\u0627\u0643 \u0647\u0646\u0627\u0644\u0643 \u0647\u0648 \u0647\u064A \u0647\u064A\u0627 \u0647\u064A\u062A \u0647\u064A\u0627 \u0647\u0624\u0644\u0627\u0621 \u0647\u0627\u062A\u0627\u0646 \u0647\u0627\u062A\u064A\u0646 \u0647\u0627\u062A\u0647 \u0647\u0627\u062A\u064A \u0647\u062C \u0647\u0630\u0627 \u0647\u0630\u0627\u0646 \u0647\u0630\u064A\u0646 \u0647\u0630\u0647 \u0647\u0630\u064A \u0647\u064A\u0647\u0627\u062A \u0648\u0627 \u0648\u0627\u062D\u062F \u0648\u0627\u0636\u0627\u0641 \u0648\u0627\u0636\u0627\u0641\u062A \u0648\u0627\u0643\u062F \u0648\u0627\u0646 \u0648\u0627\u0647\u0627 \u0648\u0627\u0648\u0636\u062D \u0648\u0631\u0627\u0621\u0643 \u0648\u0641\u064A \u0648\u0642\u0627\u0644 \u0648\u0642\u0627\u0644\u062A \u0648\u0642\u062F \u0648\u0642\u0641 \u0648\u0643\u0627\u0646 \u0648\u0643\u0627\u0646\u062A \u0648\u0644\u0627 \u0648\u0644\u0645 \u0648\u0645\u0646 \u0648\u0647\u0648 \u0648\u0647\u064A \u0648\u064A\u0643\u0627\u0646 \u0648\u064A \u0648\u0634\u0643\u0627\u0646 \u064A\u0643\u0648\u0646 \u064A\u0645\u0643\u0646 \u064A\u0648\u0645 \u0627\u064A\u0627\u0646".split(" ")), e.Pipeline.registerFunction(e.ar.stopWordFilter, "stopWordFilter-ar");
        };
      });
    }
  });

  // ns-hugo-params:js/theme-search/index.js
  var translations = { ar: { Did_you_mean: '\u0647\u0644 \u062A\u0642\u0635\u062F "{0}"\u061F', N_results_found: { "1": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0646\u062A\u064A\u062C\u0629 \u0648\u0627\u062D\u062F\u0629 \u0644\u0640 "{0}"', "1000000": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u0646\u062A\u064A\u062C\u0629 \u0644\u0640 "{0}"', "11": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u0646\u062A\u064A\u062C\u0629 \u0644\u0640 "{0}"', "2": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0646\u062A\u064A\u062C\u062A\u064A\u0646 \u0644\u0640 "{0}"', "21": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u0646\u062A\u064A\u062C\u0629 \u0644\u0640 "{0}"', "3": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u0646\u062A\u0627\u0626\u062C \u0644\u0640 "{0}"', "6": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u0646\u062A\u0627\u0626\u062C \u0644\u0640 "{0}"', "7": '\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 {1} \u0646\u062A\u0627\u0626\u062C \u0644\u0640 "{0}"' }, No_results_found: '\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0646\u062A\u0627\u0626\u062C \u0644\u0640 "{0}"' }, en: { Did_you_mean: 'Did you mean "{0}"?', N_results_found: { "1": '{1} result found for "{0}"', "1000000": '{1} results found for "{0}"', "11": '{1} results found for "{0}"', "2": '{1} results found for "{0}"', "21": '{1} results found for "{0}"', "3": '{1} results found for "{0}"', "6": '{1} results found for "{0}"', "7": '{1} results found for "{0}"' }, No_results_found: 'No results found for "{0}"' } };

  // ns-hugo-imp:js/theme-search/index.js
  var import_auto_complete = __toESM(require_auto_complete());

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

  // ns-hugo-imp:js/theme-search/index.js
  var pageConfig = document.querySelector("#R-search-page-config").dataset;
  var T = translations[pageConfig.languageName];
  var adapter = null;
  var elc = document.querySelector("#R-main");
  var relBaseUri = pageConfig.relBaseUri;
  function ready(fn) {
    if (document.readyState == "complete") {
      fn();
    } else {
      document.addEventListener("DOMContentLoaded", fn);
    }
  }
  function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function longestFirst(words2) {
    return words2.slice().sort(function(a, b) {
      return b.length - a.length;
    });
  }
  function rememberMarks(value, results) {
    if (!window.relearn.setSearchMarks) {
      return false;
    }
    var typed = value.toLowerCase().split(" ").filter(function(word) {
      return word.trim() != "";
    });
    var marks2 = /* @__PURE__ */ Object.create(null);
    results.forEach(function(item) {
      (item.marks || []).forEach(function(mark) {
        var key = mark.toLowerCase();
        if (!(key in marks2) && !typed.some(function(word) {
          return key.indexOf(word) >= 0;
        })) {
          marks2[key] = mark;
        }
      });
    });
    return window.relearn.setSearchMarks(value, Object.values(marks2));
  }
  function getSearchinput() {
    return document.querySelector("#R-searchresults") && document.querySelector(".searchform input.search-by");
  }
  var isSearchEngineReady = false;
  var resolveSearchEngine;
  var searchEngineReady = new Promise(function(resolve) {
    resolveSearchEngine = resolve;
  });
  var isSearchEngineRequested = false;
  function requestSearchEngine() {
    if (isSearchEngineRequested || !adapter) {
      return;
    }
    isSearchEngineRequested = true;
    adapter.init().then(function() {
      isSearchEngineReady = true;
      resolveSearchEngine();
      executeInitialSearch();
    }).catch(function(e) {
      console.error("Error getting the search ready", e);
    });
  }
  function executeInitialSearch() {
    if (window.relearn.isSearchInterfaceReady && isSearchEngineReady) {
      var input = getSearchinput();
      if (!input) {
        return;
      }
      var value = input.value;
      executeSearch(value);
    }
  }
  function executeTriggeredSearch() {
    var input = getSearchinput();
    if (!input) {
      return;
    }
    var value = input.value;
    var url = new URL(window.location);
    var oldValue = url.searchParams.get("search-by");
    if (value != oldValue) {
      var state = window.history.state || {};
      state = Object.assign({}, typeof state === "object" ? state : {});
      url.searchParams.set("search-by", value);
      state.contentScrollTop = +elc.scrollTop;
      window.history.replaceState(state, "");
      delete state.contentScrollTop;
      state.search = url.toString();
      var scrollPositionKey = window.relearn.absBaseUri + "/scroll-position/" + document.querySelector("body").dataset.origin;
      window.history.pushState(state, "", url);
      window.sessionStorage.removeItem(scrollPositionKey);
    }
    executeSearch(value);
  }
  function executeHistorySearch(event) {
    if (event.state) {
      var state = window.history.state || {};
      state = Object.assign({}, typeof state === "object" ? state : {});
      if (state.search) {
        var url = new URL(state.search);
        var search2 = url.searchParams.get("search-by") || "";
        var inputs = document.querySelectorAll("input.search-by");
        inputs.forEach(function(e) {
          e.value = search2;
          e.dispatchEvent(new Event("input"));
        });
        executeSearch(search2);
      }
    }
  }
  function bestSection(item) {
    var page = item.page;
    var content = page.content || "";
    var words2 = ((item.matches || [])[0] || "").split(/\s+/).filter(Boolean);
    if (!page.sections || !page.sections.length || !words2.length) {
      return null;
    }
    var starting = function(words3) {
      return new RegExp("(?<![\\p{L}\\p{M}\\p{N}])(?:" + longestFirst(words3).map(escapeRegex).join("|") + ")", "giu");
    };
    var missing = false;
    var res = words2.reduce(function(res2, word) {
      var re = starting([word]);
      var held = (page.title + " " + content).search(re) >= 0;
      missing = missing || !held;
      return held ? res2.concat(re) : res2;
    }, []);
    if (missing && item.marks && item.marks.length) {
      res.push(starting(item.marks));
    }
    if (!res.length) {
      return null;
    }
    var chars = /[\uD800-\uDFFF]/.test(content) ? Array.from(content) : null;
    var text = function(start, end) {
      return chars ? chars.slice(start, end).join("") : content.slice(start, end);
    };
    var count = function(re, s) {
      return (s.match(re) || []).length;
    };
    var best = null;
    [{ title: page.title, start: 0 }].concat(page.sections).forEach(function(section, i, all) {
      var body = text(section.start, i + 1 < all.length ? all[i + 1].start : void 0);
      var inTitle = 0;
      var score = res.reduce(function(score2, re) {
        var titled = count(re, section.title);
        inTitle += titled;
        return score2 + (titled ? 10 : count(re, page.title) ? 8 : 0) + Math.min(count(re, body), 5) / 2;
      }, 0);
      score += 5 * Math.min(inTitle, res.length) / Math.max(section.title.split(/\s+/).length, res.length);
      if (!best || score > best.score) {
        best = { id: section.id, text: body, score };
      }
    });
    return best;
  }
  var segmenter = new Intl.Segmenter(void 0, { granularity: "word" });
  function excerpt(item, content) {
    content = content || "";
    var matches = item.matches || [];
    var marks2 = item.marks || [];
    var find = function(words2, bordered) {
      words2 = words2.filter(Boolean);
      if (!words2.length) {
        return null;
      }
      var pattern = "(?:" + longestFirst(words2).map(escapeRegex).join("|") + ")";
      if (bordered) {
        pattern = "(?<![\\p{L}\\p{M}\\p{N}])" + pattern + "(?![\\p{L}\\p{M}\\p{N}])";
      }
      return content.match(new RegExp(pattern, "iu"));
    };
    var typed = matches.slice(0, 1);
    var match = find(typed, true) || find(marks2, true) || find(marks2, false) || find(matches.slice(1), true) || find(typed, false);
    if (!match) {
      return "";
    }
    var numContextWords = 2;
    var reach = 100;
    var start = match.index;
    var end = start + match[0].length;
    var from = Math.max(start - reach, 0);
    Array.from(segmenter.segment(content.slice(from, start))).filter(function(segment) {
      return segment.isWordLike;
    }).slice(-numContextWords).slice(0, 1).forEach(function(segment) {
      start = from + segment.index;
    });
    Array.from(segmenter.segment(content.slice(end, end + reach))).filter(function(segment) {
      return segment.isWordLike;
    }).slice(0, numContextWords).slice(-1).forEach(function(segment) {
      end += segment.index + segment.segment.length;
    });
    return content.slice(start, end).replace(/\s+/g, " ");
  }
  function renderItem(item) {
    var page = item.page;
    var section = bestSection(item);
    var contents = section ? [section.text, page.content] : [page.content];
    var context = contents.reduce(function(context2, content) {
      return context2 || excerpt(item, content);
    }, "");
    var divsuggestion = document.createElement("a");
    divsuggestion.className = "autocomplete-suggestion";
    divsuggestion.setAttribute("href", relBaseUri + page.uri + (section && section.id ? "#" + section.id : ""));
    var divlink = document.createElement("span");
    divlink.className = "link";
    divlink.innerText = page.title;
    var divtitle = document.createElement("div");
    divtitle.className = "title";
    var spanmark = document.createElement("span");
    spanmark.setAttribute("aria-hidden", "true");
    spanmark.innerText = "\xBB ";
    divtitle.appendChild(spanmark);
    divtitle.appendChild(divlink);
    divsuggestion.appendChild(divtitle);
    var divbreadcrumb = document.createElement("div");
    divbreadcrumb.className = "breadcrumbs";
    divbreadcrumb.innerText = page.breadcrumb || "";
    divsuggestion.appendChild(divbreadcrumb);
    if (context) {
      var divcontext = document.createElement("div");
      divcontext.className = "context";
      divcontext.innerText = context;
      divsuggestion.appendChild(divcontext);
    }
    return divsuggestion;
  }
  function resolvePlaceholders(s, args) {
    var args = args || [];
    return s.replace(/{([0-9]+)}/g, function(match, index) {
      return typeof args[index] == "undefined" ? match : args[index];
    });
  }
  function resultHint(value, results) {
    if (!results.length) {
      return resolvePlaceholders(T.No_results_found, [value]);
    }
    return resolvePlaceholders(pluralForm(T.N_results_found, results.length), [value, results.length]);
  }
  function suggestionFor(value) {
    return adapter.suggest && adapter.suggest(value) || null;
  }
  function renderSuggestion(suggestion, url) {
    var link = document.createElement("a");
    if (url) {
      url = new URL(url);
      url.searchParams.set("search-by", suggestion);
      link.setAttribute("href", url.toString());
    }
    link.innerText = resolvePlaceholders(T.Did_you_mean, [suggestion]);
    return link;
  }
  var maxSuggestions = 10;
  var shortWords = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
  function tooShort(term) {
    return term.trim().length < (shortWords.test(term) ? 2 : 3);
  }
  function renderMore(item) {
    var more = document.createElement("a");
    more.className = "autocomplete-suggestion autocomplete-more";
    more.setAttribute("href", item.href);
    more.innerText = item.text;
    return more;
  }
  function renderMeant(item) {
    var meant = renderSuggestion(item.meant, item.page);
    meant.className = "autocomplete-suggestion autocomplete-meant";
    meant.setAttribute("data-search-by", item.meant);
    return meant;
  }
  function initStatus(list) {
    var status = document.createElement("div");
    status.className = "a11y-only";
    status.setAttribute("role", "status");
    list.insertAdjacentElement("afterend", status);
    return status;
  }
  var searches = 0;
  function executeSearch(value) {
    var current = ++searches;
    var input = getSearchinput();
    var results = document.querySelector("#R-searchresults");
    var hint = document.querySelector(".searchhint");
    hint.innerText = "";
    results.textContent = "";
    var print = document.querySelector(".topbar-button-print a");
    if (print) {
      var printUrl = new URL(print.href);
      printUrl.searchParams.delete("search-by");
      if (value.length) {
        printUrl.searchParams.set("search-by", value);
      }
      print.href = printUrl;
    }
    (async function() {
      requestSearchEngine();
      await searchEngineReady;
      var a = await adapter.search(value);
      if (current != searches) {
        return;
      }
      if (value.length) {
        hint.innerText = resultHint(value, a);
        var suggestion = suggestionFor(value);
        if (suggestion) {
          hint.innerText += " \u2013 ";
          hint.appendChild(renderSuggestion(suggestion, window.location));
        }
      }
      if (a.length) {
        a.forEach(function(item) {
          results.appendChild(renderItem(item));
        });
        if (!rememberMarks(value, a)) {
          window.relearn.markSearch();
        }
      }
      var active = document.activeElement;
      if (!active || active.form == input.form || !active.matches("input, textarea, select")) {
        input.focus();
      }
      var state = window.history.state || {};
      state = Object.assign({}, typeof state === "object" ? state : {});
      if (Object.hasOwn(state, "contentScrollTop")) {
        window.setTimeout(function() {
          elc.scrollTop = +state.contentScrollTop;
        }, 10);
        return;
      }
    })();
  }
  function initSearchAfterLoad() {
    if (!adapter) {
      return;
    }
    var input = getSearchinput();
    if (input) {
      requestSearchEngine();
      var state = window.history.state || {};
      state = Object.assign({}, typeof state === "object" ? state : {});
      state.search = window.location.toString();
      window.history.replaceState(state, "");
    }
    document.querySelectorAll(".searchbox input.search-by").forEach(function(box) {
      box.addEventListener("focus", requestSearchEngine, { once: true });
      var status = null;
      var hints = /* @__PURE__ */ Object.create(null);
      var page = box.form && box.form.getAttribute("action") ? box.form.action : null;
      new import_auto_complete.default({
        /* selector for the search box element */
        selectorToInsert: "search:has(.searchbox)",
        selector: box,
        minChars: 2,
        /* source is the callback to perform the search */
        source: async function(term, response) {
          if (tooShort(term)) {
            response([]);
            return;
          }
          requestSearchEngine();
          await searchEngineReady;
          let a = await adapter.search(term);
          hints[term] = resultHint(term, a);
          var shown = a;
          if (page && a.length > maxSuggestions) {
            var url = new URL(page);
            url.searchParams.set("search-by", term);
            shown = a.slice(0, maxSuggestions).concat({ more: true, href: url.toString(), text: hints[term] });
          }
          var suggestion = suggestionFor(term);
          if (suggestion) {
            shown = [{ meant: suggestion, page }].concat(shown);
            hints[term] += " " + resolvePlaceholders(T.Did_you_mean, [suggestion]);
          }
          response(shown);
          rememberMarks(term, a);
        },
        /* onUpdate callback fires when the suggestions of the term in the box are shown, or there are none */
        onUpdate: function(term) {
          if (status) {
            status.innerText = hints[term] || "";
          }
        },
        /* renderItem displays individual search results */
        renderItem: function(item, _term) {
          return (item.meant ? renderMeant(item) : item.more ? renderMore(item) : renderItem(item)).outerHTML;
        },
        /* onSelect callback fires when a search suggestion is chosen */
        onSelect: function(e, term, item) {
          e.preventDefault();
          var meant = item.getAttribute("data-search-by");
          if (meant) {
            box.value = meant;
            box.dispatchEvent(new Event("input"));
            setTimeout(box.focusHandler, 50, {});
            return;
          }
          location.href = item.getAttribute("href");
        }
      });
      if (box.sc) {
        status = initStatus(box.sc);
      }
      if (box == document.activeElement) {
        box.dispatchEvent(new Event("focus"));
      }
    });
  }
  function initSearch(searchAdapter) {
    adapter = searchAdapter;
    window.relearn.executeInitialSearch = executeInitialSearch;
    window.addEventListener("popstate", executeHistorySearch);
    var input = getSearchinput();
    if (input) {
      input.form.addEventListener("submit", function(event) {
        event.preventDefault();
        executeTriggeredSearch();
      });
      input.addEventListener("keydown", function(event) {
        if (event.key == "Escape") {
          setTimeout(function() {
            input.focus();
          }, 0);
        }
      });
    }
    ready(initSearchAfterLoad);
  }

  // ns-hugo-imp:js/theme-search/adapter/lunr.js
  var lunr_exports = {};
  __export(lunr_exports, {
    addLanguage: () => addLanguage,
    addWordcut: () => addWordcut,
    init: () => init,
    search: () => search,
    suggest: () => suggest
  });

  // ns-hugo-params:js/theme-search/adapter/lunr.js
  var contentLangs = ["ar"];

  // ns-hugo-imp:js/theme-search/adapter/lunr.js
  var import_lunr_min = __toESM(require_lunr_min());
  var import_lunr_stemmer_support_min = __toESM(require_lunr_stemmer_support_min());

  // ns-hugo-imp:js/theme-search/accents.js
  function withoutAccents(word) {
    return word.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").replace(/ł/g, "l").replace(/ı/g, "i");
  }

  // ns-hugo-imp:js/theme-search/searchindex.js
  function loadIndex() {
    var config = JSON.parse(document.querySelector("#R-search-site-config").textContent);
    var relBasePath = document.querySelector("#R-search-page-config").dataset.relBasePath;
    return new Promise(function(resolve, reject) {
      var js = document.createElement("script");
      js.src = relBasePath + "/" + config.indexFile;
      if (config.indexIntegrity) {
        js.integrity = config.indexIntegrity;
      }
      js.setAttribute("async", "");
      js.addEventListener("load", function() {
        resolve(relearn_searchindex);
      });
      js.addEventListener("error", function() {
        reject(new Error("the index could not be loaded"));
      });
      document.head.appendChild(js);
    });
  }

  // ns-hugo-imp:js/theme-search/adapter/lunr.js
  var lunrIndex;
  var pagesIndex;
  var searchSetup;
  (0, import_lunr_stemmer_support_min.default)(import_lunr_min.default);
  function addLanguage(language) {
    language(import_lunr_min.default);
  }
  function addWordcut(wordcut) {
    import_lunr_min.default.wordcut = wordcut;
  }
  function register(fn, label) {
    if (!fn.label) {
      import_lunr_min.default.Pipeline.registerFunction(fn, label);
    }
    return fn;
  }
  var foldedLangs = ["es", "hu", "it", "pl", "pt", "ro", "tr"];
  function foldAccents(token) {
    var word = token.toString();
    var folded = withoutAccents(word);
    return folded == word ? token : [
      token,
      token.clone(function() {
        return folded;
      })
    ];
  }
  function languageSteps(lang) {
    var steps = { stopwords: [], index: [], search: [], stemmers: [] };
    if (lang == "en") {
      steps.letters = "\\w";
      steps.stopwords.push(import_lunr_min.default.stopWordFilter);
      steps.stemmers.push(import_lunr_min.default.stemmer);
      return steps;
    }
    var plugin = import_lunr_min.default[lang];
    steps.letters = plugin.wordCharacters;
    steps.tokenizer = typeof plugin.tokenizer == "function" ? plugin.tokenizer : null;
    var collector = function() {
      var fns = [];
      return {
        fns,
        reset: function() {
          fns.length = 0;
        },
        add: function() {
          fns.push.apply(fns, arguments);
        }
      };
    };
    var setup = { pipeline: collector(), searchPipeline: collector() };
    plugin.call(setup);
    ["index", "search"].forEach(function(kind) {
      var fns = kind == "index" ? setup.pipeline.fns : setup.searchPipeline.fns;
      fns.forEach(function(fn, i) {
        register(fn, "relearn-" + lang + "-" + kind + "-" + i);
        if (fn === plugin.trimmer) {
        } else if (fn === plugin.stopWordFilter) {
          kind == "index" && steps.stopwords.push(fn);
        } else if (fn === plugin.stemmer) {
          kind == "index" && steps.stemmers.push(fn);
        } else {
          steps[kind].push(fn);
        }
      });
    });
    if (foldedLangs.indexOf(lang) >= 0) {
      if (typeof plugin.accentFold != "function") {
        steps.index.push(register(foldAccents, "relearn-foldAccents"));
      } else if (steps.index.indexOf(plugin.accentFold) < 0) {
        register(plugin.accentFold, "relearn-" + lang + "-accentFold");
        steps.index.push(plugin.accentFold);
        steps.search.push(plugin.accentFold);
      }
    }
    return steps;
  }
  var apostrophe = new RegExp(String.fromCharCode(8217), "g");
  function nfc(token) {
    return token.update(function(s) {
      return s.normalize("NFC").replace(apostrophe, "'");
    });
  }
  function plainI(obj) {
    if (obj == null) {
      return obj;
    }
    if (Array.isArray(obj)) {
      return obj.map(plainI);
    }
    return obj.toString().replace(/İ/g, "I");
  }
  function chain(fns, token, i, tokens) {
    return fns.reduce(function(t, fn) {
      return t && fn(t, i, tokens);
    }, token);
  }
  function wordAndStem(stemmers, label) {
    return register(function(token, i, tokens) {
      var stem = chain(stemmers, token.clone(), i, tokens);
      return !stem || stem.toString() == token.toString() ? token : [token, stem];
    }, label);
  }
  function stemOnly(stemmers, label) {
    return register(function(token, i, tokens) {
      return chain(stemmers, token, i, tokens);
    }, label);
  }
  var home = document.querySelector("#R-search-page-config").dataset.home || "/";
  function pathOf(page) {
    var uri = page.uri || "";
    if (uri.indexOf(home) == 0) {
      uri = uri.slice(home.length);
    }
    return uri.replace(/(^|\/)index\.html$|\.html$/, "").replace(/[/._-]+/g, " ");
  }
  var compound = /[._:/]\p{L}|\p{Ll}\p{Lu}|\p{Lu}\p{Lu}\p{Ll}/u;
  var part = /\p{Lu}+(?=\p{Lu}[\p{Ll}\p{M}])|\p{Lu}?[\p{Ll}\p{M}]+|\p{Lu}+|\p{N}+/gu;
  function subwords(obj, tokens) {
    if (obj == null || Array.isArray(obj)) {
      return [];
    }
    var text = obj.toString();
    var parts = [];
    tokens.forEach(function(t) {
      var p = t.metadata && t.metadata.position;
      if (!p) {
        return;
      }
      var word = text.slice(p[0], p[0] + p[1]);
      if (!compound.test(word)) {
        return;
      }
      var found = [];
      for (var m = part.exec(word); m; m = part.exec(word)) {
        found.push(m);
      }
      part.lastIndex = 0;
      if (found.length < 2) {
        return;
      }
      found.forEach(function(m2) {
        if (m2[0].length < 3) {
          return;
        }
        var metadata = Object.assign({}, t.metadata, { position: [p[0] + m2.index, m2[0].length] });
        parts.push(new import_lunr_min.default.Token(m2[0].toLowerCase(), metadata));
      });
    });
    return parts;
  }
  function mergedTokenizer(tokenizers) {
    return function(obj, metadata) {
      obj = plainI(obj);
      var tokens = import_lunr_min.default.tokenizer(obj, metadata);
      tokens = tokens.concat(subwords(obj, tokens));
      if (!tokenizers.length) {
        return tokens;
      }
      var runs = tokens.slice();
      var seen = /* @__PURE__ */ Object.create(null);
      tokens.forEach(function(t) {
        seen[t.toString()] = true;
      });
      var lead = Array.isArray(obj) || obj == null ? 0 : obj.toString().match(/^\s*/)[0].length;
      var located = [];
      tokenizers.forEach(function(tokenizer) {
        tokenizer(obj, metadata).forEach(function(t) {
          t = typeof t == "string" ? new import_lunr_min.default.Token(t, Object.assign({}, metadata)) : t;
          var p = t.metadata && t.metadata.position;
          if (p) {
            if (lead) {
              p = t.metadata.position = [p[0] + lead, p[1]];
            }
            located.push([p[0], p[0] + p[1]]);
          }
          if (!seen[t.toString()]) {
            seen[t.toString()] = true;
            tokens.push(t);
          }
        });
      });
      if (located.length) {
        located.sort(function(a, b) {
          return a[0] - b[0];
        });
        var next = 0;
        runs.forEach(function(t) {
          var p = t.metadata && t.metadata.position;
          if (!p) {
            return;
          }
          var start = p[0];
          var end = p[0] + p[1];
          while (next < located.length && located[next][0] < start) {
            next++;
          }
          var inside = false;
          for (var i = next; i < located.length && located[i][0] < end; i++) {
            if (located[i][0] == start && located[i][1] == end) {
              return;
            }
            inside = inside || located[i][1] <= end;
          }
          if (inside) {
            delete t.metadata.position;
          }
        });
      }
      return tokens;
    };
  }
  function setupPipelines(builder, contentLangs2, steps) {
    var langs = contentLangs2.join("-");
    var trimmer = register(
      import_lunr_min.default.trimmerSupport.generateTrimmer(
        steps.map(function(s) {
          return s.letters;
        }).join("")
      ),
      "relearn-trimmer-" + langs
    );
    var all = function(name) {
      return steps.reduce(function(fns, s) {
        return fns.concat(s[name]);
      }, []).filter(function(fn, i, fns) {
        return fns.indexOf(fn) == i;
      });
    };
    var stopwords = all("stopwords");
    var stemmers = all("stemmers");
    var normalize = register(nfc, "relearn-nfc");
    var index = [normalize, trimmer].concat(stopwords, all("index"));
    var written = [normalize, trimmer].concat(all("search"));
    var search2 = written;
    if (stemmers.length) {
      index = index.concat(wordAndStem(stemmers, "relearn-stemmer-index-" + langs));
      search2 = written.concat(stemOnly(stemmers, "relearn-stemmer-search-" + langs));
    }
    builder.pipeline.reset();
    builder.pipeline.add.apply(builder.pipeline, index);
    builder.searchPipeline.reset();
    builder.searchPipeline.add.apply(builder.searchPipeline, search2);
    var wildcard = new import_lunr_min.default.Pipeline();
    wildcard.add.apply(wildcard, written);
    builder.tokenizer = mergedTokenizer(
      steps.map(function(s) {
        return s.tokenizer;
      }).filter(Boolean)
    );
    searchSetup = {
      tokenizer: builder.tokenizer,
      all: builder.searchPipeline,
      wildcard,
      // the words the index leaves out
      stopwords
    };
  }
  async function init() {
    var contentLangs2 = contentLangs;
    pagesIndex = await loadIndex();
    var steps = contentLangs2.map(languageSteps);
    lunrIndex = (0, import_lunr_min.default)(function() {
      setupPipelines(this, contentLangs2, steps);
      this.metadataWhitelist = ["position"];
      this.ref("index");
      this.field("title", {
        boost: 15
      });
      this.field("tags", {
        boost: 10
      });
      this.field("content", {
        boost: 5
      });
      this.field("description", {
        boost: 5
      });
      this.field("breadcrumb", {
        boost: 10
      });
      this.field("address", {
        boost: 10,
        extractor: function(page) {
          return pathOf(page);
        }
      });
      pagesIndex.forEach(function(page, idx) {
        page.index = idx;
        this.add(page);
      }, this);
    });
  }
  function words(pipeline, token) {
    return pipeline.run([token.clone()]).filter(function(t) {
      return t && t.toString();
    });
  }
  function marks(page, metadata, related) {
    var found = /* @__PURE__ */ Object.create(null);
    Object.keys(metadata).forEach(function(term) {
      if (related && !related(term)) {
        return;
      }
      ["title", "content"].forEach(function(field) {
        var text = page[field] || "";
        ((metadata[term][field] || {}).position || []).forEach(function(p) {
          if (!p) {
            return;
          }
          var word = text.slice(p[0], p[0] + p[1]).replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, "");
          if (word) {
            found[word] = true;
          }
        });
      });
    });
    return Object.keys(found);
  }
  function query(clauses) {
    return lunrIndex.query(function(q) {
      clauses.forEach(function(c) {
        q.term(c.term, Object.assign({ usePipeline: false }, c.options));
      });
    });
  }
  function distance(a, b) {
    var d = [];
    for (var i = 0; i <= a.length; i++) {
      d[i] = [i];
    }
    for (var j = 0; j <= b.length; j++) {
      d[0][j] = j;
    }
    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] == b[j - 2] && a[i - 2] == b[j - 1]) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return d[a.length][b.length];
  }
  function base(letter) {
    return (letter || "").normalize("NFD").replace(/\p{M}/gu, "");
  }
  function pagesWith(term) {
    var fields = lunrIndex.invertedIndex[term] || {};
    var refs = /* @__PURE__ */ Object.create(null);
    Object.keys(fields).forEach(function(field) {
      if (field != "_index") {
        Object.keys(fields[field]).forEach(function(ref) {
          refs[ref] = true;
        });
      }
    });
    return Object.keys(refs).length;
  }
  function correction(word) {
    var allowed = word.length > 30 ? 0 : word.length >= 8 ? 2 : word.length >= 4 ? 1 : 0;
    if (!allowed) {
      return null;
    }
    var candidates = lunrIndex.tokenSet.intersect(import_lunr_min.default.TokenSet.fromFuzzyString(word, allowed)).toArray();
    for (var i = 0; i + 1 < word.length; i++) {
      var swapped = word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2);
      if (lunrIndex.invertedIndex[swapped]) {
        candidates.push(swapped);
      }
    }
    var best = null;
    candidates.forEach(function(c) {
      if (c == word || Math.abs(c.length - word.length) > allowed) {
        return;
      }
      var d = distance(word, c);
      var swappedFirst = d == 1 && c[0] == word[1] && c[1] == word[0];
      if (d > allowed || base(c[0]) != base(word[0]) && !swappedFirst) {
        return;
      }
      var n = pagesWith(c);
      if (!best || d < best.d || d == best.d && (n > best.n || n == best.n && c < best.c)) {
        best = { c, d, n };
      }
    });
    return best && best.c;
  }
  function plainTerm(term) {
    return term.replace(/[*:^~+-]/g, " ");
  }
  var spaceless = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/u;
  function clausesOf(token) {
    var written = words(searchSetup.wildcard, token);
    var texts = written.map(String);
    var stems = words(searchSetup.all, token).filter(function(stem) {
      return texts.indexOf(stem.toString()) < 0;
    });
    var clauses = written.map(function(word) {
      return { term: word, options: { boost: 100 } };
    }).concat(
      stems.map(function(stem) {
        return { term: stem, options: { boost: 50 } };
      }),
      written.map(function(word) {
        return { term: word, options: { boost: 10, wildcard: import_lunr_min.default.Query.wildcard.TRAILING } };
      })
    );
    if (!spaceless.test(texts.join()) || !query(clauses).length) {
      clauses = clauses.concat(
        written.map(function(word) {
          return { term: word, options: { boost: 10, wildcard: import_lunr_min.default.Query.wildcard.LEADING } };
        })
      );
    }
    return {
      written: texts,
      // the word as written and its stems, without the words starting with it
      exact: texts.concat(stems.map(String)),
      // the words the index leaves out, like "the" or "how"; searched for, as a
      // word typed so far may start another one, but neither counted nor taken
      // for a typo
      stop: !!texts.length && !!searchSetup.stopwords.length && !chain(searchSetup.stopwords, new import_lunr_min.default.Token(texts[0], {}), 0, []),
      clauses
    };
  }
  function writtenAs(term, typed) {
    var fold = function(s) {
      return s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
    };
    var found = query([{ term, options: {} }]).slice(0, 10).reduce(function(a, result) {
      return a.concat(
        marks(pagesIndex[result.ref], result.matchData.metadata, function(t) {
          return t == term;
        })
      );
    }, []);
    if (!found.length || found.indexOf(term) >= 0) {
      return term;
    }
    return found.reduce(function(a, w) {
      return distance(fold(typed), fold(w)) < distance(fold(typed), fold(a)) ? w : a;
    });
  }
  function suggest(term) {
    if (!lunrIndex) {
      return null;
    }
    var text = plainI(plainTerm(term));
    var isName = function(token) {
      var parts = subwords(text, [token]);
      return !!parts.length && parts.every(function(part2) {
        return clausesOf(part2).exact.some(function(form) {
          return lunrIndex.invertedIndex[form];
        });
      });
    };
    var suggestion = import_lunr_min.default.tokenizer(text).reverse().reduce(function(s, token) {
      var word = clausesOf(token);
      var typed = word.written[0];
      if (!typed || word.stop || spaceless.test(typed) || query(word.clauses).length || isName(token)) {
        return s;
      }
      var meant = correction(typed);
      var start = token.metadata.position[0];
      return meant ? s.slice(0, start) + writtenAs(meant, typed) + s.slice(start + token.metadata.position[1]) : s;
    }, term);
    return suggestion == term ? null : suggestion;
  }
  function search(term) {
    if (!lunrIndex) {
      return [];
    }
    term = plainTerm(term);
    var groups = searchSetup.tokenizer(term).map(clausesOf);
    var clauses = groups.reduce(function(a, g) {
      return a.concat(g.clauses);
    }, []);
    if (!clauses.length) {
      return [];
    }
    var held = /* @__PURE__ */ Object.create(null);
    var counted = 0;
    groups.forEach(function(g) {
      if (g.stop) {
        return;
      }
      var found = query(g.clauses);
      if (!found.length) {
        return;
      }
      counted++;
      found.forEach(function(r) {
        held[r.ref] = (held[r.ref] || 0) + 1;
      });
    });
    var results = query(clauses).map(function(result) {
      var share = counted ? (held[result.ref] || 0) / counted : 1;
      return Object.assign({}, result, { score: result.score * share * share, share });
    }).sort(function(a, b) {
      return b.score - a.score;
    });
    var least = results.length ? results[0].score * 0.2 : 0;
    results = results.filter(function(result, i) {
      return i < 10 && result.share == 1 || result.score >= least;
    });
    var forms = clauses.map(function(c) {
      return c.term.toString();
    });
    var related = function(term2) {
      return forms.some(function(form) {
        return term2.indexOf(form) >= 0;
      });
    };
    return results.map(function(result) {
      var page = pagesIndex[result.ref];
      var metadata = result.matchData.metadata;
      return {
        index: result.ref,
        score: result.score,
        matches: [term, ...Object.keys(metadata)],
        marks: marks(page, metadata, related),
        page
      };
    });
  }

  // <stdin>
  var import_lunr_ar_min = __toESM(require_lunr_ar_min());
  addLanguage(import_lunr_ar_min.default);
  initSearch(lunr_exports);
})();
/**
 * lunr - http://lunrjs.com - A bit like Solr, but much smaller and not as bright - 2.3.9
 * Copyright (C) 2020 Oliver Nightingale
 * @license MIT
 */
/*! Lunr, https://lunrjs.com, Copyright (C) Oliver Nightingale, MIT License */
