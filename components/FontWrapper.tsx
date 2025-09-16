// components/FontWrapper.tsx
import { Outfit_400Regular } from '@expo-google-fonts/outfit';
import { useFonts } from 'expo-font';
import React, { ReactNode } from 'react';
import { Text } from 'react-native';

interface FontWrapperProps {
    children: ReactNode;
}

const FontWrapper: React.FC<FontWrapperProps> = ({ children }) => {
    const [fontsLoaded] = useFonts({
        Outfit_400Regular,
    });

    if (!fontsLoaded) {
        return <Text>Carregando fontes...</Text>;
    }

    return <>{children}</>;
};

export default FontWrapper;
