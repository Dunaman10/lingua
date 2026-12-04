import React, { ComponentProps, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  LayoutChangeEvent,
  Platform,
} from "react-native";
import { Tabs, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { SymbolView, SFSymbol } from "expo-symbols";
import { colors } from "@/theme/colors";

const CIRCLE_SIZE = 46;

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>["tabBar"]>>[0];

const TAB_SYMBOLS: Record<string, { active: SFSymbol; inactive: SFSymbol }> = {
  index: { active: "house.fill", inactive: "house" },
  learn: { active: "book.fill", inactive: "book" },
  "ai-teacher": { active: "sparkles", inactive: "sparkles" },
  chat: { active: "bubble.left.fill", inactive: "bubble.left" },
  profile: { active: "person.fill", inactive: "person" },
};

function TabIcon({
  routeName,
  focused,
  color,
}: {
  routeName: string;
  focused: boolean;
  color: string;
}) {
  if (Platform.OS === "ios") {
    const symbolPair = TAB_SYMBOLS[routeName] ?? {
      active: "circle.fill",
      inactive: "circle",
    };
    return (
      <SymbolView
        name={focused ? symbolPair.active : symbolPair.inactive}
        size={22}
        tintColor={color}
      />
    );
  }

  switch (routeName) {
    case "index":
      return (
        <View style={iconStyles.box}>
          <View
            style={[
              iconStyles.roof,
              { borderBottomColor: color },
            ]}
          />
          <View
            style={[
              iconStyles.houseBody,
              focused
                ? { backgroundColor: color }
                : { borderColor: color, borderWidth: 1.8 },
            ]}
          />
        </View>
      );
    case "learn":
      return (
        <View style={iconStyles.bookRow}>
          <View
            style={[
              iconStyles.bookPage,
              iconStyles.bookLeft,
              { borderColor: color },
              focused && { backgroundColor: color },
            ]}
          />
          <View
            style={[
              iconStyles.bookPage,
              iconStyles.bookRight,
              { borderColor: color },
              focused && { backgroundColor: color },
            ]}
          />
        </View>
      );
    case "ai-teacher":
      return (
        <View style={[iconStyles.aiCircle, { borderColor: color }]}>
          <View style={iconStyles.aiEyes}>
            <View style={[iconStyles.aiDot, { backgroundColor: color }]} />
            <View style={[iconStyles.aiDot, { backgroundColor: color }]} />
          </View>
          <View style={[iconStyles.aiSmile, { borderColor: color }]} />
        </View>
      );
    case "chat":
      return (
        <View style={iconStyles.box}>
          <View
            style={[
              iconStyles.chatBubble,
              focused
                ? { backgroundColor: color }
                : { borderColor: color, borderWidth: 1.8 },
            ]}
          />
          <View
            style={[
              iconStyles.chatTail,
              { borderTopColor: color },
            ]}
          />
        </View>
      );
    case "profile":
      return (
        <View style={iconStyles.box}>
          <View
            style={[
              iconStyles.personHead,
              focused
                ? { backgroundColor: color }
                : { borderColor: color, borderWidth: 1.8 },
            ]}
          />
          <View
            style={[
              iconStyles.personBody,
              focused
                ? { backgroundColor: color }
                : { borderColor: color, borderWidth: 1.8 },
            ]}
          />
        </View>
      );
    default:
      return <View style={[iconStyles.aiDot, { backgroundColor: color }]} />;
  }
}

export function CustomTabBar({
  state,
  descriptors,
}: TabBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [barWidth, setBarWidth] = useState(0);
  const tabCount = state.routes.length;
  const tabWidth = barWidth > 0 ? barWidth / tabCount : 0;

  const translateX = useSharedValue(0);

  useEffect(() => {
    if (tabWidth > 0) {
      const targetX = state.index * tabWidth + (tabWidth - CIRCLE_SIZE) / 2;
      translateX.value = withSpring(targetX, {
        damping: 18,
        stiffness: 180,
        mass: 0.8,
      });
    }
  }, [state.index, tabWidth, translateX]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const handleLayout = (e: LayoutChangeEvent) => {
    setBarWidth(e.nativeEvent.layout.width);
  };

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      <View
        onLayout={handleLayout}
        className="flex-row items-center relative h-[64px]"
      >
        {tabWidth > 0 && (
          <Animated.View style={[styles.activeCircle, indicatorStyle]} />
        )}

        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            typeof options.tabBarLabel === "string"
              ? options.tabBarLabel
              : options.title ?? route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            if (!isFocused) {
              const target = route.name === "index" ? "/(tabs)" : `/(tabs)/${route.name}`;
              router.navigate(target as never);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
              onPress={onPress}
              activeOpacity={0.8}
              style={styles.tabButton}
            >
              <TabIcon
                routeName={route.name}
                focused={isFocused}
                color={isFocused ? "#FFFFFF" : colors.textSecondary}
              />
              {!isFocused && (
                <Text
                  numberOfLines={1}
                  className="font-poppins-medium text-[11px] text-text-secondary mt-1"
                >
                  {label}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 6,
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  activeCircle: {
    position: "absolute",
    top: (64 - CIRCLE_SIZE) / 2,
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: colors.primary.DEFAULT,
    pointerEvents: "none",
    shadowColor: colors.primary.DEFAULT,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  tabButton: {
    flex: 1,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
});

const iconStyles = StyleSheet.create({
  box: {
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  roof: {
    width: 0,
    height: 0,
    borderLeftWidth: 9,
    borderRightWidth: 9,
    borderBottomWidth: 8,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  houseBody: {
    width: 14,
    height: 10,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
  bookRow: {
    width: 22,
    height: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  bookPage: {
    width: 9.5,
    height: 15,
    borderWidth: 1.8,
  },
  bookLeft: {
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
    borderRightWidth: 0.9,
  },
  bookRight: {
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
    borderLeftWidth: 0.9,
  },
  aiCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.8,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  aiEyes: {
    flexDirection: "row",
    gap: 4,
  },
  aiDot: {
    width: 2.5,
    height: 2.5,
    borderRadius: 1.25,
  },
  aiSmile: {
    width: 7,
    height: 3.5,
    borderBottomWidth: 1.6,
    borderLeftWidth: 1.6,
    borderRightWidth: 1.6,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  chatBubble: {
    width: 18,
    height: 14,
    borderRadius: 6,
  },
  chatTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 4,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    alignSelf: "flex-start",
    marginLeft: 4,
    marginTop: -1,
  },
  personHead: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginBottom: 2,
  },
  personBody: {
    width: 15,
    height: 8,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
  },
});
