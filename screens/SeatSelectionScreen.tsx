import { RouteProp } from '@react-navigation/native';
import React, { useState } from 'react';
import { Modal, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, Image } from 'react-native-elements';
import CustomIcon from '../components/CustomIcon';
import { RootStackParamList } from '../navigation/types';

type SeatSelectionScreenRouteProp = RouteProp<RootStackParamList, 'SeatSelection'>;

type Props = {
    route: SeatSelectionScreenRouteProp;
};

const SeatSelectionScreen: React.FC<Props> = ({ route }) => {
    const { tripId, price, origem, destino, departure, company_logos } = route.params;

    const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const toggleSeat = (seatNumber: number) => {
        if (selectedSeats.includes(seatNumber)) {
            setSelectedSeats(prevSeats => prevSeats.filter(seat => seat !== seatNumber));
        } else if (selectedSeats.length < 5) {
            setSelectedSeats(prevSeats => [...prevSeats, seatNumber]);
        } else {
            setIsModalVisible(true);
        }
    };

    const formatPrice = (price: number): string => {
        price = selectedSeats.length * price;
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
            minimumFractionDigits: 2
        }).format(price).replace('R$', '').trim();
    };

    const renderSeat = (seatNumber: number | null, isOccupied: boolean) => {
        if (seatNumber === null) {
            return <View style={styles.emptySeat} key={`empty-${Math.random()}`} />;
        }
        const isSelected = selectedSeats.includes(seatNumber);
        const seatStyle = isOccupied ? styles.occupiedSeat : isSelected ? styles.selectedSeat : styles.freeSeat;
        const seatTextStyle = isOccupied ? styles.occupiedSeatText : isSelected ? styles.selectedSeatText : styles.freeSeatText;
        return (
            <TouchableOpacity
                key={seatNumber}
                style={[styles.seat, seatStyle]}
                onPress={() => !isOccupied && toggleSeat(seatNumber)}
                disabled={isOccupied}
            >
                <Text style={seatTextStyle}>{isOccupied ? 'X' : seatNumber}</Text>
            </TouchableOpacity>
        );
    };

    const seatRows = [
        [1, 2, null, 4, 3],
        [5, 6, null, 8, 7],
        [9, 10, null, 12, 11],
        [13, 14, null, 16, 15],
        [17, 18, null, 20, 19],
        [21, 22, null, 24, 23],
        [25, 26, null, 28, 27],
        [29, 30, null, 32, 31],
        [33, 34, null, 36, 35],
        [37, 38, null, 40, 39],
        [41, 42, null, 44, 43],
        [45, 46, null, null, null],
    ];

    return (
        <SafeAreaView style={{ backgroundColor: '#fff' }}>
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '21%', backgroundColor: '#383f85', borderBottomStartRadius: 100 }}>
                <View style={{ marginTop: 5 }}>
                    <Text className='text-white text-3xl font-light left-5'>Seleção de Assentos</Text>
                </View>
            </View>
            <View className='flex-row justify-between w-full mt-[60px]'>
                <View className='w-[130px] mt-[150px] flex-row'>
                    <View className='items-center'>
                        <View className='bg-[#383f85] w-2 h-2 rounded-full' />
                        <View style={styles.separator1} className='mb-2' />
                        <CustomIcon name="arrow-down" size={22} color={'#383f85'} />
                        <View style={styles.separator1} className='mt-2' />
                        <View className='w-2 h-2 rounded-full border-[#383f85] border-[1px]' />
                    </View>
                    <View className='flex-col'>
                        <Text style={styles.legendText1} className='mb-0 mt-[-6] ml-1 h-[50px] w-[100px]'>{origem}</Text>
                        <Image source={{ uri: company_logos }} style={{ width: 92, height: 40, marginLeft: 3, marginRight: 3 }} resizeMode="contain" />
                        <Text style={styles.legendText1} className='mt-7 ml-1 h-[50px] w-[100px]'>{destino}</Text>
                        <Text className='mt-7 ml-1 uppercase text-[13px]'>Partida</Text>
                        <Text className='ml-1 text-[20px] font-bold'>{departure}</Text>
                        <Text className='mt-7 ml-1 uppercase text-[13px]'>Poltronas</Text>
                        <Text className='ml-1 text-[20px] font-bold w-[100px]'>{selectedSeats.join(', ')}</Text>
                        <Text className='mt-7 ml-1 uppercase text-[13px]'>Preço</Text>
                        <Text className='ml-1 text-[20px] font-bold'>R$ {formatPrice(price)}</Text>
                    </View>
                </View>
                <View className='h-[700px] ml-1'>
                    <Image source={{ uri: 'https://i.imgur.com/goQmPYm.png' }} style={{ width: 260, height: 153, marginBottom: -20, marginLeft: -1 }} resizeMode="contain" />
                    <View className='w-[135px] items-center mt-[-90px] ml-[90px]'>
                        <View style={styles.legend}>
                            <View style={styles.legendItem}>
                                <View style={[styles.legendDot, styles.freeSeat]} />
                                <Text style={styles.legendText}>Livre</Text>
                            </View>
                            <View style={styles.legendItem}>
                                <View style={[styles.legendDot, styles.selectedSeat]} />
                                <Text style={styles.legendText}>Selecionado</Text>
                            </View>
                            <View style={styles.legendItem}>
                                <View style={[styles.legendDot, styles.occupiedSeat]} className='items-center justify-center'>
                                    <Text style={styles.legendOccupiedText}>X</Text>
                                </View>
                                <Text style={styles.legendText}>Ocupado</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.container}>
                        <View style={styles.seatContainer}>
                            <ScrollView contentContainerStyle={{ backgroundColor: '#fff', paddingBottom: 140 }}>
                                {seatRows.map((row, rowIndex) => (
                                    <View key={rowIndex} style={styles.row}>
                                        {renderSeat(row[0], [16, 22, 26, 32].includes(row[0] as number))}
                                        {renderSeat(row[1], [16, 22, 26, 32].includes(row[1] as number))}
                                        <View style={styles.emptySpace} />
                                        {renderSeat(row[3], [16, 22, 26, 32].includes(row[3] as number))}
                                        {renderSeat(row[4], [16, 22, 26, 32].includes(row[4] as number))}
                                    </View>
                                ))}
                            </ScrollView>
                        </View>
                    </View>
                </View>
            </View>
            <View className='absolute bottom-20 left-0 right-0 items-center'>
                {selectedSeats.length > 0 && (
                    <TouchableOpacity style={styles.continueButton}>
                        <Text style={styles.continueButtonText}>Continuar Reserva</Text>
                    </TouchableOpacity>
                )}
            </View>
            <Modal
                visible={isModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setIsModalVisible(false)}
            >
                <StatusBar backgroundColor="#000000d3" translucent={true} />
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>Você pode selecionar no máximo 5 poltronas.</Text>
                        <Button title=" OK " onPress={() => setIsModalVisible(false)} />
                    </View>
                </View>
            </Modal>
        </SafeAreaView >
    );
};

