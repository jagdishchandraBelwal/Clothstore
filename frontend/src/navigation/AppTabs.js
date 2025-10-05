// // frontend/src/navigation/AppTabs.js
// import React, { useContext } from "react";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { Ionicons } from "@expo/vector-icons";
// import ProductsScreen from "../screens/ProductsScreen";
// import CartScreen from "../screens/CartScreen";
// import AdminScreen from "../screens/AdminScreen";
// import ProfileScreen from "../screens/ProfileScreen";
// import { AuthContext } from "../context/AuthContext";

// const Tab = createBottomTabNavigator();

// export default function AppTabs() {
//   const { user } = useContext(AuthContext);

//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: true,
//         tabBarActiveTintColor: "#D4A373",
//         tabBarInactiveTintColor: "#888",
//         tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 6 },
//         tabBarIcon: ({ color, size }) => {
//           const map = {
//             Products: "shirt-outline",
//             Cart: "cart-outline",
//             Admin: "settings-outline",
//             Profile: "person-circle-outline",
//           };
//           return <Ionicons name={map[route.name]} size={22} color={color} />;
//         },
//       })}
//     >
//       <Tab.Screen name="Products" component={ProductsScreen} />
//       <Tab.Screen name="Cart" component={CartScreen} />
//       {user?.is_staff ? <Tab.Screen name="Admin" component={AdminScreen} /> : null}
//       <Tab.Screen name="Profile" component={ProfileScreen} />
//     </Tab.Navigator>
//   );
// }
// // src/navigation/AppTabs.js

// import React, { useContext } from "react";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { Ionicons } from "@expo/vector-icons";
// import ProductListScreen from "../screens/ProductListScreen";
// import CartScreen from "../screens/CartScreen";
// import AdminScreen from "../screens/AdminScreen";
// import ProfileScreen from "../screens/ProfileScreen";
// import { AuthContext } from "../context/AuthContext";

// const Tab = createBottomTabNavigator();

// export default function AppTabs() {
//   const { user } = useContext(AuthContext);

//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => {
//         const routeName = typeof route?.name === "string" ? route.name : "";
//         let icon = "ellipse-outline";
//         if (routeName === "Products") icon = "shirt-outline";
//         else if (routeName === "Cart") icon = "cart-outline";
//         else if (routeName === "Admin") icon = "settings-outline";
//         else if (routeName === "Profile") icon = "person-circle-outline";

//         return {
//           headerShown: true,
//           tabBarActiveTintColor: "#D4A373",
//           tabBarInactiveTintColor: "#888",
//           tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 6 },
//           tabBarIcon: ({ color }) => <Ionicons name={icon} size={22} color={color} />,
//         };
//       }}
//     >
//       <Tab.Screen name="Products" component={ProductListScreen} />
//       <Tab.Screen name="Cart" component={CartScreen} />
//       {user?.is_staff ? <Tab.Screen name="Admin" component={AdminScreen} /> : null}
//       <Tab.Screen name="Profile" component={ProfileScreen} />
//     </Tab.Navigator>
//   );
// }
// src/navigation/AppTabs.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import ProductListScreen from "../screens/ProductListScreen";

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: "#D4A373",
        tabBarInactiveTintColor: "#888",
      }}
    >
      <Tab.Screen
        name="Products"
        component={ProductListScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="shirt-outline" size={22} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
