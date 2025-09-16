import { Feather } from '@expo/vector-icons';
import React from 'react';

type CustomIconProps = {
    name: string;
    size: number;
    color: string;
    onPress?: () => void;
}

const CustomIcon: React.FC<CustomIconProps> = ({ name, size, color, onPress }) => {
    return <Feather name={name as any} size={size as any} color={color as any} onPress={onPress} />;
};

export default CustomIcon;
