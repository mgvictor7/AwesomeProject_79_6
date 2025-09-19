import * as React from 'react';
import { View, Text } from 'react-native';
import { pick, types } from '@react-native-documents/picker';

export default function ProfileScreen() {
  const handleOpenPicker = async () => {
    try {
      const results = await pick({
        type: [types.allFiles],
        allowMultiSelection: false,
        presentationStyle: 'fullScreen',
      });

      console.log('results', results)
    } catch (err) {
      console.log('handleOpenPicker error', err?.message);
    }
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#329da8' }}>
      <Text style={{ fontWeight: 'bold', fontSize: 20, }}>Profile Screen</Text>

      <Text
        onPress={handleOpenPicker}
        style={{ color: 'blue', fontSize: 16, marginTop: 25 }}
      >
          Open document picker
      </Text>

    </View>
  );
}