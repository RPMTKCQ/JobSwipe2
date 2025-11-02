import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

export default function AdminSignupScreen() {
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
        {/* Row 1 */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={{ marginBottom: 5, color: '#333' }}>First Name</Text>
            <TextInput
              style={{
                backgroundColor: 'white',
                borderRadius: 20,
                paddingHorizontal: 15,
                paddingVertical: 20,
              }}
            />
          </View>

          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={{ marginBottom: 5, color: '#333' }}>Email</Text>
            <TextInput
              keyboardType="email-address"
              style={{
                backgroundColor: 'white',
                borderRadius: 20,
                paddingHorizontal: 15,
                paddingVertical: 20,
              }}
            />
          </View>
        </View>

        {/* Row 2 */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 }}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={{ marginBottom: 5, color: '#333' }}>Middle Name</Text>
            <TextInput
              style={{
                backgroundColor: 'white',
                borderRadius: 20,
                paddingHorizontal: 15,
                paddingVertical: 20,
              }}
            />
          </View>

          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={{ marginBottom: 5, color: '#333' }}>Password</Text>
            <TextInput
              secureTextEntry
              style={{
                backgroundColor: 'white',
                borderRadius: 20,
                paddingHorizontal: 15,
                paddingVertical: 20,
              }}
            />
          </View>
        </View>

        {/* Row 3 */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 }}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={{ marginBottom: 5, color: '#333' }}>Last Name</Text>
            <TextInput
              style={{
                backgroundColor: 'white',
                borderRadius: 20,
                paddingHorizontal: 15,
                paddingVertical: 20,
              }}
            />
          </View>

          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={{ marginBottom: 5, color: '#333' }}>Confirm Password</Text>
            <TextInput
              secureTextEntry
              style={{
                backgroundColor: 'white',
                borderRadius: 20,
                paddingHorizontal: 15,
                paddingVertical: 20,
              }}
            />
          </View>
        </View>

        {/* Sign Up Button */}
       <Pressable
          style={{
            backgroundColor: '#0B1C48',
            borderRadius: 20,
            paddingVertical: 10, // smaller button
            paddingHorizontal: 30,
            alignSelf: 'center', // centers it horizontally
            marginTop: 35,
            width: 300, // smaller width
          }}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '500', textAlign: 'center' }}>
            Sign Up
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
