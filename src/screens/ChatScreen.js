import React, { useState } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    FlatList, 
    StyleSheet, 
    ActivityIndicator, 
    KeyboardAvoidingView, 
    Platform 
} from 'react-native';

import { getChatbotResponse } from '../services/ChatbotAPI'; 

// --- Komponen MessageBubble ---
const MessageBubble = ({ message }) => {
    const isUser = message.sender === 'user';
    const isError = message.sender === 'bot' && message.text.startsWith('Error:');

    return (
        <View style={[
            styles.messageContainer,
            isUser ? styles.userMessageContainer : styles.botMessageContainer,
            isError && styles.errorMessageContainer
        ]}>
            <Text style={[isUser ? styles.userText : styles.botText, isError && styles.errorText]}>
                {message.text}
            </Text>
        </View>
    );
};

// --- Komponen Utama ChatScreen ---
const ChatScreen = () => {
    const [messages, setMessages] = useState([]); 
    const [inputMessage, setInputMessage] = useState(''); 
    const [isLoading, setIsLoading] = useState(false); 

    /**
     * Fungsi yang dipanggil saat tombol Kirim ditekan
     */
    const handleSend = async () => {
        const trimmedMessage = inputMessage.trim();
        if (!trimmedMessage || isLoading) return;

        setIsLoading(true);

        const userMessage = { id: Date.now(), text: trimmedMessage, sender: 'user' };

        // 1. Kosongkan input
        setInputMessage('');

        // 2. Dapatkan riwayat pesan terbaru (termasuk yang baru saja ditambahkan)
        let updatedMessages;
        setMessages(prev => {
            updatedMessages = [...prev, userMessage];
            return updatedMessages;
        });

        try {
            // 3. Panggil API dengan riwayat lengkap (updatedMessages)
            const botResponseText = await getChatbotResponse(updatedMessages);
            
            // 4. Tambahkan balasan bot
            const botMessage = { id: Date.now() + 1, text: botResponseText, sender: 'bot' };
            setMessages(prevMessages => [...prevMessages, botMessage]);

        } catch (error) {
            // Tangani error dari ChatbotAPI.js 
            console.error("Chat Error:", error.message);
            const errorMessage = { id: Date.now() + 1, text: `Error: ${error.message}`, sender: 'bot' };
            setMessages(prevMessages => [...prevMessages, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView 
            style={styles.container} 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
        >
            {/* Area Daftar Pesan */}
            <FlatList
                data={messages} // Cukup gunakan 'messages' karena inverted=true akan mengatur urutannya
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <MessageBubble message={item} />}
                contentContainerStyle={styles.messageList}
                inverted={true} // Membuat daftar pesan menumpuk dari bawah
            />

            {/* Indikator Loading */}
            {isLoading && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="small" color="#007AFF" />
                    <Text style={styles.loadingText}>Bot sedang mengetik...</Text>
                </View>
            )}

            {/* Area Input */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={inputMessage}
                    onChangeText={setInputMessage}
                    placeholder="Ketik pesan Anda..."
                    editable={!isLoading}
                    onSubmitEditing={handleSend}
                />
                <TouchableOpacity 
                    style={[styles.sendButton, (isLoading || !inputMessage.trim()) && styles.sendButtonDisabled]} 
                    onPress={handleSend} 
                    disabled={isLoading || !inputMessage.trim()}
                >
                    <Text style={styles.sendButtonText}>Kirim</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

export default ChatScreen;

// ------------------------------------------------------------------
// --- Styling (Gaya) ---
// ------------------------------------------------------------------

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', },
    messageList: { paddingVertical: 10, paddingHorizontal: 10, flexGrow: 1, justifyContent: 'flex-end', },
    messageContainer: { padding: 10, marginVertical: 4, borderRadius: 15, maxWidth: '80%', },
    userMessageContainer: { alignSelf: 'flex-end', backgroundColor: '#007AFF', borderBottomRightRadius: 5, },
    botMessageContainer: { alignSelf: 'flex-start', backgroundColor: '#e6e6e6', borderBottomLeftRadius: 5, },
    errorMessageContainer: { backgroundColor: '#FDD', },
    userText: { color: 'white', },
    botText: { color: 'black', },
    errorText: { color: '#D00', fontWeight: 'bold', },
    loadingContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 5, alignSelf: 'flex-start', },
    loadingText: { marginLeft: 8, color: '#666', fontStyle: 'italic', },
    inputContainer: { flexDirection: 'row', padding: 10, backgroundColor: 'white', borderTopWidth: 1, borderColor: '#ddd', alignItems: 'center', },
    input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 20, paddingHorizontal: 15, paddingVertical: Platform.OS === 'ios' ? 10 : 8, marginRight: 10, fontSize: 16, },
    sendButton: { paddingHorizontal: 15, paddingVertical: 10, backgroundColor: '#007AFF', borderRadius: 20, justifyContent: 'center', alignItems: 'center', },
    sendButtonDisabled: { backgroundColor: '#A0C6FF', },
    sendButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16, },
});