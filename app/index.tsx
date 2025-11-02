import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function WelcomeScreen() {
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
        <Text style={{ color: 'white', fontSize: 28, fontWeight: 'bold' }}>JobSwipe</Text>
        {/* Optional small bag icon beside text (replace with your icon asset) */}
        {/* <Image source={require('@/assets/bag.png')} style={{ width: 24, height: 24, marginTop: 5 }} /> */}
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
        <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#0B1C48', marginBottom: 30 }}>
          Welcome
        </Text>

        <Link href="/signup" asChild>
          <Pressable
            style={{
              backgroundColor: '#0B1C48',
              paddingVertical: 12,
              paddingHorizontal: 50,
              borderRadius: 20,
              marginBottom: 15,
            }}
          >
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '500' }}>Sign Up</Text>
          </Pressable>
        </Link>

        <Link href="/login" asChild>
          <Pressable
            style={{
              borderWidth: 1,
              borderColor: '#0B1C48',
              backgroundColor: 'white',
              paddingVertical: 12,
              paddingHorizontal: 50,
              borderRadius: 20,
            
            }}
          >
            <Text style={{ color: '#0B1C48', fontSize: 16, fontWeight: '500' }}>Login</Text>
          </Pressable>
        </Link>
      </View>

      {/* Admin Button at Bottom */}
      <View style={{ alignItems: 'center', marginBottom: 40 }}>
        <Link href="/admin/signup-login" asChild>
          <Pressable
            style={{
              backgroundColor: '#0B1C48',
              paddingVertical: 12,
              paddingHorizontal: 60,
              borderRadius: 20,
            }}
          >
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '500' }}>Admin</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
