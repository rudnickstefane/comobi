import { styled } from 'nativewind';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import CustomIcon from './CustomIcon';

interface CustomButtonProps {
    name: string;
    title: string;
    onPress: () => void;
    style?: string;
}

const CustomButton = ({ title, onPress, style, name }: CustomButtonProps) => {
    const StyledTouchableOpacity = styled(TouchableOpacity);
    return (
        <StyledTouchableOpacity className={`flex-row justify-center p-4 rounded-lg ${style}`} onPress={onPress}>
            <CustomIcon name={name} size={20} color="white" />
            <Text className="text-white text-center ml-2 text-[15px]">{title}</Text>
        </StyledTouchableOpacity>
    );
};

export default CustomButton;
