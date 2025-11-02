import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function AdminSignupLoginScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#F7F7F7' }}>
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

      {/* Main Content */}
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 30,
        }}
      >
        <Link href="/admin/signup" asChild>
          <Pressable
            style={{
              backgroundColor: '#0B1C48',
              paddingVertical: 20,
              paddingHorizontal: 100,
              borderRadius: 20,
              marginBottom: 15,
            }}
          >
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '500' }}>Sign Up</Text>
          </Pressable>
        </Link>

        <Link href="/admin/login" asChild>
          <Pressable
            style={{
              borderWidth: 1,
              borderColor: '#0B1C48',
              backgroundColor: 'white',
              paddingVertical: 20,
              paddingHorizontal: 100,
              borderRadius: 20,
            }}
          >
            <Text style={{ color: '#0B1C48', fontSize: 16, fontWeight: '500' }}>Login</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
