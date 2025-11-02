import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

export default function ModifyApplicantsScreen() {
  const router = useRouter();

  // Hardcoded data
  const applicants = [
    {
      name: 'LeBron James',
      age: 23,
      contact: '+63 9804532811',
      location: 'Cebu City, Cebu',
      email: 'MrYosowJames@gmail.com',
    },
    {
      name: 'Luka Doncic',
      age: 21,
      contact: '+63 9238120928',
      location: 'Quezon City, NCR',
      email: 'BillyJoeCrawford@gmail.com',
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
            Modify Applicants
          </Text>
          <Text style={{ fontSize: 16, fontWeight: '500', color: '#111' }}>
            Total Applicants: 2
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
            <Text style={{ flex: 1, fontWeight: 'bold' }}>Age</Text>
            <Text style={{ flex: 2, fontWeight: 'bold' }}>Contact No.</Text>
            <Text style={{ flex: 2, fontWeight: 'bold' }}>Location</Text>
            <Text style={{ flex: 3, fontWeight: 'bold' }}>Email</Text>
          </View>

          {/* Data Rows */}
          {applicants.map((a, index) => (
            <View
              key={index}
              style={{
                flexDirection: 'row',
                borderBottomWidth: index === applicants.length - 1 ? 0 : 1,
                borderColor: '#ccc',
                paddingVertical: 8,
                backgroundColor: index % 2 === 0 ? '#F9F9F9' : '#F2F2F2',
              }}
            >
              <Text style={{ flex: 2 }}>{a.name}</Text>
              <Text style={{ flex: 1 }}>{a.age}</Text>
              <Text style={{ flex: 2 }}>{a.contact}</Text>
              <Text style={{ flex: 2 }}>{a.location}</Text>
              <Text style={{ flex: 3 }}>{a.email}</Text>
            </View>
          ))}
        </View>

        {/* Buttons */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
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
