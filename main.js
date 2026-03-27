/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style/style.css"
/*!*******************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style/style.css ***!
  \*******************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/getUrl.js */ \"./node_modules/css-loader/dist/runtime/getUrl.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);\n// Imports\n\n\n\nvar ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ../images/res-img.png */ \"./src/images/res-img.png\"), __webpack_require__.b);\nvar ___CSS_LOADER_URL_IMPORT_1___ = new URL(/* asset import */ __webpack_require__(/*! ..//images/hero1.png */ \"./src/images/hero1.png\"), __webpack_require__.b);\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\nvar ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);\nvar ___CSS_LOADER_URL_REPLACEMENT_1___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_1___);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `/*\r\n  Josh's Custom CSS Reset\r\n  https://www.joshwcomeau.com/css/custom-css-reset/\r\n*/\r\n*, *::before, *::after {\r\n  box-sizing: border-box;\r\n}\r\n\r\n\r\n*:not(dialog) {\r\n  margin: 0;\r\n}\r\n\r\n\r\n@media (prefers-reduced-motion: no-preference) {\r\n  html {\r\n    interpolate-size: allow-keywords;\r\n  }\r\n}\r\nhtml {\r\n    height: 100%;\r\n    overflow-y: scroll;\r\n}\r\n\r\nbody {\r\n  line-height: 1.5;\r\n  -webkit-font-smoothing: antialiased;\r\n  width: 100%;\r\n}\r\n\r\nimg, picture, video, canvas, svg {\r\n  display: block;\r\n  max-width: 100%;\r\n}\r\n\r\ninput, button, textarea, select {\r\n  font: inherit;\r\n}\r\n\r\np, h1, h2, h3, h4, h5, h6 {\r\n  overflow-wrap: break-word;\r\n}\r\n\r\np {\r\n  text-wrap: pretty;\r\n}\r\nh1, h2, h3, h4, h5, h6 {\r\n  text-wrap: balance;\r\n}\r\n\r\n#root, #__next {\r\n  isolation: isolate;\r\n}\r\nhtml,body {\r\n  height: 100%;\r\n}\r\nbody {\r\n    background-color: #261c1c;\r\n    display: flex;\r\n    flex-direction: column;\r\n}\r\nheader {\r\n    border-bottom: 3px solid rgb(53, 36, 4);\r\n    width: 100%;\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    justify-content: space-around;\r\n    align-items: center;\r\n    font-size: large;\r\n    font-weight: bold;\r\n    font-family:'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;\r\n    margin: 20px 0;\r\n    padding: 10px;\r\n    flex-basis: auto;\r\n}\r\n\r\nnav {\r\n    display: flex;\r\n    justify-content: space-around;\r\n    align-items: center;\r\n    gap: 20px;\r\n}\r\nh1 {\r\n    color: rgb(255, 214, 159);\r\n}\r\nheader h1 {\r\n  cursor: pointer;\r\n}\r\n\r\nbutton {\r\n    border: none;\r\n    border-radius: 10px;\r\n    min-width: 100px;\r\n    height: 35px;\r\n    background-color: #ffb20d;\r\n    transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 1s ease;\r\n}\r\nbutton:hover{\r\n    background-color: #765308;\r\n    color: #ffe5ad;\r\n    transform: scale(1.05);\r\n}\r\nbutton:active{\r\n    transform: scale(0.95);\r\n    box-shadow: 0 2px 5px rgba(0,0,0,0.2);\r\n}\r\n#homecontent {\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-items: center;\r\n    gap: 20px;\r\n    padding: 10px;\r\n}\r\n\r\n/* Home page style */\r\nsection {\r\n    height: 90vh;\r\n    width: 80vw;\r\n    background-repeat: no-repeat;\r\n    background-size: cover;\r\n    background-position: center center;\r\n    padding-top: 100px;\r\n}\r\n@media (max-width: 1024px){\r\n  section {\r\n    background-size: contain;\r\n    width: 90vw;\r\n    height: 50vh;\r\n  }\r\n}\r\n\r\n@media (max-width: 600px){\r\n  section {\r\n    background-size: contain;\r\n    width: 100vw;\r\n    height: 40vh\r\n  }\r\n  .about{\r\n    width: 85%;\r\n  }\r\n}\r\n#hero1 {\r\n    background-image: url(${___CSS_LOADER_URL_REPLACEMENT_0___});\r\n}\r\n#hero2 {\r\n    background-image: url(${___CSS_LOADER_URL_REPLACEMENT_1___});\r\n    background-size: contain;\r\n\r\n}\r\n.par {\r\n    text-align: center;\r\n    color:#eca100 ;\r\n    font-family:Georgia, 'Times New Roman', Times, serif;\r\n}\r\n#content{\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: center;\r\n  align-items: center;\r\n  flex: 1;\r\n  \r\n}\r\n/* Menu page style */\r\n.menucontent{\r\n  width: 80%;\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\r\n  grid-auto-rows: min-content;\r\n  justify-items: center;\r\n  gap: 20px;\r\n  margin-bottom: 20px;\r\n}\r\n.menucard {\r\n  /* display: flex;\r\n  flex-direction: column;\r\n  justify-content: center;\r\n  align-items: center; */\r\n  background-color: #ffcda5;\r\n  padding: 5px;\r\n  padding-bottom: 20px;\r\n  border-radius: 10px;\r\n}\r\n.menucontent button {\r\n  justify-content: center;\r\n}\r\n.menucard img {\r\n  border-radius: 5px;\r\n  width: 500px;\r\n  height: 350px;\r\n  object-position: center center;\r\n  object-fit: cover;\r\n}\r\n.menu-heading {\r\n  margin: 20px 0 ;\r\n}\r\nhr {\r\n  width: 80%;\r\n}\r\n\r\nfooter{\r\n  background-color: #eea404;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  margin-top: 10px;\r\n  font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;\r\n}\r\n#madeby {\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n  gap: 5px;\r\n}\r\n\r\n.about {\r\n  background-color: #4a413b;\r\n  color: white;\r\n  margin: 20px;\r\n  padding: 20px;\r\n  width: 60%;\r\n  height: 60%;\r\n  border-radius: 5px;\r\n}\r\n.about h3 {\r\n  font-family: 'Courier New', Courier, monospace;\r\n}\r\n.about svg {\r\n  fill: white;\r\n  width: 40px;\r\n}\r\nsvg{\r\n  fill: rgb(0, 0, 0);\r\n  width: 20px;\r\n}\r\n.svg-headings{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 20px;\r\n}\r\n\r\nbutton {\r\n  cursor: pointer;\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n  gap: 5px;\r\n}\r\n\r\n#menu2 {\r\n  height: 50px;\r\n  width: 150px;\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant/./src/style/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurant/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/getUrl.js"
