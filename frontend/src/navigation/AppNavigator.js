// import React, { useContext } from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import { AuthContext } from "../context/AuthContext";
// import SignInScreen from "../screens/SignInScreen";
// import SignUpScreen from "../screens/SignUpScreen";
// import ProductListScreen from "../screens/ProductListScreen";
// import ProductDetailScreen from "../screens/ProductDetailScreen";
// import CartScreen from "../screens/CartScreen";
// import CheckoutScreen from "../screens/CheckoutScreen";

// const Stack = createNativeStackNavigator();
// export default function AppNavigator(){
//   const { user } = useContext(AuthContext);
//   return (
//     <NavigationContainer>
//       <Stack.Navigator>
//         {!user ? (
//           <>
//             <Stack.Screen name="SignIn" component={SignInScreen}/>
//             <Stack.Screen name="SignUp" component={SignUpScreen}/>
//           </>
//         ) : (
//           <>
//             <Stack.Screen name="Products" component={ProductListScreen}/>
//             <Stack.Screen name="ProductDetail" component={ProductDetailScreen}/>
//             <Stack.Screen name="Cart" component={CartScreen}/>
//             <Stack.Screen name="Checkout" component={CheckoutScreen}/>
//           </>
//         )}
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }


// src/navigation/AppNavigator.js
// import React, { useContext } from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import { AuthContext } from "../context/AuthContext";

// import SignInScreen from "../screens/SignInScreen";
// import SignUpScreen from "../screens/SignUpScreen";
// import ProductDetailScreen from "../screens/ProductDetailScreen";
// import CheckoutScreen from "../screens/CheckoutScreen";
// import LandingPage from "../screens/LandingPage";

// // import AppTabs from "./AppTabs";
// {/* <Stack.Screen name="LandingPage" component={LandingPage} /> */}


// const Stack = createNativeStackNavigator();

// export default function AppNavigator() {
//   const { user } = useContext(AuthContext);

//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
//         {!user ? (
//           <>
//             <Stack.Screen name="SignIn" component={SignInScreen} />
//             <Stack.Screen name="SignUp" component={SignUpScreen} />
//           </>
//         ) : (
//           <>
//             {/* <Stack.Screen name="Main" component={AppTabs} /> */}
//             <Stack.Screen name="LandingPage" component={LandingPage} />

//             <Stack.Screen
//               name="ProductDetail"
//               component={ProductDetailScreen}
//               options={{ headerShown: true, title: "Product" }}
//             />
//             <Stack.Screen
//               name="Checkout"
//               component={CheckoutScreen}
//               options={{ headerShown: true, title: "Checkout" }}
//             />
//           </>
//         )}
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// src/navigation/AppNavigator.js
import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AuthContext } from "../context/AuthContext";
import SignInScreen from "../screens/SignInScreen";
import SignUpScreen from "../screens/SignUpScreen";
import LandingPage from "../screens/LandingPage";
import ProfileScreen from "../screens/ProfileScreen"; // example if needed
import ProductDetailScreen from "../screens/ProductDetailScreen";
import MenuScreen from "../screens/MenuScreen";


import AddProductScreen from "../screens/AddProductScreen";



{/* <Stack.Screen name="Resale" component={ResaleScreen} />
<Stack.Screen name="ProductDetail" component={ProductDetailScreen} /> */}


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { user } = useContext(AuthContext);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          // 🔥 Must always be <Stack.Screen>, never <Screen>
          <>
            <Stack.Screen name="SignIn" component={SignInScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Landing" component={LandingPage} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
            <Stack.Screen name="Menu" component={MenuScreen} />
            
            <Stack.Screen name="AddProduct" component={AddProductScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

