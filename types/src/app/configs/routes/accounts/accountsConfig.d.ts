declare const AccountsConfig: {
    settings: {
        layout: {
            config: {
                footer: {
                    display: boolean;
                };
                toolbar: {
                    display: boolean;
                };
                navbar: {
                    display: boolean;
                };
            };
        };
    };
    routes: {
        path: string;
        element: import("react/jsx-runtime").JSX.Element;
    }[];
};
export default AccountsConfig;