/*!********************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/getUrl.js ***!
  \********************************************************/
(module) {

eval("{\n\nmodule.exports = function (url, options) {\n  if (!options) {\n    options = {};\n  }\n  if (!url) {\n    return url;\n  }\n  url = String(url.__esModule ? url.default : url);\n\n  // If url is already wrapped in quotes, remove them\n  if (/^['\"].*['\"]$/.test(url)) {\n    url = url.slice(1, -1);\n  }\n  if (options.hash) {\n    url += options.hash;\n  }\n\n  // Should url be wrapped?\n  // See https://drafts.csswg.org/css-values-3/#urls\n  if (/[\"'() \\t\\n]|(%20)/.test(url) || options.needQuotes) {\n    return \"\\\"\".concat(url.replace(/\"/g, '\\\\\"').replace(/\\n/g, \"\\\\n\"), \"\\\"\");\n  }\n  return url;\n};\n\n//# sourceURL=webpack://restaurant/./node_modules/css-loader/dist/runtime/getUrl.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurant/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/style/style.css"
/*!*****************************!*\
  !*** ./src/style/style.css ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant/./src/style/style.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurant/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/images/agelgil.png"
/*!********************************!*\
  !*** ./src/images/agelgil.png ***!
  \********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"fba1a518d092f49566d4.png\";\n\n//# sourceURL=webpack://restaurant/./src/images/agelgil.png?\n}");

/***/ },

/***/ "./src/images/beyayinet.webp"
/*!***********************************!*\
  !*** ./src/images/beyayinet.webp ***!
  \***********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"3e9293df21486486faa2.webp\";\n\n//# sourceURL=webpack://restaurant/./src/images/beyayinet.webp?\n}");

/***/ },

