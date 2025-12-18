        // ========================================
        // EMAILJS CONFIGURATION
        // ========================================
        // REPLACE THESE WITH YOUR ACTUAL EMAILJS VALUES
        const EMAILJS_CONFIG = {
            publicKey: 'qkbvGNbRFmZRFoEBB',                    // Replace with YOUR public key
            serviceId: 'service_82jm3zu',                       // Replace with YOUR service ID
            templateId_Admin: 'template_go6h3ib',    // Replace with YOUR admin template ID
            templateId_User: 'template_fyecuwp'          // Replace with YOUR user template ID
        };

        // Initialize EmailJS
        if (typeof emailjs !== 'undefined') {
            emailjs.init(EMAILJS_CONFIG.publicKey);
        }

        // Custom Cursor
        const cursor = document.querySelector('.cursor');
        const cursorFollower = document.querySelector('.cursor-follower');

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 50);
        });

        // Typing Animation
        function initTypingAnimation() {
            const typingElement = document.getElementById('typingText');
            if (!typingElement) return;

            const phrases = [
                'Elite Full-Stack Engineer',
                'SaaS Founder & Architect',
                'Django & Python Specialist',
                'Automation Expert',
                'API Integration Master',
                'E-Commerce Developer'
            ];

            let phraseIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let typingSpeed = 100;

            function type() {
                const currentPhrase = phrases[phraseIndex];
                
                if (isDeleting) {
                    typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
                    charIndex--;
                    typingSpeed = 50;
                } else {
                    typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
                    charIndex++;
                    typingSpeed = 100;
                }

                if (!isDeleting && charIndex === currentPhrase.length) {
                    typingSpeed = 2000; // Pause at end
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    typingSpeed = 500; // Pause before next phrase
                }

                setTimeout(type, typingSpeed);
            }

            type();
        }

        window.addEventListener('load', initTypingAnimation);

        // Animate hero description words
        function animateHeroDescription() {
            const description = document.querySelector('.hero-description');
            if (!description) return;

            const text = description.textContent;
            const words = text.split(' ');
            
            description.innerHTML = words.map((word, index) => 
                `<span style="animation-delay: ${index * 0.05}s">${word}</span>`
            ).join(' ');
        }

        window.addEventListener('load', animateHeroDescription);

        // Typing indicator for contact form
        const messageInput = document.getElementById('messageInput');
        const typingIndicator = document.getElementById('typingIndicator');
        const charCount = document.getElementById('charCount');
        let typingTimer;

        if (messageInput && typingIndicator && charCount) {
            messageInput.addEventListener('input', () => {
                const length = messageInput.value.length;
                const maxLength = 1000;
                
                // Update character count
                charCount.textContent = `${length} / ${maxLength} characters`;
                charCount.classList.add('visible');
                
                // Warning color when approaching limit
                if (length > maxLength * 0.9) {
                    charCount.classList.add('warning');
                } else {
                    charCount.classList.remove('warning');
                }
                
                // Typing indicator
                if (length > 0) {
                    typingIndicator.classList.add('active');
                    
                    clearTimeout(typingTimer);
                    typingTimer = setTimeout(() => {
                        typingIndicator.classList.remove('active');
                    }, 1500);
                } else {
                    typingIndicator.classList.remove('active');
                    charCount.classList.remove('visible');
                }
            });
        }

        // Animate stat numbers counting up
        function animateStats() {
            const stats = document.querySelectorAll('.hero-stats .stat-number');
            
            stats.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const suffix = target === 100 ? '%' : '+';
                let current = 0;
                const increment = target / 50;
                const duration = 2000;
                const stepTime = duration / 50;
                
                const counter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target + suffix;
                        clearInterval(counter);
                    } else {
                        stat.textContent = Math.floor(current) + suffix;
                    }
                }, stepTime);
            });
        }

        // Trigger stat animation after page load
        window.addEventListener('load', () => {
            setTimeout(animateStats, 1000);
        });

        // Smooth Scroll
        function scrollToSection(id) {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        // Scroll Reveal
        function reveal() {
            const reveals = document.querySelectorAll('.reveal');
            reveals.forEach(element => {
                const windowHeight = window.innerHeight;
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < windowHeight - elementVisible) {
                    element.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', reveal);
        reveal();

        // Navbar Scroll Effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Update active nav link based on scroll position
            updateActiveNavLink();
            
            // Update scroll progress bar
            updateScrollProgress();
        });

        function updateScrollProgress() {
            const scrollProgress = document.getElementById('scrollProgress');
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            scrollProgress.style.width = scrolled + '%';
            
            // Show/hide scroll to top button
            const scrollToTopBtn = document.getElementById('scrollToTop');
            if (window.scrollY > 500) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        }

        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        function updateActiveNavLink() {
            const sections = ['home', 'about', 'projects', 'services', 'contact'];
            const navLinks = document.querySelectorAll('.nav-links a');
            
            let currentSection = '';
            
            sections.forEach(sectionId => {
                const section = document.getElementById(sectionId);
                if (section) {
                    const sectionTop = section.offsetTop - 100;
                    const sectionBottom = sectionTop + section.offsetHeight;
                    
                    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                        currentSection = sectionId;
                    }
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('onclick')?.includes(currentSection)) {
                    link.classList.add('active');
                }
            });
        }

        // Initial check
        updateActiveNavLink();

        // Theme Toggle
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;

        themeToggle.addEventListener('click', () => {
            if (body.classList.contains('dark')) {
                body.classList.remove('dark');
                body.classList.add('light');
                themeToggle.textContent = '☀️';
            } else {
                body.classList.remove('light');
                body.classList.add('dark');
                themeToggle.textContent = '🌙';
            }
        });

        // SECRET ADMIN ACCESS
        // Method 1: Triple-click logo
        let logoClickCount = 0;
        let logoClickTimer;

        document.getElementById('logoTrigger').addEventListener('click', () => {
            logoClickCount++;
            clearTimeout(logoClickTimer);
            
            if (logoClickCount === 3) {
                openAdmin();
                logoClickCount = 0;
            }
            
            logoClickTimer = setTimeout(() => {
                logoClickCount = 0;
            }, 600);
        });

        // Method 2: Keyboard shortcut Ctrl+Shift+A
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'A') {
                e.preventDefault();
                openAdmin();
            }
        });

        function openAdmin() {
            document.getElementById('adminPanel').classList.add('active');
        }

        function closeAdmin() {
            document.getElementById('adminPanel').classList.remove('active');
        }

        // Password Management with localStorage (works everywhere)
        const DEFAULT_PASSWORD = 'admin123';

        function getStoredPassword() {
            return localStorage.getItem('admin-password') || DEFAULT_PASSWORD;
        }

        function savePassword(newPassword) {
            try {
                localStorage.setItem('admin-password', newPassword);
                return true;
            } catch (error) {
                console.error('Error saving password:', error);
                return false;
            }
        }

        function loginAdmin() {
            const password = document.getElementById('adminPassword').value.trim();
            const storedPassword = getStoredPassword();
            
            if (password === storedPassword) {
                document.getElementById('adminLogin').classList.add('hidden');
                document.getElementById('adminContent').classList.remove('hidden');
                loadProjectsList();
            } else {
                alert('❌ Incorrect password');
            }
        }

        function changePassword() {
            const currentPassword = document.getElementById('currentPassword').value.trim();
            const newPassword = document.getElementById('newPassword').value.trim();
            const confirmPassword = document.getElementById('confirmPassword').value.trim();
            const passwordMessage = document.getElementById('passwordMessage');
            
            // Validate inputs
            if (!currentPassword || !newPassword || !confirmPassword) {
                showPasswordMessage('❌ Please fill all password fields', 'error');
                return;
            }
            
            // Check current password
            const storedPassword = getStoredPassword();
            if (currentPassword !== storedPassword) {
                showPasswordMessage('❌ Current password is incorrect', 'error');
                return;
            }
            
            // Check password length
            if (newPassword.length < 6) {
                showPasswordMessage('❌ New password must be at least 6 characters', 'error');
                return;
            }
            
            // Check if passwords match
            if (newPassword !== confirmPassword) {
                showPasswordMessage('❌ New passwords do not match', 'error');
                return;
            }
            
            // Save new password
            const success = savePassword(newPassword);
            
            if (success) {
                showPasswordMessage('✅ Password updated successfully!', 'success');
                
                // Clear fields
                document.getElementById('currentPassword').value = '';
                document.getElementById('newPassword').value = '';
                document.getElementById('confirmPassword').value = '';
            } else {
                showPasswordMessage('❌ Failed to save password. Please try again.', 'error');
            }
        }

        function showPasswordMessage(text, type) {
            const passwordMessage = document.getElementById('passwordMessage');
            passwordMessage.textContent = text;
            passwordMessage.classList.remove('hidden', 'success', 'error');
            passwordMessage.classList.add(type);
            
            setTimeout(() => {
                passwordMessage.classList.add('hidden');
            }, type === 'success' ? 3000 : 5000);
        }

        // Add event listener to password input for Enter key
        document.addEventListener('DOMContentLoaded', function() {
            const adminPasswordInput = document.getElementById('adminPassword');
            if (adminPasswordInput) {
                adminPasswordInput.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        loginAdmin();
                    }
                });
            }
            
            // Add Enter key support for password change fields
            const passwordFields = ['currentPassword', 'newPassword', 'confirmPassword'];
            passwordFields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (field) {
                    field.addEventListener('keypress', function(e) {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            changePassword();
                        }
                    });
                }
            });
        });

        // Image Preview
        const imageInput = document.getElementById('projectImage');
        const imagePreview = document.getElementById('imagePreview');

        if (imageInput) {
            imageInput.addEventListener('input', function() {
                if (this.value) {
                    imagePreview.src = this.value;
                    imagePreview.classList.remove('hidden');
                } else {
                    imagePreview.classList.add('hidden');
                }
            });
        }

        // Projects Management with localStorage (works everywhere)
        const defaultProjects = [
            {
                title: 'AI Price Optimization SaaS',
                status: 'In Development',
                description: 'Enterprise-grade competitive intelligence platform. Real-time price tracking, AI-powered recommendations, and automated repricing for e-commerce stores. Built for scale with Django, Celery, and PostgreSQL.',
                tech: ['Django', 'HTMX', 'Celery', 'PostgreSQL', 'Redis', 'Tailwind'],
                featured: true,
                image: ''
            },
            {
                title: 'E-Commerce Analytics Dashboard',
                status: 'Live',
                description: 'Real-time analytics platform for Shopify merchants. Features inventory management, sales forecasting, customer segmentation, and automated reporting with interactive data visualizations.',
                tech: ['Django', 'Chart.js', 'PostgreSQL', 'HTMX'],
                featured: false,
                image: ''
            },
            {
                title: 'Intelligent Web Scraper',
                status: 'Active',
                description: 'Production-ready scraping solution with anti-detection, proxy rotation, scheduling, and export capabilities. Processes 100K+ data points daily with 99.9% uptime.',
                tech: ['Python', 'BeautifulSoup', 'Celery', 'Redis'],
                featured: false,
                image: ''
            },
            {
                title: 'Multi-Vendor API Gateway',
                status: 'Live',
                description: 'Unified API platform integrating Stripe, PayPal, shipping carriers, and inventory systems. RESTful architecture with comprehensive documentation and webhooks.',
                tech: ['Django REST', 'PostgreSQL', 'Celery', 'Redis'],
                featured: false,
                image: ''
            }
        ];

        function loadProjects() {
            try {
                const stored = localStorage.getItem('elite-portfolio-projects');
                return stored ? JSON.parse(stored) : defaultProjects;
            } catch (error) {
                return defaultProjects;
            }
        }

        function saveProjects(projects) {
            try {
                localStorage.setItem('elite-portfolio-projects', JSON.stringify(projects));
                return true;
            } catch (error) {
                console.error('Error saving projects:', error);
                return false;
            }
        }

        function renderProjects() {
            const grid = document.getElementById('projectsGrid');
            const projects = loadProjects();
            
            grid.innerHTML = '';
            
            projects.forEach(project => {
                const card = document.createElement('div');
                card.className = `glass-card project-card ${project.featured ? 'featured' : ''}`;
                
                const techTags = project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

                card.innerHTML = `
                    ${project.image ? `<img src="${project.image}" class="project-image" alt="${project.title}">` : ''}
                    <div class="project-content">
                        <div class="project-badges">
                            ${project.featured ? '<span class="badge badge-featured">⭐ Featured</span>' : ''}
                            ${project.status ? `<span class="badge badge-status">${project.status}</span>` : ''}
                        </div>
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        <div class="tech-stack">${techTags}</div>
                        <a onclick="scrollToSection('contact')" class="project-link">
                            Discuss Project <span>→</span>
                        </a>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        function addProject() {
            const title = document.getElementById('projectTitle').value;
            const status = document.getElementById('projectStatus').value;
            const description = document.getElementById('projectDescription').value;
            const tech = document.getElementById('projectTech').value.split(',').map(t => t.trim());
            const image = document.getElementById('projectImage').value;
            const featured = document.getElementById('projectFeatured').checked;

            if (!title || !description || !tech.length) {
                alert('❌ Please fill all required fields');
                return;
            }

            const projects = loadProjects();
            projects.unshift({ title, status, description, tech, image, featured });
            saveProjects(projects);
            
            document.getElementById('projectTitle').value = '';
            document.getElementById('projectStatus').value = '';
            document.getElementById('projectDescription').value = '';
            document.getElementById('projectTech').value = '';
            document.getElementById('projectImage').value = '';
            document.getElementById('projectFeatured').checked = false;
            imagePreview.classList.add('hidden');
            
            renderProjects();
            loadProjectsList();
            
            alert('✅ Project added successfully!');
        }

        function deleteProject(index) {
            if (confirm('Delete this project?')) {
                const projects = loadProjects();
                projects.splice(index, 1);
                saveProjects(projects);
                renderProjects();
                loadProjectsList();
            }
        }

        function loadProjectsList() {
            const projects = loadProjects();
            const list = document.getElementById('projectList');
            
            list.innerHTML = projects.map((p, i) => `
                <div class="project-item">
                    <div class="project-item-header">
                        <span class="project-item-title">${p.title}</span>
                        <button class="delete-btn" onclick="deleteProject(${i})">Delete</button>
                    </div>
                    <div class="project-item-details">${p.status} • ${p.tech.join(', ')}</div>
                </div>
            `).join('');
        }

        window.addEventListener('load', renderProjects);

        // Services
        const services = [
            {
                icon: '💻',
                title: 'Full-Stack Development',
                description: 'Enterprise web applications, SaaS products, and custom platforms built with Django, Python, and modern JavaScript frameworks',
                price: 'From $1,500'
            },
            {
                icon: '⚡',
                title: 'API & Integration',
                description: 'RESTful API design, microservices architecture, third-party integrations, and real-time data synchronization',
                price: 'From $800'
            },
            {
                icon: '🎨',
                title: 'UI/UX Development',
                description: 'High-performance frontends with HTMX, Tailwind CSS, responsive design, and progressive web app capabilities',
                price: 'From $600'
            },
            {
                icon: '🤖',
                title: 'Automation Solutions',
                description: 'Business process automation, intelligent web scraping, task scheduling, and workflow optimization',
                price: 'From $500'
            }
        ];

        const servicesGrid = document.getElementById('servicesGrid');
        services.forEach(s => {
            servicesGrid.innerHTML += `
                <div class="glass-card service-card">
                    <div class="service-icon">${s.icon}</div>
                    <h3 class="service-title">${s.title}</h3>
                    <p class="service-description">${s.description}</p>
                    <div class="service-price">${s.price}</div>
                </div>
            `;
        });

        // ========================================
        // CONTACT FORM HANDLER
        // ========================================
        window.addEventListener('load', function() {
            const contactForm = document.getElementById('contactForm');
            
            if (!contactForm) return;
            
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const submitBtn = document.getElementById('submitBtn');
                const btnText = document.getElementById('btnText');
                const formMessage = document.getElementById('formMessage');
                
                // Show loading
                btnText.innerHTML = '<span class="spinner"></span> Sending...';
                submitBtn.disabled = true;
                formMessage.className = 'form-message hidden';
                
                // Check EmailJS
                if (typeof emailjs === 'undefined') {
                    formMessage.textContent = '❌ EmailJS not loaded. Please refresh the page.';
                    formMessage.className = 'form-message error';
                    btnText.textContent = 'Send Message →';
                    submitBtn.disabled = false;
                    return;
                }
                
                // Get form data
                const formData = {
                    user_name: contactForm.user_name.value,
                    user_email: contactForm.user_email.value,
                    project_type: contactForm.project_type.value,
                    budget: contactForm.budget.value,
                    message: contactForm.message.value
                };
                
                // Send admin email first
                emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId_Admin, formData)
                    .then(function(response) {
                        // Send user auto-reply
                        return emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId_User, {
                            to_email: formData.user_email,
                            to_name: formData.user_name,
                            project_type: formData.project_type,
                            budget: formData.budget
                        });
                    })
                    .then(function(response) {
                        // Success
                        contactForm.reset();
                        formMessage.textContent = '✅ Message sent successfully! Check your email for confirmation. I\'ll respond within 24 hours.';
                        formMessage.className = 'form-message success';
                        
                        setTimeout(function() {
                            formMessage.className = 'form-message hidden';
                        }, 5000);
                    })
                    .catch(function(error) {
                        let msg = '❌ ';
                        
                        if (error.text) {
                            if (error.text.includes('template')) {
                                msg += 'Template not found. Please check your template IDs in EmailJS dashboard.';
                            } else if (error.text.includes('service')) {
                                msg += 'Service not found. Please check your Service ID.';
                            } else if (error.text.includes('public')) {
                                msg += 'Invalid public key. Please check your credentials.';
                            } else {
                                msg += error.text;
                            }
                        } else {
                            msg += 'Failed to send. Please email me at: mosesjoseph102030@gmail.com';
                        }
                        
                        formMessage.textContent = msg;
                        formMessage.className = 'form-message error';
                        
                        setTimeout(function() {
                            formMessage.className = 'form-message hidden';
                        }, 10000);
                    })
                    .finally(function() {
                        btnText.textContent = 'Send Message →';
                        submitBtn.disabled = false;
                    });
            });
        });

        // Generate particles
        const bgAnimated = document.querySelector('.bg-animated');
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 20 + 's';
            bgAnimated.appendChild(particle);
        }