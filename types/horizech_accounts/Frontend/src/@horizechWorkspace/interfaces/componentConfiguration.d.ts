import { ComponentAction } from "./componentAction";
import { ComponentI18nBundle } from "./componentI18nBundle";
export interface ComponentConfiguration {
    containsNavbar: boolean | false;
    allowAnonymous: boolean | false;
    actions: Record<string, ComponentAction>;
    load: () => void;
    i18nBundles: ComponentI18nBundle[];
}