/***/ "./src/images/dinich.png"
/*!*******************************!*\
  !*** ./src/images/dinich.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"c71000cb8aaf8ec80231.png\";\n\n//# sourceURL=webpack://restaurant/./src/images/dinich.png?\n}");

/***/ },

/***/ "./src/images/hero1.png"
/*!******************************!*\
  !*** ./src/images/hero1.png ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"c7dc2491988e437c2f2e.png\";\n\n//# sourceURL=webpack://restaurant/./src/images/hero1.png?\n}");

/***/ },

/***/ "./src/images/kitfo.webp"
/*!*******************************!*\
  !*** ./src/images/kitfo.webp ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"411fc1d9b3ccef6a68e1.webp\";\n\n//# sourceURL=webpack://restaurant/./src/images/kitfo.webp?\n}");

/***/ },

/***/ "./src/images/misir.jpg"
/*!******************************!*\
  !*** ./src/images/misir.jpg ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"a1849b0f49f30ecb9aec.jpg\";\n\n//# sourceURL=webpack://restaurant/./src/images/misir.jpg?\n}");

/***/ },

/***/ "./src/images/pasta-batikilt.webp"
/*!****************************************!*\
  !*** ./src/images/pasta-batikilt.webp ***!
  \****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"467309cd162f0d94b11f.webp\";\n\n//# sourceURL=webpack://restaurant/./src/images/pasta-batikilt.webp?\n}");

/***/ },

/***/ "./src/images/pasta-besigo.webp"
/*!**************************************!*\
  !*** ./src/images/pasta-besigo.webp ***!
  \**************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"1f43f30dabe576b12df2.webp\";\n\n//# sourceURL=webpack://restaurant/./src/images/pasta-besigo.webp?\n}");

/***/ },

/***/ "./src/images/res-img.png"
/*!********************************!*\
  !*** ./src/images/res-img.png ***!
  \********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"b7a8989d5bd2cf969738.png\";\n\n//# sourceURL=webpack://restaurant/./src/images/res-img.png?\n}");

/***/ },

/***/ "./src/images/shekla-tibse.jpg"
/*!*************************************!*\
  !*** ./src/images/shekla-tibse.jpg ***!
  \*************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"86ae10f7621b2fd1bdf7.jpg\";\n\n//# sourceURL=webpack://restaurant/./src/images/shekla-tibse.jpg?\n}");

/***/ },

/***/ "./src/images/shiro.png"
/*!******************************!*\
  !*** ./src/images/shiro.png ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"f8da4d2dfb6e42a91051.png\";\n\n//# sourceURL=webpack://restaurant/./src/images/shiro.png?\n}");

/***/ },

/***/ "./src/images/tegabino.jpg"
/*!*********************************!*\
  !*** ./src/images/tegabino.jpg ***!
  \*********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"fee98e4b8d1028078175.jpg\";\n\n//# sourceURL=webpack://restaurant/./src/images/tegabino.jpg?\n}");

/***/ },

/***/ "./src/images/testi.png"
/*!******************************!*\
  !*** ./src/images/testi.png ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"23f4f15f982c2a9190bf.png\";\n\n//# sourceURL=webpack://restaurant/./src/images/testi.png?\n}");

/***/ },

/***/ "./src/images/tibse.jpg"
/*!******************************!*\
  !*** ./src/images/tibse.jpg ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"53ac9c4932f1d7426c40.jpg\";\n\n//# sourceURL=webpack://restaurant/./src/images/tibse.jpg?\n}");

/***/ },

