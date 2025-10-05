import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export default function FooterNav({ children }) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#D4A373",
        tabBarInactiveTintColor: "#888",
        tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 6 },
      }}
    >
      {children}
    </Tab.Navigator>
  );
}

FooterNav.Navigator = Tab.Navigator;
FooterNav.Screen = Tab.Screen;
