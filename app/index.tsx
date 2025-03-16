import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { View, ActivityIndicator } from "react-native";
import { Redirect } from "expo-router";

export default function IndexScreen() {
  const { isAuthenticated, isLoading } = useProtectedRoute();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#ee6b2f" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return null; // useProtectedRoute will handle redirection
  }

  // Redirect to the tabs navigation instead of rendering the basic Index component
  return <Redirect href="/(tabs)/index" />;
}
