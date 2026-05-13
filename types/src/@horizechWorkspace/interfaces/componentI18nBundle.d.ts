export interface I18nResources {
    [key: string]: string;
}
export interface ComponentI18nBundle {
    Name: string;
    Resources: {
        [locale: string]: I18nResources;
    };
}
