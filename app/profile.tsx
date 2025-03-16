import Profile from "@/screens/profile/profile";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { View, ActivityIndicator } from "react-native";

export default function ProfileScreen() {
  const { isAuthenticated, isLoading } = useProtectedRoute();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return null; // useProtectedRoute will handle redirection
  }

  return <Profile />;
}
