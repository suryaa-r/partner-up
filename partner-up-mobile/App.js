import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { WebView } from 'react-native-webview';
import { StyleSheet, View, StatusBar, Alert, Text, ActivityIndicator } from 'react-native';
import { API_CONFIG } from './config';

const Stack = createStackNavigator();

function WebViewScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const checkBackendHealth = async () => {
    try {
      const response = await fetch(`${API_CONFIG.API_BASE_URL}/health`);
      if (response.ok) {
        setHasError(false);
      } else {
        setHasError(true);
      }
    } catch (error) {
      console.log('Backend health check failed:', error);
      setHasError(true);
    }
  };

  useEffect(() => {
    checkBackendHealth();
  }, []);

  const handleWebViewError = () => {
    setHasError(true);
    Alert.alert(
      'Connection Error',
      'Unable to connect to Partner Up services. Please check your internet connection.',
      [
        { text: 'Retry', onPress: () => {
          setHasError(false);
          checkBackendHealth();
        }}
      ]
    );
  };

  const handleLoadEnd = () => {
    setIsLoading(false);
  };

  if (hasError) {
    return (
      <View style={styles.errorContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#dc3545" />
        <Text style={styles.errorText}>🚗 Partner Up</Text>
        <Text style={styles.errorSubtext}>Unable to connect to services</Text>
        <Text style={styles.errorDetails}>Please check your internet connection and try again</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#007bff" />
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={styles.loadingText}>Loading Partner Up...</Text>
        </View>
      )}
      <WebView
        source={{ uri: API_CONFIG.WEB_APP_URL }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        allowsBackForwardNavigationGestures={true}
        onError={handleWebViewError}
        onLoadEnd={handleLoadEnd}
        onHttpError={handleWebViewError}
        userAgent="PartnerUpMobile/1.0"
        mixedContentMode="compatibility"
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        injectedJavaScript={`
          window.isMobileApp = true;
          window.mobileConfig = {
            apiUrl: '${API_CONFIG.API_BASE_URL}',
            socketUrl: '${API_CONFIG.SOCKET_URL}'
          };
          true;
        `}
      />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={WebViewScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#007bff',
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    zIndex: 1000,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#007bff',
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 20,
  },
  errorText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#dc3545',
    marginBottom: 10,
  },
  errorSubtext: {
    fontSize: 18,
    color: '#6c757d',
    marginBottom: 10,
    textAlign: 'center',
  },
  errorDetails: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 20,
  },
});