/***/ "./src/script/about.js"
/*!*****************************!*\
  !*** ./src/script/about.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadAboutPage: () => (/* binding */ loadAboutPage)\n/* harmony export */ });\nfunction loadAboutPage(content){\r\n    content.innerHTML = `\r\n     <div class=\"about\">\r\n            <div class=\"svg-headings\">\r\n                <?xml version=\"1.0\" encoding=\"utf-8\"?><svg version=\"1.1\" id=\"Layer_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" viewBox=\"0 0 237.54 237.54\" style=\"enable-background:new 0 0 237.54 237.54\" xml:space=\"preserve\"><g><path d=\"M118.77,0c32.8,0,62.49,13.29,83.98,34.79c21.49,21.49,34.79,51.19,34.79,83.98s-13.29,62.49-34.79,83.98 c-21.49,21.49-51.19,34.79-83.98,34.79c-32.8,0-62.49-13.29-83.98-34.79C13.29,181.26,0,151.56,0,118.77s13.29-62.49,34.79-83.98 C56.28,13.29,85.97,0,118.77,0L118.77,0z M109.06,60.2c0-3.59,2.91-6.5,6.5-6.5s6.5,2.91,6.5,6.5v60l45.14,26.76 c3.08,1.82,4.11,5.8,2.29,8.89c-1.82,3.08-5.8,4.11-8.89,2.29l-47.99-28.45c-2.11-1.08-3.55-3.27-3.55-5.79V60.2L109.06,60.2z M193.56,43.98C174.42,24.84,147.98,13,118.77,13c-29.21,0-55.65,11.84-74.79,30.98C24.84,63.12,13,89.56,13,118.77 c0,29.21,11.84,55.65,30.98,74.79c19.14,19.14,45.58,30.98,74.79,30.98c29.21,0,55.65-11.84,74.79-30.98 c19.14-19.14,30.98-45.58,30.98-74.79C224.54,89.56,212.7,63.12,193.56,43.98L193.56,43.98z\"/></g></svg>\r\n                <h1>Opening Hours</h1>\r\n            </div>\r\n            <br>\r\n            <h3>Every Day: 7:00 AM – 11:00 PM</h3>\r\n            <h3>Holidays Included</h3>\r\n        </div>\r\n        <div class=\"about\">\r\n            <div class=\"svg-headings\">\r\n                <svg xmlns=\"http://www.w3.org/2000/svg\" shape-rendering=\"geometricPrecision\" text-rendering=\"geometricPrecision\" image-rendering=\"optimizeQuality\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" viewBox=\"0 0 460 512.333\"><path fill=\"#37C1C3\" fill-rule=\"nonzero\" d=\"M31.391 195.586l76.394-29.462a217.5 217.5 0 005.76 19.753v51.065l-82.154-41.356zm82.154 95.182v174.087c0 .472.008.943.024 1.412l-87.528 44.141c-8.838 4.458-19.618.907-24.075-7.931a17.846 17.846 0 01-1.923-8.071L.002 234.503l109.403 55.085a11.415 11.415 0 004.14 1.18z\"/><path fill=\"#F3AF25\" fill-rule=\"nonzero\" d=\"M12.932 202.706l4.108-1.584 96.505 48.589V278.9L0 221.732v-1.775c0-8.174 5.46-15.073 12.932-17.251z\"/><path fill=\"#3A9AD9\" fill-rule=\"nonzero\" d=\"M274.673 323.074l.027 171.332c-.003 3.068.306 5.982.943 8.661a36.84 36.84 0 002.412 6.903l-128.116-27.701c-7.774-1.979-13.525-9.026-13.525-17.414V234.024a270.61 270.61 0 0019.101 27.206c10.007 12.587 21.332 24.606 33.884 35.802 11.869 10.59 25.212 20.683 39.967 30.076l-.034.052c6.394 4.101 13.563 5.902 20.64 5.67a36.183 36.183 0 0018.792-6.017 238.782 238.782 0 005.909-3.739z\"/><path fill=\"#34CE74\" fill-rule=\"nonzero\" d=\"M381.71 173.938l53.864-20.774c9.225-3.565 19.596 1.022 23.161 10.247a17.85 17.85 0 011.208 6.457H460v230.483l-151.824-103.6a260.158 260.158 0 0034.904-40.052c17.683-25.043 31.016-53.293 38.63-82.761zm61.746 274.323l-123.233 62.147c-8.837 4.458-19.617.907-24.075-7.931a17.845 17.845 0 01-1.922-8.071l-.024-147.988 149.254 101.843z\"/><path fill=\"#F3AF25\" fill-rule=\"nonzero\" d=\"M460 414.165v14.741c0 5.124-2.148 9.747-5.589 13.021L294.2 332.602l-.004-23.719a251.19 251.19 0 005.204-4.308L460 414.165z\"/><path fill=\"#EF4147\" d=\"M252.889 302.211c-2.22 1.617-5.233 1.839-7.707.253-26.672-16.967-49.094-37.359-66.695-59.496-24.294-30.477-39.612-64.285-44.845-96.825-5.328-33.015-.349-64.761 16.08-90.576 6.469-10.212 14.747-19.505 24.832-27.528C197.737 9.549 224.219-.187 250.574.003c25.403.19 50.457 9.673 72.118 29.431 7.612 6.914 14.018 14.843 19.251 23.437 17.665 29.082 21.471 66.188 13.701 103.802-12.122 58.897-51.032 114.141-102.755 145.538zm-7.326-243.505c31.334 0 56.705 25.404 56.705 56.674 0 31.334-25.403 56.706-56.705 56.706-31.334 0-56.674-25.372-56.674-56.706-.064-31.302 25.34-56.674 56.674-56.674z\"/></svg>\r\n                <h1>Our Location</h1>\r\n            </div>\r\n            <br>\r\n            <h3>KD Building, 2nd Floor</h3>\r\n            <h3>Arat Killo, Addis Ababa</h3>\r\n            <h4>Ethiopia</h4>\r\n        </div>\r\n            <div class=\"about\">\r\n            <div class=\"svg-headings\">\r\n                <?xml version=\"1.0\" encoding=\"utf-8\"?><svg id=\"phone\" version=\"1.1\" id=\"Layer_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" width=\"122.88px\" height=\"122.267px\" viewBox=\"0 0 122.88 122.267\" enable-background=\"new 0 0 122.88 122.267\" xml:space=\"preserve\"><g><path d=\"M33.822,50.291c4.137,7.442,8.898,14.604,15.074,21.133C55.1,77.984,62.782,83.962,72.771,89.03l0.01,0.005l0.002-0.005 c0.728,0.371,1.421,0.362,2.072,0.118c0.944-0.353,1.927-1.137,2.883-2.086c0.729-0.726,1.643-1.924,2.631-3.223 c3.846-5.054,8.601-11.301,15.314-8.193c0.142,0.065,0.276,0.141,0.402,0.226l22.373,12.852c0.08,0.046,0.157,0.095,0.23,0.147 c2.966,2.036,4.177,5.172,4.19,8.683c0.014,3.621-1.329,7.674-3.274,11.101c-2.565,4.517-6.387,7.502-10.761,9.525 c-4.17,1.928-8.798,2.954-13.267,3.608c-6.989,1.025-13.578,0.374-20.288-1.692c-6.55-2.017-13.176-5.385-20.4-9.86l-0.526-0.326 c-3.326-2.06-6.906-4.276-10.389-6.904C31.108,93.296,18.007,79.283,9.512,63.904C2.361,50.958-1.552,36.995,0.581,23.681 C1.75,16.375,4.901,9.743,10.333,5.35c4.762-3.853,11.188-5.94,19.448-5.203c0.973,0.084,1.793,0.639,2.255,1.419l0.006-0.003 l14.324,24.27c2.11,2.718,2.344,5.415,1.203,8.096c-0.943,2.218-2.892,4.251-5.476,6.168c-0.786,0.65-1.708,1.325-2.659,2.021 C36.236,44.459,32.578,47.136,33.822,50.291L33.822,50.291z M44.67,75.422C38.066,68.44,33.035,60.88,28.695,53.065 c-0.076-0.123-0.144-0.253-0.202-0.39c-3.174-7.459,2.52-11.625,7.493-15.262c0.845-0.618,1.663-1.217,2.401-1.829l0.002,0.003 c0.043-0.036,0.088-0.071,0.135-0.105c1.843-1.354,3.171-2.647,3.678-3.837c0.289-0.679,0.182-1.426-0.466-2.265 c-0.111-0.129-0.213-0.271-0.303-0.423L27.795,5.852c-5.869-0.241-10.419,1.321-13.784,4.044 c-4.239,3.429-6.723,8.759-7.674,14.699c-1.905,11.894,1.716,24.594,8.292,36.5c8.078,14.623,20.575,27.977,32.864,37.25 c3.379,2.55,6.776,4.653,9.932,6.607l0.526,0.326c6.818,4.223,13.017,7.386,19.052,9.244c5.876,1.809,11.634,2.38,17.729,1.486 c4.009-0.587,8.113-1.485,11.668-3.129c3.351-1.55,6.248-3.785,8.134-7.104c1.496-2.637,2.53-5.653,2.521-8.222 c-0.006-1.63-0.472-3.029-1.605-3.844L93.2,80.93c-2.461-1.081-5.629,3.081-8.193,6.45c-1.104,1.452-2.125,2.792-3.156,3.817 c-1.477,1.466-3.118,2.723-4.962,3.411c-2.136,0.799-4.395,0.834-6.755-0.37l0.002-0.004C59.522,88.849,51.323,82.457,44.67,75.422 L44.67,75.422z\"/></g></svg>\r\n                 <h1>Contact Us</h1>\r\n            </div>\r\n           \r\n            <h3>📞: +251-9xx-xxxx-xx</h3>\r\n            <h3>📧: restesty@gmail.com</h3>\r\n        </div>\r\n        \r\n        \r\n    `;\r\n}\n\n//# sourceURL=webpack://restaurant/./src/script/about.js?\n}");

