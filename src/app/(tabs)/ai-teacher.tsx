import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/theme/colors";

export default function AITeacherScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="font-poppins-bold text-2xl text-text-primary">
          AI Teacher
        </Text>
        <Text className="font-poppins-regular text-sm text-text-secondary mt-2 text-center">
          AI Teacher screen placeholder
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
});
