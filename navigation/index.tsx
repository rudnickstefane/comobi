import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { TailwindProvider } from 'tailwindcss-react-native';
import { HeaderButtonItems } from '../components/CustomHeaderButton';
import BusScreen from '../screens/BusScreen';
import HomeScreen from '../screens/HomeScreen';
import SearchResultsScreen from '../screens/SearchResultsScreen';
import SeatSelectionScreen from '../screens/SeatSelectionScreen';
import TravelOptionsScreen from '../screens/TravelOptionsScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const Navigation = () => {
    return (
        <TailwindProvider>
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Home" screenOptions={{
                    headerStyle: {
                        backgroundColor: '#383f85',
                    },
                    headerTintColor: '#fff',
                    headerShadowVisible: false,
                    headerRight: () => <HeaderButtonItems />,
                }}>
                    <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
                    <Stack.Screen name="TravelOptions" component={TravelOptionsScreen} options={{ headerShown: false }} />
                    <Stack.Screen name="Bus" component={BusScreen} options={{ headerShown: false }} />
                    <Stack.Screen name="SearchResults" component={SearchResultsScreen} options={{ title: '' }} />
                    <Stack.Screen name="SeatSelection" component={SeatSelectionScreen} options={{ title: '', headerRight: () => null }} />
                </Stack.Navigator>
                <StatusBar style='light' />
            </NavigationContainer>
        </TailwindProvider>
    );
};

export default Navigation;
