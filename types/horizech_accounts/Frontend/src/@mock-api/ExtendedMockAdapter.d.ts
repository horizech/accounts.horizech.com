import MockAdapter from 'axios-mock-adapter';
import { AxiosRequestConfig } from 'axios';
export type ExtConfig = AxiosRequestConfig & {
    params: Record<string, string>;
};
export type Params = Record<string, string>;
type matcherType = string | RegExp | undefined;
type RequestMatcherFunc = (matcher?: matcherType) => MockAdapter.RequestHandler;
declare class ExtendedMockAdapter extends MockAdapter {
    private baseUrl;
    constructor(axiosInstance: any, mockAdapterOptions: any, baseUrl?: string);
    private RequestMatcherFunc;
    onGet: RequestMatcherFunc;
    onPost: RequestMatcherFunc;
    onPut: RequestMatcherFunc;
    onDelete: RequestMatcherFunc;
    onPatch: RequestMatcherFunc;
}
export default ExtendedMockAdapter;
