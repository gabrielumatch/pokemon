import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Name() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleContinue = async () => {
    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    try {
      // Save the trainer name
      await AsyncStorage.setItem("@pokemon_trainer_name", name.trim());

      // Navigate to next screen
      router.push("/onboarding/gender");
    } catch (error) {
      console.error("Error saving trainer name:", error);
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoid}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.professorPlaceholder}>
              <Text style={styles.professorText}>Professor Oak</Text>
            </View>
            <Text style={styles.title}>What's your name?</Text>
          </View>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Trainer Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={(text) => {
                setName(text);
                setError("");
              }}
              placeholder="Enter your name"
              maxLength={12}
              autoFocus
            />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </View>

          <TouchableOpacity
            style={[styles.button, !name.trim() && styles.buttonDisabled]}
            onPress={handleContinue}
            disabled={!name.trim()}
          >
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  keyboardAvoid: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "space-between",
  },
  header: {
    alignItems: "center",
    width: "100%",
    marginTop: 20,
  },
  professorPlaceholder: {
    width: 150,
    height: 150,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#3a5da8",
  },
  professorText: {
    fontSize: 20,
    color: "#3a5da8",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ee6b2f",
    textAlign: "center",
    marginBottom: 20,
  },
  inputSection: {
    width: "100%",
    alignItems: "center",
  },
  inputLabel: {
    fontSize: 16,
    color: "#333",
    alignSelf: "flex-start",
    marginBottom: 8,
    marginLeft: 5,
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  errorText: {
    color: "red",
    marginTop: 5,
    fontSize: 14,
  },
  button: {
    backgroundColor: "#ee6b2f",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: "80%",
    alignItems: "center",
    marginBottom: 30,
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
