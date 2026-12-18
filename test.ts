// @ts-ignore
import {convertResx} from './index.ts';
//resxConv('./test/', 'resOut', {defaultResxCulture: 'de', mergeCulturesToSingleFile: true, generateTypeScriptResourceManager: true, searchRecursive: true });

//resxConv(['./test/P3JS.en.resx'], 'resOut', {defaultResxCulture: 'de', mergeCulturesToSingleFile: true, generateTypeScriptResourceManager: true, searchRecursive: true });
export function Zob() {
    {
        console.log("ZOB");
        convertResx(['./WebTrad.en.resx', './WebTrad.resx'], 'resOut', {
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