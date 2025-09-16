import React from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import CustomIcon from './CustomIcon';

type TextInputWithIconProps = {
    icon: string;
    modal: string;
} & TextInputProps;

const TextInputWithIcon: React.FC<TextInputWithIconProps> = ({ icon, ...props }) => {
    return (
        <>
            <CustomIcon name={icon} size={15} color={props.modal} />
            <TextInput {...props} style={styles.input} />
        </>
    );
};

const styles = StyleSheet.create({
    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: '#000',
    }
});

export default TextInputWithIcon;
