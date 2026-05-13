import React from "react";
import { User } from "./user/index";
export type SignInPayload = {
    email: string;
    password: string;
    redirectUrl?: string;
};
export type AccountsContextType = {
    user?: User | null;
    signIn?: (credentials: SignInPayload) => Promise<any>;
};
export declare const AccountsContext: React.Context<AccountsContextType>;
export type AccountsProviderProps = {
    children: React.ReactNode;
};
declare function AccountsProvider({ children }: AccountsProviderProps): import("react/jsx-runtime").JSX.Element;
export default AccountsProvider;
