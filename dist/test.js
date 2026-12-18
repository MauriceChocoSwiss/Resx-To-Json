"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Zob = Zob;
// @ts-ignore
const index_ts_1 = require("./index.ts");
//resxConv('./test/', 'resOut', {defaultResxCulture: 'de', mergeCulturesToSingleFile: true, generateTypeScriptResourceManager: true, searchRecursive: true });
//resxConv(['./test/P3JS.en.resx'], 'resOut', {defaultResxCulture: 'de', mergeCulturesToSingleFile: true, generateTypeScriptResourceManager: true, searchRecursive: true });
function Zob() {
    {
        console.log("ZOB");
        (0, index_ts_1.convertResx)(['./WebTrad.en.resx', './WebTrad.resx'], 'resOut', {
            defaultResxCulture: 'fr',
            mergeCulturesToSingleFile: false,
            generateTypeScriptResourceManager: true,
            searchRecursive: false,
            ressourcesManagerName: 'WebTrads',
            withCustomCultureStore: true,
            startDynamicTokenChars: '{{',
            endDynamicTokenChars: '}}'
        });
    }
}
//# sourceMappingURL=test.js.map