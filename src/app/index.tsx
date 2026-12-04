import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { Href, Redirect } from "expo-router";
import { useAuth } from "@clerk/expo";
import { useLanguageStore } from "@/store/useLanguageStore";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();
  const { selectedLanguage, hasHydrated } = useLanguageStore();

  if (!isLoaded || !hasHydrated) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6C4EF5" />
      </View>
    );
  }

  if (!isSignedIn) {
    return <Redirect href="/onboarding" />;
  }

  if (!selectedLanguage) {
    return <Redirect href="/language-selection" />;
  }

  return <Redirect href={"/(tabs)" as Href} />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
});
