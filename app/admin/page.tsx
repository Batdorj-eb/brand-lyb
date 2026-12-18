import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/admin-app";
import { text } from "@/lib/text";

export const metadata: Metadata = {
  title: text.meta.admin,
};

export default function AdminPage() {
  return <AdminApp />;
}
