import React, { useEffect, useState } from 'react';
import { Modal, SafeAreaView, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CityModalProps } from '../types';
import CustomButton from './CustomButton';
import CustomIcon from './CustomIcon';

const CityModal: React.FC<CityModalProps> = ({ visible, cities, onClose, onSelectCity, cityType }) => {
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        if (visible) {
            setSearchQuery('');
        }
    }, [visible]);

    const filteredCities = cities.filter(city =>
        city.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Modal
            animationType='slide'
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <StatusBar backgroundColor="#000000d3" translucent={true} />
            <SafeAreaView className='flex-1'>
                <TouchableOpacity className='flex-1 bg-[#000000d3]' onPress={onClose}>
                    <View className='flex-1 justify-end'>
                        <View className='bg-white rounded-t-[20px] max-h-[420px]'>
                            {/* Cabeçalho do modal */}
                            <View className='flex-row justify-between items-center px-10 pt-5 pb-2'>
                                <Text className='text-[#666666] text-[14px] uppercase text-center w-full'>
                                    {cityType === 'origem' ? 'Selecione a Cidade de Origem' : 'Selecione a Cidade de Destino'}
                                </Text>
                                <CustomIcon name="x" size={22} onPress={onClose} color={'#8a8a8a'} />
                            </View>

                            {/* Campo de busca */}
                            <TextInput
                                style={{
                                    borderWidth: 1,
                                    borderColor: '#ccc',
                                    borderRadius: 5,
                                    margin: 10,
                                    padding: 10,
                                    fontSize: 15,
                                }}
                                placeholder="Buscar cidade..."
                                onChangeText={(text) => setSearchQuery(text)}
                                value={searchQuery}
                            />

                            {/* Lista de Cidades filtradas */}
                            <ScrollView keyboardShouldPersistTaps='handled'>
                                {filteredCities.map((city) => (
                                    <TouchableOpacity key={city} onPress={() => onSelectCity(city)}>
                                        <Text className='bg-[#ffffff] border-b-[1px] border-[#e9e9e9] mx-3 pt-5 pb-5' style={{ color: '#47515c', fontSize: 16, padding: 10 }}>{city}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>

                            {/* Botão para confirmar a cidade */}
                            <CustomButton
                                name='x'
                                style='bg-[#fa582f] m-5'
                                title='Cancelar'
                                onPress={onClose}
                            />
                        </View>
                    </View>
                </TouchableOpacity>
            </SafeAreaView>
        </Modal>
    );
};

export default CityModal;
