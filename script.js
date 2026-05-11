document.addEventListener('DOMContentLoaded', function() {
    // Theme Management
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const savedTheme = localStorage.getItem('theme') || 'dark';

    // Initialize theme on page load
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }

    // Toast notification function
    function showToast(message) {
        let toast = document.querySelector('.app-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'app-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast.hideTimeout);
        toast.hideTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 1800);
    }

    // Toggle theme
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const currentTheme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', currentTheme);
        themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
        showToast(currentTheme === 'dark' ? 'Dark Mode Aktif' : 'Light Mode Aktif');
    });

    const messageInput = document.querySelector('.input-bawah input');
    const sendButton = document.querySelector('.pesan-kanan img');
    const chatHistory = document.querySelector('.chat-history');
    const contacts = document.querySelectorAll('.kotak-chat, .kotak-chat1');
    const contactListContainer = document.querySelector('.bungkus-chat');
    const kananImg = document.querySelector('.kanan-img');
    const isiChatUtama = document.querySelector('.isi-chat-utama');
    const searchInput = document.querySelector('.cari-input input');

    const autoReplies = ['iya', 'gak', 'y', 'tidak', 'gak tau', 'siap', 'apalah', 'gaje'];
    const outgoingCount = {};
    const replyThresholds = {};
    const replyTimers = {};
    let disableAutoReply = false;

    const leftTopIcons = document.querySelectorAll('.atas-icon img');
    const topAddButton = document.querySelector('.cari-img img');
    const rightTopIcons = document.querySelectorAll('.kanan-cari img');
    const quickAddButton = document.querySelector('.pesan-kiri img');
    const emojiButton = document.querySelector('.emot');

    // Profile data for each contact
    const profiles = {
        'Haikkal andifa': {
            name: 'Haikkal andifa',
            status: 'Online',
            bio: 'Ibu yang sabar dan suka bantu belajar.',
            phone: '+62 812-3456-7890',
            img: 'img/kanggalon.jpeg'
        },
        'Cello elo': {
            name: 'Cello elo',
            status: 'Terakhir online 5 menit yang lalu',
            bio: 'Ayah yang selalu siap memberi saran.',
            phone: '+62 811-2345-6789',
            img: 'img/kangwifi.jpg'
        },
        'Sepupu Roni': {
            name: 'Sepupu Roni',
            status: 'Online',
            bio: 'Kerja keras akan membawa hasil',
            phone: '+62 813-4567-8901',
            img: 'img/Kuli_Bangunan.jpg'
        },
        'Teman Budi': {
            name: 'Teman Budi',
            status: 'Terakhir online 1 jam yang lalu',
            bio: 'Teman kerja yang asik dan seru.',
            phone: '+62 814-5678-9012',
            img: 'img/1644946556275.jpg'
        },
        'Sepupu Siti': {
            name: 'Sepupu Siti',
            status: 'Terakhir online kemarin',
            bio: 'Sepupu dari pihak ibu, tinggal di kota.',
            phone: '+62 815-6789-0123',
            img: 'img/screenshot-20231016-182720-652d2ed9792a477bad29ba32.jpg'
        },
        'Teman Raka': {
            name: 'Teman Raka',
            status: 'Online',
            bio: 'Teman sekolah dulu, hobi bersama.',
            phone: '+62 816-7890-1234',
            img: 'img/0dff9cbaff06362efcb72a787af5eb99.jpg'
        },
        'Sepupu Hendra': {
            name: 'Sepupu Hendra',
            status: 'Terakhir online 30 menit yang lalu',
            bio: 'Sepupu dari pihak ayah, suka bersenda gurau.',
            phone: '+62 817-8901-2345',
            img: 'img/pakrt.jpg'
        },
        'Teman Yoga': {
            name: 'Teman Yoga',
            status: 'Online',
            bio: 'Teman main futsal dan gathering.',
            phone: '+62 818-9012-3456',
            img: 'img/mantan pak rt.jpeg'
        },
        'Sepupu Ningsih': {
            name: 'Sepupu Ningsih',
            status: 'Terakhir online 2 jam yang lalu',
            bio: 'Sepupu yang baik hati dan perhatian.',
            phone: '+62 819-0123-4567',
            img: 'img/iburt.jpeg'
        },
        'Teman Bobo': {
            name: 'Teman Bobo',
            status: 'Online',
            bio: 'Teman yang lincah dan penuh ide.',
            phone: '+62 820-1234-5678',
            img: 'img/kang pasir.jpg'
        },
        'Sepupu Imam': {
            name: 'Sepupu Imam',
            status: 'Terakhir online 1 jam yang lalu',
            bio: 'Sepupu yang cerdas dan berbakat.',
            phone: '+62 821-2345-6789',
            img: 'img/merbot.jpeg'
        },
        'Teman Adit': {
            name: 'Teman Adit',
            status: 'Online',
            bio: 'Teman yang selalu ada kabar seru.',
            phone: '+62 822-3456-7890',
            img: 'img/kangonar.jpeg'
        }
    };

    function showProfile(contactName) {
        const profile = profiles[contactName];
        if (!profile) return;

        const modal = document.querySelector('.profile-modal');
        const profileImg = modal.querySelector('.profile-img img');
        const profileName = modal.querySelector('.profile-name');
        const profileStatus = modal.querySelector('.profile-status');
        const profileBio = modal.querySelector('.profile-bio');
        const profilePhone = modal.querySelector('.profile-phone');

        profileImg.src = profile.img;
        profileName.textContent = profile.name;
        profileStatus.textContent = profile.status;
        profileBio.textContent = profile.bio;
        profilePhone.textContent = profile.phone;

        modal.style.display = 'flex';
    }

    function closeProfileModal() {
        const modal = document.querySelector('.profile-modal');
        modal.style.display = 'none';
    }

    function handleIconClick(name) {
        switch (name) {
            case 'search':
                searchInput.focus();
                showToast('Cari kontak...');
                break;
            case 'add':
                if (activeContact) {
                    messageInput.focus();
                    showToast('Tambah lampiran/obrolan belum tersedia');
                } else {
                    showToast('Pilih kontak dulu untuk mengobrol');
                }
                break;
            case 'emoji':
                messageInput.value += '😀';
                messageInput.focus();
                break;
            default:
                showToast('Fungsi belum aktif di demo ini');
        }
    }

    function getRandomThreshold() {
        return Math.floor(Math.random() * 2) + 2; // 2 sampai 3
    }

    function initContactReplyState(contactName) {
        const history = chatHistories[contactName] || [];
        let count = 0;
        for (let i = history.length - 1; i >= 0; i--) {
            if (history[i].outgoing) count += 1;
            else break;
        }
        outgoingCount[contactName] = count;
        if (!replyThresholds[contactName]) {
            replyThresholds[contactName] = getRandomThreshold();
        }
        if (!disableAutoReply && outgoingCount[contactName] >= replyThresholds[contactName]) {
            triggerAutoReply(contactName);
        }
    }

    function getTodayLabel() {
        return 'Hari ini';
    }

    function getRandomReply() {
        return autoReplies[Math.floor(Math.random() * autoReplies.length)];
    }

    function createTypingBubble() {
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble typing';

        const dots = document.createElement('div');
        dots.className = 'typing-dots';

        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('span');
            dot.className = 'typing-dot';
            dots.appendChild(dot);
        }

        bubble.appendChild(dots);
        return bubble;
    }

    function triggerAutoReply(contactName) {
        if (disableAutoReply) return;
        if (replyTimers[contactName]) return;
        const typingBubble = createTypingBubble();
        chatHistory.appendChild(typingBubble);
        chatHistory.scrollTop = chatHistory.scrollHeight;

        const delay = 1200 + Math.random() * 1000;
        replyTimers[contactName] = setTimeout(() => {
            typingBubble.remove();
            insertTodayHeaderIfNeeded();
            const replyCount = Math.floor(Math.random() * 2) + 1;
            const timeStamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            if (!chatHistories[contactName]) chatHistories[contactName] = [];

            for (let i = 0; i < replyCount; i++) {
                const replyText = getRandomReply();
                const replyBubble = document.createElement('div');
                replyBubble.className = 'chat-bubble';

                const messageText = document.createElement('span');
                messageText.textContent = replyText;
                const timeBubble = document.createElement('span');
                timeBubble.className = 'time';
                timeBubble.textContent = timeStamp;

                replyBubble.appendChild(messageText);
                replyBubble.appendChild(timeBubble);
                chatHistory.appendChild(replyBubble);

                chatHistories[contactName].push({
                    text: replyText,
                    date: getTodayLabel(),
                    time: timeStamp,
                    outgoing: false
                });
                updateContactPreview(contactName, replyText, timeStamp, false);
            }

            chatHistory.scrollTop = chatHistory.scrollHeight;
            outgoingCount[contactName] = 0;
            replyThresholds[contactName] = getRandomThreshold();
            delete replyTimers[contactName];
        }, delay);
    }

    // Disable input initially
    messageInput.disabled = true;
    sendButton.style.opacity = '0.5';
    sendButton.style.pointerEvents = 'none';

    // Chat histories for each contact
    const chatHistories = {
        'Haikkal andifa': [
            { text: 'Ma, aku lagi belajar HTML CSS JS nih.', date: 'Kemarin', time: '10:00', outgoing: true },
            { text: 'Wah keren, mulai dari mana?', date: 'Kemarin', time: '10:02', outgoing: false },
            { text: 'Aku masih bingung struktur HTML sama layout CSS.', date: 'Kemarin', time: '10:05', outgoing: true },
            { text: 'HTML itu kerangka, CSS itu styling, terus JS untuk interaksi.', date: 'Kemarin', time: '10:08', outgoing: false },
            { text: 'Oh gitu ya, aku butuh contoh sederhana buat form dan tombol.', date: 'Kemarin', time: '10:12', outgoing: true },
            { text: 'Nanti aku bantu belajarnya step by step ya.', date: 'Kemarin', time: '10:15', outgoing: false }
        ],
        'Cello elo': [
            { text: 'Bro, malem ini main ML yuk, kapan lu free?', date: '2 hari yang lalu', time: '20:00', outgoing: false },
            { text: 'Woi, boleh dong. Loko anjir, kapan mainnya?', date: '2 hari yang lalu', time: '20:02', outgoing: true },
            { text: 'Besok setiap malem, apalah, biar rank naik bareng.', date: '2 hari yang lalu', time: '20:05', outgoing: false },
            { text: 'Sip bro, gue siapin hero meta, wey. Main 3-4 game terus.', date: '2 hari yang lalu', time: '20:07', outgoing: true },
            { text: 'Woi, ajakin aja semua, kita ngepush rank tiap hari.', date: 'Kemarin', time: '19:30', outgoing: false },
            { text: 'Oke bro, hari ini habis maghrib, apalah kita gas. Jangan telat.', date: 'Kemarin', time: '19:32', outgoing: true },
            { text: 'Mantap, setiap hari ML ya, bro. Kalau belang lagi, gue kabarin live.', date: 'Kemarin', time: '19:35', outgoing: false }
        ],
        'Sepupu Roni': [
            { text: 'Ron, proyeknya sudah selesai?', date: '2 hari yang lalu', time: '09:00', outgoing: false },
            { text: 'Hampir selesai, tinggal finishing', date: '2 hari yang lalu', time: '09:05', outgoing: true },
            { text: 'Kerja keras membawa hasil ya', date: '2 hari yang lalu', time: '09:10', outgoing: false },
            { text: 'Iyalah haha', date: '2 hari yang lalu', time: '09:12', outgoing: true },
            { text: 'Nanti kalau selesai ajak jalan', date: 'Hari ini', time: '10:15', outgoing: false },
            { text: 'Kerja keras akan membawa hasil', date: 'Hari ini', time: '10:20', outgoing: true }
        ],
        'Teman Budi': [
            { text: 'Budi, udah pulang kerja?', date: '3 hari yang lalu', time: '14:00', outgoing: false },
            { text: 'Baru aja, capek parah', date: '3 hari yang lalu', time: '14:05', outgoing: true },
            { text: 'Istirahat dulu nanti jalan', date: '3 hari yang lalu', time: '14:10', outgoing: false },
            { text: 'Oke, nanti sore aku siap', date: '3 hari yang lalu', time: '14:15', outgoing: true },
            { text: 'Yuk nanti malam jalan-jalan', date: 'Kemarin', time: '15:00', outgoing: false },
            { text: 'Yuk nanti malam jalan-jalan', date: 'Kemarin', time: '15:02', outgoing: true },
            { text: 'Tempat biasa ya', date: 'Kemarin', time: '15:05', outgoing: false }
        ],
        'Sepupu Siti': [
            { text: 'Hai Siti, apa kabar?', date: '1 minggu yang lalu', time: '11:00', outgoing: false },
            { text: 'Baik, lama gak komunikasi', date: '1 minggu yang lalu', time: '11:05', outgoing: true },
            { text: 'Iya nih, sibuk kerja', date: '1 minggu yang lalu', time: '11:10', outgoing: false },
            { text: 'Wah kabar dari kota, sudah lama gak nongol', date: '30 April 2024', time: '10:00', outgoing: false },
            { text: 'Nanti kalau libur pulang kampung', date: '30 April 2024', time: '10:05', outgoing: true }
        ],
        'Teman Raka': [
            { text: 'Raka, gimana yang kemaren?', date: '2 minggu yang lalu', time: '13:00', outgoing: false },
            { text: 'Oke aja kok, santai', date: '2 minggu yang lalu', time: '13:05', outgoing: true },
            { text: 'Wah asik lah', date: '2 minggu yang lalu', time: '13:10', outgoing: false },
            { text: 'Jadi ikut lomba gak?', date: '29 April 2024', time: '14:00', outgoing: false },
            { text: 'Jadi ikut lomba gak?', date: '29 April 2024', time: '14:05', outgoing: true }
        ],
        'Sepupu Hendra': [
            { text: 'Hen, besok ada acara?', date: '2 minggu yang lalu', time: '07:00', outgoing: false },
            { text: 'Iya ada, di rumahnya', date: '2 minggu yang lalu', time: '07:05', outgoing: true },
            { text: 'Jam berapa mulainya?', date: '2 minggu yang lalu', time: '07:08', outgoing: false },
            { text: 'Sore aja, santai', date: '2 minggu yang lalu', time: '07:10', outgoing: true },
            { text: 'Besok ada acara keluarga di rumahnya', date: '20 April 2024', time: '08:00', outgoing: false },
            { text: 'Siap datang hehe', date: '20 April 2024', time: '08:05', outgoing: true }
        ],
        'Teman Yoga': [
            { text: 'Yoga, mau main futsal?', date: '3 minggu yang lalu', time: '12:00', outgoing: false },
            { text: 'Boleh, kapan?', date: '3 minggu yang lalu', time: '12:05', outgoing: true },
            { text: 'Minggu depan?', date: '3 minggu yang lalu', time: '12:08', outgoing: false },
            { text: 'OK fix, pastikan ya', date: '3 minggu yang lalu', time: '12:10', outgoing: true },
            { text: 'Main futsal minggu depan yuk', date: '18 April 2024', time: '12:00', outgoing: false },
            { text: 'Siap coy', date: '18 April 2024', time: '12:10', outgoing: true }
        ],
        'Sepupu Ningsih': [
            { text: 'Ning, gimana kabar?', date: '1 bulan yang lalu', time: '08:00', outgoing: false },
            { text: 'Baik aja alhamdulillah', date: '1 bulan yang lalu', time: '08:05', outgoing: true },
            { text: 'Lama gak dengar kabar', date: '1 bulan yang lalu', time: '08:10', outgoing: false },
            { text: 'Maaf sibuk banget', date: '1 bulan yang lalu', time: '08:12', outgoing: true },
            { text: 'Gimana kabar? Lama gak komunikasi', date: '14 April 2024', time: '09:00', outgoing: false },
            { text: 'Baik aja, nanti kita ngobrol', date: '14 April 2024', time: '09:05', outgoing: true }
        ],
        'Teman Bobo': [
            { text: 'Bo, ada kabar?', date: '2 bulan yang lalu', time: '11:00', outgoing: false },
            { text: 'Ada nih, bagus bagus', date: '2 bulan yang lalu', time: '11:05', outgoing: true },
            { text: 'Cerita dong', date: '2 bulan yang lalu', time: '11:10', outgoing: false },
            { text: 'Nanti di chat aja panjang', date: '2 bulan yang lalu', time: '11:15', outgoing: true },
            { text: 'Yaudah kapan?', date: '2 bulan yang lalu', time: '11:20', outgoing: false },
            { text: 'Besok sore', date: '2 bulan yang lalu', time: '11:22', outgoing: true },
            { text: 'Siap ada yang aku ceritain', date: '12 Feb 2024', time: '09:00', outgoing: true }
        ],
        'Sepupu Imam': [
            { text: 'Im, sudah lihat?', date: '3 bulan yang lalu', time: '16:00', outgoing: false },
            { text: 'Sudah, bagus ya', date: '3 bulan yang lalu', time: '16:05', outgoing: true },
            { text: 'Ayo kita bicarain', date: '1 Jan 2024', time: '16:00', outgoing: false },
            { text: 'Btw yang kemaren gimana si', date: '1 Jan 2024', time: '16:05', outgoing: true }
        ],
        'Teman Adit': [
            { text: 'Adit, kabar apa?', date: '4 bulan yang lalu', time: '13:00', outgoing: false },
            { text: 'Kabar gembira hehe', date: '4 bulan yang lalu', time: '13:05', outgoing: true },
            { text: 'Apa itu?', date: '12 Des 2023', time: '13:00', outgoing: false },
            { text: 'Ada kabar menarik untuk kamu', date: '12 Des 2023', time: '13:05', outgoing: true }
        ]
    };

    let activeContact = null;

    function createDateHeader(label) {
        const header = document.createElement('div');
        header.className = 'date-header';
        const span = document.createElement('span');
        span.textContent = label;
        header.appendChild(span);
        return header;
    }

    function loadChatHistory(contactName) {
        chatHistory.innerHTML = '';
        const history = chatHistories[contactName] || [];
        let lastDate = null;

        history.forEach((msg, index) => {
            if (msg.date && msg.date !== lastDate) {
                const dateLabel = createDateHeader(msg.date);
                chatHistory.appendChild(dateLabel);
                lastDate = msg.date;
            }

            const messageBubble = document.createElement('div');
            messageBubble.className = `chat-bubble ${msg.outgoing ? 'outgoing' : ''}`;

            let displayText = msg.text;
            if (msg.outgoing) {
                const hasReply = history.slice(index + 1).some(m => !m.outgoing);
                displayText = hasReply ? `✔✔ ${msg.text}` : `✔ ${msg.text}`;
            }

            const messageText = document.createElement('span');
            messageText.textContent = displayText;

            const timeStamp = document.createElement('span');
            timeStamp.className = 'time';
            timeStamp.textContent = msg.time;

            messageBubble.appendChild(messageText);
            messageBubble.appendChild(timeStamp);
            chatHistory.appendChild(messageBubble);
        });
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function moveContactToTop(contactName) {
        if (!contactListContainer) return;
        const contactElement = Array.from(contacts).find(contact => {
            return contact.querySelector('.chat-text h3').textContent === contactName;
        });
        if (contactElement) {
            contactListContainer.insertBefore(contactElement, contactListContainer.firstChild);
        }
    }

    function updateContactPreview(contactName, lastText, lastTime, outgoing) {
        contacts.forEach(contact => {
            const name = contact.querySelector('.chat-text h3').textContent;
            if (name !== contactName) return;

            const preview = contact.querySelector('.chat-text p');
            const timeElement = contact.querySelector('.chat-waktu p');
            if (preview) preview.textContent = outgoing ? `✔ ${lastText}` : lastText;
            if (timeElement) timeElement.textContent = lastTime;
        });
        moveContactToTop(contactName);
    }

    function insertTodayHeaderIfNeeded() {
        const existingTodayHeader = Array.from(chatHistory.querySelectorAll('.date-header')).some(header =>
            header.textContent.trim() === 'Hari ini'
        );
        if (!existingTodayHeader) {
            chatHistory.appendChild(createDateHeader('Hari ini'));
        }
    }

    function selectContact(contactElement) {
        // Remove active class from all contacts
        contacts.forEach(c => c.classList.remove('active'));
        contactElement.classList.add('active');

        // Get contact name
        const contactName = contactElement.querySelector('.chat-text h3').textContent;
        activeContact = contactName;
        initContactReplyState(contactName);

        // Update right header
        const imgSrc = contactElement.querySelector('.chat-img img').src;
        const name = contactName;
        kananImg.innerHTML = `
            <div class="img-img">
                <img src="${imgSrc}" alt="">
            </div>
            <h3>${name}</h3>
        `;

        // Load chat history
        loadChatHistory(contactName);

        // Enable input
        messageInput.disabled = false;
        sendButton.style.opacity = '1';
        sendButton.style.pointerEvents = 'auto';
        messageInput.focus();
    }

    // Add click event to contacts
    contacts.forEach(contact => {
        contact.addEventListener('click', () => selectContact(contact));
        const img = contact.querySelector('.chat-img img');
        img.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering contact select
            const contactName = contact.querySelector('.chat-text h3').textContent;
            showProfile(contactName);
        });
    });

    // Close modal when clicking outside
    document.addEventListener('click', (e) => {
        const modal = document.querySelector('.profile-modal');
        if (modal && e.target === modal) {
            closeProfileModal();
        }
    });

    // Close modal button
    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeProfileModal);
    }

    // Search contacts
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();

        contacts.forEach(contact => {
            const name = contact.querySelector('.chat-text h3').textContent.toLowerCase();
            const preview = contact.querySelector('.chat-text p').textContent.toLowerCase();
            const match = name.includes(searchTerm) || preview.includes(searchTerm);
            contact.style.display = match ? 'flex' : 'none';
        });
    });

    // Icon and button click handlers
    leftTopIcons.forEach(icon => icon.addEventListener('click', () => handleIconClick('default')));
    topAddButton.addEventListener('click', () => handleIconClick('add'));
    rightTopIcons.forEach(icon => icon.addEventListener('click', () => handleIconClick('default')));
    quickAddButton.addEventListener('click', () => handleIconClick('add'));
    emojiButton.addEventListener('click', () => handleIconClick('emoji'));

    function sendMessage() {
        if (!activeContact) return;
        const message = messageInput.value.trim();
        if (message === '') return;

        disableAutoReply = true;
        Object.values(replyTimers).forEach(timer => clearTimeout(timer));
        for (const key in replyTimers) delete replyTimers[key];

        // Create message bubble
        insertTodayHeaderIfNeeded();

        const messageBubble = document.createElement('div');
        messageBubble.className = 'chat-bubble outgoing';

        const messageText = document.createElement('span');
        messageText.textContent = `✔ ${message}`;

        const timeStamp = document.createElement('span');
        timeStamp.className = 'time';
        timeStamp.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

        messageBubble.appendChild(messageText);
        messageBubble.appendChild(timeStamp);

        // Add to chat history
        chatHistory.appendChild(messageBubble);

        // Save to history
        if (!chatHistories[activeContact]) chatHistories[activeContact] = [];
        chatHistories[activeContact].push({
            text: message,
            date: getTodayLabel(),
            time: timeStamp.textContent,
            outgoing: true
        });

        outgoingCount[activeContact] = (outgoingCount[activeContact] || 0) + 1;
        if (!replyThresholds[activeContact]) replyThresholds[activeContact] = getRandomThreshold();
        if (!disableAutoReply && outgoingCount[activeContact] >= replyThresholds[activeContact]) {
            triggerAutoReply(activeContact);
        }

        updateContactPreview(activeContact, message, timeStamp.textContent, true);

        // Clear input
        messageInput.value = '';

        // Scroll to bottom
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    // Send on Enter key
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Send on button click
    sendButton.addEventListener('click', sendMessage);
});