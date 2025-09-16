import { useNavigation } from '@react-navigation/native';
import { styled } from 'nativewind';
import React from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { RootStackNavigationProp } from '../navigation/types';
import GlobalStyles from '../styles/GlobalStyles';

const TravelOptionsScreen = () => {
    const navigation = useNavigation<RootStackNavigationProp<'Bus'>>();

    const handleOptionPress = (option: 'bus' | 'airplane') => {
        if (option === 'bus') {
            navigation.navigate('Bus');
        }
    };

    const StyledTouchableOpacity = styled(TouchableOpacity);

    return (
        <SafeAreaView className='flex-1 bg-white relative'>
            {/* First Section */}
            <View>
                <Text className='text-[#47515c] text-3xl font-semibold top-8 left-5' style={{ fontFamily: 'Outfit_400Regular' }}>busair</Text>
            </View>

            {/* Second Section */}
            <View style={GlobalStyles.container}>
                <Text className='text-[#47515c] text-[35px]'>Prontos para a próxima aventura?</Text>
                <Text className='text-[#47515c] text-[20px] mt-4'>Escolha seu destino</Text>
                <View className='flex-row mt-5'>
                    <StyledTouchableOpacity className="box-border border-2 border-[#c0c0c0] rounded-lg my-2 mx-4 p-4 px-6" onPress={() => handleOptionPress('bus')}>
                        <Text className="text-[#47515c] text-[14px]">Viagem de</Text>
                        <Text className="text-[#47515c] text-[27px]">Busão</Text>
                    </StyledTouchableOpacity>
                    <StyledTouchableOpacity className="box-border border-2 border-[#c0c0c0] rounded-lg my-2 mx-4 p-4" onPress={() => handleOptionPress('airplane')}>
                        <Text className="text-[#47515c] text-[14px]">Voos</Text>
                        <Text className="text-[#47515c] text-[27px]">Baratos</Text>
                    </StyledTouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default TravelOptionsScreen;
