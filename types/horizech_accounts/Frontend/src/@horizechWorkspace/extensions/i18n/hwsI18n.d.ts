import { ComponentI18nBundle } from "@horizechWorkspace/interfaces/componentI18nBundle";
export interface LanguageType {
    id: string;
    title: string;
    direction: "ltr" | "rtl";
    flag?: string;
}
export interface HWSI18nInterface {
    setLanguages: (languages: LanguageType[]) => void;
    changeLanguage: (languageId: string) => void;
    getCurrentLanguageId: () => string;
    getLanguages: () => LanguageType[];
    getCurrentLanguageDirection: () => string;
    getCurrentLanguage: () => any | undefined;
    addResource: (name: string, data: Record<string, any>) => void;
    addBundle: (bundle: ComponentI18nBundle) => void;
    t: (key: string, locale?: string) => string;
    Bundles: ComponentI18nBundle[];
}
declare class HWSI18n implements HWSI18nInterface {
    private static instance;
    private _bundles;
    private _resources;
    private _languages;
    private currentLanguageId;
    private constructor();
    get Bundles(): ComponentI18nBundle[];
    static getInstance(): HWSI18n;
    setLanguages(languages: LanguageType[]): void;
    getLanguages(): LanguageType[];
    changeLanguage(languageId: string): void;
    getCurrentLanguageId(): string;
    getCurrentLanguage(): LanguageType;
    getCurrentLanguageDirection(): string;
    t(key: string, locale?: string): string;
    addBundle(bundle: ComponentI18nBundle): void;
    addResource(name: string, data: Record<string, any>): void;
}
export default HWSI18n;
