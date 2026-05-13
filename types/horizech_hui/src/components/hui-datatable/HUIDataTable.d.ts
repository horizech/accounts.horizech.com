import { MaterialReactTableProps } from 'material-react-table';
import { HUIParametersProps } from '../HUIParameters';
type HUIDataTableProps<TData extends object> = MaterialReactTableProps<TData> & {
    muiProps?: Partial<HUIParametersProps>;
    fallBackI18n?: {
        [locale: string]: {
            [key: string]: string;
        };
    };
};
declare function MUIDataTable<TData extends object>({ columns, data, muiProps, fallBackI18n, ...rest }: HUIDataTableProps<TData>): import("react/jsx-runtime").JSX.Element;
export default MUIDataTable;
