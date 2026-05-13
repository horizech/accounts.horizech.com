/// <reference types="react" />
import { useAppDispatch, useAppSelector, useAppStore } from "app/store/hooks";
export interface HWSStoreHooksInterface {
    useAppDispatch: typeof useAppDispatch;
    useAppSelector: typeof useAppSelector;
    useAppStore: typeof useAppStore;
}
declare class HWSStoreHooks implements HWSStoreHooksInterface {
    private static instance;
    useAppDispatch: import("react-redux").UseDispatch<import("redux-thunk").ThunkDispatch<{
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
            eventDialog: import("../../../app/main/apps/calendar/calendarAppSlice").EventDialogType;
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
                data: import("../../../app/main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
            };
        };
    }, undefined, import("redux").UnknownAction> & import("redux").Dispatch<import("redux").UnknownAction>>;
    useAppSelector: import("react-redux").UseSelector<{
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
            eventDialog: import("../../../app/main/apps/calendar/calendarAppSlice").EventDialogType;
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
                data: import("../../../app/main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
            };
        };
    }>;
    useAppStore: import("react-redux").UseStore<import("@reduxjs/toolkit").EnhancedStore<{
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
            eventDialog: import("../../../app/main/apps/calendar/calendarAppSlice").EventDialogType;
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
                data: import("../../../app/main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
            };
        };
    }, import("redux").UnknownAction, import("@reduxjs/toolkit").Tuple<[import("redux").StoreEnhancer<{
        dispatch: import("redux-thunk").ThunkDispatch<{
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
                eventDialog: import("../../../app/main/apps/calendar/calendarAppSlice").EventDialogType;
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
                    data: import("../../../app/main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
                };
            };
        }, undefined, import("redux").UnknownAction>;
    }, {}>, import("redux").StoreEnhancer<{}, {}>]>>>;
    private constructor();
    static getInstance(): HWSStoreHooks;
}
export default HWSStoreHooks;
