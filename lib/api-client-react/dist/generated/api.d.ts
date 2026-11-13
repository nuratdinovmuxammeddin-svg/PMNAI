import type { DataTag, DefinedInitialDataOptions, DefinedUseQueryResult, QueryClient, QueryKey, UndefinedInitialDataOptions, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { ApiError, AuthUserEnvelope, BeginBrowserLoginParams, HealthStatus, LogoutBrowserSessionParams, MemoryFact, MemoryFactInput, MemoryFactUpdate, VoiceReplyInput } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * Returns server health status
 * @summary Health check
 */
export declare const healthCheck: (options?: Parameters<typeof customFetch>[1]) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof healthCheck>>, TError, Awaited<ReturnType<typeof healthCheck>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof healthCheck>>, TError, Awaited<ReturnType<typeof healthCheck>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getGetCurrentAuthUserUrl: () => string;
/**
 * @summary Get the current authenticated user
 */
export declare const getCurrentAuthUser: (options?: Parameters<typeof customFetch>[1]) => Promise<AuthUserEnvelope>;
export declare const getGetCurrentAuthUserQueryKey: () => readonly ["/api/auth/user"];
export declare const getGetCurrentAuthUserQueryOptions: <TData = Awaited<ReturnType<typeof getCurrentAuthUser>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCurrentAuthUser>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCurrentAuthUser>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type GetCurrentAuthUserQueryResult = NonNullable<Awaited<ReturnType<typeof getCurrentAuthUser>>>;
export type GetCurrentAuthUserQueryError = ErrorType<unknown>;
export declare function useGetCurrentAuthUser<TData = Awaited<ReturnType<typeof getCurrentAuthUser>>, TError = ErrorType<unknown>>(options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCurrentAuthUser>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof getCurrentAuthUser>>, TError, Awaited<ReturnType<typeof getCurrentAuthUser>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useGetCurrentAuthUser<TData = Awaited<ReturnType<typeof getCurrentAuthUser>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCurrentAuthUser>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof getCurrentAuthUser>>, TError, Awaited<ReturnType<typeof getCurrentAuthUser>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useGetCurrentAuthUser<TData = Awaited<ReturnType<typeof getCurrentAuthUser>>, TError = ErrorType<unknown>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getCurrentAuthUser>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getBeginBrowserLoginUrl: (params?: BeginBrowserLoginParams) => string;
/**
 * @summary Start browser sign-in
 */
export declare const beginBrowserLogin: (params?: BeginBrowserLoginParams, options?: Parameters<typeof customFetch>[1]) => Promise<unknown>;
export declare const getBeginBrowserLoginQueryKey: (params?: BeginBrowserLoginParams) => readonly ["/api/login", ...BeginBrowserLoginParams[]];
export declare const getBeginBrowserLoginQueryOptions: <TData = Awaited<ReturnType<typeof beginBrowserLogin>>, TError = ErrorType<void>>(params?: BeginBrowserLoginParams, options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof beginBrowserLogin>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof beginBrowserLogin>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type BeginBrowserLoginQueryResult = NonNullable<Awaited<ReturnType<typeof beginBrowserLogin>>>;
export type BeginBrowserLoginQueryError = ErrorType<void>;
export declare function useBeginBrowserLogin<TData = Awaited<ReturnType<typeof beginBrowserLogin>>, TError = ErrorType<void>>(params: undefined | BeginBrowserLoginParams, options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof beginBrowserLogin>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof beginBrowserLogin>>, TError, Awaited<ReturnType<typeof beginBrowserLogin>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useBeginBrowserLogin<TData = Awaited<ReturnType<typeof beginBrowserLogin>>, TError = ErrorType<void>>(params?: BeginBrowserLoginParams, options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof beginBrowserLogin>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof beginBrowserLogin>>, TError, Awaited<ReturnType<typeof beginBrowserLogin>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useBeginBrowserLogin<TData = Awaited<ReturnType<typeof beginBrowserLogin>>, TError = ErrorType<void>>(params?: BeginBrowserLoginParams, options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof beginBrowserLogin>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getHandleBrowserLoginCallbackUrl: () => string;
/**
 * @summary Complete browser sign-in
 */
export declare const handleBrowserLoginCallback: (options?: Parameters<typeof customFetch>[1]) => Promise<unknown>;
export declare const getHandleBrowserLoginCallbackQueryKey: () => readonly ["/api/callback"];
export declare const getHandleBrowserLoginCallbackQueryOptions: <TData = Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError = ErrorType<void>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type HandleBrowserLoginCallbackQueryResult = NonNullable<Awaited<ReturnType<typeof handleBrowserLoginCallback>>>;
export type HandleBrowserLoginCallbackQueryError = ErrorType<void>;
export declare function useHandleBrowserLoginCallback<TData = Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError = ErrorType<void>>(options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError, Awaited<ReturnType<typeof handleBrowserLoginCallback>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useHandleBrowserLoginCallback<TData = Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError = ErrorType<void>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError, Awaited<ReturnType<typeof handleBrowserLoginCallback>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useHandleBrowserLoginCallback<TData = Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError = ErrorType<void>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof handleBrowserLoginCallback>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getLogoutBrowserSessionUrl: (params?: LogoutBrowserSessionParams) => string;
/**
 * @summary Sign out of the current session
 */
export declare const logoutBrowserSession: (params?: LogoutBrowserSessionParams, options?: Parameters<typeof customFetch>[1]) => Promise<unknown>;
export declare const getLogoutBrowserSessionQueryKey: (params?: LogoutBrowserSessionParams) => readonly ["/api/logout", ...LogoutBrowserSessionParams[]];
export declare const getLogoutBrowserSessionQueryOptions: <TData = Awaited<ReturnType<typeof logoutBrowserSession>>, TError = ErrorType<void>>(params?: LogoutBrowserSessionParams, options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof logoutBrowserSession>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof logoutBrowserSession>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type LogoutBrowserSessionQueryResult = NonNullable<Awaited<ReturnType<typeof logoutBrowserSession>>>;
export type LogoutBrowserSessionQueryError = ErrorType<void>;
export declare function useLogoutBrowserSession<TData = Awaited<ReturnType<typeof logoutBrowserSession>>, TError = ErrorType<void>>(params: undefined | LogoutBrowserSessionParams, options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof logoutBrowserSession>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof logoutBrowserSession>>, TError, Awaited<ReturnType<typeof logoutBrowserSession>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useLogoutBrowserSession<TData = Awaited<ReturnType<typeof logoutBrowserSession>>, TError = ErrorType<void>>(params?: LogoutBrowserSessionParams, options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof logoutBrowserSession>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof logoutBrowserSession>>, TError, Awaited<ReturnType<typeof logoutBrowserSession>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useLogoutBrowserSession<TData = Awaited<ReturnType<typeof logoutBrowserSession>>, TError = ErrorType<void>>(params?: LogoutBrowserSessionParams, options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof logoutBrowserSession>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getListMemoryFactsUrl: () => string;
/**
 * @summary List the current user's memory facts
 */
export declare const listMemoryFacts: (options?: Parameters<typeof customFetch>[1]) => Promise<MemoryFact[]>;
export declare const getListMemoryFactsQueryKey: () => readonly ["/api/memory"];
export declare const getListMemoryFactsQueryOptions: <TData = Awaited<ReturnType<typeof listMemoryFacts>>, TError = ErrorType<ApiError>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMemoryFacts>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listMemoryFacts>>, TError, TData> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export type ListMemoryFactsQueryResult = NonNullable<Awaited<ReturnType<typeof listMemoryFacts>>>;
export type ListMemoryFactsQueryError = ErrorType<ApiError>;
export declare function useListMemoryFacts<TData = Awaited<ReturnType<typeof listMemoryFacts>>, TError = ErrorType<ApiError>>(options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMemoryFacts>>, TError, TData>> & Pick<DefinedInitialDataOptions<Awaited<ReturnType<typeof listMemoryFacts>>, TError, Awaited<ReturnType<typeof listMemoryFacts>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): DefinedUseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useListMemoryFacts<TData = Awaited<ReturnType<typeof listMemoryFacts>>, TError = ErrorType<ApiError>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMemoryFacts>>, TError, TData>> & Pick<UndefinedInitialDataOptions<Awaited<ReturnType<typeof listMemoryFacts>>, TError, Awaited<ReturnType<typeof listMemoryFacts>>>, 'initialData'>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare function useListMemoryFacts<TData = Awaited<ReturnType<typeof listMemoryFacts>>, TError = ErrorType<ApiError>>(options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof listMemoryFacts>>, TError, TData>>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient): UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, TData, TError>;
};
export declare const getCreateMemoryFactUrl: () => string;
/**
 * @summary Add a memory fact
 */
export declare const createMemoryFact: (memoryFactInput: MemoryFactInput, options?: Parameters<typeof customFetch>[1]) => Promise<MemoryFact>;
export declare const getCreateMemoryFactMutationKey: () => readonly ["createMemoryFact"];
export declare const getCreateMemoryFactMutationOptions: <TError = ErrorType<ApiError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createMemoryFact>>, TError, CreateMemoryFactMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createMemoryFact>>, TError, CreateMemoryFactMutationVariables, TContext>;
export type CreateMemoryFactMutationResult = NonNullable<Awaited<ReturnType<typeof createMemoryFact>>>;
export type CreateMemoryFactMutationBody = BodyType<MemoryFactInput>;
export type CreateMemoryFactMutationError = ErrorType<ApiError>;
export type CreateMemoryFactMutationVariables = {
    data: BodyType<MemoryFactInput>;
};
/**
* @summary Add a memory fact
*/
export declare const useCreateMemoryFact: <TError = ErrorType<ApiError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createMemoryFact>>, TError, CreateMemoryFactMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof createMemoryFact>>, TError, CreateMemoryFactMutationVariables, TContext>;
export declare const getClearMemoryUrl: () => string;
/**
 * @summary Delete all memory facts for the current user
 */
export declare const clearMemory: (options?: Parameters<typeof customFetch>[1]) => Promise<void>;
export declare const getClearMemoryMutationKey: () => readonly ["clearMemory"];
export declare const getClearMemoryMutationOptions: <TError = ErrorType<ApiError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof clearMemory>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof clearMemory>>, TError, void, TContext>;
export type ClearMemoryMutationResult = NonNullable<Awaited<ReturnType<typeof clearMemory>>>;
export type ClearMemoryMutationError = ErrorType<ApiError>;
/**
* @summary Delete all memory facts for the current user
*/
export declare const useClearMemory: <TError = ErrorType<ApiError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof clearMemory>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof clearMemory>>, TError, void, TContext>;
export declare const getUpdateMemoryFactUrl: (id: string) => string;
/**
 * @summary Update one memory fact
 */
export declare const updateMemoryFact: (id: string, memoryFactUpdate: MemoryFactUpdate, options?: Parameters<typeof customFetch>[1]) => Promise<MemoryFact>;
export declare const getUpdateMemoryFactMutationKey: () => readonly ["updateMemoryFact"];
export declare const getUpdateMemoryFactMutationOptions: <TError = ErrorType<ApiError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateMemoryFact>>, TError, UpdateMemoryFactMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateMemoryFact>>, TError, UpdateMemoryFactMutationVariables, TContext>;
export type UpdateMemoryFactMutationResult = NonNullable<Awaited<ReturnType<typeof updateMemoryFact>>>;
export type UpdateMemoryFactMutationBody = BodyType<MemoryFactUpdate>;
export type UpdateMemoryFactMutationError = ErrorType<ApiError>;
export type UpdateMemoryFactMutationVariables = {
    id: string;
    data: BodyType<MemoryFactUpdate>;
};
/**
* @summary Update one memory fact
*/
export declare const useUpdateMemoryFact: <TError = ErrorType<ApiError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateMemoryFact>>, TError, UpdateMemoryFactMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof updateMemoryFact>>, TError, UpdateMemoryFactMutationVariables, TContext>;
export declare const getDeleteMemoryFactUrl: (id: string) => string;
/**
 * @summary Delete one memory fact
 */
export declare const deleteMemoryFact: (id: string, options?: Parameters<typeof customFetch>[1]) => Promise<void>;
export declare const getDeleteMemoryFactMutationKey: () => readonly ["deleteMemoryFact"];
export declare const getDeleteMemoryFactMutationOptions: <TError = ErrorType<ApiError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteMemoryFact>>, TError, DeleteMemoryFactMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteMemoryFact>>, TError, DeleteMemoryFactMutationVariables, TContext>;
export type DeleteMemoryFactMutationResult = NonNullable<Awaited<ReturnType<typeof deleteMemoryFact>>>;
export type DeleteMemoryFactMutationError = ErrorType<ApiError>;
export type DeleteMemoryFactMutationVariables = {
    id: string;
};
/**
* @summary Delete one memory fact
*/
export declare const useDeleteMemoryFact: <TError = ErrorType<ApiError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteMemoryFact>>, TError, DeleteMemoryFactMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof deleteMemoryFact>>, TError, DeleteMemoryFactMutationVariables, TContext>;
export declare const getSendVoiceReplyUrl: () => string;
/**
 * @summary Disabled legacy paid voice endpoint
 */
export declare const sendVoiceReply: (voiceReplyInput: VoiceReplyInput, options?: Parameters<typeof customFetch>[1]) => Promise<unknown>;
export declare const getSendVoiceReplyMutationKey: () => readonly ["sendVoiceReply"];
export declare const getSendVoiceReplyMutationOptions: <TError = ErrorType<ApiError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendVoiceReply>>, TError, SendVoiceReplyMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof sendVoiceReply>>, TError, SendVoiceReplyMutationVariables, TContext>;
export type SendVoiceReplyMutationResult = NonNullable<Awaited<ReturnType<typeof sendVoiceReply>>>;
export type SendVoiceReplyMutationBody = BodyType<VoiceReplyInput>;
export type SendVoiceReplyMutationError = ErrorType<ApiError>;
export type SendVoiceReplyMutationVariables = {
    data: BodyType<VoiceReplyInput>;
};
/**
* @summary Disabled legacy paid voice endpoint
*/
export declare const useSendVoiceReply: <TError = ErrorType<ApiError>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendVoiceReply>>, TError, SendVoiceReplyMutationVariables, TContext>;
    request?: SecondParameter<typeof customFetch>;
}, queryClient?: QueryClient) => UseMutationResult<Awaited<ReturnType<typeof sendVoiceReply>>, TError, SendVoiceReplyMutationVariables, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map