/***/ },

/***/ "./src/script/home.js"
/*!****************************!*\
  !*** ./src/script/home.js ***!
  \****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHomePage: () => (/* binding */ loadHomePage)\n/* harmony export */ });\nfunction loadHomePage(content){\r\n    content.innerHTML = `\r\n    <div id=\"homecontent\">\r\n    <div class=\"par\">\r\n                <h1>Res Testy Restaurant</h1>\r\n                <h2>Experience the True Taste of Ethiopia</h2>\r\n        </div>\r\n        <section id=\"hero1\">\r\n            \r\n        </section>\r\n        <div class=\"par\">\r\n                <h1>Every meal is crafted to give you an unforgettable taste adventure.</h1>\r\n                <br>\r\n                <h2>Checkout Our Menu.</h2>\r\n            </div>\r\n            <button id=\"menu2\">\r\n                <?xml version=\"1.0\" encoding=\"utf-8\"?><svg version=\"1.1\" id=\"Layer_1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\" viewBox=\"0 0 122.88 101.37\" style=\"enable-background:new 0 0 122.88 101.37\" xml:space=\"preserve\"><g><path d=\"M12.64,77.27l0.31-54.92h-6.2v69.88c8.52-2.2,17.07-3.6,25.68-3.66c7.95-0.05,15.9,1.06,23.87,3.76 c-4.95-4.01-10.47-6.96-16.36-8.88c-7.42-2.42-15.44-3.22-23.66-2.52c-1.86,0.15-3.48-1.23-3.64-3.08 C12.62,77.65,12.62,77.46,12.64,77.27L12.64,77.27z M103.62,19.48c-0.02-0.16-0.04-0.33-0.04-0.51c0-0.17,0.01-0.34,0.04-0.51V7.34 c-7.8-0.74-15.84,0.12-22.86,2.78c-6.56,2.49-12.22,6.58-15.9,12.44V85.9c5.72-3.82,11.57-6.96,17.58-9.1 c6.85-2.44,13.89-3.6,21.18-3.02V19.48L103.62,19.48z M110.37,15.6h9.14c1.86,0,3.37,1.51,3.37,3.37v77.66 c0,1.86-1.51,3.37-3.37,3.37c-0.38,0-0.75-0.06-1.09-0.18c-9.4-2.69-18.74-4.48-27.99-4.54c-9.02-0.06-18.03,1.53-27.08,5.52 c-0.56,0.37-1.23,0.57-1.92,0.56c-0.68,0.01-1.35-0.19-1.92-0.56c-9.04-4-18.06-5.58-27.08-5.52c-9.25,0.06-18.58,1.85-27.99,4.54 c-0.34,0.12-0.71,0.18-1.09,0.18C1.51,100.01,0,98.5,0,96.64V18.97c0-1.86,1.51-3.37,3.37-3.37h9.61l0.06-11.26 c0.01-1.62,1.15-2.96,2.68-3.28l0,0c8.87-1.85,19.65-1.39,29.1,2.23c6.53,2.5,12.46,6.49,16.79,12.25 c4.37-5.37,10.21-9.23,16.78-11.72c8.98-3.41,19.34-4.23,29.09-2.8c1.68,0.24,2.88,1.69,2.88,3.33h0V15.6L110.37,15.6z M68.13,91.82c7.45-2.34,14.89-3.3,22.33-3.26c8.61,0.05,17.16,1.46,25.68,3.66V22.35h-5.77v55.22c0,1.86-1.51,3.37-3.37,3.37 c-0.27,0-0.53-0.03-0.78-0.09c-7.38-1.16-14.53-0.2-21.51,2.29C79.09,85.15,73.57,88.15,68.13,91.82L68.13,91.82z M58.12,85.25 V22.46c-3.53-6.23-9.24-10.4-15.69-12.87c-7.31-2.8-15.52-3.43-22.68-2.41l-0.38,66.81c7.81-0.28,15.45,0.71,22.64,3.06 C47.73,78.91,53.15,81.64,58.12,85.25L58.12,85.25z\"/></g></svg>\r\n                Menu</button>\r\n        <section id=\"hero2\">\r\n            \r\n        </section>\r\n    </div>\r\n    `\r\n}\r\n\n\n//# sourceURL=webpack://restaurant/./src/script/home.js?\n}");

