import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../navigation/types';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const navigation = useNavigation<HomeScreenNavigationProp>();

    useEffect(() => {
        const navigateToNextScreen = () => {
            navigation.navigate('TravelOptions');
        };

        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
        }).start(() => {
            setTimeout(navigateToNextScreen, 1000);
        });
    }, [fadeAnim, navigation]);

    return (
        <View style={styles.container}>
            <Animated.Image
                source={require('../assets/home.jpg')}
                style={[styles.backgroundImage, { opacity: fadeAnim }]}
                resizeMode="cover"
            />
            <Text style={styles.title} className='text-5xl font-bold'>BusAir</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backgroundImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    title: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#FFF',
        position: 'absolute',
        top: 140,
    },
});

export default HomeScreen;
