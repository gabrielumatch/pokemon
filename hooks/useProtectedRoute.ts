import { useEffect } from "react";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";

export function useProtectedRoute() {
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) {
      // If not loading and there's no user, redirect to login
      router.replace("/login");
    }
  }, [user, isLoading]);

  return { isAuthenticated: !!user, isLoading };
}
