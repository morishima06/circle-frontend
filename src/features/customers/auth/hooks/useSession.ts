import { useRouter } from "next/router";
import useSWR from "swr";

import { getCurrentCustomer } from "@/api/customers/auth/sessions";

export const useSession = () => {
  const router = useRouter();

  const isAdmin = router.pathname.startsWith("/admin");

  console.log("pathname:", router.pathname);
  console.log("isAdmin:", isAdmin);

  const {
    data: currentCustomer,
    error,
    isLoading,
    mutate,
  } = useSWR(isAdmin ? null : "/current_customer", () => getCurrentCustomer());

  console.log("currentCustomer:", currentCustomer);
  console.log("error:", error);

  const isSignedIn = !!currentCustomer?.customer;
  return {
    currentCustomer,
    isSignedIn,
    isLoading,
    error,
    mutate,
  };
};
