/// <reference types="react" />
import { MaterialReactTableProps } from "material-react-table";
import { Control, FieldErrors, UseFormGetValues, UseControllerProps } from "react-hook-form";
export type HUIParametersProps = UseControllerProps<any> & Partial<MaterialReactTableProps<any>> & {
    control?: Control<any>;
    isDependencyRequired?: boolean | null;
    column?: any;
    getValues?: UseFormGetValues<any>;
    paramsData?: any;
    disabled?: boolean;
    selectOptions?: any;
    onChange?: (value: any) => any;
    onFocus?: (event: React.FocusEvent<any>) => void;
    onBlur?: (event: React.FocusEvent<any>) => void;
    label?: string;
    table?: any;
    errors?: FieldErrors<any>;
    mediaTypes?: string[];
    fallBackI18n?: any;
};
