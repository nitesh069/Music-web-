    // DOM Elements
        const navbar = document.getElementById('navbar');
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        const sectionTitles = document.querySelectorAll('.section-title');
        const categoryCards = document.querySelectorAll('.category-card');
        const artistCards = document.querySelectorAll('.artist-card');
        const subscribeForm = document.querySelector('.subscribe-form');
        const playPauseBtn = document.querySelector('.play-pause');
        const albumArt = document.querySelector('.album-art');
        const albumImg = document.querySelector('.album-img');
        const progressBar = document.querySelector('.progress-bar');
        const progress = document.querySelector('.progress');
        const currentTimeEl = document.querySelector('.current-time');
        const totalTimeEl = document.querySelector('.total-time');
        const playlistItems = document.querySelectorAll('.playlist-item');
        const prevBtn = document.querySelector('.prev');
        const nextBtn = document.querySelector('.next');
        const audioPlayer = document.getElementById('audioPlayer');
        
        // Music player state
        let isPlaying = false;
        let currentTrack = 0;
        let progressInterval;
        
        // Track data with real audio URLs
        const tracks = [
            {
                title: '  Kailash Kher - Piya Ghar Aavenge',
                artist: 'Kailash Kher',
                duration: '4:38',
                audioSrc: 'Piya Ghar Aavenge.mp3',
                albumArt: 'https://dailymusicroll.s3.us-west-2.amazonaws.com/wp-content/uploads/2025/07/07155624/504295095_18512497918024296_5251738657346125633_n-e1751884210242-665x365.jpg'
            },
            {
                title: 'Wavy',
                artist: 'Karan Aujla',
                duration: '2:11',
                audioSrc: 'Wavy - Karan Aujla.mp3',
                albumArt: 'https://c.ndtvimg.com/2025-08/dep6vtmg_karan-aujla_625x300_25_August_25.jpg?im=FeatureCrop,algorithm=dnn,width=545,height=307'
            },
            {
                title: 'For A Reason',
                artist: 'Karan Aujla',
                duration: '3:00',
                audioSrc: 'For A Reason - Karan Aujla.mp3',
                albumArt: 'https://upload.wikimedia.org/wikipedia/commons/7/76/Karan_Aujla_2020.jpg'
            },
            {
                title: '2Numbari',
                artist: 'Masoom Sharma',
                duration: '3:48',
                audioSrc: '2_Numbari_1.mp3',
                albumArt: 'https://imgeng.jagran.com/images/2025/03/17/article/image/masoom-sharma-controversy-1742236019450.webp'
            },
            {
                title: 'Wo Noor',
                artist: 'A P Dhillon',
                duration: '3:19',
                audioSrc: 'Wo_Noor.mp3',
                albumArt: 'https://resources.tidal.com/images/36037aee/6132/406a/86c9/4ec5f5086ab1/750x750.jpg'
            },
            {
                title: 'O Mahi Dunki',
                artist: 'Arijit Singh',
                duration: '3:53',
                audioSrc: 'O Maahi Dunki 128 Kbps.mp3',
                albumArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStqfcy_ks2foasxgED598eq2djH142d6_TsA&s'
            },
            {
                title: 'Khayaal',
                artist: 'Talwiinder',
                duration: '2:42',
                audioSrc: 'Khayaal Talwiinder 128 Kbps.mp3',
                albumArt: 'https://i.scdn.co/image/ab6761610000e5eb1b41d98a6831d076c45e1d88'
            },

             {
                title: 'Russian Bandana',
                artist: 'Dhanda Nyoliwala',
                duration: '3:17',
                audioSrc: 'Russian Bandana Dhanda Nyoliwala 128 Kbps.mp3',
                albumArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEALekRsq-va_c3RqEQ2O0ya5zopvEgq2_gA&s'    
            },
            {
                title: 'Haye Mera Dil',
                artist: 'Yo Yo Honey Singh',
                duration: '3:31',
                audioSrc: 'Haye Mera Dil - Yo Yo Honey Singh.mp3',
                albumArt: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Yo_Yo_Honey_Singh_%282014%29_04.jpg'
            },
            {
                title: 'One Love',
                artist: 'Shubh',
                duration: '2:39',
                audioSrc: 'One Love - Shubh.mp3',
                albumArt: 'https://static.toiimg.com/thumb/msid-121951518,imgsize-43970,width-400,resizemode-4/shubh.jpg'
            }
        ];

        // Scroll event for navbar
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Animate elements on scroll
            animateOnScroll(sectionTitles);
            animateOnScroll(categoryCards);
            animateOnScroll(artistCards);
            animateOnScroll([subscribeForm]);
        });
        
        // Mobile menu toggle
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
        
        // Play/Pause functionality
        playPauseBtn.addEventListener('click', () => {
            if (isPlaying) {
                pauseTrack();
            } else {
                playTrack();
            }
        });
        
        // Play track function
        function playTrack() {
            isPlaying = true;
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            albumArt.classList.add('playing');
            
            // Play the audio
            audioPlayer.play();
            
            // Update progress bar
            progressInterval = setInterval(() => {
                updateProgress();
            }, 1000);
        }
        
        // Pause track function
        function pauseTrack() {
            isPlaying = false;
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            albumArt.classList.remove('playing');
            
            // Pause the audio
            audioPlayer.pause();
            clearInterval(progressInterval);
        }
        
        // Update progress bar
        function updateProgress() {
            const currentTime = audioPlayer.currentTime;
            const duration = audioPlayer.duration;
            
            if (duration) {
                const progressPercent = (currentTime / duration) * 100;
                progress.style.width = `${progressPercent}%`;
                
                // Update time display
                currentTimeEl.textContent = formatTime(currentTime);
                totalTimeEl.textContent = formatTime(duration);
            }
        }
        
        // Format time in MM:SS
        function formatTime(seconds) {
            const minutes = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${minutes}:${secs.toString().padStart(2, '0')}`;
        }
        
        // Next track
        nextBtn.addEventListener('click', nextTrack);
        
        function nextTrack() {
            currentTrack = (currentTrack + 1) % tracks.length;
            updateTrack();
        }
        
        // Previous track
        prevBtn.addEventListener('click', () => {
            currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
            updateTrack();
        });
        
        // Update track display
        function updateTrack() {
            const track = tracks[currentTrack];
            
            // Update audio source
            audioPlayer.src = track.audioSrc;
            
            // Update track info
            document.querySelector('.track-title').textContent = track.title;
            document.querySelector('.artist-name').textContent = track.artist;
            totalTimeEl.textContent = track.duration;
            
            // Update album art
            albumImg.src = track.albumArt;
            
            // Reset progress
            progress.style.width = '0%';
            currentTimeEl.textContent = '0:00';
            
            // Update active playlist item
            playlistItems.forEach((item, index) => {
                if (index === currentTrack) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
            
            // If playing, continue
            if (isPlaying) {
                clearInterval(progressInterval);
                playTrack();
            }
        }
        
        // Click on playlist item
        playlistItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                currentTrack = index;
                updateTrack();
                if (!isPlaying) {
                    playTrack();
                }
            });
        });
        
        // Progress bar click
        progressBar.addEventListener('click', (e) => {
            if (!audioPlayer.duration) return;
            
            const rect = progressBar.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const width = rect.width;
            const percent = clickX / width;
            
            // Set audio current time
            audioPlayer.currentTime = percent * audioPlayer.duration;
            
            // Update progress bar
            progress.style.width = `${percent * 100}%`;
            
            // Update time display
            currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
        });
        
        // Audio ended event
        audioPlayer.addEventListener('ended', () => {
            nextTrack();
        });
        
        // Subscribe form
        const form = document.querySelector('.subscribe-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            
            if (emailInput.value.trim()) {
                // Simulate form submission
                emailInput.value = '';
                alert('Thank you for subscribing to MusicWave! Nitesh Tripathi💻');
            }
        });
        
        // Helper functions
        function animateOnScroll(elements) {
            elements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementBottom = element.getBoundingClientRect().bottom;
                const isVisible = (elementTop < window.innerHeight - 100) && (elementBottom >= 0);
                
                if (isVisible) {
                    element.classList.add('animate');
                }
            });
        }
        
        // Initialize the player with the first track
        updateTrack();
        
        // Initialize animations on page load
        window.addEventListener('load', () => {
            // Animate hero elements
            document.querySelectorAll('.hero h1, .hero p, .hero .btn').forEach(el => {
                el.style.animation = 'fadeInUp 1s ease forwards';
            });
            
            // Trigger scroll once to check initial visible elements
            window.dispatchEvent(new Event('scroll'));
        });
    