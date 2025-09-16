export type CityModalProps = {
    visible: boolean;
    cities: string[];
    onClose: () => void;
    onSelectCity: (city: string) => void;
    cityType: 'origem' | 'destino';
};