import { p as publicAssetsURL } from '../../handlers/renderer.mjs';
import { ref, computed, mergeProps, defineComponent, withAsyncContext, unref, watch, h, reactive, shallowRef, toRef, getCurrentInstance, onServerPrefetch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { g as useState, _ as _export_sfc, e as asyncDataDefaults, f as useNuxtApp, a as useRuntimeConfig, c as createError } from '../server.mjs';
import { r as hash, o as defu, t as parse, v as getRequestHeader, x as destr, y as isEqual, z as setCookie, A as getCookie, B as deleteCookie } from '../../nitro/netlify.mjs';
import { studioPathToJsonPath, resolveEditInfo, studioPath, jsonPathToStudioPath } from '@sanity/client/csm';
import { encodeSanityNodeData } from '@sanity/visual-editing-csm';
import { createClient } from '@sanity/client';
import groq from 'groq';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import 'vue-router';
import 'node:http';
import 'node:https';
import 'fs';
import 'path';

const _sfc_main$4 = {
  __name: "Aside",
  __ssrInlineRender: true,
  setup(__props) {
    ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<aside${ssrRenderAttrs(mergeProps({ class: "relative z-10" }, _attrs))}><nav><div class="links"><div class="" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="300" data-aos-offset="200"><div class="link"><a href="#home"><p>Home</p></a><span class="line"></span></div></div><div class="" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-offset="200"><div class="link"><a href="#projects"><p>Projects</p></a><span class="line"></span></div></div></div></nav></aside>`);
    };
  }
};
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Aside.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const __nuxt_component_0$1 = _sfc_main$4;
function useAsyncData(...args) {
  var _a2, _b, _c, _d, _e, _f, _g, _h;
  var _a;
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (typeof args[0] !== "string") {
    args.unshift(autoKey);
  }
  let [key, handler, options = {}] = args;
  if (typeof key !== "string") {
    throw new TypeError("[nuxt] [asyncData] key must be a string.");
  }
  if (typeof handler !== "function") {
    throw new TypeError("[nuxt] [asyncData] handler must be a function.");
  }
  const nuxt = useNuxtApp();
  const getDefault = () => null;
  const getDefaultCachedData = () => nuxt.isHydrating ? nuxt.payload.data[key] : nuxt.static.data[key];
  options.server = (_a2 = options.server) != null ? _a2 : true;
  options.default = (_b = options.default) != null ? _b : getDefault;
  options.getCachedData = (_c = options.getCachedData) != null ? _c : getDefaultCachedData;
  options.lazy = (_d = options.lazy) != null ? _d : false;
  options.immediate = (_e = options.immediate) != null ? _e : true;
  options.deep = (_f = options.deep) != null ? _f : asyncDataDefaults.deep;
  const hasCachedData = () => ![null, void 0].includes(options.getCachedData(key));
  if (!nuxt._asyncData[key] || !options.immediate) {
    (_g = (_a = nuxt.payload._errors)[key]) != null ? _g : _a[key] = null;
    const _ref = options.deep ? ref : shallowRef;
    nuxt._asyncData[key] = {
      data: _ref((_h = options.getCachedData(key)) != null ? _h : options.default()),
      pending: ref(!hasCachedData()),
      error: toRef(nuxt.payload._errors, key),
      status: ref("idle")
    };
  }
  const asyncData = { ...nuxt._asyncData[key] };
  asyncData.refresh = asyncData.execute = (opts = {}) => {
    if (nuxt._asyncDataPromises[key]) {
      if (opts.dedupe === false) {
        return nuxt._asyncDataPromises[key];
      }
      nuxt._asyncDataPromises[key].cancelled = true;
    }
    if ((opts._initial || nuxt.isHydrating && opts._initial !== false) && hasCachedData()) {
      return Promise.resolve(options.getCachedData(key));
    }
    asyncData.pending.value = true;
    asyncData.status.value = "pending";
    const promise = new Promise(
      (resolve, reject) => {
        try {
          resolve(handler(nuxt));
        } catch (err) {
          reject(err);
        }
      }
    ).then((_result) => {
      if (promise.cancelled) {
        return nuxt._asyncDataPromises[key];
      }
      let result = _result;
      if (options.transform) {
        result = options.transform(_result);
      }
      if (options.pick) {
        result = pick(result, options.pick);
      }
      nuxt.payload.data[key] = result;
      asyncData.data.value = result;
      asyncData.error.value = null;
      asyncData.status.value = "success";
    }).catch((error) => {
      if (promise.cancelled) {
        return nuxt._asyncDataPromises[key];
      }
      asyncData.error.value = createError(error);
      asyncData.data.value = unref(options.default());
      asyncData.status.value = "error";
    }).finally(() => {
      if (promise.cancelled) {
        return;
      }
      asyncData.pending.value = false;
      delete nuxt._asyncDataPromises[key];
    });
    nuxt._asyncDataPromises[key] = promise;
    return nuxt._asyncDataPromises[key];
  };
  const initialFetch = () => asyncData.refresh({ _initial: true });
  const fetchOnServer = options.server !== false && nuxt.payload.serverRendered;
  if (fetchOnServer && options.immediate) {
    const promise = initialFetch();
    if (getCurrentInstance()) {
      onServerPrefetch(() => promise);
    } else {
      nuxt.hook("app:created", async () => {
        await promise;
      });
    }
  }
  const asyncDataPromise = Promise.resolve(nuxt._asyncDataPromises[key]).then(() => asyncData);
  Object.assign(asyncDataPromise, asyncData);
  return asyncDataPromise;
}
function pick(obj, keys) {
  const newObj = {};
  for (const key of keys) {
    newObj[key] = obj[key];
  }
  return newObj;
}
const encodeDataAttribute = (result, sourceMap, studioUrl, studioPathLike) => {
  if (!sourceMap || !studioUrl)
    return;
  const resultPath = studioPathToJsonPath(studioPathLike), editInfo = resolveEditInfo({
    resultPath,
    resultSourceMap: sourceMap,
    studioUrl
  });
  if (editInfo)
    return encodeSanityNodeData({
      baseUrl: editInfo.baseUrl,
      workspace: editInfo.workspace,
      tool: editInfo.tool,
      type: editInfo.type,
      id: editInfo.id,
      path: typeof editInfo.path == "string" ? editInfo.path : studioPath.toString(jsonPathToStudioPath(editInfo.path))
    });
};
function defineEncodeDataAttribute(result, sourceMap, studioUrl, basePath) {
  const parse2 = (path) => path ? typeof path == "string" ? studioPath.fromString(path) : path : [], parsedBasePath = parse2(basePath);
  return Object.assign(
    (path) => encodeDataAttribute(result, sourceMap, studioUrl, [...parsedBasePath, ...parse2(path)]),
    // The scope method creates a scoped version of encodeDataAttribute
    {
      scope: (scope) => defineEncodeDataAttribute(result, sourceMap, studioUrl, [
        ...parsedBasePath,
        ...parse2(scope)
      ])
    }
  );
}
function stripUndefined(obj) {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== void 0));
}
function resolveFetchOptions({
  clientConfig,
  lastLiveEventId,
  liveContentEnabled,
  perspective,
  queryOptions,
  runtimeConfig,
  stega,
  visualEditingEnabled
}) {
  var _a2, _b2, _c2, _d, _e;
  var _a, _b, _c;
  const stegaFromClientConfig = ((_a = clientConfig == null ? void 0 : clientConfig.stega) == null ? void 0 : _a.enabled) && typeof (clientConfig == null ? void 0 : clientConfig.stega.studioUrl) !== "undefined" && visualEditingEnabled || void 0;
  const resolvedStega = stega != null ? stega : stegaFromClientConfig;
  const needsDraftToken = perspective !== "published" && perspective !== "raw";
  const tokenFromRuntimeConfig = needsDraftToken ? (_a2 = (_b = runtimeConfig == null ? void 0 : runtimeConfig.liveContent) == null ? void 0 : _b.serverToken) != null ? _a2 : visualEditingEnabled ? (_c = runtimeConfig == null ? void 0 : runtimeConfig.visualEditing) == null ? void 0 : _c.token : void 0 : void 0;
  const resolvedToken = (_b2 = queryOptions == null ? void 0 : queryOptions.token) != null ? _b2 : tokenFromRuntimeConfig;
  const resolvedUseCdn = (_c2 = queryOptions == null ? void 0 : queryOptions.useCdn) != null ? _c2 : liveContentEnabled ? perspective === "published" : void 0;
  const resolvedCacheMode = (_d = queryOptions == null ? void 0 : queryOptions.cacheMode) != null ? _d : liveContentEnabled && resolvedUseCdn ? "noStale" : void 0;
  const resolvedResultSourceMap = (_e = queryOptions == null ? void 0 : queryOptions.resultSourceMap) != null ? _e : visualEditingEnabled ? "withKeyArraySelector" : void 0;
  return {
    // Pass through user-provided query options unmodified.
    ...queryOptions,
    // Our resolved values override queryOptions only when defined. Undefined
    // values are stripped so they don't shadow queryOptions or override
    // client-level defaults.
    ...stripUndefined({
      filterResponse: false,
      returnQuery: true,
      resultSourceMap: resolvedResultSourceMap,
      cacheMode: resolvedCacheMode,
      lastLiveEventId,
      perspective,
      stega: resolvedStega,
      token: resolvedToken,
      useCdn: resolvedUseCdn
    })
  };
}
const useSanityConfig = () => {
  const $config = useRuntimeConfig();
  return defu(
    $config.sanity,
    $config.public.sanity
  );
};
const createLiveStore = (liveContent) => {
  if (!liveContent)
    return void 0;
  const entries = /* @__PURE__ */ new Map();
  return {
    notify(tags, lastLiveEventId) {
      entries.forEach((entry) => {
        const updateLastLiveEventId = () => {
          entry.lastLiveEventId = lastLiveEventId;
        };
        entry.callback(tags, updateLastLiveEventId);
      });
    },
    subscribe(queryKey, callback) {
      entries.set(queryKey, {
        lastLiveEventId: void 0,
        callback
      });
      return {
        getLastLiveEventId: () => {
          var _a;
          return (_a = entries.get(queryKey)) == null ? void 0 : _a.lastLiveEventId;
        },
        unsubscribe: () => {
          entries.delete(queryKey);
        }
      };
    }
  };
};
var cache = {}, symbol, hasRequiredSymbol;
function requireSymbol() {
  return hasRequiredSymbol || (hasRequiredSymbol = 1, symbol = { kValues: /* @__PURE__ */ Symbol("values"), kStorage: /* @__PURE__ */ Symbol("kStorage"), kStorages: /* @__PURE__ */ Symbol("kStorages"), kTransfromer: /* @__PURE__ */ Symbol("kTransformer"), kTTL: /* @__PURE__ */ Symbol("kTTL"), kOnDedupe: /* @__PURE__ */ Symbol("kOnDedupe"), kOnError: /* @__PURE__ */ Symbol("kOnError"), kOnHit: /* @__PURE__ */ Symbol("kOnHit"), kOnMiss: /* @__PURE__ */ Symbol("kOnMiss"), kStale: /* @__PURE__ */ Symbol("kStale") }), symbol;
}
var safeStableStringify = { exports: {} }, hasRequiredSafeStableStringify;
function requireSafeStableStringify() {
  return hasRequiredSafeStableStringify || (hasRequiredSafeStableStringify = 1, function(module, exports$1) {
    const { hasOwnProperty } = Object.prototype, stringify = configure();
    stringify.configure = configure, stringify.stringify = stringify, stringify.default = stringify, exports$1.stringify = stringify, exports$1.configure = configure, module.exports = stringify;
    const strEscapeSequencesRegExp = /[\u0000-\u001f\u0022\u005c\ud800-\udfff]/;
    function strEscape(str) {
      return str.length < 5e3 && !strEscapeSequencesRegExp.test(str) ? `"${str}"` : JSON.stringify(str);
    }
    function sort(array, comparator) {
      if (array.length > 200 || comparator)
        return array.sort(comparator);
      for (let i = 1; i < array.length; i++) {
        const currentValue = array[i];
        let position = i;
        for (; position !== 0 && array[position - 1] > currentValue; )
          array[position] = array[position - 1], position--;
        array[position] = currentValue;
      }
      return array;
    }
    const typedArrayPrototypeGetSymbolToStringTag = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(
        Object.getPrototypeOf(
          new Int8Array()
        )
      ),
      Symbol.toStringTag
    ).get;
    function isTypedArrayWithEntries(value) {
      return typedArrayPrototypeGetSymbolToStringTag.call(value) !== void 0 && value.length !== 0;
    }
    function stringifyTypedArray(array, separator, maximumBreadth) {
      array.length < maximumBreadth && (maximumBreadth = array.length);
      const whitespace = separator === "," ? "" : " ";
      let res = `"0":${whitespace}${array[0]}`;
      for (let i = 1; i < maximumBreadth; i++)
        res += `${separator}"${i}":${whitespace}${array[i]}`;
      return res;
    }
    function getCircularValueOption(options) {
      if (hasOwnProperty.call(options, "circularValue")) {
        const circularValue = options.circularValue;
        if (typeof circularValue == "string")
          return `"${circularValue}"`;
        if (circularValue == null)
          return circularValue;
        if (circularValue === Error || circularValue === TypeError)
          return {
            toString() {
              throw new TypeError("Converting circular structure to JSON");
            }
          };
        throw new TypeError('The "circularValue" argument must be of type string or the value null or undefined');
      }
      return '"[Circular]"';
    }
    function getDeterministicOption(options) {
      let value;
      if (hasOwnProperty.call(options, "deterministic") && (value = options.deterministic, typeof value != "boolean" && typeof value != "function"))
        throw new TypeError('The "deterministic" argument must be of type boolean or comparator function');
      return value === void 0 ? true : value;
    }
    function getBooleanOption(options, key) {
      let value;
      if (hasOwnProperty.call(options, key) && (value = options[key], typeof value != "boolean"))
        throw new TypeError(`The "${key}" argument must be of type boolean`);
      return value === void 0 ? true : value;
    }
    function getPositiveIntegerOption(options, key) {
      let value;
      if (hasOwnProperty.call(options, key)) {
        if (value = options[key], typeof value != "number")
          throw new TypeError(`The "${key}" argument must be of type number`);
        if (!Number.isInteger(value))
          throw new TypeError(`The "${key}" argument must be an integer`);
        if (value < 1)
          throw new RangeError(`The "${key}" argument must be >= 1`);
      }
      return value === void 0 ? 1 / 0 : value;
    }
    function getItemCount(number) {
      return number === 1 ? "1 item" : `${number} items`;
    }
    function getUniqueReplacerSet(replacerArray) {
      const replacerSet = /* @__PURE__ */ new Set();
      for (const value of replacerArray)
        (typeof value == "string" || typeof value == "number") && replacerSet.add(String(value));
      return replacerSet;
    }
    function getStrictOption(options) {
      if (hasOwnProperty.call(options, "strict")) {
        const value = options.strict;
        if (typeof value != "boolean")
          throw new TypeError('The "strict" argument must be of type boolean');
        if (value)
          return (value2) => {
            let message = `Object can not safely be stringified. Received type ${typeof value2}`;
            throw typeof value2 != "function" && (message += ` (${value2.toString()})`), new Error(message);
          };
      }
    }
    function configure(options) {
      options = { ...options };
      const fail = getStrictOption(options);
      fail && (options.bigint === void 0 && (options.bigint = false), "circularValue" in options || (options.circularValue = Error));
      const circularValue = getCircularValueOption(options), bigint = getBooleanOption(options, "bigint"), deterministic = getDeterministicOption(options), comparator = typeof deterministic == "function" ? deterministic : void 0, maximumDepth = getPositiveIntegerOption(options, "maximumDepth"), maximumBreadth = getPositiveIntegerOption(options, "maximumBreadth");
      function stringifyFnReplacer(key, parent, stack, replacer, spacer, indentation) {
        let value = parent[key];
        switch (typeof value == "object" && value !== null && typeof value.toJSON == "function" && (value = value.toJSON(key)), value = replacer.call(parent, key, value), typeof value) {
          case "string":
            return strEscape(value);
          case "object": {
            if (value === null)
              return "null";
            if (stack.indexOf(value) !== -1)
              return circularValue;
            let res = "", join = ",";
            const originalIndentation = indentation;
            if (Array.isArray(value)) {
              if (value.length === 0)
                return "[]";
              if (maximumDepth < stack.length + 1)
                return '"[Array]"';
              stack.push(value), spacer !== "" && (indentation += spacer, res += `
${indentation}`, join = `,
${indentation}`);
              const maximumValuesToStringify = Math.min(value.length, maximumBreadth);
              let i = 0;
              for (; i < maximumValuesToStringify - 1; i++) {
                const tmp2 = stringifyFnReplacer(String(i), value, stack, replacer, spacer, indentation);
                res += tmp2 !== void 0 ? tmp2 : "null", res += join;
              }
              const tmp = stringifyFnReplacer(String(i), value, stack, replacer, spacer, indentation);
              if (res += tmp !== void 0 ? tmp : "null", value.length - 1 > maximumBreadth) {
                const removedKeys = value.length - maximumBreadth - 1;
                res += `${join}"... ${getItemCount(removedKeys)} not stringified"`;
              }
              return spacer !== "" && (res += `
${originalIndentation}`), stack.pop(), `[${res}]`;
            }
            let keys = Object.keys(value);
            const keyLength = keys.length;
            if (keyLength === 0)
              return "{}";
            if (maximumDepth < stack.length + 1)
              return '"[Object]"';
            let whitespace = "", separator = "";
            spacer !== "" && (indentation += spacer, join = `,
${indentation}`, whitespace = " ");
            const maximumPropertiesToStringify = Math.min(keyLength, maximumBreadth);
            deterministic && !isTypedArrayWithEntries(value) && (keys = sort(keys, comparator)), stack.push(value);
            for (let i = 0; i < maximumPropertiesToStringify; i++) {
              const key2 = keys[i], tmp = stringifyFnReplacer(key2, value, stack, replacer, spacer, indentation);
              tmp !== void 0 && (res += `${separator}${strEscape(key2)}:${whitespace}${tmp}`, separator = join);
            }
            if (keyLength > maximumBreadth) {
              const removedKeys = keyLength - maximumBreadth;
              res += `${separator}"...":${whitespace}"${getItemCount(removedKeys)} not stringified"`, separator = join;
            }
            return spacer !== "" && separator.length > 1 && (res = `
${indentation}${res}
${originalIndentation}`), stack.pop(), `{${res}}`;
          }
          case "number":
            return isFinite(value) ? String(value) : fail ? fail(value) : "null";
          case "boolean":
            return value === true ? "true" : "false";
          case "undefined":
            return;
          case "bigint":
            if (bigint)
              return String(value);
          default:
            return fail ? fail(value) : void 0;
        }
      }
      function stringifyArrayReplacer(key, value, stack, replacer, spacer, indentation) {
        switch (typeof value == "object" && value !== null && typeof value.toJSON == "function" && (value = value.toJSON(key)), typeof value) {
          case "string":
            return strEscape(value);
          case "object": {
            if (value === null)
              return "null";
            if (stack.indexOf(value) !== -1)
              return circularValue;
            const originalIndentation = indentation;
            let res = "", join = ",";
            if (Array.isArray(value)) {
              if (value.length === 0)
                return "[]";
              if (maximumDepth < stack.length + 1)
                return '"[Array]"';
              stack.push(value), spacer !== "" && (indentation += spacer, res += `
${indentation}`, join = `,
${indentation}`);
              const maximumValuesToStringify = Math.min(value.length, maximumBreadth);
              let i = 0;
              for (; i < maximumValuesToStringify - 1; i++) {
                const tmp2 = stringifyArrayReplacer(String(i), value[i], stack, replacer, spacer, indentation);
                res += tmp2 !== void 0 ? tmp2 : "null", res += join;
              }
              const tmp = stringifyArrayReplacer(String(i), value[i], stack, replacer, spacer, indentation);
              if (res += tmp !== void 0 ? tmp : "null", value.length - 1 > maximumBreadth) {
                const removedKeys = value.length - maximumBreadth - 1;
                res += `${join}"... ${getItemCount(removedKeys)} not stringified"`;
              }
              return spacer !== "" && (res += `
${originalIndentation}`), stack.pop(), `[${res}]`;
            }
            stack.push(value);
            let whitespace = "";
            spacer !== "" && (indentation += spacer, join = `,
${indentation}`, whitespace = " ");
            let separator = "";
            for (const key2 of replacer) {
              const tmp = stringifyArrayReplacer(key2, value[key2], stack, replacer, spacer, indentation);
              tmp !== void 0 && (res += `${separator}${strEscape(key2)}:${whitespace}${tmp}`, separator = join);
            }
            return spacer !== "" && separator.length > 1 && (res = `
${indentation}${res}
${originalIndentation}`), stack.pop(), `{${res}}`;
          }
          case "number":
            return isFinite(value) ? String(value) : fail ? fail(value) : "null";
          case "boolean":
            return value === true ? "true" : "false";
          case "undefined":
            return;
          case "bigint":
            if (bigint)
              return String(value);
          default:
            return fail ? fail(value) : void 0;
        }
      }
      function stringifyIndent(key, value, stack, spacer, indentation) {
        switch (typeof value) {
          case "string":
            return strEscape(value);
          case "object": {
            if (value === null)
              return "null";
            if (typeof value.toJSON == "function") {
              if (value = value.toJSON(key), typeof value != "object")
                return stringifyIndent(key, value, stack, spacer, indentation);
              if (value === null)
                return "null";
            }
            if (stack.indexOf(value) !== -1)
              return circularValue;
            const originalIndentation = indentation;
            if (Array.isArray(value)) {
              if (value.length === 0)
                return "[]";
              if (maximumDepth < stack.length + 1)
                return '"[Array]"';
              stack.push(value), indentation += spacer;
              let res2 = `
${indentation}`;
              const join2 = `,
${indentation}`, maximumValuesToStringify = Math.min(value.length, maximumBreadth);
              let i = 0;
              for (; i < maximumValuesToStringify - 1; i++) {
                const tmp2 = stringifyIndent(String(i), value[i], stack, spacer, indentation);
                res2 += tmp2 !== void 0 ? tmp2 : "null", res2 += join2;
              }
              const tmp = stringifyIndent(String(i), value[i], stack, spacer, indentation);
              if (res2 += tmp !== void 0 ? tmp : "null", value.length - 1 > maximumBreadth) {
                const removedKeys = value.length - maximumBreadth - 1;
                res2 += `${join2}"... ${getItemCount(removedKeys)} not stringified"`;
              }
              return res2 += `
${originalIndentation}`, stack.pop(), `[${res2}]`;
            }
            let keys = Object.keys(value);
            const keyLength = keys.length;
            if (keyLength === 0)
              return "{}";
            if (maximumDepth < stack.length + 1)
              return '"[Object]"';
            indentation += spacer;
            const join = `,
${indentation}`;
            let res = "", separator = "", maximumPropertiesToStringify = Math.min(keyLength, maximumBreadth);
            isTypedArrayWithEntries(value) && (res += stringifyTypedArray(value, join, maximumBreadth), keys = keys.slice(value.length), maximumPropertiesToStringify -= value.length, separator = join), deterministic && (keys = sort(keys, comparator)), stack.push(value);
            for (let i = 0; i < maximumPropertiesToStringify; i++) {
              const key2 = keys[i], tmp = stringifyIndent(key2, value[key2], stack, spacer, indentation);
              tmp !== void 0 && (res += `${separator}${strEscape(key2)}: ${tmp}`, separator = join);
            }
            if (keyLength > maximumBreadth) {
              const removedKeys = keyLength - maximumBreadth;
              res += `${separator}"...": "${getItemCount(removedKeys)} not stringified"`, separator = join;
            }
            return separator !== "" && (res = `
${indentation}${res}
${originalIndentation}`), stack.pop(), `{${res}}`;
          }
          case "number":
            return isFinite(value) ? String(value) : fail ? fail(value) : "null";
          case "boolean":
            return value === true ? "true" : "false";
          case "undefined":
            return;
          case "bigint":
            if (bigint)
              return String(value);
          default:
            return fail ? fail(value) : void 0;
        }
      }
      function stringifySimple(key, value, stack) {
        switch (typeof value) {
          case "string":
            return strEscape(value);
          case "object": {
            if (value === null)
              return "null";
            if (typeof value.toJSON == "function") {
              if (value = value.toJSON(key), typeof value != "object")
                return stringifySimple(key, value, stack);
              if (value === null)
                return "null";
            }
            if (stack.indexOf(value) !== -1)
              return circularValue;
            let res = "";
            const hasLength = value.length !== void 0;
            if (hasLength && Array.isArray(value)) {
              if (value.length === 0)
                return "[]";
              if (maximumDepth < stack.length + 1)
                return '"[Array]"';
              stack.push(value);
              const maximumValuesToStringify = Math.min(value.length, maximumBreadth);
              let i = 0;
              for (; i < maximumValuesToStringify - 1; i++) {
                const tmp2 = stringifySimple(String(i), value[i], stack);
                res += tmp2 !== void 0 ? tmp2 : "null", res += ",";
              }
              const tmp = stringifySimple(String(i), value[i], stack);
              if (res += tmp !== void 0 ? tmp : "null", value.length - 1 > maximumBreadth) {
                const removedKeys = value.length - maximumBreadth - 1;
                res += `,"... ${getItemCount(removedKeys)} not stringified"`;
              }
              return stack.pop(), `[${res}]`;
            }
            let keys = Object.keys(value);
            const keyLength = keys.length;
            if (keyLength === 0)
              return "{}";
            if (maximumDepth < stack.length + 1)
              return '"[Object]"';
            let separator = "", maximumPropertiesToStringify = Math.min(keyLength, maximumBreadth);
            hasLength && isTypedArrayWithEntries(value) && (res += stringifyTypedArray(value, ",", maximumBreadth), keys = keys.slice(value.length), maximumPropertiesToStringify -= value.length, separator = ","), deterministic && (keys = sort(keys, comparator)), stack.push(value);
            for (let i = 0; i < maximumPropertiesToStringify; i++) {
              const key2 = keys[i], tmp = stringifySimple(key2, value[key2], stack);
              tmp !== void 0 && (res += `${separator}${strEscape(key2)}:${tmp}`, separator = ",");
            }
            if (keyLength > maximumBreadth) {
              const removedKeys = keyLength - maximumBreadth;
              res += `${separator}"...":"${getItemCount(removedKeys)} not stringified"`;
            }
            return stack.pop(), `{${res}}`;
          }
          case "number":
            return isFinite(value) ? String(value) : fail ? fail(value) : "null";
          case "boolean":
            return value === true ? "true" : "false";
          case "undefined":
            return;
          case "bigint":
            if (bigint)
              return String(value);
          default:
            return fail ? fail(value) : void 0;
        }
      }
      function stringify2(value, replacer, space) {
        if (arguments.length > 1) {
          let spacer = "";
          if (typeof space == "number" ? spacer = " ".repeat(Math.min(space, 10)) : typeof space == "string" && (spacer = space.slice(0, 10)), replacer != null) {
            if (typeof replacer == "function")
              return stringifyFnReplacer("", { "": value }, [], replacer, spacer, "");
            if (Array.isArray(replacer))
              return stringifyArrayReplacer("", value, [], getUniqueReplacerSet(replacer), spacer, "");
          }
          if (spacer.length !== 0)
            return stringifyIndent("", value, [], spacer, "");
        }
        return stringifySimple("", value, []);
      }
      return stringify2;
    }
  }(safeStableStringify, safeStableStringify.exports)), safeStableStringify.exports;
}
var util, hasRequiredUtil;
function requireUtil() {
  if (hasRequiredUtil)
    return util;
  hasRequiredUtil = 1;
  function findMatchingIndexes(arrayA, arrayB) {
    const found = [];
    let lastIndexB = 0;
    for (let indexA = 0; indexA < arrayA.length; indexA++)
      for (let indexB = lastIndexB; indexB < arrayB.length; indexB++)
        arrayA[indexA] === arrayB[indexB] && (found.push(indexB), lastIndexB = indexB + 1);
    return found;
  }
  function findNotMatching(arrayA, arrayB) {
    const found = [];
    let lastIndexB = 0;
    for (let indexA = 0; indexA < arrayA.length; indexA++)
      for (let indexB = lastIndexB; indexB < arrayB.length; indexB++)
        arrayA[indexA] !== arrayB[indexB] && (found.push(arrayB[indexB]), lastIndexB = indexB + 1);
    return found;
  }
  function bsearchIndex(array, value) {
    let start = 0, end = array.length - 1;
    for (; start <= end; ) {
      const index = (start + end) / 2 | 0;
      if (array[index] === value)
        return index;
      array[index] < value ? start = index + 1 : end = index - 1;
    }
    return -1;
  }
  function randomNumber(max) {
    return max * Math.random() | 0;
  }
  function randomInRange(min, max) {
    return min = Math.floor(min), max = Math.floor(max), min + randomNumber(1 + max - min);
  }
  function randomSubset(array, size) {
    if (array.length < 1 || size < 1)
      return [];
    const limit = Math.min(array.length, size), n = randomInRange(1, limit), indexes = /* @__PURE__ */ new Set();
    for (let i = 0; i < n; i++)
      indexes.add(randomNumber(array.length));
    const result = [];
    for (const i of indexes)
      result.push(array[i]);
    return result;
  }
  function wildcardMatch(value, content) {
    if (value === "*" || value.length === content.length && value === content)
      return true;
    let i = 0, j = 0;
    for (; i < value.length && j < content.length; ) {
      if (value[i] === content[j]) {
        i++, j++;
        continue;
      }
      if (value[i] === "*") {
        if (value[i + 1] === content[j]) {
          i++;
          continue;
        }
        j++;
        continue;
      }
      return false;
    }
    return i >= value.length - 1;
  }
  function abstractLogging() {
    const noop = () => {
    };
    return {
      fatal: noop,
      error: noop,
      warn: noop,
      info: noop,
      debug: noop,
      trace: noop
    };
  }
  return util = {
    findNotMatching,
    findMatchingIndexes,
    bsearchIndex,
    wildcardMatch,
    randomSubset,
    abstractLogging,
    isServerSide: "undefined" > "u"
  }, util;
}
var _interface, hasRequired_interface;
function require_interface() {
  if (hasRequired_interface)
    return _interface;
  hasRequired_interface = 1;
  class StorageInterface {
    constructor(options) {
      this.options = options;
    }
    /**
     * @param {string} key
     * @returns {undefined|*} undefined if key not found
     */
    async get(key) {
      throw new Error("storage get method not implemented");
    }
    /**
     * @param {string} key
     * @param {*} value
     * @param {number} ttl - ttl in seconds; zero means key will not be stored
     * @param {?string[]} references
     */
    async set(key, value, ttl, references) {
      throw new Error("storage set method not implemented");
    }
    /**
     * @param {string} key
     */
    async remove(key) {
      throw new Error("storage remove method not implemented");
    }
    /**
     * @param {string[]} references
     */
    async invalidate(references) {
      throw new Error("storage invalidate method not implemented");
    }
    /**
     * @param {string} name
     */
    async clear(name) {
      throw new Error("storage clear method not implemented");
    }
    async refresh() {
      throw new Error("storage refresh method not implemented");
    }
  }
  return _interface = StorageInterface, _interface;
}
var redis, hasRequiredRedis;
function requireRedis() {
  if (hasRequiredRedis)
    return redis;
  hasRequiredRedis = 1;
  const stringify = requireSafeStableStringify(), StorageInterface = require_interface(), { findNotMatching, randomSubset, abstractLogging } = requireUtil(), GC_DEFAULT_CHUNK = 64, GC_DEFAULT_LAZY_CHUNK = 64, REFERENCES_DEFAULT_TTL = 60;
  class StorageRedis extends StorageInterface {
    /**
     * @param {?StorageRedisOptions} options
     */
    constructor(options = {}) {
      if (!options.client || typeof options.client != "object")
        throw new Error("Redis client is required");
      if (super(options), options.invalidation && options.invalidation.referencesTTL && (typeof options.invalidation.referencesTTL != "number" || options.invalidation.referencesTTL < 1))
        throw new Error("invalidation.referencesTTL must be a positive integer greater than 1");
      this.log = options.log || abstractLogging(), this.store = options.client, this.invalidation = !!options.invalidation, this.referencesTTL = options.invalidation && options.invalidation.referencesTTL || REFERENCES_DEFAULT_TTL;
    }
    getReferenceKeyLabel(reference) {
      return `r:${reference}`;
    }
    getKeyReferenceLabel(key) {
      return `k:${key}`;
    }
    /**
     * @param {string} key
     * @returns {undefined|*} undefined if key not found
     */
    async get(key) {
      this.log.debug({ msg: "acd/storage/redis.get", key });
      try {
        const value = await this.store.get(key);
        if (!value) {
          if (!this.invalidation)
            return;
          this.clearReferences(key);
          return;
        }
        return JSON.parse(value);
      } catch (err) {
        this.log.error({ msg: "acd/storage/redis.get error", err, key });
      }
    }
    /**
     * retrieve the remaining TTL value by key
     * @param {string} key
     * @returns {undefined|*} undefined if key not found or expired
     */
    async getTTL(key) {
      this.log.debug({ msg: "acd/storage/memory.getTTL", key });
      let pttl = await this.store.pttl(key);
      return pttl < 0 ? 0 : (pttl = Math.ceil(pttl / 1e3), pttl);
    }
    /**
     * set value by key
     * @param {string} key
     * @param {*} value
     * @param {number} ttl - ttl in seconds; zero means key will not be stored
     * @param {?string[]} references
     */
    async set(key, value, ttl, references) {
      if (this.log.debug({ msg: "acd/storage/redis.set key", key, value, ttl, references }), ttl = Number(ttl), !(!ttl || ttl < 0))
        try {
          if (await this.store.set(key, stringify(value), "EX", ttl), !references || references.length < 1)
            return;
          if (!this.invalidation) {
            this.log.warn({ msg: "acd/storage/redis.set, invalidation is disabled, references are useless", key, references });
            return;
          }
          const writes = [], currentReferences = await this.store.smembers(this.getKeyReferenceLabel(key));
          if (this.log.debug({ msg: "acd/storage/redis.set current references", key, currentReferences }), currentReferences.length > 1) {
            currentReferences.sort(), references.sort();
            const referencesToRemove = findNotMatching(references, currentReferences);
            for (const reference of referencesToRemove)
              writes.push(["srem", this.getReferenceKeyLabel(reference), key]);
            writes.push(["del", this.getKeyReferenceLabel(key)]);
          }
          const referencesToAdd = currentReferences.length > 1 ? findNotMatching(currentReferences, references) : references;
          this.log.debug({ msg: "acd/storage/redis.set references to add", key, referencesToAdd });
          for (let i = 0; i < referencesToAdd.length; i++) {
            const reference = referencesToAdd[i], referenceKeyLabel = this.getReferenceKeyLabel(reference);
            writes.push(["sadd", referenceKeyLabel, key]), writes.push(["expire", referenceKeyLabel, this.referencesTTL]);
          }
          const keyReferenceLabel = this.getKeyReferenceLabel(key);
          writes.push(["sadd", keyReferenceLabel, references]), writes.push(["expire", keyReferenceLabel, ttl]), this.log.debug({ msg: "acd/storage/redis.set references writes", writes }), await this.store.pipeline(writes).exec();
        } catch (err) {
          this.log.error({ msg: "acd/storage/redis.set error", err, key, ttl, references });
        }
    }
    /**
     * remove an entry by key
     * @param {string} key
     * @returns {boolean} indicates if key was removed
     */
    async remove(key) {
      this.log.debug({ msg: "acd/storage/redis.remove", key });
      try {
        const removed = await this.store.del(key) > 0;
        return removed && this.invalidation && await this.clearReferences(key), removed;
      } catch (err) {
        this.log.error({ msg: "acd/storage/redis.remove error", err, key });
      }
    }
    /**
     * @param {string|string[]} references
     * @returns {string[]} removed keys
     */
    async invalidate(references) {
      if (!this.invalidation)
        return this.log.warn({ msg: "acd/storage/redis.invalidate, exit due invalidation is disabled" }), [];
      this.log.debug({ msg: "acd/storage/redis.invalidate", references });
      try {
        return Array.isArray(references) ? await this._invalidateReferences(references) : await this._invalidateReference(references);
      } catch (err) {
        return this.log.error({ msg: "acd/storage/redis.invalidate error", err, references }), [];
      }
    }
    /**
     * @param {string[]} references
     * @param {[bool=true]} mapReferences
     * @returns {string[]} removed keys
     */
    async _invalidateReferences(references, mapReferences = true) {
      const reads = references.map((reference) => ["smembers", mapReferences ? this.getReferenceKeyLabel(reference) : reference]), keys = await this.store.pipeline(reads).exec();
      this.log.debug({ msg: "acd/storage/redis._invalidateReferences keys", keys });
      const writes = [], removed = [];
      for (let i = 0; i < keys.length; i++) {
        const key0 = keys[i][1];
        if (key0) {
          this.log.debug({ msg: "acd/storage/redis._invalidateReferences got keys to be invalidated", keys: key0 });
          for (let j = 0; j < key0.length; j++) {
            const key1 = key0[j];
            this.log.debug({ msg: "acd/storage/redis._invalidateReferences del key" + key1 }), removed.push(key1), writes.push(["del", key1]);
          }
        }
      }
      return await this.store.pipeline(writes).exec(), await this.clearReferences(removed), removed;
    }
    /**
     * @param {string} reference
     * @returns {string[]} removed keys
     */
    async _invalidateReference(reference) {
      let keys;
      if (reference.includes("*")) {
        const references = await this.store.keys(this.getReferenceKeyLabel(reference));
        return this._invalidateReferences(references, false);
      } else
        keys = await this.store.smembers(this.getReferenceKeyLabel(reference));
      this.log.debug({ msg: "acd/storage/redis._invalidateReference keys", keys });
      const writes = [], removed = [];
      for (let i = 0; i < keys.length; i++) {
        const key0 = keys[i];
        this.log.debug({ msg: "acd/storage/redis._invalidateReference del key" + key0 }), removed.push(key0), writes.push(["del", key0]);
      }
      return await this.store.pipeline(writes).exec(), await this.clearReferences(removed), removed;
    }
    /**
     * @param {string} name
     */
    async clear(name) {
      this.log.debug({ msg: "acd/storage/redis.clear", name });
      try {
        if (!name) {
          await this.store.flushall();
          return;
        }
        const keys = await this.store.keys(`${name}*`);
        this.log.debug({ msg: "acd/storage/redis.clear keys", keys });
        const removes = keys.map((key) => ["del", key]);
        if (await this.store.pipeline(removes).exec(), !this.invalidation)
          return;
        await this.clearReferences(keys);
      } catch (err) {
        this.log.error({ msg: "acd/storage/redis.clear error", err, name });
      }
    }
    async refresh() {
      try {
        await this.store.flushall();
      } catch (err) {
        this.log.error({ msg: "acd/storage/redis.refresh error", err });
      }
    }
    /**
     * note: does not throw on error
     * @param {string|string[]} keys
     */
    async clearReferences(keys) {
      try {
        if (!keys) {
          this.log.warn({ msg: "acd/storage/redis.clearReferences invalid call due to empty key" });
          return;
        }
        Array.isArray(keys) || (keys = [keys]);
        const reads = keys.map((key) => ["smembers", this.getKeyReferenceLabel(key)]), referencesKeys = await this.store.pipeline(reads).exec();
        this.log.debug({ msg: "acd/storage/redis.clearReferences references", keys, referencesKeys });
        const writes = {};
        for (let i = 0; i < keys.length; i++) {
          for (let j = 0; j < referencesKeys[i][1].length; j++) {
            const reference = this.getReferenceKeyLabel(referencesKeys[i][1][j]);
            writes[reference] || (writes[reference] = ["srem", reference, keys]);
          }
          const key = this.getKeyReferenceLabel(keys[i]);
          writes[key] = ["del", key];
        }
        this.log.debug({ msg: "acd/storage/redis.clearReferences writes pipeline", writes }), await this.store.pipeline(Object.values(writes)).exec();
      } catch (err) {
        this.log.error({ msg: "acd/storage/redis.clearReferences error", err });
      }
    }
    /**
     * scan references and clean expired/evicted keys
     * @param {?string} [mode=lazy] lazy or strict
     * - in lazy mode, only `options.max` references are scanned every time, picking keys to check randomly
     *   so this operation is lighter while does not ensure references full clean up
     * - in strict mode, all references and keys are checked
     *   this operation scan the whole db and is slow
     * @param {?object} options
     * @param {number} [options.chunk=64] number of references to retrieve at once
     * @param {number|undefined} [options.lazy.cursor] cursor to start the scan; should be last cursor returned by scan; default start from the beginning
     * @param {number} [lazyChunk=64] number of references to check per gc cycle
     * @return {Object} report information of the operation
     *   references scanned/removed, keys scanned/removed, loops, cursor, error if any
     */
    async gc(mode = "lazy", options = {}) {
      if (this.log.debug({ msg: "acd/storage/redis.gc", mode, options }), !this.invalidation) {
        this.log.warn({ msg: "acd/storage/redis.gc does not run due to invalidation is disabled" });
        return;
      }
      mode !== "strict" && mode !== "lazy" && (mode = "lazy");
      const report = {
        references: { scanned: [], removed: [] },
        keys: { scanned: /* @__PURE__ */ new Set(), removed: /* @__PURE__ */ new Set() },
        loops: 0,
        cursor: 0,
        error: null
      };
      try {
        let cursor = 0, lazyChunk = GC_DEFAULT_LAZY_CHUNK;
        if (options.chunk && (typeof options.chunk != "number" || options.chunk < 1))
          return report.error = new Error("chunk must be a positive integer greater than 1"), report;
        if (options.lazy) {
          if (options.lazy.chunk) {
            if (typeof options.lazy.chunk != "number" || options.lazy.chunk < 1)
              return report.error = new Error("lazy.chunk must be a positive integer greater than 1"), report;
            lazyChunk = options.lazy.chunk;
          }
          if (options.lazy.cursor) {
            if (typeof options.lazy.cursor != "number" || options.lazy.cursor < 0)
              return report.error = new Error("lazy.cursor must be a positive integer greater than 0"), report;
            cursor = options.lazy.cursor;
          }
        }
        const chunk = options.chunk || GC_DEFAULT_CHUNK, scanCount = Math.min(lazyChunk, chunk), startingCursor = cursor;
        let lastScanLength = -1, lastRemoved = -1;
        do {
          report.loops++;
          const scan = await this.store.scan(cursor, "match", "r:*", "count", scanCount);
          cursor = Number(scan[0]), lastScanLength = scan[1].length;
          const references = mode === "lazy" ? randomSubset(scan[1], lazyChunk) : scan[1];
          report.references.scanned = report.references.scanned.concat(references);
          let reads = [];
          for (let i = 0; i < references.length; i++) {
            const reference = references[i];
            reads.push(["smembers", reference]);
          }
          const referencesKeys = await this.store.pipeline(reads).exec(), keysMap = {}, referencesKeysMap = {};
          for (let i = 0; i < referencesKeys.length; i++) {
            const keys2 = referencesKeys[i], reference = references[i];
            referencesKeysMap[reference] = keys2[1];
            for (let j = 0; j < keys2[1].length; j++) {
              const key = keys2[1][j];
              keysMap[key] ? keysMap[key].push(reference) : keysMap[key] = [reference], report.keys.scanned.add(key);
            }
          }
          const keys = Object.keys(keysMap);
          reads = keys.map((key) => ["exists", key]);
          const existingKeys = await this.store.pipeline(reads).exec(), removingKeys = {};
          for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            if (existingKeys[i][1] !== 1)
              for (let j = 0; j < keysMap[key].length; j++) {
                const reference = keysMap[key][j];
                removingKeys[reference] ? removingKeys[reference].push(key) : removingKeys[reference] = [key], report.keys.removed.add(key);
              }
          }
          const writeReferences = Object.keys(removingKeys), writes = [];
          for (let i = 0; i < writeReferences.length; i++) {
            const reference = writeReferences[i];
            referencesKeysMap[reference].length === removingKeys[reference].length ? (writes.push(["del", reference]), report.references.removed.push(reference)) : writes.push(["srem", reference, removingKeys[reference]]);
          }
          if (await this.store.pipeline(writes).exec(), lastRemoved = writes.length, mode === "lazy" && report.references.scanned.length >= lazyChunk)
            break;
        } while (startingCursor !== cursor && lastScanLength > 0 && lastRemoved > 0);
        report.cursor = cursor, report.keys.scanned = Array.from(report.keys.scanned), report.keys.removed = Array.from(report.keys.removed);
      } catch (err) {
        this.log.error({ msg: "acd/storage/redis.gc error", err }), report.error = err;
      }
      return report;
    }
  }
  return redis = StorageRedis, redis;
}
var iterator, hasRequiredIterator;
function requireIterator() {
  if (hasRequiredIterator)
    return iterator;
  hasRequiredIterator = 1;
  function Iterator(next) {
    if (typeof next != "function")
      throw new Error("obliterator/iterator: expecting a function!");
    this.next = next;
  }
  return typeof Symbol < "u" && (Iterator.prototype[Symbol.iterator] = function() {
    return this;
  }), Iterator.of = function() {
    var args = arguments, l = args.length, i = 0;
    return new Iterator(function() {
      return i >= l ? { done: true } : { done: false, value: args[i++] };
    });
  }, Iterator.empty = function() {
    var iterator2 = new Iterator(function() {
      return { done: true };
    });
    return iterator2;
  }, Iterator.fromSequence = function(sequence) {
    var i = 0, l = sequence.length;
    return new Iterator(function() {
      return i >= l ? { done: true } : { done: false, value: sequence[i++] };
    });
  }, Iterator.is = function(value) {
    return value instanceof Iterator ? true : typeof value == "object" && value !== null && typeof value.next == "function";
  }, iterator = Iterator, iterator;
}
var support = {}, hasRequiredSupport;
function requireSupport() {
  return hasRequiredSupport || (hasRequiredSupport = 1, support.ARRAY_BUFFER_SUPPORT = typeof ArrayBuffer < "u", support.SYMBOL_SUPPORT = typeof Symbol < "u"), support;
}
var foreach, hasRequiredForeach;
function requireForeach() {
  if (hasRequiredForeach)
    return foreach;
  hasRequiredForeach = 1;
  var support2 = requireSupport(), ARRAY_BUFFER_SUPPORT = support2.ARRAY_BUFFER_SUPPORT, SYMBOL_SUPPORT = support2.SYMBOL_SUPPORT;
  return foreach = function(iterable, callback) {
    var iterator2, k, i, l, s;
    if (!iterable)
      throw new Error("obliterator/forEach: invalid iterable.");
    if (typeof callback != "function")
      throw new Error("obliterator/forEach: expecting a callback.");
    if (Array.isArray(iterable) || ARRAY_BUFFER_SUPPORT && ArrayBuffer.isView(iterable) || typeof iterable == "string" || iterable.toString() === "[object Arguments]") {
      for (i = 0, l = iterable.length; i < l; i++)
        callback(iterable[i], i);
      return;
    }
    if (typeof iterable.forEach == "function") {
      iterable.forEach(callback);
      return;
    }
    if (SYMBOL_SUPPORT && Symbol.iterator in iterable && typeof iterable.next != "function" && (iterable = iterable[Symbol.iterator]()), typeof iterable.next == "function") {
      for (iterator2 = iterable, i = 0; s = iterator2.next(), s.done !== true; )
        callback(s.value, i), i++;
      return;
    }
    for (k in iterable)
      iterable.hasOwnProperty(k) && callback(iterable[k], k);
  }, foreach;
}
var typedArrays = {}, hasRequiredTypedArrays;
function requireTypedArrays() {
  return hasRequiredTypedArrays || (hasRequiredTypedArrays = 1, function(exports$1) {
    var MAX_8BIT_INTEGER = Math.pow(2, 8) - 1, MAX_16BIT_INTEGER = Math.pow(2, 16) - 1, MAX_32BIT_INTEGER = Math.pow(2, 32) - 1, MAX_SIGNED_8BIT_INTEGER = Math.pow(2, 7) - 1, MAX_SIGNED_16BIT_INTEGER = Math.pow(2, 15) - 1, MAX_SIGNED_32BIT_INTEGER = Math.pow(2, 31) - 1;
    exports$1.getPointerArray = function(size) {
      var maxIndex = size - 1;
      if (maxIndex <= MAX_8BIT_INTEGER)
        return Uint8Array;
      if (maxIndex <= MAX_16BIT_INTEGER)
        return Uint16Array;
      if (maxIndex <= MAX_32BIT_INTEGER)
        return Uint32Array;
      throw new Error("mnemonist: Pointer Array of size > 4294967295 is not supported.");
    }, exports$1.getSignedPointerArray = function(size) {
      var maxIndex = size - 1;
      return maxIndex <= MAX_SIGNED_8BIT_INTEGER ? Int8Array : maxIndex <= MAX_SIGNED_16BIT_INTEGER ? Int16Array : maxIndex <= MAX_SIGNED_32BIT_INTEGER ? Int32Array : Float64Array;
    }, exports$1.getNumberType = function(value) {
      return value === (value | 0) ? Math.sign(value) === -1 ? value <= 127 && value >= -128 ? Int8Array : value <= 32767 && value >= -32768 ? Int16Array : Int32Array : value <= 255 ? Uint8Array : value <= 65535 ? Uint16Array : Uint32Array : Float64Array;
    };
    var TYPE_PRIORITY = {
      Uint8Array: 1,
      Int8Array: 2,
      Uint16Array: 3,
      Int16Array: 4,
      Uint32Array: 5,
      Int32Array: 6,
      Float32Array: 7,
      Float64Array: 8
    };
    exports$1.getMinimalRepresentation = function(array, getter) {
      var maxType = null, maxPriority = 0, p, t, v, i, l;
      for (i = 0, l = array.length; i < l; i++)
        v = getter ? getter(array[i]) : array[i], t = exports$1.getNumberType(v), p = TYPE_PRIORITY[t.name], p > maxPriority && (maxPriority = p, maxType = t);
      return maxType;
    }, exports$1.isTypedArray = function(value) {
      return typeof ArrayBuffer < "u" && ArrayBuffer.isView(value);
    }, exports$1.concat = function() {
      var length = 0, i, o, l;
      for (i = 0, l = arguments.length; i < l; i++)
        length += arguments[i].length;
      var array = new arguments[0].constructor(length);
      for (i = 0, o = 0; i < l; i++)
        array.set(arguments[i], o), o += arguments[i].length;
      return array;
    }, exports$1.indices = function(length) {
      for (var PointerArray = exports$1.getPointerArray(length), array = new PointerArray(length), i = 0; i < length; i++)
        array[i] = i;
      return array;
    };
  }(typedArrays)), typedArrays;
}
var iterables = {}, hasRequiredIterables;
function requireIterables() {
  if (hasRequiredIterables)
    return iterables;
  hasRequiredIterables = 1;
  var forEach = requireForeach(), typed = requireTypedArrays();
  function isArrayLike(target) {
    return Array.isArray(target) || typed.isTypedArray(target);
  }
  function guessLength(target) {
    if (typeof target.length == "number")
      return target.length;
    if (typeof target.size == "number")
      return target.size;
  }
  function toArray(target) {
    var l = guessLength(target), array = typeof l == "number" ? new Array(l) : [], i = 0;
    return forEach(target, function(value) {
      array[i++] = value;
    }), array;
  }
  function toArrayWithIndices(target) {
    var l = guessLength(target), IndexArray = typeof l == "number" ? typed.getPointerArray(l) : Array, array = typeof l == "number" ? new Array(l) : [], indices = typeof l == "number" ? new IndexArray(l) : [], i = 0;
    return forEach(target, function(value) {
      array[i] = value, indices[i] = i++;
    }), [array, indices];
  }
  return iterables.isArrayLike = isArrayLike, iterables.guessLength = guessLength, iterables.toArray = toArray, iterables.toArrayWithIndices = toArrayWithIndices, iterables;
}
var lruCache, hasRequiredLruCache;
function requireLruCache() {
  if (hasRequiredLruCache)
    return lruCache;
  hasRequiredLruCache = 1;
  var Iterator = requireIterator(), forEach = requireForeach(), typed = requireTypedArrays(), iterables2 = requireIterables();
  function LRUCache(Keys, Values, capacity) {
    if (arguments.length < 2 && (capacity = Keys, Keys = null, Values = null), this.capacity = capacity, typeof this.capacity != "number" || this.capacity <= 0)
      throw new Error("mnemonist/lru-cache: capacity should be positive number.");
    if (!isFinite(this.capacity) || Math.floor(this.capacity) !== this.capacity)
      throw new Error("mnemonist/lru-cache: capacity should be a finite positive integer.");
    var PointerArray = typed.getPointerArray(capacity);
    this.forward = new PointerArray(capacity), this.backward = new PointerArray(capacity), this.K = typeof Keys == "function" ? new Keys(capacity) : new Array(capacity), this.V = typeof Values == "function" ? new Values(capacity) : new Array(capacity), this.size = 0, this.head = 0, this.tail = 0, this.items = {};
  }
  return LRUCache.prototype.clear = function() {
    this.size = 0, this.head = 0, this.tail = 0, this.items = {};
  }, LRUCache.prototype.splayOnTop = function(pointer) {
    var oldHead = this.head;
    if (this.head === pointer)
      return this;
    var previous = this.backward[pointer], next = this.forward[pointer];
    return this.tail === pointer ? this.tail = previous : this.backward[next] = previous, this.forward[previous] = next, this.backward[oldHead] = pointer, this.head = pointer, this.forward[pointer] = oldHead, this;
  }, LRUCache.prototype.set = function(key, value) {
    var pointer = this.items[key];
    if (typeof pointer < "u") {
      this.splayOnTop(pointer), this.V[pointer] = value;
      return;
    }
    this.size < this.capacity ? pointer = this.size++ : (pointer = this.tail, this.tail = this.backward[pointer], delete this.items[this.K[pointer]]), this.items[key] = pointer, this.K[pointer] = key, this.V[pointer] = value, this.forward[pointer] = this.head, this.backward[this.head] = pointer, this.head = pointer;
  }, LRUCache.prototype.setpop = function(key, value) {
    var oldValue = null, oldKey = null, pointer = this.items[key];
    return typeof pointer < "u" ? (this.splayOnTop(pointer), oldValue = this.V[pointer], this.V[pointer] = value, { evicted: false, key, value: oldValue }) : (this.size < this.capacity ? pointer = this.size++ : (pointer = this.tail, this.tail = this.backward[pointer], oldValue = this.V[pointer], oldKey = this.K[pointer], delete this.items[oldKey]), this.items[key] = pointer, this.K[pointer] = key, this.V[pointer] = value, this.forward[pointer] = this.head, this.backward[this.head] = pointer, this.head = pointer, oldKey ? { evicted: true, key: oldKey, value: oldValue } : null);
  }, LRUCache.prototype.has = function(key) {
    return key in this.items;
  }, LRUCache.prototype.get = function(key) {
    var pointer = this.items[key];
    if (!(typeof pointer > "u"))
      return this.splayOnTop(pointer), this.V[pointer];
  }, LRUCache.prototype.peek = function(key) {
    var pointer = this.items[key];
    if (!(typeof pointer > "u"))
      return this.V[pointer];
  }, LRUCache.prototype.forEach = function(callback, scope) {
    scope = arguments.length > 1 ? scope : this;
    for (var i = 0, l = this.size, pointer = this.head, keys = this.K, values = this.V, forward = this.forward; i < l; )
      callback.call(scope, values[pointer], keys[pointer], this), pointer = forward[pointer], i++;
  }, LRUCache.prototype.keys = function() {
    var i = 0, l = this.size, pointer = this.head, keys = this.K, forward = this.forward;
    return new Iterator(function() {
      if (i >= l)
        return { done: true };
      var key = keys[pointer];
      return i++, i < l && (pointer = forward[pointer]), {
        done: false,
        value: key
      };
    });
  }, LRUCache.prototype.values = function() {
    var i = 0, l = this.size, pointer = this.head, values = this.V, forward = this.forward;
    return new Iterator(function() {
      if (i >= l)
        return { done: true };
      var value = values[pointer];
      return i++, i < l && (pointer = forward[pointer]), {
        done: false,
        value
      };
    });
  }, LRUCache.prototype.entries = function() {
    var i = 0, l = this.size, pointer = this.head, keys = this.K, values = this.V, forward = this.forward;
    return new Iterator(function() {
      if (i >= l)
        return { done: true };
      var key = keys[pointer], value = values[pointer];
      return i++, i < l && (pointer = forward[pointer]), {
        done: false,
        value: [key, value]
      };
    });
  }, typeof Symbol < "u" && (LRUCache.prototype[Symbol.iterator] = LRUCache.prototype.entries), LRUCache.prototype.inspect = function() {
    for (var proxy = /* @__PURE__ */ new Map(), iterator2 = this.entries(), step; step = iterator2.next(), !step.done; )
      proxy.set(step.value[0], step.value[1]);
    return Object.defineProperty(proxy, "constructor", {
      value: LRUCache,
      enumerable: false
    }), proxy;
  }, typeof Symbol < "u" && (LRUCache.prototype[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = LRUCache.prototype.inspect), LRUCache.from = function(iterable, Keys, Values, capacity) {
    if (arguments.length < 2) {
      if (capacity = iterables2.guessLength(iterable), typeof capacity != "number")
        throw new Error("mnemonist/lru-cache.from: could not guess iterable length. Please provide desired capacity as last argument.");
    } else
      arguments.length === 2 && (capacity = Keys, Keys = null, Values = null);
    var cache2 = new LRUCache(Keys, Values, capacity);
    return forEach(iterable, function(value, key) {
      cache2.set(key, value);
    }), cache2;
  }, lruCache = LRUCache, lruCache;
}
var memory, hasRequiredMemory;
function requireMemory() {
  if (hasRequiredMemory)
    return memory;
  hasRequiredMemory = 1;
  const LRUCache = requireLruCache(), { abstractLogging } = requireUtil(), StorageInterface = require_interface(), { findMatchingIndexes, findNotMatching, bsearchIndex, wildcardMatch } = requireUtil(), setImmediate = typeof globalThis.setImmediate < "u" ? globalThis.setImmediate : (fn, ...args) => setTimeout(fn, 0, ...args), DEFAULT_CACHE_SIZE = 1024;
  class StorageMemory extends StorageInterface {
    /**
     * in-memory storage
     * @param {StorageMemoryOptions} options
     */
    constructor(options = {}) {
      if (options.size && (typeof options.size != "number" || options.size < 1))
        throw new Error("size must be a positive integer greater than 0");
      super(options), this.size = options.size || DEFAULT_CACHE_SIZE, this.log = options.log || abstractLogging(), this.invalidation = options.invalidation || false, this.init();
    }
    init() {
      this.store = new LRUCache(this.size), this.invalidation && (this.keysReferences = /* @__PURE__ */ new Map(), this.referencesKeys = /* @__PURE__ */ new Map());
    }
    /**
     * retrieve the value by key
     * @param {string} key
     * @returns {undefined|*} undefined if key not found or expired
     */
    get(key) {
      this.log.debug({ msg: "acd/storage/memory.get", key });
      const entry = this.store.get(key);
      if (entry) {
        if (this.log.debug({ msg: "acd/storage/memory.get, entry", entry, now: now() }), entry.start + entry.ttl > now())
          return this.log.debug({ msg: "acd/storage/memory.get, key is NOT expired", key, entry }), entry.value;
        this.log.debug({ msg: "acd/storage/memory.get, key is EXPIRED", key, entry }), setImmediate(() => this.remove(key));
      }
    }
    /**
     * retrieve the remaining TTL value by key
     * @param {string} key
     * @returns {undefined|*} undefined if key not found or expired
     */
    getTTL(key) {
      this.log.debug({ msg: "acd/storage/memory.getTTL", key });
      const entry = this.store.peek(key);
      let ttl = 0;
      return entry && (ttl = entry.start + entry.ttl - now(), ttl < 0 && (ttl = 0)), ttl;
    }
    /**
     * set value by key
     * @param {string} key
     * @param {*} value
     * @param {?number} [ttl=0] - ttl in seconds; zero means key will not be stored
     * @param {?string[]} references
     */
    set(key, value, ttl, references) {
      if (this.log.debug({ msg: "acd/storage/memory.set", key, value, ttl, references }), ttl = Number(ttl), !ttl || ttl < 0)
        return;
      const existingKey = this.store.has(key), removed = this.store.setpop(key, { value, ttl, start: now() });
      if (this.log.debug({ msg: "acd/storage/memory.set, evicted", removed }), removed && removed.evicted && (this.log.debug({ msg: "acd/storage/memory.set, remove evicted key", key: removed.key }), this._removeReferences([removed.key])), !references || references.length < 1)
        return;
      if (!this.invalidation) {
        this.log.warn({ msg: "acd/storage/memory.set, invalidation is disabled, references are useless" });
        return;
      }
      references = [...new Set(references)];
      let currentReferences;
      if (existingKey && (currentReferences = this.keysReferences.get(key), this.log.debug({ msg: "acd/storage/memory.set, current keys-references", key, references: currentReferences }), currentReferences)) {
        currentReferences.sort(), references.sort();
        const referencesToRemove = findNotMatching(references, currentReferences);
        for (const reference of referencesToRemove) {
          const keys = this.referencesKeys.get(reference);
          if (!keys)
            continue;
          const index = bsearchIndex(keys, key);
          if (!(index < 0)) {
            if (keys.splice(index, 1), keys.length < 1) {
              this.referencesKeys.delete(reference);
              continue;
            }
            this.referencesKeys.set(reference, keys);
          }
        }
      }
      const referencesToAdd = currentReferences ? findNotMatching(currentReferences, references) : references;
      for (let i = 0; i < referencesToAdd.length; i++) {
        const reference = referencesToAdd[i];
        let keys = this.referencesKeys.get(reference);
        keys ? (this.log.debug({ msg: "acd/storage/memory.set, add reference-key", key, reference }), keys.push(key)) : keys = [key], this.log.debug({ msg: "acd/storage/memory.set, set reference-keys", keys, reference }), this.referencesKeys.set(reference, keys);
      }
      this.keysReferences.set(key, references);
    }
    /**
     * remove an entry by key
     * @param {string} key
     * @returns {boolean} indicates if key was removed
     */
    remove(key) {
      this.log.debug({ msg: "acd/storage/memory.remove", key });
      const removed = this._removeKey(key);
      return this._removeReferences([key]), removed;
    }
    /**
     * @param {string} key
     * @returns {boolean}
     */
    _removeKey(key) {
      return this.log.debug({ msg: "acd/storage/memory._removeKey", key }), this.store.has(key) ? (this.store.set(key, void 0), true) : false;
    }
    /**
     * @param {string[]} keys
     */
    _removeReferences(keys) {
      if (!this.invalidation)
        return;
      this.log.debug({ msg: "acd/storage/memory._removeReferences", keys });
      const referencesToRemove = /* @__PURE__ */ new Set();
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i], references = this.keysReferences.get(key);
        if (references) {
          for (let j = 0; j < references.length; j++)
            referencesToRemove.add(references[j]);
          this.log.debug({ msg: "acd/storage/memory._removeReferences, delete key-references", key }), this.keysReferences.delete(key);
        }
      }
      this._removeReferencesKeys([...referencesToRemove], keys);
    }
    /**
     * @param {!string[]} references
     * @param {string[]} keys
     */
    _removeReferencesKeys(references, keys) {
      keys.sort(), this.log.debug({ msg: "acd/storage/memory._removeReferencesKeys", references, keys });
      for (let i = 0; i < references.length; i++) {
        const reference = references[i], referencesKeys = this.referencesKeys.get(reference);
        if (this.log.debug({ msg: "acd/storage/memory._removeReferencesKeys, get reference-key", reference, keys, referencesKeys }), !referencesKeys)
          continue;
        const referencesToRemove = findMatchingIndexes(keys, referencesKeys);
        if (this.log.debug({ msg: "acd/storage/memory._removeReferencesKeys, removing", reference, referencesToRemove, referencesKeys }), referencesToRemove.length === referencesKeys.length) {
          this.log.debug({ msg: "acd/storage/memory._removeReferencesKeys, delete", reference }), this.referencesKeys.delete(reference);
          continue;
        }
        for (let j = referencesToRemove.length - 1; j >= 0; j--)
          this.log.debug({ msg: "acd/storage/memory._removeReferencesKeys, remove", reference, referencesKeys, at: referencesToRemove[j] }), referencesKeys.splice(referencesToRemove[j], 1);
      }
    }
    /**
     * @param {string|string[]} references
     * @returns {string[]} removed keys
     */
    invalidate(references) {
      return this.invalidation ? (this.log.debug({ msg: "acd/storage/memory.invalidate", references }), Array.isArray(references) ? this._invalidateReferences(references) : this._invalidateReference(references)) : (this.log.warn({ msg: "acd/storage/memory.invalidate, exit due invalidation is disabled" }), []);
    }
    /**
     * @param {string[]} references
     * @returns {string[]} removed keys
     */
    _invalidateReferences(references) {
      const removed = [];
      for (let i = 0; i < references.length; i++) {
        const reference = references[i], keys = this.referencesKeys.get(reference);
        if (this.log.debug({ msg: "acd/storage/memory._invalidateReferences, remove keys on reference", reference, keys }), !!keys) {
          for (let j = 0; j < keys.length; j++) {
            const key = keys[j];
            this.log.debug({ msg: "acd/storage/memory._invalidateReferences, remove key on reference", reference, key }), this._removeKey(key) && removed.push(key);
          }
          this.log.debug({ msg: "acd/storage/memory._invalidateReferences, remove references of", reference, keys }), this._removeReferences([...keys]);
        }
      }
      return removed;
    }
    /**
     * @param {string} reference
     * @returns {string[]} removed keys
     */
    _invalidateReference(reference) {
      if (reference.includes("*")) {
        const references = [];
        for (const key of this.referencesKeys.keys())
          wildcardMatch(reference, key) && references.push(key);
        return this._invalidateReferences(references);
      }
      const keys = this.referencesKeys.get(reference), removed = [];
      if (this.log.debug({ msg: "acd/storage/memory._invalidateReference, remove keys on reference", reference, keys }), !keys)
        return removed;
      for (let j = 0; j < keys.length; j++) {
        const key = keys[j];
        this.log.debug({ msg: "acd/storage/memory._invalidateReference, remove key on reference", reference, key }), this._removeKey(key) && removed.push(key);
      }
      return this.log.debug({ msg: "acd/storage/memory._invalidateReference, remove references of", reference, keys }), this._removeReferences([...keys]), removed;
    }
    /**
     * remove all entries if name is not provided
     * remove entries where key starts with name if provided
     * @param {?string} name
     * @return {string[]} removed keys
     */
    clear(name) {
      if (this.log.debug({ msg: "acd/storage/memory.clear", name }), !name) {
        if (this.store.clear(), !this.invalidation)
          return;
        this.referencesKeys.clear(), this.keysReferences.clear();
        return;
      }
      const keys = [];
      this.store.forEach((value, key) => {
        this.log.debug({ msg: "acd/storage/memory.clear, iterate key", key }), key.indexOf(name) === 0 && (this.log.debug({ msg: "acd/storage/memory.clear, remove key", key }), keys.push(key));
      });
      const removed = [];
      for (let i = 0; i < keys.length; i++)
        this._removeKey(keys[i]) && removed.push(keys[i]);
      return this._removeReferences(removed), removed;
    }
    refresh() {
      this.log.debug({ msg: "acd/storage/memory.refresh" }), this.init();
    }
  }
  let _timer;
  function now() {
    if (_timer !== void 0)
      return _timer;
    _timer = Math.floor(Date.now() / 1e3);
    const timeout = setTimeout(_clearTimer, 1e3);
    return typeof timeout.unref == "function" && timeout.unref(), _timer;
  }
  function _clearTimer() {
    _timer = void 0;
  }
  return memory = StorageMemory, memory;
}
var storage, hasRequiredStorage;
function requireStorage() {
  if (hasRequiredStorage)
    return storage;
  hasRequiredStorage = 1;
  const { isServerSide } = requireUtil();
  let StorageRedis;
  isServerSide && (StorageRedis = requireRedis());
  const StorageMemory = requireMemory(), StorageOptionsType = {
    redis: "redis"
  };
  function createStorage(type, options) {
    if (!isServerSide && type === StorageOptionsType.redis)
      throw new Error("Redis storage is not supported in the browser");
    return type === StorageOptionsType.redis ? new StorageRedis(options) : new StorageMemory(options);
  }
  return storage = createStorage, storage;
}
var hasRequiredCache;
function requireCache() {
  if (hasRequiredCache)
    return cache;
  hasRequiredCache = 1;
  const { kValues, kStorage, kStorages, kTransfromer, kTTL, kOnDedupe, kOnError, kOnHit, kOnMiss, kStale } = requireSymbol(), stringify = requireSafeStableStringify(), createStorage = requireStorage();
  class Cache {
    /**
     * @param {!Object} opts
     * @param {!Storage} opts.storage - the storage to use
     * @param {?Object} opts.transformer - the transformer to use
     * @param {?number} [opts.ttl=0] - in seconds; default is 0 seconds, so it only does dedupe without cache
     * @param {?function} opts.onDedupe
     * @param {?function} opts.onError
     * @param {?function} opts.onHit
     * @param {?function} opts.onMiss
     */
    constructor(options = {}) {
      if (!options.storage)
        throw new Error("storage is required");
      if (options.ttl && typeof options.ttl == "number" && (options.ttl < 0 || !Number.isInteger(options.ttl)))
        throw new Error("ttl must be a positive integer greater than 0");
      if (options.onDedupe && typeof options.onDedupe != "function")
        throw new Error("onDedupe must be a function");
      if (options.onError && typeof options.onError != "function")
        throw new Error("onError must be a function");
      if (options.onHit && typeof options.onHit != "function")
        throw new Error("onHit must be a function");
      if (options.onMiss && typeof options.onMiss != "function")
        throw new Error("onMiss must be a function");
      if (typeof options.stale == "number" && !(Math.floor(options.stale) === options.stale && options.stale >= 0))
        throw new Error("stale must be an integer greater or equal to 0");
      this[kValues] = {}, this[kStorage] = options.storage, this[kStorages] = /* @__PURE__ */ new Map(), this[kStorages].set("_default", options.storage), this[kTransfromer] = options.transformer, this[kTTL] = options.ttl || 0, this[kOnDedupe] = options.onDedupe || noop, this[kOnError] = options.onError || noop, this[kOnHit] = options.onHit || noop, this[kOnMiss] = options.onMiss || noop, this[kStale] = options.stale || 0;
    }
    /**
     * add a new function to dedupe (and cache)
     * @param {!string} name name of the function
     * @param {?Object} [opts]
     * @param {?Object} [opts.storage] storage to use; default is the main one
     * @param {?Object} opts.transformer - the transformer to use
     * @param {?number} [opts.ttl] ttl for the results; default ttl is the one passed to the constructor
     * @param {?function} [opts.onDedupe] function to call on dedupe; default is the one passed to the constructor
     * @param {?function} [opts.onError] function to call on error; default is the one passed to the constructor
     * @param {?function} [opts.onHit] function to call on hit; default is the one passed to the constructor
     * @param {?function} [opts.onMiss] function to call on miss; default is the one passed to the constructor
     * @param {?function} [opts.serialize] custom function to serialize the arguments of `func`, in order to create the key for deduping and caching
     * @param {?function} [opts.references] function to generate references
     * @param {!function} func the function to dedupe (and cache)
     **/
    define(name, opts, func) {
      if (typeof opts == "function" && (func = opts, opts = {}), name && this[name])
        throw new Error(`${name} is already defined in the cache or it is a forbidden name`);
      if (opts = opts || {}, typeof func != "function")
        throw new TypeError(`Missing the function parameter for '${name}'`);
      const serialize = opts.serialize;
      if (serialize && typeof serialize != "function")
        throw new TypeError("serialize must be a function");
      const references = opts.references;
      if (references && typeof references != "function")
        throw new TypeError("references must be a function");
      if (typeof opts.ttl != "function" && opts.ttl && (typeof opts.ttl != "number" || opts.ttl < 0 || !Number.isInteger(opts.ttl)))
        throw new Error("ttl must be a positive integer greater than 0");
      let storage2;
      opts.storage ? (storage2 = createStorage(opts.storage.type, opts.storage.options), this[kStorages].set(name, storage2)) : storage2 = this[kStorage];
      const ttl = opts.ttl !== void 0 ? opts.ttl : this[kTTL], stale = opts.stale !== void 0 ? opts.stale : this[kStale], onDedupe = opts.onDedupe || this[kOnDedupe], onError = opts.onError || this[kOnError], onHit = opts.onHit || this[kOnHit], onMiss = opts.onMiss || this[kOnMiss], transformer = opts.transformer || this[kTransfromer], wrapper = new Wrapper(func, name, serialize, references, storage2, transformer, ttl, onDedupe, onError, onHit, onMiss, stale);
      return this[kValues][name] = wrapper, this[name] = wrapper.add.bind(wrapper), this;
    }
    async clear(name, value) {
      if (name) {
        if (!this[kValues][name])
          throw new Error(`${name} is not defined in the cache`);
        await this[kValues][name].clear(value);
        return;
      }
      const clears = [];
      for (const wrapper of Object.values(this[kValues]))
        clears.push(wrapper.clear());
      await Promise.all(clears);
    }
    async get(name, key) {
      if (!this[kValues][name])
        throw new Error(`${name} is not defined in the cache`);
      return this[kValues][name].get(key);
    }
    async set(name, key, value, ttl, references) {
      if (!this[kValues][name])
        throw new Error(`${name} is not defined in the cache`);
      return this[kValues][name].set(key, value, ttl, references);
    }
    async invalidate(name, references) {
      if (!this[kValues][name])
        throw new Error(`${name} is not defined in the cache`);
      return this[kValues][name].invalidate(references);
    }
    async invalidateAll(references, storage2 = "_default") {
      if (!this[kStorages].has(storage2))
        throw new Error(`${storage2} storage is not defined in the cache`);
      await this[kStorages].get(storage2).invalidate(references);
    }
  }
  class Wrapper {
    /**
     * @param {function} func
     * @param {string} name
     * @param {function} serialize
     * @param {function} references
     * @param {Storage} storage
     * @param {Object} transformer
     * @param {number} ttl
     * @param {function} onDedupe
     * @param {function} onError
     * @param {function} onHit
     * @param {function} onMiss
     * @param {stale} ttl
     */
    constructor(func, name, serialize, references, storage2, transformer, ttl, onDedupe, onError, onHit, onMiss, stale) {
      this.dedupes = /* @__PURE__ */ new Map(), this.func = func, this.name = name, this.serialize = serialize, this.references = references, this.storage = storage2, this.transformer = transformer, this.ttl = ttl, this.onDedupe = onDedupe, this.onError = onError, this.onHit = onHit, this.onMiss = onMiss, this.stale = stale;
    }
    getKey(args) {
      const id = this.serialize ? this.serialize(args) : args;
      return typeof id == "string" ? id : stringify(id);
    }
    getStorageKey(key) {
      return `${this.name}~${key}`;
    }
    getStorageName() {
      return `${this.name}~`;
    }
    add(args) {
      try {
        const key = this.getKey(args);
        let query = this.dedupes.get(key);
        return query ? this.onDedupe(key) : (query = new Query(), this.buildPromise(query, args, key), this.dedupes.set(key, query)), query.promise;
      } catch (err) {
        this.onError(err);
      }
    }
    /**
     * wrap the original func to sync storage
     */
    async wrapFunction(args, key) {
      const storageKey = this.getStorageKey(key);
      if (this.ttl > 0 || typeof this.ttl == "function") {
        const data = await this.get(storageKey);
        if (data !== void 0) {
          this.onHit(key);
          const stale = typeof this.stale == "function" ? this.stale(data) : this.stale;
          return stale > 0 && await this.storage.getTTL(storageKey) <= stale && this._wrapFunction(storageKey, args, key).catch(noop), data;
        } else
          this.onMiss(key);
      }
      return this._wrapFunction(storageKey, args, key);
    }
    async _wrapFunction(storageKey, args, key) {
      const result = await this.func(args, key), stale = typeof this.stale == "function" ? this.stale(result) : this.stale;
      let ttl = typeof this.ttl == "function" ? this.ttl(result) : this.ttl;
      if (ttl == null || typeof ttl != "number" || !Number.isInteger(ttl))
        return this.onError(new Error("ttl must be an integer")), result;
      if (ttl += stale, ttl < 1)
        return result;
      if (!this.references)
        return await this.set(storageKey, result, ttl), result;
      try {
        let references = this.references(args, key, result), value = result;
        references && typeof references.then == "function" && (references = await references), this.transformer && (value = this.transformer.serialize(result)), await this.storage.set(storageKey, value, ttl, references);
      } catch (err) {
        this.onError(err);
      }
      return result;
    }
    buildPromise(query, args, key) {
      query.promise = this.wrapFunction(args, key), query.promise.then((result) => (this.dedupes.delete(key), result)).catch((err) => {
        this.onError(err), this.dedupes.delete(key);
        const r = this.storage.remove(this.getStorageKey(key));
        r && typeof r.catch == "function" && r.catch(noop);
      });
    }
    async clear(value) {
      if (value) {
        const key = this.getKey(value);
        this.dedupes.delete(key), await this.storage.remove(this.getStorageKey(key));
        return;
      }
      await this.storage.clear(this.getStorageName()), this.dedupes.clear();
    }
    async get(key) {
      const data = await this.storage.get(key);
      return this.transformer && data ? await this.transformer.deserialize(data) : data;
    }
    async set(key, value, ttl, references) {
      return this.transformer && (value = this.transformer.serialize(value)), this.storage.set(key, value, ttl, references);
    }
    async invalidate(references) {
      return this.storage.invalidate(references);
    }
  }
  class Query {
    constructor() {
      this.promise = null;
    }
  }
  function noop() {
  }
  return cache.Cache = Cache, cache;
}
var asyncCacheDedupe, hasRequiredAsyncCacheDedupe;
function requireAsyncCacheDedupe() {
  if (hasRequiredAsyncCacheDedupe)
    return asyncCacheDedupe;
  hasRequiredAsyncCacheDedupe = 1;
  const { Cache } = requireCache(), createStorage = requireStorage();
  function createCache(options) {
    options ? options.storage || (options.storage = { type: "memory" }) : options = { storage: { type: "memory" } };
    const storage2 = createStorage(options.storage.type, options.storage.options);
    return new Cache({
      ...options,
      storage: storage2
    });
  }
  return asyncCacheDedupe = {
    Cache,
    createCache,
    createStorage
  }, asyncCacheDedupe;
}
var asyncCacheDedupeExports = requireAsyncCacheDedupe();
let tasks = 0, resolves = [];
function startTask() {
  return tasks += 1, () => {
    if (tasks -= 1, tasks === 0) {
      let prevResolves = resolves;
      resolves = [];
      for (let i of prevResolves)
        i();
    }
  };
}
let listenerQueue = [], lqIndex = 0;
const QUEUE_ITEMS_PER_LISTENER = 4;
let atom = (initialValue) => {
  let listeners = [], $atom = {
    get() {
      return $atom.lc || $atom.listen(() => {
      })(), $atom.value;
    },
    lc: 0,
    listen(listener) {
      return $atom.lc = listeners.push(listener), () => {
        for (let i = lqIndex + QUEUE_ITEMS_PER_LISTENER; i < listenerQueue.length; )
          listenerQueue[i] === listener ? listenerQueue.splice(i, QUEUE_ITEMS_PER_LISTENER) : i += QUEUE_ITEMS_PER_LISTENER;
        let index = listeners.indexOf(listener);
        ~index && (listeners.splice(index, 1), --$atom.lc || $atom.off());
      };
    },
    notify(oldValue, changedKey) {
      let runListenerQueue = !listenerQueue.length;
      for (let listener of listeners)
        listenerQueue.push(listener, $atom.value, oldValue, changedKey);
      if (runListenerQueue) {
        for (lqIndex = 0; lqIndex < listenerQueue.length; lqIndex += QUEUE_ITEMS_PER_LISTENER)
          listenerQueue[lqIndex](
            listenerQueue[lqIndex + 1],
            listenerQueue[lqIndex + 2],
            listenerQueue[lqIndex + 3]
          );
        listenerQueue.length = 0;
      }
    },
    /* It will be called on last listener unsubscribing.
       We will redefine it in onMount and onStop. */
    off() {
    },
    set(newValue) {
      let oldValue = $atom.value;
      oldValue !== newValue && ($atom.value = newValue, $atom.notify(oldValue));
    },
    subscribe(listener) {
      let unbind = $atom.listen(listener);
      return listener($atom.value), unbind;
    },
    value: initialValue
  };
  return $atom;
};
const MOUNT = 5, UNMOUNT = 6, REVERT_MUTATION = 10;
let on = (object, listener, eventKey, mutateStore) => (object.events = object.events || {}, object.events[eventKey + REVERT_MUTATION] || (object.events[eventKey + REVERT_MUTATION] = mutateStore((eventProps) => {
  object.events[eventKey].reduceRight((event, l) => (l(event), event), {
    shared: {},
    ...eventProps
  });
})), object.events[eventKey] = object.events[eventKey] || [], object.events[eventKey].push(listener), () => {
  let currentListeners = object.events[eventKey], index = currentListeners.indexOf(listener);
  currentListeners.splice(index, 1), currentListeners.length || (delete object.events[eventKey], object.events[eventKey + REVERT_MUTATION](), delete object.events[eventKey + REVERT_MUTATION]);
}), STORE_UNMOUNT_DELAY = 1e3, onMount = ($store, initialize) => on($store, (payload) => {
  let destroy = initialize(payload);
  destroy && $store.events[UNMOUNT].push(destroy);
}, MOUNT, (runListeners) => {
  let originListen = $store.listen;
  $store.listen = (...args) => (!$store.lc && !$store.active && ($store.active = true, runListeners()), originListen(...args));
  let originOff = $store.off;
  if ($store.events[UNMOUNT] = [], $store.off = () => {
    originOff(), setTimeout(() => {
      if ($store.active && !$store.lc) {
        $store.active = false;
        for (let destroy of $store.events[UNMOUNT])
          destroy();
        $store.events[UNMOUNT] = [];
      }
    }, STORE_UNMOUNT_DELAY);
  }, false) ;
  return () => {
    $store.listen = originListen, $store.off = originOff;
  };
}), map = (initial = {}) => {
  let $map = atom(initial);
  return $map.setKey = function(key, value) {
    let oldMap = $map.value;
    typeof value > "u" && key in $map.value ? ($map.value = { ...$map.value }, delete $map.value[key], $map.notify(oldMap, key)) : $map.value[key] !== value && ($map.value = {
      ...$map.value,
      [key]: value
    }, $map.notify(oldMap, key));
  }, $map;
};
const defineEnableLiveMode = (config) => {
  return (options) => {
    throw new Error("Live mode is not supported in server environments");
  };
};
function cloneClientWithConfig(newClient) {
  return newClient.withConfig({
    allowReconfigure: false
  });
}
const createQueryStore$1 = (options) => {
  const { ssr = false, tag = "core-loader" } = options;
  if (ssr && options.client)
    throw new TypeError(
      "`client` option is not allowed when `ssr: true`, use `setServerClient` from your server entry point instead"
    );
  if (!ssr && options.client === false)
    throw new TypeError("You must set `ssr: true` when `client: false` is used");
  if (!ssr && !options.client)
    throw new TypeError("`client` is required");
  let client = ssr ? void 0 : cloneClientWithConfig(options.client);
  function createDefaultCache(client2) {
    return asyncCacheDedupeExports.createCache().define("fetch", async (key) => {
      if (!client2)
        throw new Error(
          "You have to set the Sanity client with `setServerClient` before any data fetching is done"
        );
      const { query, params = {}, perspective, useCdn, stega } = JSON.parse(key), { result, resultSourceMap } = await client2.fetch(query, params, {
        tag,
        filterResponse: false,
        perspective,
        useCdn,
        stega
      });
      return { result, resultSourceMap };
    });
  }
  function createDefaultFetcher() {
    const initialPerspective = (client == null ? void 0 : client.config().perspective) || "published";
    return unstable__cache.instance = createDefaultCache(client), {
      hydrate: (_query, _params, initial) => ({
        loading: (initial == null ? void 0 : initial.data) === void 0 || (initial == null ? void 0 : initial.sourceMap) === void 0,
        error: void 0,
        data: initial == null ? void 0 : initial.data,
        sourceMap: initial == null ? void 0 : initial.sourceMap,
        perspective: initialPerspective
      }),
      fetch: (query, params, $fetch2, controller) => {
        if (controller.signal.aborted)
          return;
        const finishTask = startTask();
        $fetch2.setKey("loading", true), $fetch2.setKey("error", void 0), unstable__cache.instance.fetch(JSON.stringify({ query, params })).then((response) => {
          controller.signal.aborted || ($fetch2.setKey("data", response.result), $fetch2.setKey("sourceMap", response.resultSourceMap), $fetch2.setKey("perspective", initialPerspective));
        }).catch((reason) => {
          $fetch2.setKey("error", reason);
        }).finally(() => {
          $fetch2.setKey("loading", false), finishTask();
        });
      }
    };
  }
  const unstable__cache = {
    instance: createDefaultCache(client)
  }, $fetcher = atom(client ? createDefaultFetcher() : void 0), enableLiveMode = defineEnableLiveMode(), createFetcherStore = (query, params = {}, initial) => {
    const fetcher = $fetcher.get(), $fetch2 = map(
      fetcher ? fetcher.hydrate(query, params, initial) : {
        loading: false,
        error: typeof (initial == null ? void 0 : initial.data) > "u" ? new Error(
          "The `initial` option is required when `ssr: true`"
        ) : void 0,
        data: initial == null ? void 0 : initial.data,
        sourceMap: initial == null ? void 0 : initial.sourceMap,
        perspective: initial == null ? void 0 : initial.perspective
      }
    );
    return onMount($fetch2, () => {
      let controller = new AbortController();
      const unsubscribe = $fetcher.subscribe((fetcher2) => {
        !fetcher2 || controller.signal.aborted || (controller.abort(), controller = new AbortController(), fetcher2.fetch(query, params, $fetch2, controller));
      });
      return () => {
        controller.abort(), unsubscribe();
      };
    }), $fetch2;
  }, unstable__serverClient = {
    instance: void 0,
    canPreviewDrafts: false
  };
  return {
    createFetcherStore,
    enableLiveMode,
    setServerClient: (newClient) => {
      if (!ssr)
        throw new Error("`setServerClient` can only be called when `ssr: true`");
      unstable__serverClient.instance = client = cloneClientWithConfig(newClient), unstable__serverClient.canPreviewDrafts = !!client.config().token, $fetcher.set(createDefaultFetcher());
    },
    unstable__cache,
    unstable__serverClient
  };
};
const createQueryStore = (visualEditing, client, tag) => {
  if (!visualEditing)
    return void 0;
  const queryStore = createQueryStore$1({
    tag: "nuxt-loader",
    client: false,
    ssr: true
  });
  {
    const serverClient = client.withConfig({
      perspective: "drafts",
      token: visualEditing == null ? void 0 : visualEditing.token,
      useCdn: false
    });
    queryStore.setServerClient(serverClient);
  }
  return queryStore;
};
const createSanityHelper = (clientConfig) => {
  const sanityConfig = useSanityConfig();
  const config = { ...clientConfig };
  let client = createClient(config);
  let queryStore = createQueryStore(sanityConfig.visualEditing, client);
  const liveStore = createLiveStore(sanityConfig.liveContent);
  return {
    client,
    config,
    // @ts-expect-error untyped args
    fetch: (...args) => client.fetch(...args),
    liveStore,
    queryStore,
    setToken(token) {
      config.token = token;
      client = createClient(config);
      if (queryStore && sanityConfig.visualEditing) {
        queryStore = createQueryStore(sanityConfig.visualEditing, client);
      }
    }
  };
};
function useSanity(_event, _client) {
  var _a;
  const client = typeof _event === "string" ? _event : "default";
  const nuxtApp = useNuxtApp();
  if ((_a = nuxtApp._sanity) == null ? void 0 : _a[client]) {
    return nuxtApp._sanity[client];
  }
  nuxtApp._sanity = nuxtApp._sanity || {};
  const sanityConfig = useSanityConfig();
  const { additionalClients = {}, liveContent, visualEditing, ...options } = sanityConfig;
  if (!options.disableSmartCdn && nuxtApp.$preview) {
    options.useCdn = false;
  }
  if (client === "default") {
    nuxtApp._sanity.default = createSanityHelper(options);
    return nuxtApp._sanity.default;
  }
  nuxtApp._sanity[client] = createSanityHelper(defu(additionalClients[client], options));
  return nuxtApp._sanity[client];
}
function useSanityPreviewEnvironment() {
  return useState("sanity-preview-environment", () => "checking");
}
function useIsSanityPresentationTool() {
  const env = useSanityPreviewEnvironment();
  return computed(() => {
    if (env.value === "checking")
      return null;
    return ["presentation-iframe", "presentation-window"].includes(env.value);
  });
}
function useRequestEvent(nuxtApp = useNuxtApp()) {
  var _a;
  return (_a = nuxtApp.ssrContext) == null ? void 0 : _a.event;
}
const CookieDefaults = {
  path: "/",
  watch: true,
  decode: (val) => destr(decodeURIComponent(val)),
  encode: (val) => encodeURIComponent(typeof val === "string" ? val : JSON.stringify(val))
};
function useCookie(name, _opts) {
  var _a2;
  var _a;
  const opts = { ...CookieDefaults, ..._opts };
  const cookies = readRawCookies(opts) || {};
  let delay;
  if (opts.maxAge !== void 0) {
    delay = opts.maxAge * 1e3;
  } else if (opts.expires) {
    delay = opts.expires.getTime() - Date.now();
  }
  const hasExpired = delay !== void 0 && delay <= 0;
  const cookieValue = hasExpired ? void 0 : (_a2 = cookies[name]) != null ? _a2 : (_a = opts.default) == null ? void 0 : _a.call(opts);
  const cookie = ref(cookieValue);
  {
    const nuxtApp = useNuxtApp();
    const writeFinalCookieValue = () => {
      if (!isEqual(cookie.value, cookies[name])) {
        writeServerCookie(useRequestEvent(nuxtApp), name, cookie.value, opts);
      }
    };
    const unhook = nuxtApp.hooks.hookOnce("app:rendered", writeFinalCookieValue);
    nuxtApp.hooks.hookOnce("app:error", () => {
      unhook();
      return writeFinalCookieValue();
    });
  }
  return cookie;
}
function readRawCookies(opts = {}) {
  {
    return parse(getRequestHeader(useRequestEvent(), "cookie") || "", opts);
  }
}
function writeServerCookie(event, name, value, opts = {}) {
  if (event) {
    if (value !== null && value !== void 0) {
      return setCookie(event, name, value, opts);
    }
    if (getCookie(event, name) !== void 0) {
      return deleteCookie(event, name, opts);
    }
  }
}
const perspectiveCookieName = "sanity-preview-perspective";
const useSanityVisualEditingState = () => {
  const { visualEditing } = useSanityConfig();
  if (!visualEditing) {
    return void 0;
  }
  const previewState = useState("sanity-preview", () => false);
  const enabled = computed({
    get() {
      if (visualEditing.previewMode === false)
        return true;
      return previewState.value;
    },
    set(enabled2) {
      previewState.value = enabled2;
    }
  });
  const isInFrame = () => {
    return void 0;
  };
  return reactive({
    enabled,
    /**
     * @deprecated Use the `useIsSanityLivePreview` and
     * `useIsSanityPresentationTool` composables for conditional rendering
     * instead
     */
    inFrame: isInFrame(),
    token: visualEditing.token,
    previewMode: visualEditing.previewMode,
    previewModeId: visualEditing.previewModeId
  });
};
function isValidPerspective(perspective, allowRaw) {
  if (typeof perspective == "string") {
    return perspective === "published" || perspective === "drafts" || perspective === "previewDrafts" || allowRaw && perspective === "raw";
  }
  if (Array.isArray(perspective)) {
    return perspective.every((p) => typeof p === "string");
  }
  return false;
}
const sanitizePerspective = (_perspective, fallback) => {
  const perspective = typeof _perspective === "string" && _perspective.includes(",") ? _perspective.split(",") : _perspective;
  try {
    if (isValidPerspective(perspective, false)) {
      return perspective;
    }
    return fallback;
  } catch (err) {
    console.warn(`Invalid perspective:`, _perspective, perspective, err);
    return fallback;
  }
};
const useSanityPerspective = (perspective, fallback) => {
  const visualEditingState = useSanityVisualEditingState();
  const cookie = useCookie(perspectiveCookieName, {
    default: () => null,
    sameSite: "none",
    secure: true,
    path: "/"
  });
  return computed({
    get() {
      if (perspective) {
        return perspective;
      }
      if (visualEditingState == null ? void 0 : visualEditingState.enabled) {
        return sanitizePerspective(cookie.value, "drafts");
      }
      return fallback || "published";
    },
    set(perspective2) {
      try {
        if (isValidPerspective(perspective2, true)) {
          cookie.value = perspective2;
        } else {
          throw new Error("Invalid perspective value provided");
        }
      } catch {
        cookie.value = null;
      }
    }
  });
};
const createForwardingClient = (endpoint) => {
  return {
    fetch: (query, params, options) => {
      return $fetch(
        endpoint,
        {
          method: "POST",
          body: { query, params, options }
        }
      );
    }
  };
};
const useSanityTagRevalidation = ({
  client,
  queryKey,
  liveStore
}) => {
  const liveContentTags = useState(`tags:${queryKey}`, () => []);
  let unsubscribe = () => {
  };
  let getLastLiveEventId = () => void 0;
  const fetchTags = async (query, params, options) => {
    const { syncTags } = await client.fetch(query, params, {
      ...options,
      resultSourceMap: false,
      returnQuery: false,
      stega: false,
      tag: ["fetch-sync-tags"].filter(Boolean).join(".")
    });
    liveContentTags.value = (syncTags == null ? void 0 : syncTags.map((tag) => `sanity:${tag}`)) || [];
  };
  return { fetchTags, getLastLiveEventId, unsubscribe };
};
const useSanityQueryFetcher = ({
  onSnapshot,
  params,
  query,
  queryStore
}) => {
  let unsubscribe = () => {
  };
  return { unsubscribe };
};
function useSanityQuery(query, _params, _options = {}) {
  var _a, _b;
  const {
    client: _client,
    key: _key,
    perspective: legacyPerspectiveParam,
    stega: legacyStegaParam,
    queryOptions,
    ...options
  } = _options;
  const perspectiveOption = (_a = queryOptions == null ? void 0 : queryOptions.perspective) != null ? _a : legacyPerspectiveParam;
  const stegaOption = (_b = queryOptions == null ? void 0 : queryOptions.stega) != null ? _b : legacyStegaParam;
  const sanity = useSanity(_client);
  const config = useSanityConfig();
  const visualEditingState = useSanityVisualEditingState();
  const clientConfig = sanity.client.config();
  const params = void 0;
  const queryKey = _key || "sanity-" + hash(query + (""));
  const perspective = useSanityPerspective(perspectiveOption, clientConfig.perspective);
  options.watch = options.watch || [];
  options.watch.push(perspective);
  const data = ref(null);
  const sourceMap = ref(null);
  const encodeDataAttribute2 = ref(() => {
  });
  const updateRefs = (newData, newSourceMap) => {
    var _a2;
    data.value = newData;
    sourceMap.value = newSourceMap || null;
    encodeDataAttribute2.value = defineEncodeDataAttribute(
      newData,
      newSourceMap,
      (_a2 = config.visualEditing) == null ? void 0 : _a2.studioUrl
    );
  };
  const client = config.visualEditing && (visualEditingState == null ? void 0 : visualEditingState.enabled) && false ? createForwardingClient(config.visualEditing.proxyEndpoint) : config.queryEndpoint ? createForwardingClient(config.queryEndpoint) : sanity.client;
  let tagRevalidation = void 0;
  let queryFetcher = void 0;
  const _inPresentation = useIsSanityPresentationTool();
  watch(_inPresentation, (inPresentation, _wasInPresentation, onCleanup) => {
    var _a2;
    onCleanup(() => {
      var _a22;
      (_a22 = queryFetcher == null ? void 0 : queryFetcher.unsubscribe) == null ? void 0 : _a22.call(queryFetcher);
      tagRevalidation == null ? void 0 : tagRevalidation.unsubscribe();
    });
    const enableQueryFetcher = !!((visualEditingState == null ? void 0 : visualEditingState.enabled) && ((_a2 = config.visualEditing) == null ? void 0 : _a2.mode) === "live-visual-editing" && inPresentation === true);
    if (enableQueryFetcher) {
      queryFetcher = useSanityQueryFetcher({
        onSnapshot: updateRefs,
        params,
        query,
        queryStore: sanity.queryStore
      });
      return;
    }
    if (config.liveContent && true) {
      tagRevalidation = useSanityTagRevalidation({
        client: sanity.client,
        liveStore: sanity.liveStore,
        queryKey
      });
    }
  }, { immediate: true });
  const result = useAsyncData(queryKey, async () => {
    const options2 = resolveFetchOptions({
      clientConfig,
      lastLiveEventId: tagRevalidation == null ? void 0 : tagRevalidation.getLastLiveEventId(),
      liveContentEnabled: !!config.liveContent,
      perspective: perspective.value,
      queryOptions,
      runtimeConfig: config,
      stega: stegaOption,
      visualEditingEnabled: !!(visualEditingState == null ? void 0 : visualEditingState.enabled)
    });
    await (tagRevalidation == null ? void 0 : tagRevalidation.fetchTags(query, params, {
      cacheMode: perspective.value === "published" ? "noStale" : void 0,
      filterResponse: false,
      perspective: perspective.value,
      useCdn: perspective.value === "published"
    }));
    const { result: result2, resultSourceMap } = await client.fetch(query, {}, options2);
    updateRefs(result2, resultSourceMap);
    return { data: result2, sourceMap: resultSourceMap };
  }, options);
  const { then: _, catch: __, finally: ___, ...resultProps } = result;
  return Object.assign(new Promise((resolve) => {
    result.then((value) => {
      if (value.data.value) {
        updateRefs(value.data.value.data, value.data.value.sourceMap);
      }
      resolve({
        ...resultProps,
        data,
        sourceMap,
        encodeDataAttribute: encodeDataAttribute2
      });
    });
  }), { ...resultProps, data, sourceMap, encodeDataAttribute: encodeDataAttribute2 });
}
const _imports_0$1 = "" + publicAssetsURL("html-5.svg");
const _imports_1$1 = "" + publicAssetsURL("css3.svg");
const _imports_2$1 = "" + publicAssetsURL("js.svg");
const _imports_3 = "" + publicAssetsURL("Bootstrap.png");
const _imports_4 = "" + publicAssetsURL("sass.svg");
const _imports_5 = "" + publicAssetsURL("tailwind.png");
const _imports_6 = "" + publicAssetsURL("vue.svg");
const _imports_7 = "" + publicAssetsURL("pinia.svg");
const _imports_8 = "" + publicAssetsURL("nuxt.svg");
const _imports_9 = "" + publicAssetsURL("fb.svg");
const _imports_0 = "" + publicAssetsURL("github.png");
const _imports_1 = "" + publicAssetsURL("github-mark.png");
const _imports_12 = "" + publicAssetsURL("npm.svg");
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "Home",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const reviewsQuery = groq`*[_type == "review"] | order(_createdAt desc) {
  _id,
  reviewerName,
  reviewText,
  freelancingPlatform,
  platformLink
}`;
    const { data: reviews } = ([__temp, __restore] = withAsyncContext(() => useSanityQuery(reviewsQuery)), __temp = await __temp, __restore(), __temp);
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "home relative z-10 xl:left-1/4 left-1/3 top-" }, _attrs))} data-v-52714d3f><div class="title xl:text-8xl" data-v-52714d3f><div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="100" data-v-52714d3f><p class="text-2xl sm" data-v-52714d3f>Hi, I&#39;m</p></div><div class="name" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="300" data-v-52714d3f><p class="-ml-2 letter" data-v-52714d3f>Y</p><p class="" data-v-52714d3f>ousef</p></div><div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-v-52714d3f><p class="" data-v-52714d3f>Frontend</p></div><div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500" data-v-52714d3f><p class="dev" data-v-52714d3f>Developer</p></div></div><div class="images" data-v-52714d3f><div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_0$1)} alt="" data-v-52714d3f></div></div><div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_1$1)} alt="" data-v-52714d3f></div></div><div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_2$1)} alt="" data-v-52714d3f></div></div><div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_3)} alt="" data-v-52714d3f></div></div><div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_4)} alt="" data-v-52714d3f></div></div><div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_5)} alt="" data-v-52714d3f></div></div><div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_6)} alt="" data-v-52714d3f></div></div><div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_7)} alt="" data-v-52714d3f></div></div><div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_8)} alt="" data-v-52714d3f></div></div><div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_9)} alt="" data-v-52714d3f></div></div><div class="img" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f>`);
      if (_ctx.$colorMode.value == "light") {
        _push(`<img${ssrRenderAttr("src", _imports_0)} alt="" data-v-52714d3f>`);
      } else {
        _push(`<img${ssrRenderAttr("src", _imports_1)} alt="" data-v-52714d3f>`);
      }
      _push(`</div><div data-aos="fade-down" data-aos-duration="1000" data-aos-delay="900" data-v-52714d3f><div class="img" data-v-52714d3f><img${ssrRenderAttr("src", _imports_12)} alt="" data-v-52714d3f></div></div></div>`);
      if ((_a = unref(reviews)) == null ? void 0 : _a.length) {
        _push(`<div class="home-reviews mx-auto w-full max-w-4xl px-4 pb-8 pt-6 sm:px-6" data-v-52714d3f><h2 class="mb-5 text-center font-[&#39;Quicksand&#39;,sans-serif] text-xl font-semibold tracking-wide text-[var(--primary)] sm:text-2xl" data-v-52714d3f> Reviews </h2><ul class="grid gap-3 sm:grid-cols-2 sm:gap-4" role="list" data-v-52714d3f><!--[-->`);
        ssrRenderList(unref(reviews), (item) => {
          _push(`<li class="review-card rounded-lg border border-[var(--primary)]/20 bg-[var(--secondary)]/80 p-3 text-left shadow-sm backdrop-blur-sm dark:bg-[var(--secondary)]/40" data-v-52714d3f><p class="font-[&#39;Quicksand&#39;,sans-serif] text-base font-semibold text-[var(--primary)]" data-v-52714d3f>${ssrInterpolate(item.reviewerName)}</p><p class="mt-1.5 font-[&#39;Quicksand&#39;,sans-serif] text-xs leading-relaxed text-[var(--primary)]/90 sm:text-sm" data-v-52714d3f>${ssrInterpolate(item.reviewText)}</p><p class="mt-2 text-xs sm:text-sm" data-v-52714d3f><a${ssrRenderAttr("href", item.platformLink)} class="font-[&#39;Quicksand&#39;,sans-serif] font-medium text-cyan-600 underline decoration-cyan-600/40 underline-offset-2 transition hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300" target="_blank" rel="noopener noreferrer" data-v-52714d3f>${ssrInterpolate(item.freelancingPlatform)}</a></p></li>`);
        });
        _push(`<!--]--></ul></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Home.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_1$1 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-52714d3f"]]);
const baseURL = "https://cdn.sanity.io/images";
const sanityImageProps = {
  assetId: { type: String, required: true },
  projectId: {
    type: String,
    default: null
  },
  dataset: {
    type: String,
    default: null
  },
  /**
   * Set auto=format to automatically return an image in webp formatting if the browser supports it.
   */
  auto: { type: String },
  /**
   * Fill in any transparent areas in the image with a color. The string must be resolve to a valid hexadecimal color (RGB, ARGB, RRGGBB, or AARRGGBB). E.g. bg=ff00 for red background with no transparency.
   */
  bg: { type: String },
  /**
   * Blur 0-100.
   */
  blur: {
    type: [Number, String],
    validator: (value) => Number(value) >= 0 && Number(value) <= 100
  },
  /**
   * Use with fit=crop to specify how cropping is performed:
          - top, bottom, left and right: The crop starts from the edge specified. crop=top,left will crop the image starting in the top left corner.
          - center: Will crop around the center of the image
          - focalpoint: Will crop around the focal point specified using the fp-x and fp-y parameters.
          - entropy: Attempts to preserve the "most important" part of the image by selecting the crop that preserves the most complex part of the image.
   */
  crop: {
    type: String,
    validator: (value) => [
      "top",
      "bottom",
      "left",
      "right",
      "center",
      "focalpoint",
      "entropy"
    ].includes(value)
  },
  /**
   * Configures the headers so that opening this link causes the browser to download the image rather than showing it. The browser will suggest to use the file name you provided.
   */
  dl: { type: String },
  /**
   * Specifies device pixel ratio scaling factor. From 1 to 3.
   */
  dpr: {
    type: [Number, String],
    validator: (value) => [1, 2, 3].includes(Number(value))
  },
  /**
   * Affects how the image is handled when you specify target dimensions.
          - `clip`: The image is resized to fit within the bounds you specified without cropping or distorting the image.
          - `crop`: Crops the image to fill the size you specified when you specify both w and h
          - `fill`: Like clip, but the any free area not covered by your image is filled with the color specified in the bg parameter.
          - `fillmax`: Places the image within box you specify, never scaling the image up. If there is excess room in the image, it is filled with the color specified in the bg parameter.
          - `max`: Fit the image within the box you specify, but never scaling the image up.
          - `scale`: Scales the image to fit the constraining dimensions exactly. The resulting image will fill the dimensions, and will not maintain the aspect ratio of the input image.
          - `min`: Resizes and crops the image to match the aspect ratio of the requested width and height. Will not exceed the original width and height of the image.
   */
  fit: {
    type: String,
    validator: (value) => ["clip", "crop", "fill", "fillmax", "max", "scale", "min"].includes(
      value
    )
  },
  /**
   * Flipping. Flip image horizontally, vertically or both. Possible values: h, v, hv
   */
  flip: {
    type: String,
    validator: (value) => ["h", "v", "hv"].includes(value)
  },
  /**
   * Convert image to jpg, pjpg, png, or webp.
   */
  fm: {
    type: String,
    validator: (value) => ["jpg", "pjpg", "png", "webp"].includes(value)
  },
  /**
   * Focal Point X. Specify a center point to focus on when cropping the image. Values from 0.0 to 1.0 in fractions of the image dimensions. (See crop)
   */
  fpX: {
    type: [Number, String],
    validator: (value) => Number(value) <= 1 && Number(value) >= 0
  },
  /**
   * Focal Point Y. Specify a center point to focus on when cropping the image. Values from 0.0 to 1.0 in fractions of the image dimensions. (See crop)
   */
  fpY: {
    type: [Number, String],
    validator: (value) => Number(value) <= 1 && Number(value) >= 0
  },
  /**
   * Height of the image in pixels. Scales the image to be that tall.
   */
  h: { type: [Number, String] },
  /**
   * Invert the image.
   */
  invert: { type: Boolean },
  /**
   * @deprecated use `h` with `fit=max` instead
   */
  maxH: { type: [Number, String] },
  /**
   * @deprecated use `w` with `fit=max` instead
   */
  maxW: { type: [Number, String] },
  /**
   * @deprecated use `h` with `fit=min` instead
   */
  minH: { type: [Number, String] },
  /**
   * @deprecated use `w` with `fit=min` instead
   */
  minW: { type: [Number, String] },
  /**
   * Orientation. Possible values: 0, 90, 180 or 270.Rotate the image in 90 degree increments.
   */
  or: {
    type: [Number, String],
    validator: (value) => [0, 90, 180, 270].includes(Number(value))
  },
  /**
   * Quality 0-100. Specify the compression quality (where applicable).
   */
  q: {
    type: [Number, String],
    validator: (value) => Number(value) >= 0 && Number(value) <= 100
  },
  /**
   * Crop the image according to the provided coordinates (in pixel units of the source image).
   */
  rect: { type: String },
  /**
   * Saturation. Currently the asset pipeline only supports sat=-100, which renders the image with grayscale colors. Support for more levels of saturation is planned for later.
   */
  sat: { type: [Number, String] },
  /**
   * Sharpen 0-100.
   */
  sharpen: {
    type: [Number, String],
    validator: (value) => Number(value) >= 0 && Number(value) <= 100
  },
  /**
   * Width of the image in pixels. Scales the image to be that wide.
   */
  w: { type: [Number, String] }
};
const urlParamKeys = Object.keys(sanityImageProps).filter(
  (k) => !["assetId", "projectId", "dataset"].includes(k)
);
function parseAssetId(assetId) {
  const parts = assetId.split("-").slice(1);
  if (parts.length < 2)
    return null;
  const format = parts.pop();
  const dimensionPart = parts.pop();
  const match = dimensionPart.match(/^(\d+)x(\d+)$/);
  if (!match)
    return null;
  return {
    hash: parts.join("-"),
    width: Number(match[1]),
    height: Number(match[2]),
    format
  };
}
function buildImageUrl(assetId, projectId, dataset, params = {}) {
  const parsed = parseAssetId(assetId);
  if (!parsed)
    return "";
  const queryParams = urlParamKeys.map((prop) => {
    const urlFormat = prop.replace(/[A-Z]/, (r) => "-" + r.toLowerCase());
    const value = params[prop];
    return value ? `${urlFormat}=${value}` : void 0;
  }).filter(Boolean).join("&");
  const filename = `${parsed.hash}-${parsed.width}x${parsed.height}.${parsed.format}${queryParams ? "?" + queryParams : ""}`;
  return [baseURL, projectId, dataset, filename].join("/");
}
const __nuxt_component_0 = defineComponent({
  name: "SanityImage",
  props: sanityImageProps,
  setup(props, { attrs, slots }) {
    const sanity = useSanity();
    const src = computed(() => {
      if (!props.assetId)
        return "";
      const projectId = props.projectId || sanity.config.projectId;
      const dataset = props.dataset || sanity.config.dataset || "production";
      return buildImageUrl(props.assetId, projectId, dataset, props);
    });
    return () => {
      var _a;
      return ((_a = slots.default) == null ? void 0 : _a.call(slots, { src: src.value })) || h("img", {
        ...attrs,
        src: src.value
      });
    };
  }
});
const _sfc_main$2 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "content" }, _attrs))}><div class="planet"><div class="ring"></div><div class="cover-ring"></div><div class="spots"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div></div><p>loading</p></div>`);
}
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/loader.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["ssrRender", _sfc_ssrRender]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "Projects",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const projectsQuery = groq`*[_type == "project"] | order(_createdAt desc) {
  _id,
  title,
  thumbnail,
  techStack,
  category,
  briefDescription,
  liveViewUrl,
  mostaqlUrl,
  githubUrl
}`;
    const { data: projects, pending } = ([__temp, __restore] = withAsyncContext(() => useSanityQuery(projectsQuery)), __temp = await __temp, __restore(), __temp);
    const selectedCategory = ref(null);
    const categories = computed(() => {
      var _a2;
      var _a;
      const list = (_a2 = (_a = projects.value) == null ? void 0 : _a.map((p) => p.category).filter(Boolean)) != null ? _a2 : [];
      return [...new Set(list)].sort((a, b) => a.localeCompare(b));
    });
    const filteredProjects = computed(() => {
      var _a;
      const list = (_a = projects.value) != null ? _a : [];
      if (!selectedCategory.value)
        return list;
      return list.filter((p) => p.category === selectedCategory.value);
    });
    function previewHref(project) {
      return project.liveViewUrl || project.githubUrl || project.mostaqlUrl || "#";
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_SanityImage = __nuxt_component_0;
      const _component_loader = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "projects text-center pt-10 pr-10 pl-10 sm:pr-20 sm:pl-20" }, _attrs))} data-v-b1bf7266><p class="title relative text-5xl sm:text-7xl" data-v-b1bf7266>Projects</p><nav class="m-auto mt-10 flex flex-wrap justify-center gap-1" data-v-b1bf7266><span role="button" tabindex="0" class="${ssrRenderClass({ active: selectedCategory.value === null })}" data-v-b1bf7266>All</span><!--[-->`);
      ssrRenderList(categories.value, (cat) => {
        _push(`<span role="button" tabindex="0" class="${ssrRenderClass({ active: selectedCategory.value === cat })}" data-v-b1bf7266>${ssrInterpolate(cat)}</span>`);
      });
      _push(`<!--]--></nav><div class="${ssrRenderClass([{ hidden: unref(pending) }, "project mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"])}" data-v-b1bf7266><!--[-->`);
      ssrRenderList(filteredProjects.value, (project) => {
        var _a, _b;
        _push(`<div class="box text-left" data-v-b1bf7266><div class="img" data-v-b1bf7266><a${ssrRenderAttr("href", previewHref(project))} target="_blank" rel="noopener noreferrer" class="block h-full w-full" data-v-b1bf7266>`);
        if ((_b = (_a = project.thumbnail) == null ? void 0 : _a.asset) == null ? void 0 : _b._ref) {
          _push(ssrRenderComponent(_component_SanityImage, {
            class: "h-full w-full object-cover",
            "asset-id": project.thumbnail.asset._ref,
            w: "800",
            h: "450",
            fit: "crop",
            alt: project.title
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</a></div><div class="text p-2" data-v-b1bf7266><p class="text-start" data-v-b1bf7266>${ssrInterpolate(project.title)}</p><p class="mb-2 line-clamp-2 text-start font-[&#39;Quicksand&#39;,sans-serif] text-xs opacity-90" data-v-b1bf7266>${ssrInterpolate(project.briefDescription)}</p><div class="icons flex flex-wrap justify-center gap-1" data-v-b1bf7266><!--[-->`);
        ssrRenderList(project.techStack, (t) => {
          _push(`<span class="rounded px-1.5 py-0.5 font-[&#39;Quicksand&#39;,sans-serif] text-[10px] uppercase tracking-wide" data-v-b1bf7266>${ssrInterpolate(t)}</span>`);
        });
        _push(`<!--]--></div><div class="project-links mt-3 flex flex-wrap items-center justify-center gap-2 border-t border-[var(--secondary)]/20 pt-2 font-[&#39;Quicksand&#39;,sans-serif] text-xs" data-v-b1bf7266>`);
        if (project.liveViewUrl) {
          _push(`<a class="link-pill"${ssrRenderAttr("href", project.liveViewUrl)} target="_blank" rel="noopener noreferrer" data-v-b1bf7266>Live</a>`);
        } else {
          _push(`<!---->`);
        }
        if (project.mostaqlUrl) {
          _push(`<a class="link-pill link-pill--mostaql"${ssrRenderAttr("href", project.mostaqlUrl)} target="_blank" rel="noopener noreferrer" data-v-b1bf7266>Mostaql</a>`);
        } else {
          _push(`<!---->`);
        }
        if (project.githubUrl) {
          _push(`<a class="link-pill"${ssrRenderAttr("href", project.githubUrl)} target="_blank" rel="noopener noreferrer" data-v-b1bf7266>GitHub</a>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div>`);
      });
      _push(`<!--]--></div>`);
      if (unref(pending)) {
        _push(`<div data-v-b1bf7266>`);
        _push(ssrRenderComponent(_component_loader, null, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Projects.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-b1bf7266"]]);
const useColorMode = () => {
  return useState("color-mode").value;
};
const _imports_2 = "" + publicAssetsURL("linkedin.svg");
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    ref(true);
    computed(() => {
      return useColorMode().preference;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Aside = __nuxt_component_0$1;
      const _component_home = __nuxt_component_1$1;
      const _component_Projects = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({
        id: "background",
        class: "background"
      }, _attrs))}><div class="absolute z-20 top-2 right-2 icons" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="100"><label class="toggle" for="switch"><button id="switch" class="input"></button><div class="icon icon--moon"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 512 512" id="moon"><g><path fill="#6A6D68" d="M412.95,381.15c-8.05,10.119-16.94,19.33-26.55,27.54c-2.271,1.939-4.58,3.819-6.92,5.64   c-0.261,0.21-0.521,0.42-0.78,0.63c-0.09,0.07-0.19,0.13-0.28,0.2c-5.979,4.6-12.2,8.83-18.64,12.689   c-1.92,1.15-3.851,2.28-5.811,3.37c-18.14,10.061-37.819,17.221-58.42,21.16c-12.27,2.34-24.87,3.55-37.66,3.55   c-27.92,0-54.94-5.739-80.32-17.04c-7.74-3.46-15.3-7.43-22.47-11.81c-6.96-4.24-13.77-9-20.24-14.14   c-5.28-4.19-10.3-8.62-15.07-13.25c-1.3-1.261-2.57-2.54-3.82-3.83c-30.43-31.21-49.57-71.37-54.6-115.38   c-4.54-39.75,2.83-79.04,20.95-113.75c4.99-9.561,10.81-18.78,17.41-27.561c0.2-0.26,0.4-0.529,0.6-0.79   c0.9-1.18,1.81-2.359,2.74-3.529c37.77-47.521,94.29-74.78,155.07-74.78c45.101,0,87.641,14.87,123.021,42.99   c1.54,1.22,2.89,2.33,4.14,3.39c3.16,2.64,6.29,5.43,9.51,8.5c0.49,0.47,0.99,0.94,1.471,1.43c1.3,1.25,2.58,2.54,3.84,3.83   c32.41,33.351,51.979,77.011,55.31,123.75C458.97,293.51,443.88,342.23,412.95,381.15z" opacity=".9"></path><path fill="#A3AAA0" d="M408.95,377.15c-8.05,10.119-16.94,19.33-26.55,27.54c-2.271,1.939-4.58,3.819-6.92,5.64   c-0.261,0.21-0.521,0.42-0.78,0.63c-0.09,0.07-0.19,0.13-0.28,0.2c-5.979,4.6-12.2,8.83-18.64,12.689   c-1.92,1.15-3.851,2.28-5.811,3.37c-19.76,10.96-41.359,18.471-63.979,22.141c-10.51,1.699-21.23,2.569-32.101,2.569   c-27.92,0-54.94-5.739-80.32-17.04c-7.74-3.46-15.3-7.43-22.47-11.81c-6.96-4.24-13.77-9-20.24-14.14   c-5.21-4.141-10.17-8.511-14.89-13.08c-0.06-0.051-0.12-0.11-0.18-0.17c-32.64-31.721-53.18-73.381-58.42-119.21   c-4.54-39.75,2.83-79.04,20.95-113.75c4.99-9.561,10.81-18.78,17.41-27.561c1.09-1.449,2.2-2.89,3.34-4.319   c0.55-0.69,1.1-1.37,1.65-2.051c37.76-46.25,93.52-72.729,153.42-72.729c45.101,0,87.641,14.87,123.021,42.99   c1.54,1.22,2.89,2.33,4.14,3.39c3.16,2.64,6.29,5.43,9.51,8.5c1.811,1.72,3.58,3.48,5.311,5.26c0.05,0.061,0.11,0.11,0.16,0.17   c32.319,33.33,51.83,76.92,55.149,123.58C454.97,289.51,439.88,338.23,408.95,377.15z"></path><circle cx="285" cy="156" r="44.5" fill="#666865" stroke="#5E5E5D" stroke-miterlimit="10" stroke-width="4"></circle><circle cx="385" cy="300" r="21.5" fill="#666865" stroke="#5E5E5D" stroke-miterlimit="10" stroke-width="4"></circle><circle cx="166" cy="296.5" r="27.84" fill="#666865" stroke="#5E5E5D" stroke-miterlimit="10" stroke-width="4"></circle><circle cx="261.25" cy="272.75" r="14.75" fill="#666865" stroke="#5E5E5D" stroke-miterlimit="10" stroke-width="4"></circle><circle cx="151.5" cy="184" r="28" fill="#666865" stroke="#5E5E5D" stroke-miterlimit="10" stroke-width="4"></circle><circle cx="297.5" cy="382.501" r="27.5" fill="#666865" stroke="#5E5E5D" stroke-miterlimit="10" stroke-width="4"></circle><circle cx="395" cy="213" r="18.5" fill="#666865" stroke="#5E5E5D" stroke-miterlimit="10" stroke-width="4"></circle><circle cx="317" cy="216" r="8" fill="#666865" stroke="#5E5E5D" stroke-miterlimit="10" stroke-width="4"></circle><path fill="#666865" stroke="#5E5E5D" stroke-miterlimit="10" stroke-width="4" d="M299.55,450.38   c-12.27,2.34-24.87,3.55-37.66,3.55c-27.92,0-54.94-5.739-80.32-17.04c-7.74-3.46-15.3-7.43-22.47-11.81   c-6.96-4.24-13.77-9-20.24-14.14c-5.28-4.19-10.3-8.62-15.07-13.25c-1.3-1.261-2.57-2.54-3.82-3.83   c-0.06-0.051-0.12-0.11-0.18-0.17c-32.64-31.721-53.18-73.381-58.42-119.21c-4.54-39.75,2.83-79.04,20.95-113.75   c4.99-9.561,10.81-18.78,17.41-27.561c1.09-1.449,2.2-2.89,3.34-4.319c0.55-0.69,1.1-1.37,1.65-2.051   c-0.16,3.011-0.29,6.2-0.39,9.58c-2.39,79.15,12.97,253.43,185.661,310.98C293.12,448.41,296.31,449.42,299.55,450.38z" opacity=".2"></path></g></svg></div><div class="w-8 icon icon--sun"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 47.5 47.5" id="sun"><defs><clipPath id="a"><path d="M0 38h38V0H0v38Z"></path></clipPath></defs><g fill="#ffac33" clip-path="url(#a)" transform="matrix(1.25 0 0 -1.25 0 47.5)"><path d="M17 35s0 2 2 2 2-2 2-2v-2s0-2-2-2-2 2-2 2v2zM35 21s2 0 2-2-2-2-2-2h-2s-2 0-2 2 2 2 2 2h2zM5 21s2 0 2-2-2-2-2-2H3s-2 0-2 2 2 2 2 2h2zM10.121 29.706s1.414-1.414 0-2.828-2.828 0-2.828 0l-1.415 1.414s-1.414 1.414 0 2.829c1.415 1.414 2.829 0 2.829 0l1.414-1.415ZM31.121 8.707s1.414-1.414 0-2.828-2.828 0-2.828 0l-1.414 1.414s-1.414 1.414 0 2.828 2.828 0 2.828 0l1.414-1.414ZM30.708 26.879s-1.414-1.414-2.828 0 0 2.828 0 2.828l1.414 1.414s1.414 1.414 2.828 0 0-2.828 0-2.828l-1.414-1.414ZM9.708 5.879s-1.414-1.414-2.828 0 0 2.828 0 2.828l1.414 1.414s1.414 1.414 2.828 0 0-2.828 0-2.828L9.708 5.879ZM17 5s0 2 2 2 2-2 2-2V3s0-2-2-2-2 2-2 2v2zM29 19c0 5.523-4.478 10-10 10-5.523 0-10-4.477-10-10 0-5.522 4.477-10 10-10 5.522 0 10 4.478 10 10"></path></g></svg></div></label><a href="https://github.com/yousefmohamed117" target="_blank">`);
      if (_ctx.$colorMode.value == "dark") {
        _push(`<img${ssrRenderAttr("src", _imports_0)} alt="">`);
      } else {
        _push(`<img${ssrRenderAttr("src", _imports_1)} alt="">`);
      }
      _push(`</a><a href="https://www.linkedin.com/in/yousef-mohamed-70ba6b26b" target="_blank"><img${ssrRenderAttr("src", _imports_2)} alt=""></a></div>`);
      _push(ssrRenderComponent(_component_Aside, null, null, _parent));
      _push(`<div class="scroller"><section id="home" class="section-home">`);
      _push(ssrRenderComponent(_component_home, null, null, _parent));
      _push(`</section><section class="relative" id="projects">`);
      _push(ssrRenderComponent(_component_Projects, null, null, _parent));
      _push(`</section></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-4179d9d6.mjs.map
