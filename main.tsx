import P0 from "@/app/(auth)/forgot-password/page";
import P1 from "@/app/(auth)/login/page";
import P2 from "@/app/(auth)/reset-password/page";
import P3 from "@/app/(auth)/signup/page";
import P4 from "@/app/(auth)/verify-email/page";
import P5 from "@/app/(marketing)/page";
import P6 from "@/app/admin/customers/page";
import P7 from "@/app/admin/login/page";
import P8 from "@/app/admin/page";
import P9 from "@/app/admin/platform/page";
import P10 from "@/app/admin/subscriptions/page";
import P11 from "@/app/dashboard/analytics/page";
import P12 from "@/app/dashboard/billing/checkout/page";
import P13 from "@/app/dashboard/billing/page";
import P14 from "@/app/dashboard/customers/[id]/page";
import P15 from "@/app/dashboard/customers/page";
import P16 from "@/app/dashboard/graphics/editor/page";
import P17 from "@/app/dashboard/graphics/page";
import P18 from "@/app/dashboard/inbox/page";
import P19 from "@/app/dashboard/marketing/page";
import P20 from "@/app/dashboard/page";
import P21 from "@/app/dashboard/products/page";
import P22 from "@/app/dashboard/settings/page";
import P23 from "@/app/dashboard/website/editor/page";
import P24 from "@/app/dashboard/website/page";
import P25 from "@/app/dashboard/website/templates/page";
import P26 from "@/app/onboarding/page";
import { createRoot } from "react-dom/client";
import { StoreProvider } from "@/lib/store";
import { AppShell } from "@/components/layout/AppShell";
import { AdminShell } from "@/components/layout/AdminShell";
import { usePathname } from "./router";
const routes: Record<string, () => React.ReactNode> = {
  "/forgot-password": P0,
  "/login": P1,
  "/reset-password": P2,
  "/signup": P3,
  "/verify-email": P4,
  "/": P5,
  "/admin/customers": P6,
  "/admin/login": P7,
  "/admin": P8,
  "/admin/platform": P9,
  "/admin/subscriptions": P10,
  "/dashboard/analytics": P11,
  "/dashboard/billing/checkout": P12,
  "/dashboard/billing": P13,
  "/dashboard/customers/[id]": P14,
  "/dashboard/customers": P15,
  "/dashboard/graphics/editor": P16,
  "/dashboard/graphics": P17,
  "/dashboard/inbox": P18,
  "/dashboard/marketing": P19,
  "/dashboard": P20,
  "/dashboard/products": P21,
  "/dashboard/settings": P22,
  "/dashboard/website/editor": P23,
  "/dashboard/website": P24,
  "/dashboard/website/templates": P25,
  "/onboarding": P26,
};
function App() {
  const path = usePathname();
  const Page = routes[path] ?? (path.startsWith("/dashboard/customers/") ? routes["/dashboard/customers/[id]"] : routes["/"]);
  const page = <Page key={path} />;
  return path.startsWith("/dashboard") ? <AppShell>{page}</AppShell> : path.startsWith("/admin") ? <AdminShell>{page}</AdminShell> : page;
}
createRoot(document.getElementById("root")!).render(<StoreProvider><App /></StoreProvider>);
