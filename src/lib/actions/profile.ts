"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { MongoClient } from "mongodb";
import { auth } from "@/lib/auth";
import { apiFetch } from "./api";

export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  image: string;
  mobile: string;
  role: string;
}

const globalForMongo = globalThis as unknown as {
  profileMongoClient?: MongoClient;
};

async function getProfileDb() {
  const client =
    globalForMongo.profileMongoClient ??
    new MongoClient(process.env.MONGODB_URL as string);
  if (process.env.NODE_ENV !== "production") {
    globalForMongo.profileMongoClient = client;
  }
  await client.connect();
  return client.db(process.env.MONGODB_DB_NAME || "ashor");
}

export async function getProfileAction(): Promise<UserProfile | null> {
  try {
    return await apiFetch<UserProfile>("/profile");
  } catch {
    try {
      const session = await auth.api.getSession({ headers: await headers() });
      if (!session?.user?.email) return null;
      const db = await getProfileDb();
      const doc = await db
        .collection("user")
        .findOne({ email: session.user.email });
      if (!doc) return null;
      return {
        _id: doc._id.toString(),
        name: String(doc.name || ""),
        email: String(doc.email || ""),
        image: String(doc.image || ""),
        mobile: String(doc.mobile || ""),
        role: String(doc.role || "attendee").toLowerCase(),
      };
    } catch {
      return null;
    }
  }
}

export async function updateProfileAction(payload: {
  name: string;
  image?: string;
  mobile?: string;
}): Promise<{ data?: UserProfile; error?: string }> {
  try {
    const data = await apiFetch<UserProfile>("/profile", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    revalidatePath("/profile");
    revalidatePath("/admin/users");
    revalidatePath("/admin/overview");
    return { data };
  } catch {
    try {
      const session = await auth.api.getSession({ headers: await headers() });
      if (!session?.user?.email) {
        return { error: "Unauthorized" };
      }

      const db = await getProfileDb();
      const updates: Record<string, unknown> = { updatedAt: new Date() };
      if (payload.name !== undefined) updates.name = payload.name.trim();
      if (payload.image !== undefined) updates.image = payload.image.trim();
      if (payload.mobile !== undefined) updates.mobile = payload.mobile.trim();

      const updated = await db
        .collection("user")
        .findOneAndUpdate(
          { email: session.user.email },
          { $set: updates },
          { returnDocument: "after" }
        );

      if (!updated) {
        return { error: "User not found" };
      }

      revalidatePath("/profile");
      revalidatePath("/admin/users");
      revalidatePath("/admin/overview");
      return {
        data: {
          _id: updated._id.toString(),
          name: String(updated.name || ""),
          email: String(updated.email || ""),
          image: String(updated.image || ""),
          mobile: String(updated.mobile || ""),
          role: String(updated.role || "attendee").toLowerCase(),
        },
      };
    } catch (err) {
      return {
        error:
          err instanceof Error ? err.message : "Failed to update profile",
      };
    }
  }
}
