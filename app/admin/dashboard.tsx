import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function AdminDashboardScreen() {
  const router = useRouter();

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

      {/* Dashboard Section */}
      <View style={{ flex: 1, padding: 30 }}>
        <Text
          style={{
            fontSize: 32,
            fontWeight: '700',
            marginBottom: 25,
            color: '#222',
            alignSelf: 'center',
          }}
        >
          Dashboard
        </Text>

        {/* Buttons Row */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            flexWrap: 'wrap',
            marginTop: 30,
            marginBottom: 50,
          }}
        >
          {/* Applicants */}
          <View style={{ alignItems: 'center' }}>
            <Pressable
              onPress={() => router.push('/admin/mod-applicants')}
              style={{
                backgroundColor: '#0B1C48',
                borderRadius: 20,
                paddingVertical: 30,
                paddingHorizontal: 20,
                alignItems: 'center',
                width: 130,
              }}
            >
              <Ionicons name="person-circle-outline" size={40} color="white" />
              <Text
                style={{
                  color: 'white',
                  marginTop: 8,
                  fontSize: 15,
                  fontWeight: '500',
                }}
              >
                Applicants
              </Text>
            </Pressable>
            <Text
              style={{
                fontSize: 16,
                fontWeight: '500',
                color: '#333',
                marginTop: 10,
              }}
            >
              Total: 10,047
            </Text>
          </View>

          {/* Companies */}
          <View style={{ alignItems: 'center' }}>
            <Pressable
              onPress={() => router.push('/admin/mod-companies')}
              style={{
                backgroundColor: '#0B1C48',
                borderRadius: 20,
                paddingVertical: 30,
                paddingHorizontal: 20,
                alignItems: 'center',
                width: 130,
              }}
            >
              <FontAwesome5 name="briefcase" size={36} color="white" />
              <Text
                style={{
                  color: 'white',
                  marginTop: 8,
                  fontSize: 15,
                  fontWeight: '500',
                }}
              >
                Companies
              </Text>
            </Pressable>
            <Text
              style={{
                fontSize: 16,
                fontWeight: '500',
                color: '#333',
                marginTop: 10,
              }}
            >
              Total: 20,767
            </Text>
          </View>
        </View>

        {/* Log Out Button */}
        <Pressable
          onPress={() => router.replace('/admin/signup-login')}
          style={{
            backgroundColor: '#E05B5B',
            borderRadius: 10,
            paddingVertical: 10,
            alignSelf: 'flex-end',
            width: 100,
          }}
        >
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600' }}>
            Log Out
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
