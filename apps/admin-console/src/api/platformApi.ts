import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// For now, since the backend isn't ready, we will just use dummy data, 
// but we set up the slice exactly as it would be for the real API.
export const platformApi = createApi({
  reducerPath: 'platformApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: '/api/v1/platform',
    prepareHeaders: (headers) => {
      // In a real app, we would attach the platform_access_token here.
      const token = localStorage.getItem('platform_token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getOrganizations: builder.query<any[], void>({
      query: () => '/orgs',
    }),
    provisionOrganization: builder.mutation<any, Partial<any>>({
      query: (body) => ({
        url: '/orgs',
        method: 'POST',
        body,
      }),
    }),
    getSubscriptions: builder.query<any[], void>({
      query: () => '/subscriptions',
    }),
    impersonateTenant: builder.mutation<any, { orgId: string, reason: string }>({
      query: (body) => ({
        url: `/orgs/${body.orgId}/impersonate`,
        method: 'POST',
        body: { reason: body.reason },
      }),
    }),
  }),
});

export const {
  useGetOrganizationsQuery,
  useProvisionOrganizationMutation,
  useGetSubscriptionsQuery,
  useImpersonateTenantMutation
} = platformApi;
