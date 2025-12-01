// src/services/ChatbotAPI.js

// PERINGATAN KRITIS: GANTI URL ini dengan URL Proxy Anda yang AMAN!
const PROXY_ENDPOINT = 'https://ChatbotApp.app/api/chat'; 

/**
 * Mengirim riwayat pesan lengkap ke endpoint Proxy yang aman.
 * @param {Array<Object>} conversationHistory - Riwayat pesan lengkap (user dan bot) untuk konteks.
 * @returns {Promise<string>} Balasan teks dari bot.
 * @throws {Error} Jika panggilan API gagal.
 */
// FIX: Menambahkan = [] sebagai nilai default
export const getChatbotResponse = async (conversationHistory = []) => { 
    
    // Mempersiapkan payload (memetakan sender: 'user'/'bot' ke role: 'user'/'assistant')
    const messagesPayload = conversationHistory.map(msg => ({ 
        role: msg.sender === 'user' ? 'user' : 'assistant', 
        content: msg.text 
    }));
    
    const systemPrompt = { role: "system", content: "Anda adalah asisten AI yang ramah dan sangat membantu." };

    try {
        const response = await fetch(PROXY_ENDPOINT, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                messages: [systemPrompt, ...messagesPayload],
            }),
        });

        if (!response.ok) {
            const errorBody = await response.json();
            throw new Error(`Proxy error: ${response.status} - ${errorBody.error?.message || response.statusText}`);
        }

        const data = await response.json();
        const botResponseText = data.choices?.[0]?.message?.content;

        if (!botResponseText) {
            throw new Error("Respons dari proxy tidak valid atau kosong.");
        }
        
        return botResponseText;

    } catch (error) {
        // Melemparkan error yang ditangkap (network, parsing, dll.)
        throw new Error(`Koneksi gagal: ${error.message}`);
    }
};