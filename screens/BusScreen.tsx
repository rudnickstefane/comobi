import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import CalendarModal from '../components/CalendarModal';
import CityModal from '../components/CityModal';
import CustomButton from '../components/CustomButton';
import FormatDate from '../components/FormatDate';
import TextInputWithIcon from '../components/TextInputWithIcon';
import { RootStackNavigationProp } from '../navigation/types';

const cities = ['Registro, SP', 'Maceio, AL', 'Curitiba, PR', 'Campos do Jordao, SP', 'Rio de Janeiro, RJ - Rodov. do Rio', 'Sao Paulo, SP - Barra Funda', 'Niteroi, RJ'];

const BusScreen: React.FC = () => {
    const navigation = useNavigation<RootStackNavigationProp<'Bus'>>();

    const [selectedIdaDate, setSelectedIdaDate] = useState<string>('');
    const [selectedVoltaDate, setSelectedVoltaDate] = useState<string>('');
    const [selectedDate, setSelectedDate] = useState<string>('');
    const [calendarType, setModalType] = useState<'ida' | 'volta' | null>(null);
    const [modalError, setModalError] = useState<{ origem: string, destino: string, ida: string }>({ origem: '', destino: '', ida: '' });
    const [calendarModalVisible, setCalendarModalVisible] = useState(false);
    const [cityModalVisible, setCityModalVisible] = useState(false);
    const [cityType, setCityType] = useState<'origem' | 'destino' | null>(null);
    const [selectedOrigemCity, setSelectedOrigemCity] = useState<string>('');
    const [selectedDestinoCity, setSelectedDestinoCity] = useState<string>('');

    const openModal = (type: 'ida' | 'volta') => {
        if (type === 'volta' && !selectedIdaDate) {
            setModalError({ ...modalError, ida: 'Ida Obrigatória' });
            return;
        }

        setSelectedDate(type === 'ida' ? selectedIdaDate || '' : selectedVoltaDate || '');
        setModalType(type);
        setModalError({ ...modalError, ida: '' });
        setCalendarModalVisible(true);
    };

    const closeModal = () => {
        setCalendarModalVisible(false);
    };

    const openCityModal = (type: 'origem' | 'destino') => {
        setCityType(type);
        setCityModalVisible(true);
    };

    const closeCityModal = () => {
        setCityModalVisible(false);
    };

    const handleConfirmDate = () => {
        if (calendarType === 'ida') {
            setSelectedIdaDate(selectedDate);
            if (selectedVoltaDate && selectedIdaDate && selectedIdaDate > selectedVoltaDate) {
                setSelectedVoltaDate('');
            }
        } else if (calendarType === 'volta') {
            setSelectedVoltaDate(selectedDate);
        }
        setCalendarModalVisible(false);
    };

    const handleDateSelect = (date: string) => {
        setSelectedDate(date);
        if (calendarType === 'ida' && selectedVoltaDate && selectedIdaDate && date > selectedVoltaDate) {
            setSelectedVoltaDate('');
        }
    };

    const handleSelectCity = (city: string) => {
        if (cityType === 'origem') {
            setSelectedOrigemCity(city);
            setModalError({ ...modalError, origem: '' });
        } else if (cityType === 'destino') {
            setSelectedDestinoCity(city);
            setModalError({ ...modalError, destino: '' });
        }
        setCityModalVisible(false);
    };

    const handleSearchPassagem = () => {
        if (!selectedOrigemCity || !selectedDestinoCity || !selectedIdaDate) {
            const errors = {
                origem: !selectedOrigemCity ? 'Campo obrigatório' : '',
                destino: !selectedDestinoCity ? 'Campo obrigatório' : '',
                ida: !selectedIdaDate ? 'Campo obrigatório' : '',
            };

            setModalError(errors);
        } else {

            navigation.navigate('SearchResults', {
                origem: selectedOrigemCity,
                destino: selectedDestinoCity,
                ida: selectedIdaDate,
                volta: selectedVoltaDate
            });

            setModalError({ origem: '', destino: '', ida: '' });
        }
    };

    return (
        <SafeAreaView className='flex-1 bg-[#f8fafc]'>
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', backgroundColor: '#383f85' }} />

            {/* Primeira Seção */}
            <View>
                <Text className='text-white text-4xl top-16 left-5' style={{ fontFamily: 'Outfit_400Regular' }}>comobi</Text>
            </View>

            {/* Segunda Seção */}
            <View className='flex-1 justify-center items-center'>
                <View className='border-[1px] border-[#ebebeb] justify-center items-center p-6 bg-white w-[330px] rounded-lg shadow-md shadow-gray-500'>
                    <Text className='text-[#47515c] text-[22px] font-semibold text-center'>Encontre sua próxima aventura de ônibus</Text>
                    <View className='mt-5 w-full'>
                        <Text className='text-[#47515c] text-[16px]'>Qual é o ponto de partida?</Text>
                        <TouchableOpacity onPress={() => openCityModal('origem')}>
                            <View style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                borderWidth: 1,
                                borderColor: modalError.origem ? '#f00' : '#838383',
                                borderRadius: 5,
                                padding: 10,
                                marginTop: 5,
                            }}>
                                <TextInputWithIcon
                                    icon="map-pin"
                                    placeholder="Cidade de origem"
                                    editable={false}
                                    value={selectedOrigemCity || ''}
                                    modal={modalError.origem ? '#f00' : '#383f85'}
                                />
                            </View>
                        </TouchableOpacity>
                        {/* Exibição de erros do modal */}
                        {modalError.origem ? <Text style={{ position: 'absolute', color: '#f00', bottom: -20, fontSize: 13 }}>{modalError.origem}</Text> : null}
                    </View>
                    <View className='mt-8 w-full'>
                        <Text className='text-[#47515c] text-[16px]'>Qual é o seu destino dos sonhos?</Text>
                        <TouchableOpacity onPress={() => openCityModal('destino')}>
                            <View style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                borderWidth: 1,
                                borderColor: modalError.destino ? '#f00' : '#838383',
                                borderRadius: 5,
                                padding: 10,
                                marginTop: 5,
                            }}>
                                <TextInputWithIcon
                                    icon="map"
                                    className='border border-gray-300 rounded-md p-3 mt-2 w-full'
                                    placeholder="Cidade de destino"
                                    editable={false}
                                    value={selectedDestinoCity || ''}
                                    modal={modalError.destino ? '#f00' : '#383f85'}
                                />
                            </View>
                        </TouchableOpacity>
                        {/* Exibição de erros do modal */}
                        {modalError.destino ? <Text style={{ position: 'absolute', color: '#f00', bottom: -20, fontSize: 13 }}>{modalError.destino}</Text> : null}
                    </View>
                    <View className='flex-row mt-8 w-full'>
                        <View className='flex-1 mr-3'>
                            <Text className='text-[#47515c] text-[16px]'>Ida</Text>
                            <TouchableOpacity onPress={() => openModal('ida')}>
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    borderWidth: 1,
                                    borderColor: modalError.ida ? '#f00' : '#838383',
                                    borderRadius: 5,
                                    padding: 10,
                                    marginTop: 5,
                                }}>
                                    <TextInputWithIcon
                                        icon="calendar"
                                        editable={false}
                                        value={selectedIdaDate ? FormatDate(selectedIdaDate) : ''}
                                        placeholder="__/__/__"
                                        modal={modalError.ida ? '#f00' : '#383f85'}
                                    />
                                </View>
                            </TouchableOpacity>
                            {modalError.ida ? <Text style={{ position: 'absolute', color: '#f00', bottom: -20, fontSize: 13 }}>{modalError.ida}</Text> : null}
                        </View>
                        <View className='flex-1 ml-3'>
                            <Text className='text-[#47515c] text-[16px]'>Volta (opcional)</Text>
                            <TouchableOpacity onPress={() => openModal('volta')}>
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    borderWidth: 1,
                                    borderColor: '#838383',
                                    borderRadius: 5,
                                    padding: 10,
                                    marginTop: 5,
                                }}>
                                    <TextInputWithIcon
                                        icon="calendar"
                                        editable={false}
                                        value={selectedVoltaDate ? FormatDate(selectedVoltaDate) : ''}
                                        placeholder="__/__/__"
                                        modal="#383f85"
                                    />
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <CustomButton
                        name='search'
                        style='bg-[#383f85] rounded-lg mt-10 mb-2 w-full shadow-xl'
                        title='Buscar Passagem'
                        onPress={handleSearchPassagem}
                    />
                </View>
            </View>

            {/* Modal de Seleção de Cidade */}
            <CityModal
                visible={cityModalVisible}
                cities={cities}
                onClose={closeCityModal}
                onSelectCity={handleSelectCity}
                cityType={cityType || 'origem'}
            />

            {/* Modal de Seleção de Data */}
            <CalendarModal
                visible={calendarModalVisible}
                selectedDate={selectedDate}
                onClose={closeModal}
                onConfirm={handleConfirmDate}
                onSelectDate={handleDateSelect}
                calendarType={calendarType || 'ida'}
                selectedIdaDate={selectedIdaDate}
            />
        </SafeAreaView>
    );
};

export default BusScreen;
