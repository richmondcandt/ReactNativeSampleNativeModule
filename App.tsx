/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Button, StyleSheet, View } from 'react-native';
import NativeModuleSample from './specs/NativeModuleSample'; // Adjust the import path as necessary

function App() {
  const handleCheckNativeModule = async () => {
    try {
      const isAvailable = await NativeModuleSample.checkIfModuleIsAvailable();
      console.log('Native Module is available:', isAvailable);
    } catch (error) {
      console.error('Error checking native module:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Button
        title="Check Native Module Availability"
        onPress={handleCheckNativeModule}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
