import { View, ActivityIndicator } from "react-native";
import { Redirect } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";

function RedirectComponent() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#ee6b2f" />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  // Redirect to the tabs navigation
  return <Redirect href="/(tabs)" />;
}

export default function IndexScreen() {
  return (
    <View style={{ flex: 1 }}>
      <RedirectComponent />
    </View>
  );
}
