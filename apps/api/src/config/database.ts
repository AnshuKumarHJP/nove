import { PrismaClient } from '@prisma/client';
import { tenantScopeExtension } from '../core/prisma-extensions/tenant-scope.extension';

// Base Prisma Client
const basePrisma = new PrismaClient();

// The default export should be the extended prisma client if possible, 
// but since tenant scoping requires the request context (organizationId),
// we will export the base client and a function to get the extended client.
export const prisma = basePrisma;

export function getTenantPrisma(organizationId: string) {
  return basePrisma.$extends(tenantScopeExtension(organizationId));
}
