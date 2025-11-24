import React from "react";
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  withTiming,
  interpolate,
  useDerivedValue,
} from "react-native-reanimated";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// Define proper types for our maps
type TabName = "dashboard" | "calendar" | "projects" | "settings";
type IconName = keyof typeof Feather.glyphMap;

const iconMap: Record<TabName, IconName> = {
  dashboard: "grid",
  calendar: "calendar",
  projects: "folder",
  settings: "settings",
};

const labelMap: Record<TabName, string> = {
  dashboard: "Dashboard",
  calendar: "Calendar",
  projects: "Projects",
  settings: "Settings",
};

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  // SAFETY — prevents undefined state crash
  if (!state) return null;

  const tabWidth = SCREEN_WIDTH / state.routes.length;

  return (
    <View className="flex-row items-center bg-gray-300 dark:bg-gray-900 pt-3 pb-6 border-t border-gray-200 dark:border-gray-800">
      {/* Animated background indicator */}
      <Animated.View
        className="absolute top-0 h-1 bg-blue-500 rounded-full"
        style={{
          width: tabWidth - 40,
          left: state.index * tabWidth + 20,
        }}
      />
      
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const tabName = route.name as TabName;
        const iconName = iconMap[tabName] || "circle";
        const label = labelMap[tabName] || route.name;

        return (
          <TouchableOpacity
            key={route.key}
            className="flex-1 items-center"
            onPress={() => navigation.navigate(route.name)}
            activeOpacity={0.7}
          >
            <TabIcon 
              name={iconName} 
              active={isFocused} 
              label={label}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

interface TabIconProps {
  name: IconName;
  active: boolean;
  label: string;
}

const TabIcon = ({ name, active, label }: TabIconProps) => {
  const progress = useDerivedValue(() => {
    return withTiming(active ? 1 : 0, { duration: 300 });
  }, [active]);

  const iconStyle = useAnimatedStyle(() => {
    const scale = interpolate(progress.value, [0, 1], [1, 1.1]);
    const translateY = interpolate(progress.value, [0, 1], [0, -2]);
    
    return {
      transform: [
        { scale },
        { translateY },
      ],
    };
  });

  const textStyle = useAnimatedStyle(() => {
    const opacity = interpolate(progress.value, [0, 1], [0, 1]);
    const translateY = interpolate(progress.value, [0, 1], [5, 0]);
    
    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  return (
    <View className="items-center -mb-2.5 pt-1">
      <Animated.View 
        style={iconStyle}
        className={` rounded-2xl ${active ? 'bg-blue-500/10' : ''}`}
      >
        <Feather
          name={name}
          size={22}
          color={active ? "#60A5FA" : "#6B7280"}
        />
      </Animated.View>
      
      <Animated.Text 
        style={textStyle}
        className={`text-xs font-medium ${
          active ? "text-blue-400" : "text-gray-500"
        }`}
      >
        {label}
      </Animated.Text>
    </View>
  );
};