import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="select-type" />
      <Stack.Screen name="admin/login" />
      <Stack.Screen name="admin/signup-login" />
      <Stack.Screen name="admin/signup" />
      <Stack.Screen name="admin/dashboard" />
      <Stack.Screen name="admin/mod-applicants" />
      <Stack.Screen name="admin/mod-companies" />
    </Stack>
  );
}
