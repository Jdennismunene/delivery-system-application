import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { Stack } from "expo-router";
import Toast from "react-native-toast-message";

const secureStore = {
  getToken: key => SecureStore.getItemAsync(key),
  saveToken: (key, value) => SecureStore.setItemAsync(key, value),
  removeToken: key => SecureStore.deleteItemAsync(key),
};


const RootLayout = () => {
  return (
  <ClerkProvider publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY} tokenCache={tokenCache}>
  <Stack 
  screenOptions={{headerShown: false}}
  >
    <Stack.Screen name="Welcome/index" options={{headerTitle: "Welcome"}} />
    <Stack.Screen name="SignIn/index" options={{
      headerShown: true,
      headerTitle: '',
    }} />
    <Stack.Screen name="SignUp/index" options={{
      headerShown: true,
      headerTitle: ''
    }} />
    <Stack.Screen name="ForgotPwd/index" options={{
      headerShown: true,
      headerTitle: '',

    }} />
    <Stack.Screen name="Verification/index" options={{
      headerShown: true,
      headerTitle: ''
    }} />
    <Stack.Screen name="Congratulation/index" options={{
      headerShown: false
    }} />

    <Stack.Screen name="Home/index.js" options={{headerShown: false}} />
    <Stack.Screen name="Menu/index" options={{headerShown: false}} />
    <Stack.Screen name="Cart/index" options={{headerShown: false}} />
    <Stack.Screen name="Profile/index" options={{headerShown: false}} />
    
  </Stack>
  <Toast />
  </ClerkProvider>
  
)
};

export default RootLayout;


