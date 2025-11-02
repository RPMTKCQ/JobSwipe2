import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

export default function ModifyCompaniesScreen() {
  const router = useRouter();

  // Hardcoded company data
  const companies = [
    {
      name: 'National Bank',
      hr: 'Adam Silver',
      age: 32,
      contact: '+63 9843253456',
      location: 'Cebu City, Cebu',
      email: 'AdamSheeeesh@gmail.com',
    },
    {
      name: 'Marvel Comics',
      hr: 'Peter Parker',
      age: 30,
      contact: '+63 9238154285',
      location: 'Quezon City, NCR',
      email: 'SpiderMan@gmail.com',
    },
  ];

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

      {/* Content */}
      <View style={{ padding: 25 }}>
        {/* Title Row */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#111' }}>
            Modify Companies
          </Text>
          <Text style={{ fontSize: 16, fontWeight: '500', color: '#111' }}>
            Total Companies: 20,767
          </Text>
        </View>

        {/* Search Bar */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: 'white',
            borderRadius: 25,
            paddingHorizontal: 15,
            marginBottom: 25,
            height: 45,
          }}
        >
          <TextInput
            placeholder="Input Email to Search"
            placeholderTextColor="#999"
            style={{ flex: 1, fontSize: 16 }}
          />
          <Ionicons name="search" size={20} color="#555" />
        </View>

        {/* Table */}
        <View
          style={{
            backgroundColor: '#EDEDED',
            borderRadius: 20,
            padding: 10,
          }}
        >
          {/* Header Row */}
          <View
            style={{
              flexDirection: 'row',
              borderBottomWidth: 1,
              borderColor: '#ccc',
              paddingVertical: 6,
              backgroundColor: '#EDEDED',
            }}
          >
            <Text style={{ flex: 2, fontWeight: 'bold' }}>Name</Text>
            <Text style={{ flex: 2, fontWeight: 'bold' }}>HR</Text>
            <Text style={{ flex: 1, fontWeight: 'bold' }}>Age</Text>
            <Text style={{ flex: 2, fontWeight: 'bold' }}>Contact No.</Text>
            <Text style={{ flex: 2, fontWeight: 'bold' }}>Location</Text>
            <Text style={{ flex: 3, fontWeight: 'bold' }}>Email</Text>
          </View>

          {/* Data Rows */}
          {companies.map((c, index) => (
            <View
              key={index}
              style={{
                flexDirection: 'row',
                borderBottomWidth: index === companies.length - 1 ? 0 : 1,
                borderColor: '#ccc',
                paddingVertical: 8,
                backgroundColor: index % 2 === 0 ? '#F9F9F9' : '#F2F2F2',
              }}
            >
              <Text style={{ flex: 2 }}>{c.name}</Text>
              <Text style={{ flex: 2 }}>{c.hr}</Text>
              <Text style={{ flex: 1 }}>{c.age}</Text>
              <Text style={{ flex: 2 }}>{c.contact}</Text>
              <Text style={{ flex: 2 }}>{c.location}</Text>
              <Text style={{ flex: 3 }}>{c.email}</Text>
            </View>
          ))}
        </View>

        {/* Buttons */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 30,
          }}
        >
          {/* Go Back */}
          <Pressable
            onPress={() => router.back()}
            style={{
              backgroundColor: '#DDD',
              borderRadius: 20,
              paddingVertical: 10,
              paddingHorizontal: 25,
            }}
          >
            <Text style={{ color: '#000', fontSize: 16, fontWeight: '500' }}>
              Go Back
            </Text>
          </Pressable>

          {/* Log Out */}
          <Pressable
            onPress={() => router.push('/admin/login')}
            style={{
              backgroundColor: '#E64A4A',
              borderRadius: 20,
              paddingVertical: 10,
              paddingHorizontal: 25,
            }}
          >
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '500' }}>
              Log Out
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
