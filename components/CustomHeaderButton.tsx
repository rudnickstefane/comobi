// components/HeaderButton.tsx
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet } from 'react-native';
import { HeaderButton, HeaderButtonProps, HeaderButtons, Item } from 'react-navigation-header-buttons';

const CustomHeaderButton = (props: HeaderButtonProps) => {
    return (
        <HeaderButton
            {...props}
            IconComponent={Ionicons}
            iconSize={20}
            color="#fff"
            style={styles.button}
        />
    );
};

const styles = StyleSheet.create({
    button: {
        marginRight: -13,
    },
});

export const HeaderButtonItems = () => (
    <HeaderButtons HeaderButtonComponent={CustomHeaderButton}>
        <Item title="menu" iconName="ellipsis-vertical" onPress={() => alert('Menu opened!')} />
    </HeaderButtons>
);

export default CustomHeaderButton;