/***/ },

/***/ "./src/script/index.js"
/*!*****************************!*\
  !*** ./src/script/index.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../style/style.css */ \"./src/style/style.css\");\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home.js */ \"./src/script/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu.js */ \"./src/script/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./about.js */ \"./src/script/about.js\");\n\r\n\r\n\r\n\r\n\r\nconst homebtn = document.querySelectorAll(\".home\");\r\nconst menubtn = document.querySelector(\"#menu\");\r\nconst menubtn2 = document.querySelector(\"#content\");\r\nconst aboutbtn = document.querySelector(\"#about\");\r\nconst content = document.querySelector(\"#content\");\r\n\r\n(0,_home_js__WEBPACK_IMPORTED_MODULE_1__.loadHomePage)(content);\r\n\r\nhomebtn.forEach(btn => btn.addEventListener('click', ()=>{\r\n    (0,_home_js__WEBPACK_IMPORTED_MODULE_1__.loadHomePage)(content);\r\n}));\r\n\r\nmenubtn.addEventListener('click', ()=>{\r\n    (0,_menu_js__WEBPACK_IMPORTED_MODULE_2__.loadMenuPage)(content);\r\n});\r\nmenubtn2.addEventListener('click', (e)=>{\r\n    if(e.target.matches(\"#menu2\"))\r\n        (0,_menu_js__WEBPACK_IMPORTED_MODULE_2__.loadMenuPage)(content);\r\n});\r\n\r\naboutbtn.addEventListener('click', ()=>{\r\n    (0,_about_js__WEBPACK_IMPORTED_MODULE_3__.loadAboutPage)(content);\r\n});\r\n\r\n\r\n\n\n//# sourceURL=webpack://restaurant/./src/script/index.js?\n}");

