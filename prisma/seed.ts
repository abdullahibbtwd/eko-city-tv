import "dotenv/config";

import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../src/generated/prisma/client";
import {
  BUILT_IN_ROLES,
  PERMISSION_KEYS,
} from "../src/server/auth/permissions";

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

const DEFAULT_THEME = {
  primary: "#000000",
  secondary: "#ffffff",
  fontFamily: "system-ui",
};

async function upsertBrands() {
  const brands = [
    { slug: "eko", name: "EKO TV" },
    { slug: "city", name: "The City TV" },
  ] as const;

  for (const brand of brands) {
    await prisma.brand.upsert({
      where: { slug: brand.slug },
      update: { name: brand.name },
      create: {
        slug: brand.slug,
        name: brand.name,
        themeConfig: DEFAULT_THEME,
        status: "ACTIVE",
      },
    });
  }
}

async function upsertPermissions() {
  for (const key of PERMISSION_KEYS) {
    await prisma.permission.upsert({
      where: { key },
      update: {},
      create: { key },
    });
  }
}

async function syncBuiltInRoles() {
  const permissions = await prisma.permission.findMany();
  const permissionByKey = new Map(permissions.map((p) => [p.key, p.id]));

  for (const roleDef of BUILT_IN_ROLES) {
    const role = await prisma.role.upsert({
      where: { key: roleDef.key },
      update: {
        name: roleDef.name,
        description: roleDef.description,
        system: true,
      },
      create: {
        key: roleDef.key,
        name: roleDef.name,
        description: roleDef.description,
        system: true,
      },
    });

    const desiredIds = roleDef.permissions
      .map((key) => permissionByKey.get(key))
      .filter((id): id is string => Boolean(id));

    await prisma.rolePermission.deleteMany({
      where: {
        roleId: role.id,
        permissionId: { notIn: desiredIds },
      },
    });

    for (const permissionId of desiredIds) {
      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: { roleId: role.id, permissionId },
        },
        update: {},
        create: { roleId: role.id, permissionId },
      });
    }
  }
}

async function grantSuperAdminIfReady() {
  const email = process.env.SEED_SUPER_ADMIN_EMAIL?.trim();
  if (!email) {
    console.log("SEED_SUPER_ADMIN_EMAIL not set — skipping super_admin grant.");
    return;
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    console.log(
      `No user found for ${email}. Sign up and verify the email first, then re-run the seed.`,
    );
    return;
  }

  const role = await prisma.role.findUnique({ where: { key: "super_admin" } });
  if (!role) {
    throw new Error("super_admin role missing after sync");
  }

  const existing = await prisma.userRole.findFirst({
    where: {
      userId: user.id,
      roleId: role.id,
      brandId: null,
    },
  });

  if (existing) {
    console.log(`User ${email} already has global super_admin.`);
    return;
  }

  await prisma.userRole.create({
    data: {
      userId: user.id,
      roleId: role.id,
      brandId: null,
    },
  });

  console.log(`Granted global super_admin to ${email}.`);
}

async function main() {
  await upsertBrands();
  await upsertPermissions();
  await syncBuiltInRoles();
  await grantSuperAdminIfReady();
  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
