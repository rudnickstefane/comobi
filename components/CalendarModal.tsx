import React from 'react';
import { Modal, SafeAreaView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { Calendar, DateData, LocaleConfig } from 'react-native-calendars';
import { CalendarModalProps } from '../types';
import CustomButton from './CustomButton';
import CustomIcon from './CustomIcon';

LocaleConfig.locales['pt-br'] = {
    monthNames: ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'],
    monthNamesShort: ['JAN', 'FEV', 'MAR', 'ABR', 'MAIo', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'],
    dayNames: ['DOMINGO', 'SEGUNDA', 'TERÇA', 'QUARTA', 'QUINTA', 'SEXTA', 'SÁBADO'],
    dayNamesShort: ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'],
    today: 'HOJE',
};
LocaleConfig.defaultLocale = 'pt-br';

const CalendarModal: React.FC<CalendarModalProps> = ({
    visible,
    selectedDate,
    onClose,
    onConfirm,
    onSelectDate,
    calendarType,
    selectedIdaDate,
}) => {

    const renderCustomArrow = (direction: 'left' | 'right') => {
        const iconName = direction === 'left' ? 'chevron-left' : 'chevron-right';
        return <CustomIcon name={iconName} size={25} color={'#383f85'} />;
    };

    const getMinDate = (): string => {
        const today = new Date();

        const localDate = new Date(today.getTime() - (today.getTimezoneOffset() * 60000));
        const todayString = localDate.toISOString().split('T')[0];

        if (calendarType === 'volta' && selectedIdaDate) {
            const idaDate = new Date(selectedIdaDate);
            if (localDate > idaDate) {
                return todayString;
            } else {
                return idaDate.toISOString().split('T')[0];
            }
        }

        return todayString;
    };

    return (
        <Modal
            animationType='slide'
            transparent={true}
            visible={visible}
            onRequestClose={onClose} >
            <StatusBar backgroundColor="#000000d3" translucent={true} />
            <SafeAreaView className='flex-1'>
                <TouchableOpacity className='flex-1 bg-[#000000d3]' onPress={onClose}>
                    <View className='flex-1 justify-end'>
                        {/* Legenda */}
                        {calendarType === 'volta' && (
                            <View className='bg-white px-5 py-3 pt-2 rounded-xl m-3 flex-row justify-between'>
                                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
                                    <View style={{ width: 10, height: 10, backgroundColor: '#ffa726', borderRadius: 5, marginRight: 5 }} />
                                    <Text style={{ fontSize: 14 }}>Data de Ida</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 30, marginTop: 5 }}>
                                    <View style={{ width: 10, height: 10, backgroundColor: '#383f85', borderRadius: 5, marginRight: 5 }} />
                                    <Text style={{ fontSize: 14 }}>Data de Volta</Text>
                                </View>
                            </View>
                        )}
                        <View className='bg-white rounded-t-[20px]'>
                            {/* Cabeçalho do modal */}
                            <View className='flex-row justify-between items-center px-10 pt-5 pb-2'>
                                <Text className='text-[#666666] text-[14px] uppercase text-center w-full'>
                                    {calendarType === 'ida' ? 'Data de Ida' : 'Data de Volta'}
                                </Text>
                                <CustomIcon name="x" size={22} onPress={onClose} color={'#8a8a8a'} />
                            </View>

                            {/* Calendário */}
                            <Calendar
                                current={selectedDate}
                                minDate={getMinDate()}
                                onDayPress={(day: DateData) => onSelectDate(day.dateString)}
                                markedDates={{
                                    [selectedDate]: { selected: true, selectedColor: '#383f85' },
                                    ...(selectedIdaDate ? { [selectedIdaDate]: { selected: true, selectedColor: '#ffa726' } } : {}),
                                }}
                                theme={{
                                    todayTextColor: '#30b9ff',
                                }}
                                renderArrow={renderCustomArrow}
                            />

                            {/* Botão para confirmar a data */}
                            <CustomButton
                                name='check'
                                style='bg-[#383f85] m-5'
                                title='Confirmar'
                                onPress={onConfirm}
                            />
                        </View>
                    </View>
                </TouchableOpacity>
            </SafeAreaView>
        </Modal>
    );
};

export default CalendarModal;