/***/ },

/***/ "./src/script/menu.js"
/*!****************************!*\
  !*** ./src/script/menu.js ***!
  \****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadMenuPage: () => (/* binding */ loadMenuPage)\n/* harmony export */ });\n/* harmony import */ var _images_hero1_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../images/hero1.png */ \"./src/images/hero1.png\");\n/* harmony import */ var _images_shiro_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../images/shiro.png */ \"./src/images/shiro.png\");\n/* harmony import */ var _images_tegabino_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../images/tegabino.jpg */ \"./src/images/tegabino.jpg\");\n/* harmony import */ var _images_testi_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../images/testi.png */ \"./src/images/testi.png\");\n/* harmony import */ var _images_pasta_besigo_webp__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../images/pasta-besigo.webp */ \"./src/images/pasta-besigo.webp\");\n/* harmony import */ var _images_pasta_batikilt_webp__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../images/pasta-batikilt.webp */ \"./src/images/pasta-batikilt.webp\");\n/* harmony import */ var _images_beyayinet_webp__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../images/beyayinet.webp */ \"./src/images/beyayinet.webp\");\n/* harmony import */ var _images_dinich_png__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../images/dinich.png */ \"./src/images/dinich.png\");\n/* harmony import */ var _images_misir_jpg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../images/misir.jpg */ \"./src/images/misir.jpg\");\n/* harmony import */ var _images_tibse_jpg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../images/tibse.jpg */ \"./src/images/tibse.jpg\");\n/* harmony import */ var _images_shekla_tibse_jpg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../images/shekla-tibse.jpg */ \"./src/images/shekla-tibse.jpg\");\n/* harmony import */ var _images_kitfo_webp__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../images/kitfo.webp */ \"./src/images/kitfo.webp\");\n/* harmony import */ var _images_agelgil_png__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../images/agelgil.png */ \"./src/images/agelgil.png\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nconst fasting = {\r\n  \"Shiro\": [120, _images_shiro_png__WEBPACK_IMPORTED_MODULE_1__],\r\n  \"Tegabino\": [150, _images_tegabino_jpg__WEBPACK_IMPORTED_MODULE_2__],\r\n  \"Testi\": [120, _images_testi_png__WEBPACK_IMPORTED_MODULE_3__],\r\n  \"Pasta Besigo\": [120, _images_pasta_besigo_webp__WEBPACK_IMPORTED_MODULE_4__],\r\n  \"Pasta Batikilt\": [120, _images_pasta_batikilt_webp__WEBPACK_IMPORTED_MODULE_5__],\r\n  \"Beyayinet\": [130, _images_beyayinet_webp__WEBPACK_IMPORTED_MODULE_6__],\r\n  \"Dinich\": [110, _images_dinich_png__WEBPACK_IMPORTED_MODULE_7__],\r\n  \"Misir\": [120, _images_misir_jpg__WEBPACK_IMPORTED_MODULE_8__]\r\n};\r\n\r\nconst feasting = {\r\n  \"Tibse\": [200, _images_tibse_jpg__WEBPACK_IMPORTED_MODULE_9__],\r\n  \"Shekla Tibse\": [300, _images_shekla_tibse_jpg__WEBPACK_IMPORTED_MODULE_10__],\r\n  \"Kitfo\": [300, _images_kitfo_webp__WEBPACK_IMPORTED_MODULE_11__],\r\n  \"Agelgil\": [400, _images_agelgil_png__WEBPACK_IMPORTED_MODULE_12__]\r\n};\r\n\r\nfunction loadMenuPage(content){\r\n    content.innerHTML = `\r\n        <h1 class=\"menu-heading\">Fasting Meals</h1>\r\n        <div class=\"menucontent\" id=\"fasting\">\r\n        </div>\r\n        <hr>\r\n        <h1 class=\"menu-heading\">Feasting Meals</h1>\r\n        <div class=\"menucontent\" id=\"feasting\">\r\n        </div>\r\n    `\r\n    const fastingMenu = document.querySelector(\"#fasting\"); \r\n    const feastingMenu = document.querySelector(\"#feasting\");\r\n\r\n    for(let key in fasting){\r\n        const card = document.createElement(\"div\");\r\n        card.classList.add(\"menucard\");\r\n        card.innerHTML =`\r\n                <img src=\"${fasting[key][1]===null? _images_hero1_png__WEBPACK_IMPORTED_MODULE_0__:fasting[key][1]}\" alt=\"${key} image\">\r\n                <div class=\"info\">\r\n                    <h2 >${key}</h2>\r\n                    <h3>Price: ${fasting[key][0]} Birr</h3>\r\n                </div>\r\n        `\r\n        fastingMenu.appendChild(card);\r\n    }\r\n    for(let key in feasting){\r\n        const card = document.createElement(\"div\");\r\n        card.classList.add(\"menucard\");\r\n        card.innerHTML =`\r\n                <img src=\"${feasting[key][1]}\" alt=\"${key} image\">\r\n                <div class=\"info\">\r\n                    <h2>${key}</h2>\r\n                    <h3>Price: ${feasting[key][0]} Birr</h3>\r\n                </div>\r\n        `\r\n        feastingMenu.appendChild(card);\r\n    }\r\n}\n\n//# sourceURL=webpack://restaurant/./src/script/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/script/index.js");
/******/ 	
/******/ })()
;