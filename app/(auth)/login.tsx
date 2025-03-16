import { View, Text, TextInput, Button } from "react-native";
import { Link } from "expo-router";

export default function Login() {
  return (
    <View>
      <Text>Login</Text>
      <TextInput placeholder="Email" />
      <TextInput placeholder="Password" />
      <Button title="Login" />
      <Link href="/register">Don't have an account? Register</Link>
    </View>
  );
}
