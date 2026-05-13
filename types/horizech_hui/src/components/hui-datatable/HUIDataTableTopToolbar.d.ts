import { DropdownOption, MRT_RowData, MRT_TableInstance } from "material-react-table";
export interface MrtTopToolbarProps<TData extends MRT_RowData> {
    table: MRT_TableInstance<TData>;
}
declare function HUIDataTableTopToolbar<TData extends MRT_RowData>({ table, }: MrtTopToolbarProps<TData>): import("react/jsx-runtime").JSX.Element;
export declare const parseFromValuesOrFunc: <T, U>(fn: T | ((arg: U) => T), arg: U) => T;
export declare const getValueAndLabel: (option?: DropdownOption) => {
    label: string;
    value: string;
};
export default HUIDataTableTopToolbar;
