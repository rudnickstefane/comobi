import { RouteProp } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import SvgSadCircle from '../assets/icons/SadCircle';
import CustomIcon from '../components/CustomIcon';
import FormatDate from '../components/FormatDate';
import MockData, { Trip } from '../components/MockData';
import { RootStackParamList } from '../navigation/types';
type SearchResultsScreenRouteProp = RouteProp<RootStackParamList, 'SearchResults'>;

type Props = {
    route: SearchResultsScreenRouteProp;
};

const normalizeString = (str: string): string => {
    return str
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[\s,.-]/g, '');
};

const getDayOfWeek = (date: string): string => {
    const dateObj = new Date(date);
    const dayOfWeek = dateObj.getUTCDay();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[dayOfWeek];
};


const SearchResultsScreen: React.FC<Props> = ({ route }) => {
    const { origem, destino, ida, volta } = route.params;

    const today = new Date().toLocaleDateString('en-CA');

    const [currentDate, setCurrentDate] = useState<string>(ida);
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        fetchTripsForDate(currentDate);
    }, [currentDate]);

    const fetchTripsForDate = (date: string) => {
        setLoading(true);
        const mockTrips: Trip[] = [
            {
                id: 1,
                type: 'Convencional',
                company: 'Valle Sul',
                price: 71.80,
                departure: '07:30',
                arrival: '11:00',
                origem: 'Registro, SP',
                destino: 'São Paulo, SP - Barra Funda',
                origemTerminalName: 'Terminal Rodoviário de Registro',
                destinoTerminalName: 'Terminal Rodoviário da Barra Funda',
                days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                company_logos: 'https://i.imgur.com/0jeuqlk.png',
            },
            {
                id: 2,
                type: 'Convencional',
                company: 'Valle Sul',
                price: 71.80,
                departure: '09:00',
                arrival: '12:30',
                origem: 'Registro, SP',
                destino: 'São Paulo, SP - Barra Funda',
                origemTerminalName: 'Terminal Rodoviário de Registro',
                destinoTerminalName: 'Terminal Rodoviário da Barra Funda',
                days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                company_logos: 'https://i.imgur.com/0jeuqlk.png',
            },
            {
                id: 3,
                type: 'Convencional',
                company: 'Valle Sul',
                price: 71.80,
                departure: '11:00',
                arrival: '14:30',
                origem: 'Registro, SP',
                destino: 'São Paulo, SP - Barra Funda',
                origemTerminalName: 'Terminal Rodoviário de Registro',
                destinoTerminalName: 'Terminal Rodoviário da Barra Funda',
                days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                company_logos: 'https://i.imgur.com/0jeuqlk.png',
            },
            {
                id: 4,
                type: 'Convencional',
                company: 'Valle Sul',
                price: 71.80,
                departure: '15:00',
                arrival: '18:30',
                origem: 'Registro, SP',
                destino: 'São Paulo, SP - Barra Funda',
                origemTerminalName: 'Terminal Rodoviário de Registro',
                destinoTerminalName: 'Terminal Rodoviário da Barra Funda',
                days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                company_logos: 'https://i.imgur.com/0jeuqlk.png',
            },
            {
                id: 5,
                type: 'Convencional',
                company: 'Valle Sul',
                price: 71.80,
                departure: '18:00',
                arrival: '21:30',
                origem: 'Registro, SP',
                destino: 'São Paulo, SP - Barra Funda',
                origemTerminalName: 'Terminal Rodoviário de Registro',
                destinoTerminalName: 'Terminal Rodoviário da Barra Funda',
                days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                company_logos: 'https://i.imgur.com/0jeuqlk.png',
            },
            {
                id: 6,
                type: 'Convencional',
                company: 'Valle Sul',
                price: 71.80,
                departure: '09:00',
                arrival: '12:30',
                origem: 'Registro, SP',
                destino: 'São Paulo, SP - Barra Funda',
                origemTerminalName: 'Terminal Rodoviário de Registro',
                destinoTerminalName: 'Terminal Rodoviário da Barra Funda',
                days: ['Sun'],
                company_logos: 'https://i.imgur.com/0jeuqlk.png',
            },
            {
                id: 7,
                type: 'Convencional',
                company: 'Valle Sul',
                price: 71.80,
                departure: '11:00',
                arrival: '14:30',
                origem: 'Registro, SP',
                destino: 'São Paulo, SP - Barra Funda',
                origemTerminalName: 'Terminal Rodoviário de Registro',
                destinoTerminalName: 'Terminal Rodoviário da Barra Funda',
                days: ['Sun'],
                company_logos: 'https://i.imgur.com/0jeuqlk.png',
            },
            {
                id: 8,
                type: 'Convencional',
                company: 'Valle Sul',
                price: 71.80,
                departure: '18:00',
                arrival: '21:30',
                origem: 'Registro, SP',
                destino: 'São Paulo, SP - Barra Funda',
                origemTerminalName: 'Terminal Rodoviário de Registro',
                destinoTerminalName: 'Terminal Rodoviário da Barra Funda',
                days: ['Sun'],
                company_logos: 'https://i.imgur.com/0jeuqlk.png',
            },
            {
                id: 9,
                type: 'Convencional',
                company: 'Expresso Adamantina',
                price: 71.80,
                departure: '09:30',
                arrival: '13:30',
                origem: 'Espirito Santo - ES',
                destino: 'São Paulo - SP',
                origemTerminalName: 'Terminal Rodoviário de Registro',
                destinoTerminalName: 'Terminal Rodoviário da Barra Funda',
                days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                company_logos: 'https://example.com/image1.jpg',
            },
            {
                id: 10,
                type: 'Convencional',
                company: 'Penha',
                price: 71.80,
                departure: '09:30',
                arrival: '13:30',
                origem: 'Rio de Janeiro - RJ',
                destino: 'São Paulo - SP',
                origemTerminalName: 'Terminal Rodoviário de Registro',
                destinoTerminalName: 'Terminal Rodoviário da Barra Funda',
                days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                company_logos: 'https://example.com/image1.jpg',
            },
        ];

        const dayOfWeek = getDayOfWeek(date);

        const now = new Date();
        const currentTimeInMinutes = now.getHours() * 60 + now.getMinutes();

        const filteredTrips = mockTrips.filter(trip => {
            const [hours, minutes] = trip.departure.split(':').map(Number);
            const departureTimeInMinutes = hours * 60 + minutes;

            return (
                normalizeString(trip.origem) === normalizeString(origem) &&
                normalizeString(trip.destino) === normalizeString(destino) &&
                trip.days.includes(dayOfWeek) &&
                (new Date(date).toISOString().split('T')[0] !== today || departureTimeInMinutes > currentTimeInMinutes + 5)
            );
        });

        setTrips(filteredTrips);
        setLoading(false);
    };

    const handleDateChange = (direction: 'prev' | 'next') => {
        setCurrentDate((prevDate: string) => {
            const date = new Date(prevDate);
            if (direction === 'prev') {
                date.setDate(date.getDate() - 1);
            } else {
                date.setDate(date.getDate() + 1);
            }
            return date.toISOString().split('T')[0];
        });
    };

    return (
        <SafeAreaView style={{ backgroundColor: '#f3f3f3' }}>
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '50%', backgroundColor: '#383f85' }} />
            <View style={{ marginTop: 5 }}>
                <Text className='text-white text-3xl font-light left-5'>Resultados da Busca</Text>
            </View>
            <View className='p-5 items-center flex-row justify-between' style={{ marginTop: 10 }}>
                <TouchableOpacity
                    onPress={() => handleDateChange('prev')}
                    disabled={currentDate <= today}
                    style={{ marginRight: 10, backgroundColor: '#494e8e', borderRadius: 50, padding: 10 }}
                >
                    <CustomIcon name="chevron-left" size={22} color={'#fff'} />
                </TouchableOpacity>
                <Text className='text-white' style={{ fontSize: 18 }}>{FormatDate(currentDate)}</Text>
                <TouchableOpacity onPress={() => handleDateChange('next')} style={{ marginLeft: 10, backgroundColor: '#494e8e', borderRadius: 50, padding: 10 }}>
                    <CustomIcon name="chevron-right" size={22} color={'#fff'} />
                </TouchableOpacity>
                {volta && <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>Volta: {volta}</Text>}
            </View>
            <View className='items-center' style={{ marginTop: 0 }}>
                <Text className='text-white' style={{ fontSize: 13, marginBottom: 10 }}>Indo para: {destino}</Text>
            </View>
            <View style={{ backgroundColor: '#f3f3f3', borderRadius: 15, paddingTop: 15 }}>
                <ScrollView contentContainerStyle={{ padding: 13, paddingBottom: 320, }}>
                    {loading ? (
                        <SkeletonPlaceholder>
                            <View style={{ marginBottom: 10 }}>
                                <View style={{ height: 20, width: 150, marginBottom: 6, borderRadius: 4 }} />
                                <View style={{ height: 20, width: 250, marginBottom: 6, borderRadius: 4 }} />
                                <View style={{ height: 20, width: 200, borderRadius: 4 }} />
                            </View>
                        </SkeletonPlaceholder>
                    ) : trips.length > 0 ? (
                        <MockData trips={trips} />
                    ) : (
                        <View className='items-center justify-center bg-white p-7 rounded-lg shadow-md'>
                            <SvgSadCircle width={65} height={65} stroke="#fa582f"></SvgSadCircle>
                            <Text className='text-black text-[18px] font-bold mt-6'>Nenhuma viagem encontrada.</Text>
                            <Text className='text-black text-[15px] mt-4 mx-4'>Por favor, tente outra data ou destino mais próximo.</Text>
                        </View>
                    )}
                </ScrollView>
            </View>
        </SafeAreaView>
    );
};

export default SearchResultsScreen;
