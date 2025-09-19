import * as React from 'react';
import { View, Text } from 'react-native';
import {
  useNavigation,
} from '@react-navigation/native';

export default function UserScreen(props) {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#ebee93ff' }}>
      <Text style={{ fontWeight: 'bold', fontSize: 20, }}>User Screen</Text>

      <Text
        onPress={() => { navigation.push('Profile'); }}
        style={{ color: 'blue', fontSize: 16, marginTop: 25 }}
      >
          Go to profile
      </Text>
    </View>
  );
}
