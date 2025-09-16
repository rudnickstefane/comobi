import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'react-native-elements';
import SvgBusTransport from '../assets/icons/BusTransport';
import { RootStackNavigationProp } from '../navigation/types';
import CustomIcon from './CustomIcon';

export interface Trip {
    id: number;
    company_logos: string;
    type: string;
    company: string;
    price: number;
    departure: string; // Hor�rio de partida
    arrival: string; // Hor�rio de chegada prevista
    origem: string;
    destino: string;
    days: string[];
    origemTerminalName: string;
    destinoTerminalName: string;
}

interface MockDataProps {
    trips: Trip[];
}

const MockData: React.FC<MockDataProps> = ({ trips }) => {
    const navigation = useNavigation<RootStackNavigationProp<'SeatSelection'>>();

    const handleTripSelection = (tripId: number, price: number, origem: string, destino: string, departure: string, company_logos: string) => {
        navigation.navigate('SeatSelection', { tripId, price, origem, destino, departure, company_logos });
    };

    const calcularTempoTotal = (departure: string, arrival: string): string => {
        const partidaTime = new Date(`2024-01-01 ${departure}`);
        const chegadaTime = new Date(`2024-01-01 ${arrival}`);
        const diff = chegadaTime.getTime() - partidaTime.getTime();
        const horas = Math.floor(diff / (1000 * 60 * 60));
        const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        return `${horas}h ${minutos}min`;
    };

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
            minimumFractionDigits: 2
        }).format(price).replace('R$', '').trim();
    };

    return (
        <>
            {trips.map(trip => (
                <TouchableOpacity
                    key={trip.id}
                    onPress={() => handleTripSelection(trip.id, trip.price, trip.origem, trip.destino, trip.departure, trip.company_logos)}
                >
                    <View key={trip.id} className='p-4 bg-white w-[330px] rounded-lg mb-7 py-4 pb-6'>
                        <View style={styles.header}>
                            <Image source={{ uri: trip.company_logos }} style={{ width: 92, height: 40, marginLeft: 3, marginRight: 3 }} resizeMode="contain" />
                            <Text style={styles.empresa}>{trip.company}</Text>
                        </View>
                        <View style={styles.separatorContainer}>
                            <View style={styles.circle} />
                            <View style={styles.separator} />
                            <View style={styles.circle2} />
                        </View>
                        <View style={styles.details}>
                            <View style={styles.origemDestino}>
                                <View style={{ width: 100 }}>
                                    <Text style={styles.origemDestino1}>{trip.origem}</Text>
                                    <Text style={styles.description}>{trip.origemTerminalName}</Text>
                                </View>
                                <View className='flex-row items-center'>
                                    <View className='bg-[#383f85] w-2 h-2 rounded-full' />
                                    <View style={styles.separator1} />
                                    <SvgBusTransport width={30} height={30} stroke="#383f85" style={{ marginLeft: 3, marginRight: 3 }} />
                                    <View style={styles.separator1} />
                                    <View className='w-2 h-2 rounded-full border-[#383f85] border-[1px]' />
                                </View>
                                <View style={{ width: 100 }}>
                                    <Text style={styles.origemDestino2}>{trip.destino}</Text>
                                    <Text style={styles.description1}>{trip.destinoTerminalName}</Text>
                                </View>
                            </View>
                            <View style={styles.horarios}>
                                <View>
                                    <Text style={styles.horarios1}>{trip.departure}</Text>
                                    <Text style={styles.description}>Partida</Text>
                                </View>
                                <View className='items-center justify-between flex-row border-b-[1px] border-gray-200'>
                                    <CustomIcon name="clock" size={12} color="#666" />
                                    <Text style={styles.estimado}>{calcularTempoTotal(trip.departure, trip.arrival)}</Text>
                                </View>
                                <View>
                                    <Text style={styles.horarios1}>{trip.arrival}</Text>
                                    <Text style={styles.description}>Chegada</Text>
                                </View>
                            </View>
                            <View style={styles.separatorContainer2}>
                                <View style={styles.separator} />
                            </View>
                            <View className='flex-row items-center justify-between w-full pt-2'>
                                <Text style={styles.tipo}>{trip.type}</Text>
                                <Text style={styles.preco}>R$ {formatPrice(trip.price)}</Text>
                            </View>
                        </View>
                    </View>
                </TouchableOpacity>
            ))}
        </>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    logo: {
        width: 90,
        height: 50,
        resizeMode: 'contain',
        marginRight: 10,
    },
    empresa: {
        fontSize: 16,
        marginBottom: 5,
    },
    preco: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 13,
        color: '#888',
    },
    description1: {
        fontSize: 13,
        color: '#888',
        textAlign: 'right',
    },
    separatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    separatorContainer2: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        marginTop: 25,
    },
    separator: {
        flex: 1,
        height: 1,
        borderBottomColor: '#c5c5c5',
        borderBottomWidth: 1,
        borderStyle: 'dashed',
        marginHorizontal: 5,
    },
    separator1: {
        width: 20,
        height: 1,
        borderBottomColor: '#c5c5c5',
        borderBottomWidth: 1,
        borderStyle: 'dashed',
        marginRight: 2,
        marginLeft: 2,
    },
    circle: {
        width: 40,
        height: 20,
        marginLeft: -43,
        backgroundColor: '#f3f3f3',
        borderTopRightRadius: 10,
        borderBottomRightRadius: 10,
    },
    circle2: {
        width: 40,
        height: 20,
        marginRight: -43,
        backgroundColor: '#f3f3f3',
        borderTopLeftRadius: 10,
        borderBottomLeftRadius: 10,
    },
    details: {
        flexDirection: 'column',
        alignItems: 'center',
    },
    estimado: {
        fontSize: 13,
        color: '#666',
        marginLeft: 5,
    },
    origemDestino: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        width: '100%',
        justifyContent: 'space-between',
    },
    origemDestino1: {
        fontWeight: 'bold',
        textAlign: 'left',
    },
    origemDestino2: {
        fontWeight: 'bold',
        textAlign: 'right',
    },
    busIcon: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        marginHorizontal: 10,
    },
    horarios: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 10,
    },
    horarios1: {
        fontSize: 17,
        fontWeight: 'bold',
    },
    tipo: {
        fontSize: 14,
        borderColor: '#383f85',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        paddingVertical: 5,
        color: '#383f85',
    },
});

export default MockData;
