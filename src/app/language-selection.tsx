import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { LANGUAGES } from "@/data/languages";
import { images } from "@/constants/images";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { SupportedLanguageCode } from "@/types/learning";

export default function LanguageSelectionScreen() {
  const router = useRouter();
  const { selectedLanguage, setSelectedLanguage } = useLanguageStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCode, setSelectedCode] = useState<SupportedLanguageCode>(
    selectedLanguage ?? "es"
  );

  const filteredLanguages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return LANGUAGES;
    return LANGUAGES.filter(
      (lang) =>
        lang.name.toLowerCase().includes(query) ||
        lang.nativeName.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleConfirm = () => {
    setSelectedLanguage(selectedCode);
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View className="flex-1 justify-between">
        <View className="flex-1 px-6 pt-2">
          {/* Header */}
          <View className="flex-row items-center justify-between py-3">
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.back()}
              className="w-10 h-10 items-start justify-center"
              accessibilityLabel="Go back"
            >
              <Text className="text-[28px] leading-[28px] text-text-primary font-poppins-regular">
                ‹
              </Text>
            </TouchableOpacity>

            <Text className="font-poppins-semibold text-[18px] text-text-primary">
              Choose a language
            </Text>

            <View className="w-10" />
          </View>

          {/* Search Bar */}
          <View className="mt-3 h-12 rounded-full border border-border bg-white px-4 flex-row items-center gap-3">
            <Text className="text-base text-text-secondary">🔍</Text>
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search languages"
              placeholderTextColor="#6B7280"
              style={styles.searchInput}
              returnKeyType="search"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Section Title */}
          <Text className="font-poppins-semibold text-[15px] text-text-primary mt-6 mb-3">
            Popular
          </Text>

          {/* Language List */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          >
            {filteredLanguages.map((language) => {
              const isSelected = language.code === selectedCode;
              return (
                <TouchableOpacity
                  key={language.code}
                  activeOpacity={0.8}
                  onPress={() => setSelectedCode(language.code)}
                  className={`rounded-2xl px-4 py-3.5 flex-row items-center justify-between ${
                    isSelected
                      ? "border-[1.5px] border-primary bg-[#FAF9FF]"
                      : "border border-[#F1F2F6] bg-[#FAFAFC]"
                  }`}
                >
                  <View className="flex-row items-center gap-3.5">
                    <View className="w-11 h-11 rounded-full bg-white items-center justify-center border border-[#F1F2F6]">
                      <Text className="text-2xl">{language.flag}</Text>
                    </View>
                    <View>
                      <Text className="font-poppins-semibold text-[16px] text-text-primary">
                        {language.name}
                      </Text>
                      <Text className="font-poppins-regular text-[13px] text-text-secondary">
                        {language.nativeName} · {language.difficulty}
                      </Text>
                    </View>
                  </View>

                  {isSelected ? (
                    <View className="w-7 h-7 rounded-full bg-primary items-center justify-center">
                      <Text className="text-white text-sm font-poppins-bold">
                        ✓
                      </Text>
                    </View>
                  ) : (
                    <Text className="text-[22px] leading-[22px] text-text-secondary font-poppins-regular">
                      ›
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}

            {/* Confirmation Button */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleConfirm}
              className="mt-2 h-14 rounded-2xl bg-lingua-deep-purple items-center justify-center shadow-sm"
            >
              <Text className="font-poppins-semibold text-[16px] text-white">
                Continue
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Bottom Earth Illustration */}
        <View className="w-full items-center justify-end pointer-events-none">
          <Image
            source={images.earth}
            style={styles.earthImage}
            resizeMode="contain"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  searchInput: {
    flex: 1,
    fontFamily: "Poppins-Regular",
    fontSize: 15,
    color: "#0D132B",
  },
  listContent: {
    gap: 12,
    paddingBottom: 16,
  },
  earthImage: {
    width: "100%",
    height: 150,
  },
});
