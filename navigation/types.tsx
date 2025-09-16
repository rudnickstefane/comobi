import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

export type RootStackParamList = {
    Home: undefined;
    TravelOptions: undefined;
    Bus: undefined;
    SearchResults: { origem: string; destino: string; ida: string; volta?: string; };
    SeatSelection: { tripId: number, price: number, origem: string, destino: string, departure: string, company_logos: string };
};

export type RootStackNavigationProp<T extends keyof RootStackParamList> = StackNavigationProp<
    RootStackParamList,
    T
>;

export type RootRouteProp<T extends keyof RootStackParamList> = RouteProp<RootStackParamList, T>;
