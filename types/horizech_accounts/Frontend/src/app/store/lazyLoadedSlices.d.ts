/// <reference types="react" />
export interface LazyLoadedSlices {
}
export declare function createRootReducer(): import("@reduxjs/toolkit").CombinedSliceReducer<{
    [x: string]: any;
    apiService: import("@reduxjs/toolkit/query").CombinedState<{}, never, "apiService">;
}, {
    [x: string]: any;
    apiService: import("@reduxjs/toolkit/query").CombinedState<{}, never, "apiService">;
    fuseDialog?: {
        open: boolean;
        children: string | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    };
    contactsApp?: {
        searchText: string;
    };
    calendarApp?: {
        selectedLabels: string[];
        eventDialog: import("../main/apps/calendar/calendarAppSlice").EventDialogType;
    };
    fileManagerApp?: {
        selectedItemId: string;
    };
    mailboxApp?: {
        selectedMailIds: string[];
        searchText: string;
    };
    scrumboardApp?: {
        cardDialog: {
            open: boolean;
            data: import("../main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
        };
    };
}>;
export declare const rootReducer: import("@reduxjs/toolkit").CombinedSliceReducer<{
    [x: string]: any;
    apiService: import("@reduxjs/toolkit/query").CombinedState<{}, never, "apiService">;
}, {
    [x: string]: any;
    apiService: import("@reduxjs/toolkit/query").CombinedState<{}, never, "apiService">;
    fuseDialog?: {
        open: boolean;
        children: string | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    };
    contactsApp?: {
        searchText: string;
    };
    calendarApp?: {
        selectedLabels: string[];
        eventDialog: import("../main/apps/calendar/calendarAppSlice").EventDialogType;
    };
    fileManagerApp?: {
        selectedItemId: string;
    };
    mailboxApp?: {
        selectedMailIds: string[];
        searchText: string;
    };
    scrumboardApp?: {
        cardDialog: {
            open: boolean;
            data: import("../main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
        };
    };
}>;
