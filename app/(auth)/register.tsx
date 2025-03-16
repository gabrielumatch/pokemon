import { View, Text, TextInput, Button } from "react-native";
import { Link } from "expo-router";

export default function Register() {
  return (
    <View>
      <Text>Register</Text>
      <TextInput placeholder="Email" />
      <TextInput placeholder="Password" />
      <Button title="Register" />
      <Link href="/login">Already have an account? Login</Link>
    </View>
  );
}
