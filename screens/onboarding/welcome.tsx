import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Welcome() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>Pokémon Care</Text>
        </View>

        <View style={styles.welcomeSection}>
          <Text style={styles.title}>Welcome to Pokémon Care!</Text>
          <Text style={styles.subtitle}>
            Your journey to becoming a Pokémon trainer begins here
          </Text>

          <View style={styles.professorPlaceholder}>
            <Text style={styles.professorText}>Professor Oak</Text>
          </View>

          <Text style={styles.description}>
            I'm Professor Oak! I'll help you get started on your adventure.
            First, let's learn a bit about you.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/onboarding/name")}
        >
          <Text style={styles.buttonText}>Let's Get Started</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "space-between",
  },
  logoPlaceholder: {
    width: 200,
    height: 80,
    marginTop: 20,
    backgroundColor: "#ee6b2f",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  logoText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  welcomeSection: {
    alignItems: "center",
    width: "100%",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ee6b2f",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: "#3a5da8",
    textAlign: "center",
    marginBottom: 30,
  },
  professorPlaceholder: {
    width: 250,
    height: 250,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 125,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: "#3a5da8",
  },
  professorText: {
    fontSize: 24,
    color: "#3a5da8",
  },
  description: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#ee6b2f",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginBottom: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
