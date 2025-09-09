console.log("JSS.js file loaded successfully!"); // This confirms the file is loading

document.addEventListener('DOMContentLoaded', () => {
    // Heart trail hover effect
    const hoverables = document.querySelectorAll('.cute-hover');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            for (let i = 0; i < 3; i++) {
                const heart = document.createElement('div');
                heart.className = 'heart-trail';
                heart.innerHTML = '♡';

                const rect = el.getBoundingClientRect();
                const offsetX = e.clientX - rect.left;
                const offsetY = e.clientY - rect.top;

                heart.style.position = 'absolute';
                heart.style.left = `${offsetX}px`;
                heart.style.top = `${offsetY}px`;
                el.appendChild(heart);

                setTimeout(() => {
                    heart.remove();
                }, 1000);
            }
        });
    });


    document.addEventListener('DOMContentLoaded', function() {
        const dropdown = document.querySelector('.dropdown-header');
        const songList = document.querySelector('.song-list');
        const playlistBox = document.querySelector('.playlist-box');
        const vinyl = document.getElementById('vinyl');
        const audio = document.getElementById('vinyl-audio');
        const arm = document.querySelector('.turntable-arm');

        // Toggle dropdown
        dropdown.addEventListener('click', function(e) {
            e.stopPropagation();
            playlistBox.classList.toggle('active');
        });

        // Select song
        document.querySelectorAll('.song-list li').forEach(item => {
            item.addEventListener('click', function(e) {
                e.stopPropagation();
                const src = this.getAttribute('data-src');
                const songName = this.textContent.trim();
                audio.src = src;
                audio.load();

                document.querySelector('.current-song').textContent = songName;
                playlistBox.classList.remove('active');

                // Auto-play when song is selected
                vinyl.classList.add('playing');
                arm.style.transform = 'rotate(10deg)';
                audio.play().catch(err => {
                    alert("Please click somewhere on the page to allow playback.");
                });
            });
        });

        // Close dropdown if clicking elsewhere
        document.addEventListener('click', () => {
            playlistBox.classList.remove('active');
        });

        // Vinyl play toggle
        window.toggleVinylPlay = function() {
            if (!audio.src) {
                alert("Please select a song first!");
                playlistBox.classList.add('active');
                return;
            }

            if (vinyl.classList.contains('playing')) {
                vinyl.classList.remove('playing');
                audio.pause();
                arm.style.transform = 'rotate(-20deg)';
            } else {
                vinyl.classList.add('playing');
                audio.play().then(() => {
                    arm.style.transform = 'rotate(10deg)';
                }).catch(err => {
                    alert("Please interact with the page first!");
                });
            }
        };
    });


    // Virtual Pet Logic
    const pet = document.getElementById('virtual-pet');
    const status = document.getElementById('pet-status');

    if (pet) {
        // Click interaction
        pet.addEventListener('click', function() {
            // Bounce animation
            pet.classList.add('pet-clicked');
            setTimeout(() => pet.classList.remove('pet-clicked'), 500);

            // Change emoji
            const emojis = ['🐱', '😊', '😻', '🐾', '🌸'];
            pet.textContent = emojis[Math.floor(Math.random() * emojis.length)];

            // Show status message
            const messages = ['Purr!', 'Meow!', 'Nya~', '❤️'];
            status.textContent = messages[Math.floor(Math.random() * messages.length)];
            status.style.opacity = '1';
            setTimeout(() => status.style.opacity = '0', 2000);
        });

        // Auto-sleep if ignored
        setInterval(() => {
            if (!pet.classList.contains('pet-clicked')) {
                pet.textContent = '😴';
                status.textContent = 'Zzz...';
                status.style.opacity = '1';
                setTimeout(() => status.style.opacity = '0', 2000);
            }
        }, 20000);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('guestForm');
    const entries = document.getElementById('guestEntries');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('guestName').value.trim();
        const message = document.getElementById('guestMessage').value.trim();

        if (name && message) {
            const entry = document.createElement('div');
            entry.className = 'guest-entry';
            entry.innerHTML = `
                <div class="guest-name">${name}</div>
                <div class="guest-message">${message}</div>
                <div class="guest-time">${new Date().toLocaleString()}</div>
            `;

            entries.prepend(entry);
            form.reset();

            // Add cute animation
            entry.style.animation = 'fadeIn 0.5s ease-out';
        }
    });
});