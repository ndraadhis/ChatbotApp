import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MessageBubble = ({ message }) => {
    // Tentukan apakah pengirim adalah pengguna saat ini
    const isUser = message.sender === 'user';

    return (
        <View style={[
            styles.messageContainer,
            // Terapkan gaya spesifik berdasarkan pengirim
            isUser ? styles.userMessageContainer : styles.botMessageContainer
        ]}>
            <Text style={isUser ? styles.userText : styles.botText}>
                {message.text}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    messageContainer: {
        padding: 10,
        marginVertical: 4,
        borderRadius: 15,
        maxWidth: '80%', // Batasi lebar bubble
    },
    userMessageContainer: {
        alignSelf: 'flex-end', // Posisikan di kanan
        backgroundColor: '#007AFF',
        borderBottomRightRadius: 5,
    },
    botMessageContainer: {
        alignSelf: 'flex-start', // Posisikan di kiri
        backgroundColor: '#e6e6e6',
        borderBottomLeftRadius: 5,
    },
    userText: {
        color: 'white',
    },
    botText: {
        color: 'black',
    },
});

export default MessageBubble;