document.addEventListener('DOMContentLoaded', () => {
    const welcomePage = document.getElementById('welcome-page');
    const mainPage = document.getElementById('main-page');
    const nameInput = document.getElementById('name-input');
    const okBtn = document.getElementById('ok-btn');
    const namaUserSpan = document.getElementById('nama-user');
    const chatMessages = document.getElementById('chat-messages');
    const chatButtonsContainer = document.getElementById('chat-buttons');
    const lanjutBtn = document.getElementById('lanjut-btn');
    const loveButtonsContainer = document.getElementById('love-buttons-container');
    const loveBtns = document.querySelectorAll('.love-btn');
    const modalPopup = document.getElementById('modal-popup');
    const modalText = document.getElementById('modal-text');
    const modalOptions = document.getElementById('modal-options');
    const backgroundMusic = document.getElementById('background-music');

    // --- PENTING: GANTI DENGAN NOMOR WHATSAPP KAMU DI SINI ---
    const myWhatsappNumber = "6282131867805"; // Ganti dengan nomor Anda yang benar
    // --- AKHIR PENGATURAN NOMOR ---

    let userName = '';
    let messageIndex = 0;
    let loveCount = 0;

    const messages = [
        "Aku ada sesuatu nih 😊",
        "Klik 4 LOVE ❤️ di Bawah!",
        "Tunggu...",
        "Cieee..",
        "Lagi Ulang Tahun Nih 😄",
        "Happy Birthday, [name]! 🥳",
        "Nambah tua aja ya, hehe ><",
        "Moga panjang umur biar tiap tahun bisa mabar sama aku wkkwk 😂",
        "Sehat selalu ya!",
    ];

    const popups = {
        question1: {
            text: "Mel Mau Kado Gak Nih? 😉❤️",
            options: [
                { text: "Mau", action: 'modal_mau' },
                { text: "Engga", action: 'modal_engga' }
            ]
        },
        modal_mau: {
            text: "Gajadi deh soalnya kamu terlalu sempurna wleee 🤪",
            options: [
                { text: "OK!", action: 'close' }
            ]
        },
        modal_engga: {
            text: "Canda wkkwk :V",
            options: [
                { text: "OK!", action: 'close' }
            ]
        },
        final: {
            text: "Happy Level Up Day!! 🎉🥳",
            options: [
                { text: "OK", action: "whatsapp" } // Ubah aksi di sini
            ]
        }
    };

    function showNextMessage() {
        if (messageIndex < messages.length) {
            const messageText = messages[messageIndex].replace('[name]', userName);
            const messageElement = document.createElement('div');
            messageElement.classList.add('chat-message');
            messageElement.textContent = messageText;
            chatMessages.appendChild(messageElement);
            
            chatMessages.scrollTop = chatMessages.scrollHeight;

            setTimeout(() => {
                messageElement.classList.add('show');
            }, 100);

            messageIndex++;

            if (messageText.includes('Aku ada sesuatu nih')) {
                showButton('lanjut-btn');
            } else if (messageText.includes('Klik 4 LOVE')) {
                showLoveButtons();
            } else if (messageText.includes('Sehat selalu ya!')) {
                showButton('lanjut-btn', 'Lanjut');
            } else {
                 setTimeout(showNextMessage, 1500);
            }
        } else {
             showModal('final'); // Langsung tampilkan pop-up final
        }
    }

    function showButton(buttonId, text) {
        chatButtonsContainer.classList.remove('hidden');
        lanjutBtn.classList.remove('hidden');
        lanjutBtn.textContent = text;
        loveButtonsContainer.classList.add('hidden');
    }

    function showLoveButtons() {
        chatButtonsContainer.classList.remove('hidden');
        lanjutBtn.classList.add('hidden');
        loveButtonsContainer.classList.remove('hidden');
    }

    function showModal(popupName) {
        const popup = popups[popupName];
        if (!popup) return;

        modalText.innerHTML = `<p>${popup.text}</p>`;
        modalOptions.innerHTML = '';
        
        popup.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option.text;
            button.classList.add('modal-btn');
            if (option.text === 'Mau') {
                button.classList.add('mau-btn');
            } else if (option.text === 'Engga') {
                button.classList.add('engga-btn');
            } else {
                 button.classList.add('ok-btn');
            }

            button.addEventListener('click', () => {
                handleModalAction(option.action);
            });
            modalOptions.appendChild(button);
        });

        modalPopup.classList.remove('hidden');
    }

    function handleModalAction(action) {
        if (action === 'close') {
            modalPopup.classList.add('hidden');
        } else if (action === 'modal_mau') {
            showModal('modal_mau');
        } else if (action === 'modal_engga') {
            showModal('modal_engga');
        } else if (action === 'whatsapp') {
            modalPopup.classList.add('hidden');
            setTimeout(() => {
                 const finalMessage = `Makasii udah ngucapin ${userName} ultah ><`;
                 const whatsappUrl = `https://api.whatsapp.com/send?phone=${myWhatsappNumber}&text=${encodeURIComponent(finalMessage)}`;
                 window.open(whatsappUrl, '_blank');
            }, 500);
        }
    }

    okBtn.addEventListener('click', () => {
        userName = nameInput.value.trim() || 'Mel';
        namaUserSpan.textContent = userName;
        welcomePage.classList.add('hidden');
        mainPage.classList.remove('hidden');
        backgroundMusic.play().catch(e => console.error("Gagal memutar audio:", e));
        setTimeout(showNextMessage, 1000);
    });

    lanjutBtn.addEventListener('click', () => {
        if (messageIndex < messages.length) {
            chatButtonsContainer.classList.add('hidden');
            showNextMessage();
        } else {
            showModal('question1');
        }
    });

    loveBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!btn.classList.contains('clicked')) {
                btn.classList.add('clicked');
                loveCount++;
            }
            if (loveCount >= 4) {
                loveButtonsContainer.classList.add('hidden');
                setTimeout(showNextMessage, 500);
            }
        });
    });

    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            okBtn.click();
        }
    });
});