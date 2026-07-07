import { Prisma } from '@prisma/client';

export const tenantScopeExtension = (organizationId: string) => {
  return Prisma.defineExtension({
    name: 'tenant-scope',
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }: any) {
          // Check if the model has an organizationId fieldcls
          const modelFields = (Prisma.dmmf.datamodel.models as any[]).find(
            (m: any) => m.name === model
          )?.fields;

          const hasOrganizationId = modelFields?.some(
            (f: any) => f.name === 'organizationId'
          );

          if (hasOrganizationId) {
            // Automatically inject organizationId into WHERE clauses for read/update/delete
            if (['findUnique', 'findFirst', 'findMany', 'update', 'updateMany', 'delete', 'deleteMany', 'count'].includes(operation)) {
              args.where = { ...args.where, organizationId };
            }
            
            // Automatically inject organizationId into data for create
            if (['create', 'createMany'].includes(operation)) {
              if (Array.isArray((args as any).data)) {
                (args as any).data = (args as any).data.map((d: any) => ({ ...d, organizationId }));
              } else {
                (args as any).data = { ...(args as any).data, organizationId };
              }
            }
          }

          return query(args);
        },
      },
    },
  });
};
