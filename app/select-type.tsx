import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function SelectType() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Select Account Type</Text>

      <Link href="/admin/login" asChild>
        <Pressable style={{ backgroundColor: '#007AFF', padding: 10, borderRadius: 8, marginBottom: 10 }}>
          <Text style={{ color: 'white' }}>Admin</Text>
        </Pressable>
      </Link>

      <Link href="/signup" asChild>
        <Pressable style={{ backgroundColor: '#34C759', padding: 10, borderRadius: 8 }}>
          <Text style={{ color: 'white' }}>User</Text>
        </Pressable>
      </Link>
    </View>
  );
}
