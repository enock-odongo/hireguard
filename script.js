/* ============================================
   HireGuard - Complete JavaScript
   Version: 2.0
   Includes: Preloader, Navigation, Hero Slideshow,
   Counters, Dynamic Cards with Images, Testimonials,
   FAQ, Pricing Calculator, Gallery Filter, Forms,
   Scroll-to-Top, WhatsApp, Video Playback,
   Auth Dropdown, Dashboard Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    'use strict';

    // ============================================
    // 1. PRELOADER
    // ============================================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Hide preloader when page is fully loaded
        window.addEventListener('load', function() {
            preloader.classList.add('hidden');
        });

        // Fallback: hide after 3 seconds if load event is slow
        setTimeout(function() {
            if (!preloader.classList.contains('hidden')) {
                preloader.classList.add('hidden');
            }
        }, 3000);
    }

    // ============================================
    // 2. NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        let lastScrollY = 0;
        
        window.addEventListener('scroll', function() {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            lastScrollY = currentScrollY;
        }, { passive: true });
    }

    // ============================================
    // 3. MOBILE DRAWER
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileOverlay = document.getElementById('mobileDrawerOverlay');
    const drawerClose = document.getElementById('mobileDrawerClose');

    function openDrawer() {
        if (mobileDrawer) {
            mobileDrawer.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
        if (mobileOverlay) {
            mobileOverlay.classList.add('active');
        }
        if (hamburger) {
            hamburger.classList.add('active');
            hamburger.setAttribute('aria-expanded', 'true');
        }
    }

    function closeDrawer() {
        if (mobileDrawer) {
            mobileDrawer.classList.remove('open');
            document.body.style.overflow = '';
        }
        if (mobileOverlay) {
            mobileOverlay.classList.remove('active');
        }
        if (hamburger) {
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    }

    if (hamburger) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            if (mobileDrawer && mobileDrawer.classList.contains('open')) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });
    }

    if (drawerClose) {
        drawerClose.addEventListener('click', closeDrawer);
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeDrawer);
    }

    // Close drawer on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeDrawer();
        }
    });

    // Close drawer when a link is clicked inside
    if (mobileDrawer) {
        mobileDrawer.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', closeDrawer);
        });
    }

    // ============================================
    // 4. HERO SLIDESHOW (6 slides)
    // ============================================
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    let currentSlide = 0;
    let slideInterval = null;
    let isSlideshowPaused = false;

    function goToSlide(index) {
        if (!slides.length) return;
        
        // Remove active from all slides and dots
        slides.forEach(function(slide) {
            slide.classList.remove('active');
        });
        dots.forEach(function(dot) {
            dot.classList.remove('active');
        });

        // Calculate safe index
        const safeIndex = ((index % slides.length) + slides.length) % slides.length;
        
        // Add active to current slide and dot
        slides[safeIndex].classList.add('active');
        dots[safeIndex].classList.add('active');
        currentSlide = safeIndex;
    }

    function nextSlide() {
        if (!isSlideshowPaused) {
            goToSlide(currentSlide + 1);
        }
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function startSlideshow() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
        isSlideshowPaused = false;
        slideInterval = setInterval(nextSlide, 6000);
    }

    function stopSlideshow() {
        isSlideshowPaused = true;
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
    }

    function resumeSlideshow() {
        isSlideshowPaused = false;
        if (!slideInterval) {
            slideInterval = setInterval(nextSlide, 6000);
        }
    }

    if (slides.length) {
        // Dot click handlers
        dots.forEach(function(dot, idx) {
            dot.addEventListener('click', function() {
                stopSlideshow();
                goToSlide(idx);
                setTimeout(resumeSlideshow, 3000);
            });
        });

        // Previous button
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                stopSlideshow();
                prevSlide();
                setTimeout(resumeSlideshow, 3000);
            });
        }

        // Next button
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                stopSlideshow();
                nextSlide();
                setTimeout(resumeSlideshow, 3000);
            });
        }

        // Pause on hover
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.addEventListener('mouseenter', stopSlideshow);
            hero.addEventListener('mouseleave', resumeSlideshow);
            
            // Touch events for mobile
            hero.addEventListener('touchstart', stopSlideshow, { passive: true });
            hero.addEventListener('touchend', function() {
                setTimeout(resumeSlideshow, 3000);
            }, { passive: true });
        }

        // Start slideshow
        startSlideshow();
    }

    // ============================================
    // 5. STATISTICS COUNTERS
    // ============================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;

        statNumbers.forEach(function(stat) {
            const target = parseFloat(stat.getAttribute('data-target'));
            const isFloat = target % 1 !== 0;
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const currentValue = eased * target;
                
                if (isFloat) {
                    stat.textContent = currentValue.toFixed(1);
                } else {
                    stat.textContent = Math.floor(currentValue);
                }
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = isFloat ? target.toFixed(1) : target;
                }
            }
            requestAnimationFrame(updateCounter);
        });
    }

    if (statNumbers.length) {
        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting && !countersAnimated) {
                        animateCounters();
                    }
                });
            }, { threshold: 0.3 });
            observer.observe(statsSection);
        }
    }

    // ============================================
    // 6. DYNAMIC PROFESSIONAL CARDS with Images
    // ============================================
    const securityData = [
        { 
            name: 'David Mwangi', 
            specialty: 'Executive Protection', 
            experience: '8 yrs', 
            rating: 4.9, 
            price: 'KES 12,000/day', 
            location: 'Nairobi', 
            verified: true, 
            image: 'images/body2.jpg' 
        },
        { 
            name: 'Grace Akinyi', 
            specialty: 'Event Security', 
            experience: '6 yrs', 
            rating: 4.8, 
            price: 'KES 9,500/day', 
            location: 'Mombasa', 
            verified: true, 
            image: 'images/pro-grace.jpg' 
        },
        { 
            name: 'Peter Ochieng', 
            specialty: 'Close Protection', 
            experience: '10 yrs', 
            rating: 4.9, 
            price: 'KES 15,000/day', 
            location: 'Kisumu', 
            verified: true, 
            image: 'images/pro-peter.jpg' 
        },
        { 
            name: 'Sarah Wanjiru', 
            specialty: 'Corporate Security', 
            experience: '5 yrs', 
            rating: 4.7, 
            price: 'KES 10,000/day', 
            location: 'Nairobi', 
            verified: false, 
            image: 'images/pro-sarah.jpg' 
        }
    ];

    const bodybuilderData = [
        { 
            name: 'James Kariuki', 
            specialty: 'Bodybuilding Coach', 
            experience: '7 yrs', 
            rating: 4.9, 
            price: 'KES 8,000/session', 
            location: 'Nairobi', 
            verified: true, 
            image: 'images/fit-james.jpg' 
        },
        { 
            name: 'Emily Chepkorir', 
            specialty: 'Fitness Trainer', 
            experience: '4 yrs', 
            rating: 4.8, 
            price: 'KES 5,500/session', 
            location: 'Eldoret', 
            verified: true, 
            image: 'images/fit-emily.jpg' 
        },
        { 
            name: 'Michael Otieno', 
            specialty: 'Nutrition & Fitness', 
            experience: '6 yrs', 
            rating: 4.7, 
            price: 'KES 7,000/session', 
            location: 'Kisumu', 
            verified: false, 
            image: 'images/fit-michael.jpg' 
        },
        { 
            name: 'Faith Achieng', 
            specialty: 'Personal Training', 
            experience: '3 yrs', 
            rating: 4.6, 
            price: 'KES 4,500/session', 
            location: 'Mombasa', 
            verified: true, 
            image: 'images/fit-faith.jpg' 
        }
    ];

    function renderProfessionals(containerId, data) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = data.map(function(prof) {
            return `
                <div class="professional-card glass-card">
                    <div class="avatar">
                        <img src="${prof.image}" alt="${prof.name}" loading="lazy" />
                    </div>
                    ${prof.verified ? '<span class="badge-verified"><i class="fas fa-check-circle"></i> Verified</span>' : ''}
                    <h4>${prof.name}</h4>
                    <div class="specialty">${prof.specialty}</div>
                    <div class="meta">
                        <span><i class="fas fa-briefcase"></i> ${prof.experience}</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${prof.location}</span>
                    </div>
                    <div class="rating"><i class="fas fa-star"></i> ${prof.rating}</div>
                    <div class="price">${prof.price}</div>
                    <div class="card-actions">
                        <a href="book-now.html" class="btn btn-primary btn-sm">Hire Now</a>
                        <a href="#" class="btn btn-outline-dark btn-sm">View Profile</a>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Render on all pages where containers exist
    renderProfessionals('featuredSecurityGrid', securityData);
    renderProfessionals('featuredBodybuilderGrid', bodybuilderData);
    renderProfessionals('securityProfessionalsGrid', securityData);
    renderProfessionals('bodybuilderProfessionalsGrid', bodybuilderData);

    // ============================================
    // 7. TESTIMONIALS with Images
    // ============================================
    const testimonialsData = [
        { 
            name: 'John Mwangi', 
            role: 'CEO, Safi Logistics', 
            text: 'HireGuard provided exceptional executive protection for our annual conference. The team was professional, discreet, and highly efficient.', 
            rating: 5, 
            image: 'images/kariuki.jpg' 
        },
        { 
            name: 'Mary Wambui', 
            role: 'Event Planner', 
            text: 'I booked event security for a high-profile wedding. The crowd control and guest management were flawless. Highly recommend!', 
            rating: 5, 
            image: 'images/linda.png' 
        },
        { 
            name: 'David Ochieng', 
            role: 'Hotel Manager', 
            text: 'Our hotel security has never been better. HireGuard\'s professionals are well-trained and integrate seamlessly with our team.', 
            rating: 4, 
            image: 'images/omondi.jpg' 
        },
        { 
            name: 'Grace Akinyi', 
            role: 'Fitness Enthusiast', 
            text: 'My personal trainer from HireGuard transformed my fitness journey. Knowledgeable, motivating, and results-driven!', 
            rating: 5, 
            image: 'images/achieng.jpg' 
        }
    ];

    const track = document.getElementById('testimonialsTrack');
    let testimonialIndex = 0;
    let testInterval = null;

    function renderTestimonials() {
        if (!track) return;
        
        track.innerHTML = testimonialsData.map(function(t) {
            const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
            return `
                <div class="testimonial-item">
                    <div class="stars">${stars}</div>
                    <blockquote>"${t.text}"</blockquote>
                    <div class="client">
                        <div class="avatar"><img src="${t.image}" alt="${t.name}" loading="lazy" /></div>
                        <div>
                            <div class="name">${t.name}</div>
                            <div class="role">${t.role}</div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    renderTestimonials();

    function moveTestimonials(direction) {
        if (!track) return;
        const items = track.querySelectorAll('.testimonial-item');
        if (!items.length) return;
        
        const total = items.length;
        const windowWidth = window.innerWidth;
        let visible;
        
        if (windowWidth > 992) {
            visible = 3;
        } else if (windowWidth > 768) {
            visible = 2;
        } else {
            visible = 1;
        }
        
        const maxIndex = Math.max(0, total - visible);
        testimonialIndex = Math.min(Math.max(testimonialIndex + direction, 0), maxIndex);
        const offset = testimonialIndex * (100 / visible);
        track.style.transform = 'translateX(-' + offset + '%)';
    }

    const prevTestBtn = document.getElementById('testimonialPrev');
    const nextTestBtn = document.getElementById('testimonialNext');
    
    if (prevTestBtn) {
        prevTestBtn.addEventListener('click', function() {
            moveTestimonials(-1);
            resetTestInterval();
        });
    }
    
    if (nextTestBtn) {
        nextTestBtn.addEventListener('click', function() {
            moveTestimonials(1);
            resetTestInterval();
        });
    }

    function startTestInterval() {
        if (testInterval) clearInterval(testInterval);
        testInterval = setInterval(function() {
            moveTestimonials(1);
        }, 7000);
    }

    function resetTestInterval() {
        if (testInterval) {
            clearInterval(testInterval);
            testInterval = null;
        }
        startTestInterval();
    }

    const testimonialSection = document.querySelector('.testimonials');
    if (testimonialSection) {
        testimonialSection.addEventListener('mouseenter', function() {
            if (testInterval) {
                clearInterval(testInterval);
                testInterval = null;
            }
        });
        testimonialSection.addEventListener('mouseleave', startTestInterval);
    }

    // Start auto-slide
    startTestInterval();

    // Recalculate on window resize
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // Reset position to avoid out of bounds
            const items = track ? track.querySelectorAll('.testimonial-item') : [];
            if (items.length) {
                const windowWidth = window.innerWidth;
                let visible = windowWidth > 992 ? 3 : (windowWidth > 768 ? 2 : 1);
                const maxIndex = Math.max(0, items.length - visible);
                if (testimonialIndex > maxIndex) {
                    testimonialIndex = maxIndex;
                    const offset = testimonialIndex * (100 / visible);
                    track.style.transform = 'translateX(-' + offset + '%)';
                }
            }
        }, 250);
    });

    // ============================================
    // 8. FAQ ACCORDION
    // ============================================
    document.querySelectorAll('.faq-accordion').forEach(function(accordion) {
        accordion.querySelectorAll('.faq-question').forEach(function(btn) {
            btn.addEventListener('click', function() {
                const isExpanded = this.getAttribute('aria-expanded') === 'true';
                this.setAttribute('aria-expanded', !isExpanded);
            });
        });
    });

    // ============================================
    // 9. PRICING CALCULATOR
    // ============================================
    const calcPersonnel = document.getElementById('calcPersonnel');
    const calcDays = document.getElementById('calcDays');
    const calcTravel = document.getElementById('calcTravel');
    const calcRisk = document.getElementById('calcRisk');
    const calcTotal = document.getElementById('calcTotal');

    function updateCalculator() {
        if (!calcTotal) return;
        
        const personnel = parseInt(calcPersonnel ? calcPersonnel.value : 1) || 1;
        const days = parseInt(calcDays ? calcDays.value : 1) || 1;
        const travel = parseInt(calcTravel ? calcTravel.value : 0) || 0;
        const risk = calcRisk ? calcRisk.value : 'medium';
        
        let base = 12000 * days * personnel;
        const travelCost = travel * 50;
        const riskMultiplier = risk === 'low' ? 1 : (risk === 'medium' ? 1.2 : 1.5);
        const total = Math.round((base + travelCost) * riskMultiplier);
        
        calcTotal.textContent = 'KES ' + total.toLocaleString();
    }

    if (calcTotal) {
        [calcPersonnel, calcDays, calcTravel, calcRisk].forEach(function(el) {
            if (el) {
                el.addEventListener('input', updateCalculator);
                el.addEventListener('change', updateCalculator);
            }
        });
        updateCalculator();
    }

    // ============================================
    // 10. GALLERY FILTER with Images
    // ============================================
    const filterBtns = document.querySelectorAll('.filter-gallery-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(function(b) {
                b.classList.remove('active');
                b.className = 'btn btn-outline filter-gallery-btn';
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            this.className = 'btn btn-primary filter-gallery-btn';
            
            const filter = this.getAttribute('data-filter');
            
            galleryItems.forEach(function(item) {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // ============================================
    // 11. NEWS with Images
    // ============================================
    const newsData = [
        { 
            title: 'HireGuard Launches New Executive Protection Service', 
            date: 'June 15, 2026', 
            summary: 'Expanding our offerings to meet growing demand for VIP security with enhanced training and protocols.', 
            image: 'images/news-1.jpg' 
        },
        { 
            title: '5 Essential Fitness Tips from Our Certified Trainers', 
            date: 'June 10, 2026', 
            summary: 'Expert advice to help you stay on track with your fitness goals and achieve lasting results.', 
            image: 'images/news-2.jpg' 
        },
        { 
            title: 'HireGuard Partners with Leading Security Academy', 
            date: 'June 5, 2026', 
            summary: 'Collaboration to enhance training and certification standards for all security professionals.', 
            image: 'images/news-3.jpg' 
        }
    ];

    function renderNews(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = newsData.map(function(item) {
            return `
                <div class="news-card">
                    <div class="news-image"><img src="${item.image}" alt="${item.title}" loading="lazy" /></div>
                    <div class="news-body">
                        <div class="date">${item.date}</div>
                        <h4>${item.title}</h4>
                        <p>${item.summary}</p>
                        <a href="#" class="service-link">Read More <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderNews('newsGrid');
    renderNews('newsGridFull');

    // ============================================
    // 12. VIDEO PLACEHOLDER PLAYBACK
    // ============================================
    document.querySelectorAll('.video-placeholder').forEach(function(container) {
        const playBtn = container.querySelector('.play-btn');
        const video = container.querySelector('video');
        
        if (playBtn && video) {
            playBtn.addEventListener('click', function() {
                if (video.paused) {
                    video.play();
                    playBtn.style.display = 'none';
                } else {
                    video.pause();
                    playBtn.style.display = 'flex';
                }
            });
            
            video.addEventListener('ended', function() {
                playBtn.style.display = 'flex';
            });
            
            video.addEventListener('pause', function() {
                if (!video.ended) {
                    playBtn.style.display = 'flex';
                }
            });
        }
    });

    // ============================================
    // 13. FORM VALIDATION
    // ============================================
    const forms = document.querySelectorAll('form[novalidate]');
    
    forms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            let valid = true;
            const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
            
            inputs.forEach(function(input) {
                // Remove existing error styling
                input.classList.remove('error');
                
                if (!input.value.trim()) {
                    valid = false;
                    input.classList.add('error');
                }
                
                // Email validation
                if (input.type === 'email' && input.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value.trim())) {
                        valid = false;
                        input.classList.add('error');
                    }
                }
                
                // Password confirmation validation
                if (input.id === 'regConfirmPassword') {
                    const pass = document.getElementById('regPassword');
                    if (pass && input.value !== pass.value) {
                        valid = false;
                        input.classList.add('error');
                    }
                }
            });

            if (valid) {
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn ? btn.innerHTML : '';
                
                if (btn) {
                    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                    btn.disabled = true;
                    
                    setTimeout(function() {
                        btn.innerHTML = '<i class="fas fa-check-circle"></i> Success!';
                        btn.style.background = 'var(--emerald)';
                        btn.style.color = 'var(--white)';
                        
                        setTimeout(function() {
                            btn.innerHTML = originalText;
                            btn.disabled = false;
                            btn.style.background = '';
                            btn.style.color = '';
                            form.reset();
                            
                            // Show success notification
                            showNotification('Your request has been submitted successfully!', 'success');
                        }, 2000);
                    }, 1500);
                }
            } else {
                // Show error notification
                showNotification('Please fill in all required fields correctly.', 'error');
                
                // Scroll to first error
                const firstError = form.querySelector('.error');
                if (firstError) {
                    firstError.focus();
                }
            }
        });

        // Clear error styling on input
        form.querySelectorAll('input, select, textarea').forEach(function(el) {
            el.addEventListener('input', function() {
                this.classList.remove('error');
            });
            el.addEventListener('change', function() {
                this.classList.remove('error');
            });
        });
    });

    // ============================================
    // 14. NOTIFICATION SYSTEM
    // ============================================
    function showNotification(message, type) {
        const existing = document.querySelector('.notification-toast');
        if (existing) {
            existing.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = 'notification-toast';
        
        const bgColor = type === 'success' ? 'var(--emerald)' : 'var(--danger)';
        const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
        
        notification.style.cssText = `
            position: fixed;
            bottom: 120px;
            left: 50%;
            transform: translateX(-50%);
            background: ${bgColor};
            color: var(--white);
            padding: 14px 28px;
            border-radius: var(--radius-full);
            z-index: 99999;
            font-weight: 600;
            font-size: 0.95rem;
            box-shadow: 0 8px 30px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            gap: 12px;
            animation: slideUp 0.4s ease;
            max-width: 90%;
        `;
        
        notification.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
        document.body.appendChild(notification);
        
        // Add animation keyframes if not already present
        if (!document.getElementById('notificationStyles')) {
            const style = document.createElement('style');
            style.id = 'notificationStyles';
            style.textContent = `
                @keyframes slideUp {
                    from { opacity: 0; transform: translateX(-50%) translateY(20px); }
                    to { opacity: 1; transform: translateX(-50%) translateY(0); }
                }
                @keyframes slideDown {
                    from { opacity: 1; transform: translateX(-50%) translateY(0); }
                    to { opacity: 0; transform: translateX(-50%) translateY(20px); }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(function() {
            notification.style.animation = 'slideDown 0.4s ease forwards';
            setTimeout(function() {
                notification.remove();
            }, 400);
        }, 4000);
    }

    // ============================================
    // 15. NEWSLETTER SUBSCRIPTION
    // ============================================
    const newsletterForms = document.querySelectorAll('#newsletterForm, #newsletterForm2');
    
    newsletterForms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput && emailInput.value.trim()) {
                const btn = this.querySelector('button[type="submit"]');
                const original = btn ? btn.innerHTML : '';
                
                if (btn) {
                    btn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
                    btn.style.background = 'var(--emerald)';
                    
                    setTimeout(function() {
                        btn.innerHTML = original;
                        btn.style.background = '';
                        form.reset();
                        showNotification('Thank you for subscribing to our newsletter!', 'success');
                    }, 3000);
                }
            }
        });
    });

    // ============================================
    // 16. PASSWORD TOGGLE VISIBILITY
    // ============================================
    document.querySelectorAll('[id^="toggle"]').forEach(function(toggle) {
        toggle.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input && input.type === 'password') {
                input.type = 'text';
                this.classList.remove('fa-eye');
                this.classList.add('fa-eye-slash');
            } else if (input) {
                input.type = 'password';
                this.classList.remove('fa-eye-slash');
                this.classList.add('fa-eye');
            }
        });
    });

    // Specific toggles with direct ID references
    const toggleLogin = document.getElementById('toggleLoginPassword');
    if (toggleLogin) {
        toggleLogin.addEventListener('click', function() {
            const input = document.getElementById('loginPassword');
            if (input) {
                if (input.type === 'password') {
                    input.type = 'text';
                    this.classList.remove('fa-eye');
                    this.classList.add('fa-eye-slash');
                } else {
                    input.type = 'password';
                    this.classList.remove('fa-eye-slash');
                    this.classList.add('fa-eye');
                }
            }
        });
    }

    const toggleReg = document.getElementById('toggleRegPassword');
    if (toggleReg) {
        toggleReg.addEventListener('click', function() {
            const input = document.getElementById('regPassword');
            if (input) {
                if (input.type === 'password') {
                    input.type = 'text';
                    this.classList.remove('fa-eye');
                    this.classList.add('fa-eye-slash');
                } else {
                    input.type = 'password';
                    this.classList.remove('fa-eye-slash');
                    this.classList.add('fa-eye');
                }
            }
        });
    }

    // ============================================
    // 17. REGISTER: CLIENT / PROFESSIONAL TOGGLE
    // ============================================
    const clientBtn = document.getElementById('registerClientBtn');
    const profBtn = document.getElementById('registerProfessionalBtn');
    const profFields = document.getElementById('professionalFields');

    if (clientBtn && profBtn && profFields) {
        function setActiveTab(tab) {
            if (tab === 'client') {
                profFields.style.display = 'none';
                clientBtn.className = 'btn btn-primary';
                clientBtn.style.flex = '1';
                profBtn.className = 'btn btn-outline';
                profBtn.style.flex = '1';
                profBtn.style.color = 'var(--primary)';
                profBtn.style.borderColor = 'var(--gray-300)';
            } else {
                profFields.style.display = 'grid';
                profBtn.className = 'btn btn-primary';
                profBtn.style.flex = '1';
                clientBtn.className = 'btn btn-outline';
                clientBtn.style.flex = '1';
                clientBtn.style.color = 'var(--primary)';
                clientBtn.style.borderColor = 'var(--gray-300)';
            }
        }

        clientBtn.addEventListener('click', function() {
            setActiveTab('client');
        });
        
        profBtn.addEventListener('click', function() {
            setActiveTab('professional');
        });

        // Default: client selected
        setActiveTab('client');
    }

    // ============================================
    // 18. SCROLL TO TOP (Always Visible)
    // ============================================
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================
    // 19. LAZY LOADING IMAGES
    // ============================================
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // Trigger load
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(function(img) {
            imageObserver.observe(img);
        });
    }

    // ============================================
    // 20. SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = document.querySelector('.navbar') ? 
                    document.querySelector('.navbar').offsetHeight : 80;
                const targetPosition = targetElement.getBoundingClientRect().top + 
                    window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // 21. KEYBOARD ACCESSIBILITY
    // ============================================
    // Close mobile drawer on Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
            closeDrawer();
        }
    });

    // Trap focus in mobile drawer
    if (mobileDrawer) {
        mobileDrawer.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                const focusable = this.querySelectorAll(
                    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
                );
                const firstFocusable = focusable[0];
                const lastFocusable = focusable[focusable.length - 1];
                
                if (e.shiftKey && document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                } else if (!e.shiftKey && document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        });
    }

    // ============================================
    // 22. DYNAMIC YEAR IN FOOTER
    // ============================================
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.textContent = footerYear.textContent.replace('2026', currentYear);
    }

    // ============================================
    // 23. WHATSAPP TOOLTIP (auto-show)
    // ============================================
    // Show WhatsApp tooltip after 3 seconds
    const whatsappBtn = document.querySelector('.fab-whatsapp');
    if (whatsappBtn) {
        const tooltip = whatsappBtn.querySelector('.fab-tooltip');
        if (tooltip) {
            setTimeout(function() {
                tooltip.style.opacity = '1';
                setTimeout(function() {
                    tooltip.style.opacity = '0';
                }, 4000);
            }, 3000);
            
            whatsappBtn.addEventListener('mouseenter', function() {
                tooltip.style.opacity = '1';
            });
            
            whatsappBtn.addEventListener('mouseleave', function() {
                tooltip.style.opacity = '0';
            });
        }
    }

    // ============================================
    // 24. BROWSER CONSOLE WELCOME
    // ============================================
    console.log('%c HireGuard %c Premium Security & Fitness Platform ',
        'background: #0A1E3D; color: #D4AF37; font-size: 20px; font-weight: bold; padding: 8px 12px; border-radius: 4px 0 0 4px;',
        'background: #D4AF37; color: #0A1E3D; font-size: 20px; font-weight: bold; padding: 8px 12px; border-radius: 0 4px 4px 0;'
    );
    console.log('%c Version 2.0 | Built with ❤️ | © ' + new Date().getFullYear() + ' HireGuard',
        'color: #6C757D; font-size: 12px;'
    );

    console.log('%c 🛡️ Trusted by thousands of clients across Kenya.',
        'color: #00A86B; font-size: 14px; font-weight: bold;'
    );

    console.log('%c 📞 Need help? Contact us: +254 700 123 456',
        'color: #D4AF37; font-size: 13px;'
    );

    // ============================================
    // 25. DASHBOARD INTERACTIONS
    // ============================================
    // Handle dashboard navigation tabs if present
    const dashboardTabs = document.querySelectorAll('.dashboard-tab');
    if (dashboardTabs.length) {
        dashboardTabs.forEach(function(tab) {
            tab.addEventListener('click', function() {
                const target = this.getAttribute('data-target');
                if (target) {
                    // Remove active from all tabs
                    dashboardTabs.forEach(function(t) {
                        t.classList.remove('active');
                    });
                    this.classList.add('active');
                    
                    // Show corresponding content
                    document.querySelectorAll('.dashboard-content').forEach(function(content) {
                        content.style.display = 'none';
                    });
                    const targetContent = document.getElementById(target);
                    if (targetContent) {
                        targetContent.style.display = 'block';
                    }
                }
            });
        });
    }

    // ============================================
    // 25. COOKIE POLICY INTERACTIONS
    // ============================================

    (function() {
    'use strict';

    // Cookie Preference Buttons
    const acceptAllBtn = document.getElementById('acceptAllCookies');
    const essentialOnlyBtn = document.getElementById('acceptEssentialOnly');
    const customizeBtn = document.getElementById('customizeCookies');

    // Show notification for cookie preferences
    function showCookieNotification(message) {
        const existing = document.querySelector('.cookie-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'cookie-notification';
        notification.style.cssText = `
            position: fixed;
            bottom: 180px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--primary-dark);
            color: var(--white);
            padding: 14px 28px;
            border-radius: var(--radius);
            z-index: 99999;
            font-weight: 500;
            font-size: 0.95rem;
            box-shadow: 0 8px 40px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            gap: 14px;
            max-width: 90%;
            border: 1px solid rgba(212, 175, 55, 0.2);
            animation: slideUp 0.4s ease;
        `;

        notification.innerHTML = `
            <i class="fas fa-check-circle" style="color: var(--gold); font-size: 1.4rem;"></i>
            <span>${message}</span>
        `;

        document.body.appendChild(notification);

        // Auto-remove after 4 seconds
        setTimeout(function() {
            notification.style.animation = 'slideDown 0.4s ease forwards';
            setTimeout(function() {
                notification.remove();
            }, 400);
        }, 4000);
    }

    // Accept All Cookies
    if (acceptAllBtn) {
        acceptAllBtn.addEventListener('click', function() {
            // Set all cookie preferences to true
            document.cookie = 'cookie_essential=true; path=/; max-age=31536000';
            document.cookie = 'cookie_preference=true; path=/; max-age=31536000';
            document.cookie = 'cookie_analytics=true; path=/; max-age=31536000';
            document.cookie = 'cookie_marketing=true; path=/; max-age=31536000';
            document.cookie = 'cookie_consent=all; path=/; max-age=31536000';

            showCookieNotification('All cookies accepted! Your preferences have been saved.');
            
            // Update button styles
            this.className = 'btn btn-primary';
            this.innerHTML = '<i class="fas fa-check"></i> Accepted All';
            
            if (essentialOnlyBtn) {
                essentialOnlyBtn.className = 'btn btn-outline';
                essentialOnlyBtn.style.color = 'var(--primary)';
                essentialOnlyBtn.style.borderColor = 'var(--gray-300)';
            }
            if (customizeBtn) {
                customizeBtn.className = 'btn btn-outline';
                customizeBtn.style.color = 'var(--primary)';
                customizeBtn.style.borderColor = 'var(--gray-300)';
            }
        });
    }

    // Essential Only Cookies
    if (essentialOnlyBtn) {
        essentialOnlyBtn.addEventListener('click', function() {
            // Set only essential cookies
            document.cookie = 'cookie_essential=true; path=/; max-age=31536000';
            document.cookie = 'cookie_preference=false; path=/; max-age=31536000';
            document.cookie = 'cookie_analytics=false; path=/; max-age=31536000';
            document.cookie = 'cookie_marketing=false; path=/; max-age=31536000';
            document.cookie = 'cookie_consent=essential; path=/; max-age=31536000';

            showCookieNotification('Essential cookies only accepted.');
            
            // Update button styles
            this.className = 'btn btn-primary';
            this.innerHTML = '<i class="fas fa-shield-alt"></i> Essential Only';
            
            if (acceptAllBtn) {
                acceptAllBtn.className = 'btn btn-outline';
                acceptAllBtn.style.color = 'var(--primary)';
                acceptAllBtn.style.borderColor = 'var(--gray-300)';
            }
            if (customizeBtn) {
                customizeBtn.className = 'btn btn-outline';
                customizeBtn.style.color = 'var(--primary)';
                customizeBtn.style.borderColor = 'var(--gray-300)';
            }
        });
    }

    // Customize Cookies (opens a modal or shows options)
    if (customizeBtn) {
        customizeBtn.addEventListener('click', function() {
            // Show a simple cookie preference modal
            showCookiePreferencesModal();
        });
    }

    // Cookie Preferences Modal
    function showCookiePreferencesModal() {
        // Check if modal already exists
        const existingModal = document.getElementById('cookieModal');
        if (existingModal) {
            existingModal.style.display = 'flex';
            return;
        }

        const modal = document.createElement('div');
        modal.id = 'cookieModal';
        modal.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.7);
            backdrop-filter: blur(8px);
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        `;

        modal.innerHTML = `
            <div style="
                background: var(--white);
                border-radius: var(--radius);
                max-width: 500px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                padding: 40px 30px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                position: relative;
            ">
                <button id="cookieModalClose" style="
                    position: absolute;
                    top: 16px;
                    right: 20px;
                    background: transparent;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: var(--gray-500);
                    transition: var(--transition-fast);
                "><i class="fas fa-times"></i></button>

                <h3 style="font-family: var(--font-secondary); font-weight: 700; color: var(--primary); margin-bottom: 20px;">
                    <i class="fas fa-sliders-h" style="color: var(--gold);"></i> Customize Cookies
                </h3>

                <p style="color: var(--gray-600); margin-bottom: 20px; font-size: 0.95rem;">
                    Select which types of cookies you want to allow:
                </p>

                <div style="display: grid; gap: 16px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: var(--bg-light); border-radius: var(--radius-sm);">
                        <div>
                            <strong style="color: var(--primary);">Essential</strong>
                            <p style="font-size: 0.85rem; color: var(--gray-600); margin: 0;">Required for basic platform functionality</p>
                        </div>
                        <input type="checkbox" checked disabled style="width: 20px; height: 20px; accent-color: var(--gold);" />
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: var(--bg-light); border-radius: var(--radius-sm);">
                        <div>
                            <strong style="color: var(--primary);">Preference</strong>
                            <p style="font-size: 0.85rem; color: var(--gray-600); margin: 0;">Remember your settings and choices</p>
                        </div>
                        <input type="checkbox" id="prefCookie" checked style="width: 20px; height: 20px; accent-color: var(--gold);" />
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: var(--bg-light); border-radius: var(--radius-sm);">
                        <div>
                            <strong style="color: var(--primary);">Analytics</strong>
                            <p style="font-size: 0.85rem; color: var(--gray-600); margin: 0;">Help us improve with usage data</p>
                        </div>
                        <input type="checkbox" id="analyticsCookie" checked style="width: 20px; height: 20px; accent-color: var(--gold);" />
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: var(--bg-light); border-radius: var(--radius-sm);">
                        <div>
                            <strong style="color: var(--primary);">Marketing</strong>
                            <p style="font-size: 0.85rem; color: var(--gray-600); margin: 0;">Personalized ads and promotions</p>
                        </div>
                        <input type="checkbox" id="marketingCookie" checked style="width: 20px; height: 20px; accent-color: var(--gold);" />
                    </div>
                </div>

                <div style="display: flex; gap: 12px; margin-top: 24px;">
                    <button id="saveCookiePreferences" class="btn btn-primary" style="flex: 1;">
                        <i class="fas fa-save"></i> Save Preferences
                    </button>
                    <button id="cookieModalCancel" class="btn btn-outline" style="flex: 1; color: var(--primary); border-color: var(--gray-300);">
                        Cancel
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Close modal functions
        function closeModal() {
            const modalEl = document.getElementById('cookieModal');
            if (modalEl) {
                modalEl.style.animation = 'fadeOut 0.3s ease forwards';
                setTimeout(function() {
                    modalEl.remove();
                }, 300);
            }
        }

        const closeBtn = modal.querySelector('#cookieModalClose');
        const cancelBtn = modal.querySelector('#cookieModalCancel');
        const saveBtn = modal.querySelector('#saveCookiePreferences');

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

        // Click outside to close
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });

        // Save preferences
        if (saveBtn) {
            saveBtn.addEventListener('click', function() {
                const prefChecked = document.getElementById('prefCookie').checked;
                const analyticsChecked = document.getElementById('analyticsCookie').checked;
                const marketingChecked = document.getElementById('marketingCookie').checked;

                // Save cookies
                document.cookie = 'cookie_essential=true; path=/; max-age=31536000';
                document.cookie = 'cookie_preference=' + prefChecked + '; path=/; max-age=31536000';
                document.cookie = 'cookie_analytics=' + analyticsChecked + '; path=/; max-age=31536000';
                document.cookie = 'cookie_marketing=' + marketingChecked + '; path=/; max-age=31536000';
                document.cookie = 'cookie_consent=custom; path=/; max-age=31536000';

                closeModal();
                showCookieNotification('Your cookie preferences have been saved.');

                // Update button styles
                if (acceptAllBtn) {
                    acceptAllBtn.className = 'btn btn-outline';
                    acceptAllBtn.style.color = 'var(--primary)';
                    acceptAllBtn.style.borderColor = 'var(--gray-300)';
                }
                if (essentialOnlyBtn) {
                    essentialOnlyBtn.className = 'btn btn-outline';
                    essentialOnlyBtn.style.color = 'var(--primary)';
                    essentialOnlyBtn.style.borderColor = 'var(--gray-300)';
                }
                if (customizeBtn) {
                    customizeBtn.className = 'btn btn-primary';
                    customizeBtn.innerHTML = '<i class="fas fa-sliders-h"></i> Customized';
                }
            });
        }

        // Escape key to close
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                const modalEl = document.getElementById('cookieModal');
                if (modalEl) {
                    closeModal();
                }
            }
        });
    }

    // Check for existing cookie consent
    function checkCookieConsent() {
        const consent = getCookie('cookie_consent');
        if (consent) {
            // User has already made a choice
            if (consent === 'all') {
                if (acceptAllBtn) {
                    acceptAllBtn.className = 'btn btn-primary';
                    acceptAllBtn.innerHTML = '<i class="fas fa-check"></i> Accepted All';
                }
            } else if (consent === 'essential') {
                if (essentialOnlyBtn) {
                    essentialOnlyBtn.className = 'btn btn-primary';
                    essentialOnlyBtn.innerHTML = '<i class="fas fa-shield-alt"></i> Essential Only';
                }
            } else if (consent === 'custom') {
                if (customizeBtn) {
                    customizeBtn.className = 'btn btn-primary';
                    customizeBtn.innerHTML = '<i class="fas fa-sliders-h"></i> Customized';
                }
            }
        }
    }

    function getCookie(name) {
        const value = '; ' + document.cookie;
        const parts = value.split('; ' + name + '=');
        if (parts.length === 2) {
            return parts.pop().split(';').shift();
        }
        return null;
    }

    // Check consent on page load
    checkCookieConsent();

    })();


    // ============================================
    // 26. CAREERS PAGE INTERACTIONS
    // ============================================

    (function() {
    'use strict';

    // Job Filtering
    const filterBtns = document.querySelectorAll('.job-filter-btn');
    const jobCards = document.querySelectorAll('.job-card');

    if (filterBtns.length && jobCards.length) {
        filterBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                // Remove active class from all filter buttons
                filterBtns.forEach(function(b) {
                    b.className = 'btn btn-outline job-filter-btn';
                    b.style.color = 'var(--primary)';
                    b.style.borderColor = 'var(--gray-300)';
                });

                // Add active class to clicked button
                this.className = 'btn btn-primary job-filter-btn';

                const filter = this.getAttribute('data-filter');

                jobCards.forEach(function(card) {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'flex';
                        // Add animation
                        card.style.animation = 'fadeInUp 0.4s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });

                // Show notification for filtered results
                const visibleJobs = document.querySelectorAll('.job-card[style*="display: flex"]');
                if (visibleJobs.length === 0) {
                    showFilterNotification('No jobs found in this category. Try another filter.');
                } else {
                    showFilterNotification('Showing ' + visibleJobs.length + ' job' + (visibleJobs.length > 1 ? 's' : '') + ' in this category.');
                }
            });
        });
    }

    // Filter notification
    function showFilterNotification(message) {
        const existing = document.querySelector('.filter-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'filter-notification';
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--primary-dark);
            color: var(--white);
            padding: 12px 24px;
            border-radius: var(--radius);
            z-index: 99998;
            font-weight: 500;
            font-size: 0.9rem;
            box-shadow: 0 8px 30px rgba(0,0,0,0.2);
            border: 1px solid rgba(212, 175, 55, 0.15);
            animation: slideDown 0.3s ease;
            max-width: 90%;
        `;

        notification.innerHTML = `
            <i class="fas fa-filter" style="color: var(--gold); margin-right: 10px;"></i>
            ${message}
        `;

        document.body.appendChild(notification);

        setTimeout(function() {
            notification.style.animation = 'slideUp 0.3s ease forwards';
            setTimeout(function() {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Job Detail Buttons - Show job details modal
    const detailBtns = document.querySelectorAll('.job-detail-btn');

    if (detailBtns.length) {
        const jobDetails = {
            '1': {
                title: 'Executive Protection Officer',
                department: 'Security',
                location: 'Nairobi, Kenya',
                type: 'Full Time',
                experience: '5+ years',
                description: 'We are seeking an experienced Executive Protection Officer to provide close protection for VIPs, high-net-worth individuals, and corporate executives. The ideal candidate has a background in law enforcement or military service with specialized training in protective operations.',
                responsibilities: [
                    'Provide close protection for clients in various settings',
                    'Conduct advance security assessments and route planning',
                    'Coordinate with local law enforcement when needed',
                    'Maintain detailed incident reports and security logs',
                    'Respond to security incidents and emergencies'
                ],
                requirements: [
                    '5+ years in executive protection or related field',
                    'Valid security license and certifications',
                    'Excellent communication and interpersonal skills',
                    'Physical fitness and ability to work long hours',
                    'First aid and emergency response training'
                ]
            },
            '2': {
                title: 'Senior Bodyguard',
                department: 'Security',
                location: 'Mombasa, Kenya',
                type: 'Urgent',
                experience: '7+ years',
                description: 'We are looking for a highly experienced Senior Bodyguard to lead security teams for high-profile events and personal protection assignments. The role requires exceptional leadership skills and extensive experience in protective operations.',
                responsibilities: [
                    'Lead and coordinate security teams',
                    'Develop security protocols and emergency plans',
                    'Conduct risk assessments and threat analysis',
                    'Train and mentor junior security personnel',
                    'Maintain high standards of professionalism and discretion'
                ],
                requirements: [
                    '7+ years in security and protection roles',
                    'Proven leadership experience',
                    'Advanced security certifications',
                    'Excellent judgment and decision-making skills',
                    'Physical fitness and defensive driving skills'
                ]
            },
            '3': {
                title: 'Certified Fitness Trainer',
                department: 'Fitness',
                location: 'Nairobi, Kenya',
                type: 'Part Time',
                experience: '3+ years',
                description: 'Join our team as a Certified Fitness Trainer and help clients achieve their health and fitness goals. We are looking for passionate trainers with strong communication skills and a commitment to client success.',
                responsibilities: [
                    'Design personalized fitness programs',
                    'Conduct one-on-one training sessions',
                    'Track client progress and adjust programs',
                    'Provide nutrition and wellness guidance',
                    'Maintain a safe and motivating training environment'
                ],
                requirements: [
                    '3+ years in fitness training',
                    'Recognized fitness certification (ACE, NASM, ISSA, etc.)',
                    'Strong interpersonal and motivational skills',
                    'Knowledge of anatomy and exercise physiology',
                    'First aid and CPR certification'
                ]
            },
            '4': {
                title: 'Security Consultant',
                department: 'Security',
                location: 'Kisumu, Kenya',
                type: 'Full Time',
                experience: '8+ years',
                description: 'We are seeking a seasoned Security Consultant to provide expert guidance on security audits, risk assessments, and strategic security planning for corporate clients and institutions.',
                responsibilities: [
                    'Conduct comprehensive security audits',
                    'Perform threat and risk assessments',
                    'Develop security policies and procedures',
                    'Provide security training and awareness programs',
                    'Advise clients on security technology solutions'
                ],
                requirements: [
                    '8+ years in security consulting or management',
                    'Advanced degree in security or related field',
                    'Professional certifications (CISSP, CPP, PSP, etc.)',
                    'Excellent analytical and communication skills',
                    'Strong understanding of security technologies'
                ]
            },
            '5': {
                title: 'Full Stack Developer',
                department: 'Technology',
                location: 'Remote / Nairobi',
                type: 'Full Time',
                experience: '4+ years',
                description: 'Join our technology team to build and maintain the HireGuard platform. We are looking for a Full Stack Developer with experience in modern web technologies and a passion for creating innovative solutions.',
                responsibilities: [
                    'Develop and maintain frontend and backend systems',
                    'Collaborate with product and design teams',
                    'Implement new features and functionality',
                    'Optimize application performance and scalability',
                    'Write clean, maintainable, and tested code'
                ],
                requirements: [
                    '4+ years of full stack development experience',
                    'Proficiency in JavaScript, Python, or PHP',
                    'Experience with React, Vue, or Angular',
                    'Knowledge of database systems (MySQL, PostgreSQL, MongoDB)',
                    'Strong problem-solving skills and attention to detail'
                ]
            },
            '6': {
                title: 'Marketing Manager',
                department: 'Corporate',
                location: 'Nairobi, Kenya',
                type: 'Full Time',
                experience: '5+ years',
                description: 'Lead our marketing strategy and brand growth initiatives as Marketing Manager. You will be responsible for developing and executing marketing campaigns that drive awareness and growth.',
                responsibilities: [
                    'Develop and implement marketing strategies',
                    'Manage brand positioning and messaging',
                    'Oversee digital marketing and social media',
                    'Lead marketing team and agency partnerships',
                    'Analyze market trends and competitor activities'
                ],
                requirements: [
                    '5+ years in marketing management',
                    'Experience in digital marketing and branding',
                    'Excellent leadership and communication skills',
                    'Strong analytical and strategic thinking',
                    'Experience with marketing analytics tools'
                ]
            },
            '7': {
                title: 'Bodybuilding Coach',
                department: 'Fitness',
                location: 'Various Locations',
                type: 'Freelance',
                experience: '3+ years',
                description: 'Join our network of Bodybuilding Coaches to provide specialized training for bodybuilding competitions, nutrition, and physique transformation.',
                responsibilities: [
                    'Develop competition preparation programs',
                    'Provide nutrition and supplementation guidance',
                    'Track and analyze client progress',
                    'Prepare clients for competitions',
                    'Maintain a professional coaching practice'
                ],
                requirements: [
                    '3+ years in bodybuilding coaching',
                    'Competition experience preferred',
                    'Strong knowledge of nutrition and supplements',
                    'Excellent communication and motivation skills',
                    'Ability to work flexible hours'
                ]
            }
        };

        detailBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const jobId = this.getAttribute('data-job');
                const details = jobDetails[jobId];

                if (details) {
                    showJobDetailModal(details);
                }
            });
        });

        // Job Detail Modal
        function showJobDetailModal(details) {
            const existingModal = document.getElementById('jobDetailModal');
            if (existingModal) {
                existingModal.remove();
            }

            const modal = document.createElement('div');
            modal.id = 'jobDetailModal';
            modal.style.cssText = `
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.7);
                backdrop-filter: blur(8px);
                z-index: 99999;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
                padding: 20px;
            `;

            const responsibilitiesList = details.responsibilities.map(function(item) {
                return `<li style="padding: 4px 0 4px 24px; position: relative; color: var(--gray-600);">
                    <i class="fas fa-check-circle" style="color: var(--gold); position: absolute; left: 0; top: 6px;"></i>
                    ${item}
                </li>`;
            }).join('');

            const requirementsList = details.requirements.map(function(item) {
                return `<li style="padding: 4px 0 4px 24px; position: relative; color: var(--gray-600);">
                    <i class="fas fa-check" style="color: var(--emerald); position: absolute; left: 0; top: 6px;"></i>
                    ${item}
                </li>`;
            }).join('');

            modal.innerHTML = `
                <div style="
                    background: var(--white);
                    border-radius: var(--radius);
                    max-width: 700px;
                    width: 100%;
                    max-height: 90vh;
                    overflow-y: auto;
                    padding: 40px 35px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                    position: relative;
                ">
                    <button id="jobModalClose" style="
                        position: sticky;
                        top: 0;
                        float: right;
                        background: transparent;
                        border: none;
                        font-size: 1.5rem;
                        cursor: pointer;
                        color: var(--gray-500);
                        transition: var(--transition-fast);
                        z-index: 10;
                    "><i class="fas fa-times"></i></button>

                    <h3 style="font-family: var(--font-secondary); font-weight: 700; color: var(--primary); font-size: 1.6rem;">
                        ${details.title}
                    </h3>

                    <div style="display: flex; gap: 12px; flex-wrap: wrap; margin: 12px 0 16px;">
                        <span style="background: var(--bg-light); padding: 4px 14px; border-radius: var(--radius-full); font-size: 0.85rem; color: var(--gray-600);">
                            <i class="fas fa-building"></i> ${details.department}
                        </span>
                        <span style="background: var(--bg-light); padding: 4px 14px; border-radius: var(--radius-full); font-size: 0.85rem; color: var(--gray-600);">
                            <i class="fas fa-map-marker-alt"></i> ${details.location}
                        </span>
                        <span style="background: var(--gold); padding: 4px 14px; border-radius: var(--radius-full); font-size: 0.85rem; color: var(--primary); font-weight: 600;">
                            ${details.type}
                        </span>
                        <span style="background: var(--bg-light); padding: 4px 14px; border-radius: var(--radius-full); font-size: 0.85rem; color: var(--gray-600);">
                            <i class="fas fa-briefcase"></i> ${details.experience}
                        </span>
                    </div>

                    <p style="color: var(--gray-700); line-height: 1.7; margin-bottom: 20px;">${details.description}</p>

                    <div style="margin-bottom: 20px;">
                        <h4 style="font-family: var(--font-secondary); font-weight: 700; color: var(--primary); margin-bottom: 10px;">
                            <i class="fas fa-tasks" style="color: var(--gold);"></i> Key Responsibilities
                        </h4>
                        <ul style="list-style: none; padding: 0;">${responsibilitiesList}</ul>
                    </div>

                    <div style="margin-bottom: 24px;">
                        <h4 style="font-family: var(--font-secondary); font-weight: 700; color: var(--primary); margin-bottom: 10px;">
                            <i class="fas fa-check-circle" style="color: var(--gold);"></i> Requirements
                        </h4>
                        <ul style="list-style: none; padding: 0;">${requirementsList}</ul>
                    </div>

                    <div style="display: flex; gap: 12px; flex-wrap: wrap; border-top: 1px solid var(--gray-200); padding-top: 20px;">
                        <a href="#apply" class="btn btn-primary" style="flex: 1; min-width: 140px;">
                            <i class="fas fa-paper-plane"></i> Apply Now
                        </a>
                        <button class="btn btn-outline-dark job-modal-close" style="flex: 1; min-width: 140px; color: var(--primary); border-color: var(--gray-300);">
                            Close
                        </button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            // Close modal functions
            function closeJobModal() {
                const modalEl = document.getElementById('jobDetailModal');
                if (modalEl) {
                    modalEl.style.animation = 'fadeOut 0.3s ease forwards';
                    setTimeout(function() {
                        modalEl.remove();
                    }, 300);
                }
            }

            const closeBtn = modal.querySelector('#jobModalClose');
            const closeBtns = modal.querySelectorAll('.job-modal-close');

            if (closeBtn) closeBtn.addEventListener('click', closeJobModal);
            closeBtns.forEach(function(btn) {
                btn.addEventListener('click', closeJobModal);
            });

            // Click outside to close
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    closeJobModal();
                }
            });

            // Escape key to close
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    const modalEl = document.getElementById('jobDetailModal');
                    if (modalEl) {
                        closeJobModal();
                    }
                }
            });
        }
    }

    // Careers Application Form
    const careersForm = document.getElementById('careersApplication');
    if (careersForm) {
        careersForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let valid = true;

            const inputs = this.querySelectorAll('input[required], select[required], textarea[required]');
            inputs.forEach(function(input) {
                input.classList.remove('error');
                if (!input.value.trim()) {
                    valid = false;
                    input.classList.add('error');
                }
                // File validation
                if (input.type === 'file' && input.files.length === 0) {
                    valid = false;
                    input.classList.add('error');
                }
            });

            if (valid) {
                const btn = this.querySelector('button[type="submit"]');
                const originalText = btn.innerHTML;

                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
                btn.disabled = true;

                // Simulate submission
                setTimeout(function() {
                    btn.innerHTML = '<i class="fas fa-check-circle"></i> Application Submitted!';
                    btn.style.background = 'var(--emerald)';
                    btn.style.color = 'var(--white)';

                    setTimeout(function() {
                        btn.innerHTML = originalText;
                        btn.disabled = false;
                        btn.style.background = '';
                        btn.style.color = '';
                        careersForm.reset();

                        showNotification('Your application has been submitted successfully! We\'ll be in touch soon.', 'success');
                    }, 3000);
                }, 2000);
            } else {
                showNotification('Please fill in all required fields correctly.', 'error');
                const firstError = careersForm.querySelector('.error');
                if (firstError) {
                    firstError.focus();
                }
            }
        });

        // Clear error on input
        careersForm.querySelectorAll('input, select, textarea').forEach(function(el) {
            el.addEventListener('input', function() {
                this.classList.remove('error');
            });
            el.addEventListener('change', function() {
                this.classList.remove('error');
            });
        });
    }

    // Apply Now buttons - smooth scroll to application form
    document.querySelectorAll('a[href="#apply"]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.getElementById('apply');
            if (target) {
                const navHeight = document.querySelector('.navbar') ? document.querySelector('.navbar').offsetHeight : 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    })();


    // ============================================
    // 27. ADD FADE OUT ANIMATION FOR MODALS
    // ============================================

    // Add fadeOut keyframes if not already present
    (function() {
    const styleExists = document.getElementById('modalAnimations');
    if (!styleExists) {
        const style = document.createElement('style');
        style.id = 'modalAnimations';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }

            @keyframes slideDown {
                from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
                to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }

            @keyframes slideUp {
                from { opacity: 1; transform: translateX(-50%) translateY(0); }
                to { opacity: 0; transform: translateX(-50%) translateY(-20px); }
            }
        `;
        document.head.appendChild(style);
    }
    })();

    console.log('✅ HireGuard frontend fully loaded and ready!');
});