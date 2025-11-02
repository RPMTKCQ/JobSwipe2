import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

export default function AdminLoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Missing Info', 'Please enter both email and password.');
      return;
    }

    // ✅ Hardcoded login check
    if (email === 'admin@gmail.com' && password === 'admin123') {
      router.push('/admin/dashboard');
    } else {
      Alert.alert('Invalid Login', 'Incorrect email or password. Please try again.');
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F7F7F7' }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: '#0B1C48',
          paddingTop: 60,
          paddingBottom: 40,
          alignItems: 'center',
          borderBottomLeftRadius: 50,
          borderBottomRightRadius: 50,
        }}
      >
        <Text style={{ color: 'white', fontSize: 28, fontWeight: 'bold' }}>
          JobSwipe <Text style={{ fontSize: 14, fontWeight: '500' }}>Admin</Text>
        </Text>
      </View>

      {/* Form Section */}
      <View style={{ padding: 30 }}>
        {/* Email */}
        <View>
          <Text style={{ marginBottom: 8, color: '#333', fontSize: 16 }}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={{
              backgroundColor: 'white',
              borderRadius: 20,
              paddingHorizontal: 20,
              paddingVertical: 14,
              fontSize: 16,
              height: 55,
            }}
          />
        </View>

        {/* Password */}
        <View style={{ marginTop: 20 }}>
          <Text style={{ marginBottom: 8, color: '#333', fontSize: 16 }}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
            style={{
              backgroundColor: 'white',
              borderRadius: 20,
              paddingHorizontal: 20,
              paddingVertical: 14,
              fontSize: 16,
              height: 55,
            }}
          />
        </View>

        {/* Login Button */}
        <Pressable
          onPress={handleLogin}
          style={{
            backgroundColor: '#0B1C48',
            borderRadius: 20,
            paddingVertical: 10,
            alignSelf: 'center',
            marginTop: 40,
            width: 180,
          }}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '500', textAlign: 'center' }}>
            Login
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
