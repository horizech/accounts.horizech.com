/**
 * The type definition for a user object.
 */
export type User = {
    uid: string;
    role: string[] | string | null;
    roleIds: string[] | null;
    isRoot: boolean;
    data: {
        displayName?: string;
        photo?: any;
        userName?: string;
        email?: string;
        shortcuts?: string[];
        settings?: Partial<any>;
        loginRedirectUrl?: string;
    };
};
