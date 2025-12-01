import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const SendButton = ({ onPress, disabled }) => {
    return (
        <TouchableOpacity 
            style={[
                styles.sendButton, 
                // Terapkan gaya disabled jika properti disabled bernilai true
                disabled && styles.sendButtonDisabled 
            ]} 
            onPress={onPress} 
            disabled={disabled}
        >
            <Text style={styles.sendButtonText}>Kirim</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    sendButton: {
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: '#007AFF',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendButtonDisabled: {
        backgroundColor: '#A0C6FF', // Warna lebih terang saat disabled
        opacity: 0.7,
    },
    sendButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default SendButton;