const styles = StyleSheet.create({
    separator1: {
        width: 1,
        height: 39,
        borderLeftColor: '#c5c5c5',
        borderLeftWidth: 1,
        borderStyle: 'dashed',
        marginRight: 2,
        marginLeft: 2,
    },
    legendOccupiedText: {
        color: 'gray',
        fontSize: 11,
        fontWeight: 'bold',
        marginTop: -2,
    },
    container: {
        flex: 1,
        marginLeft: -1,
        marginTop: -5,
    },
    occupiedSeatText: {
        color: 'gray',
    },
    selectedSeatText: {
        color: 'white',
    },
    freeSeatText: {
        color: '#383f85',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    legend: {
        marginBottom: 20,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 10,
    },
    legendItem1: {
        flexDirection: 'column',
        alignItems: 'center',
        marginHorizontal: 10,
    },
    legendDot: {
        width: 20,
        height: 20,
        borderRadius: 7.5,
        marginRight: 5,
        padding: 2,
    },
    legendText: {
        fontSize: 14,
    },
    legendText1: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#383f85',
    },
    seatContainer: {
        marginLeft: 1,
        width: 230,
        height: '100%',
        borderLeftColor: '#ebebeb',
        borderLeftWidth: 3,
        padding: 10,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 3,
    },
    seatWrapper: {
        flex: 1,
        alignItems: 'center',
    },
    seat: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 5,
    },
    seatText: {
        fontSize: 16,
    },
    freeSeat: {
        borderColor: '#383f85',
        borderWidth: 2,
        backgroundColor: 'white',
        textDecorationColor: '#383f85',
        margin: 3,
    },
    freeSeat1: {
        backgroundColor: '#383f85',
        margin: 3,
    },
    freeSeat2: {
        borderColor: '#383f85',
        borderWidth: 2,
        backgroundColor: 'white',
        textDecorationColor: '#383f85',
        margin: 3,
    },
    selectedSeat: {
        backgroundColor: '#ffbe55',
        borderColor: '#ffbe55',
        borderWidth: 2,
        color: '#fff',
        margin: 3,
    },
    occupiedSeat: {
        backgroundColor: 'white',
        borderColor: 'gray',
        borderWidth: 2,
        color: '#fff',
        margin: 3,
    },
    emptySeat: {
        width: 40,
        height: 40,
    },
    emptySpace: {
        width: 20,
    },
    totalPrice: {
        fontSize: 18,
        marginBottom: 20,
    },
    continueButton: {
        backgroundColor: '#383f85',
        padding: 15,
        borderRadius: 10,
    },
    continueButtonText: {
        color: '#fff',
        fontSize: 16,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
    },
    modalText: {
        fontSize: 18,
        marginBottom: 20,
    },
});

export default SeatSelectionScreen;
