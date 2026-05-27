  // Inlined api.js to resolve ReferenceError in the preview environment
        function getCookie(name) {
            let cookieValue = null;
            if (document.cookie && document.cookie !== '') {
                const cookies = document.cookie.split(';');
                for (let i = 0; i < cookies.length; i++) {
                    const cookie = cookies[i].trim();
                    if (cookie.substring(0, name.length + 1) === (name + '=')) {
                        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                        break;
                    }
                }
            }
            return cookieValue;
        }

     //   const BASE_URL = 'http://127.0.0.1:8000/api/auth';
     const BASE_URL = 'http://${currentHost}:8000/api/auth'; 

        const api = {
            async request(endpoint, method = 'GET', data = null) {
                try {
                    const options = {
                        method,
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include', // Important for HttpOnly cookies
                    };
                    if (data) options.body = JSON.stringify(data);

                    const response = await fetch(`${BASE_URL}${endpoint}`, options);
                    const result = await response.json();

                    if (!response.ok) {
                        return { success: false, error: result.error || 'Request failed' };
                    }
                    return { success: true, data: result };
                } catch (err) {
                    return { success: false, error: 'Server connection error' };
                }
            },
            register: (name, email, pass) => api.request('/register/', 'POST', { full_name: name, email, password: pass }),
            verifyOTP: (email, otp) => api.request('/verify-otp/', 'POST', { email, otp }),
            login: (email, pass) => api.request('/login/', 'POST', { email, password: pass }),
            logout: () => api.request('/logout/', 'POST'),
            me: () => api.request('/me/', 'GET')
        };

        // Check Authentication via API
        async function initDashboard() {
            const res = await api.me();
            
            if (res.success && res.data) {
                const user = res.data;
                const fullName = user.full_name || user.email.split('@')[0];
                const firstName = fullName.split(' ')[0];
                
                document.getElementById('welcome-title').textContent = `Welcome back, ${firstName}! 👋`;
                document.getElementById('user-name-header').textContent = fullName;
                document.getElementById('profile-initials').textContent = firstName.charAt(0).toUpperCase();
                
                // Show dashboard content
                document.getElementById('auth-content').style.display = 'grid';
            } else {
                // Not logged in (no valid HttpOnly cookie) -> Redirect
                window.location.href = 'login.html';
            }
        }
        
        initDashboard();

        // Handle Logout
        async function handleLogout() {
            await api.logout();
            window.location.href = 'index.html';
        }

        // Mobile Sidebar Logic
        const dashboardHamburger = document.getElementById('dashboard-hamburger');
        const sidebar = document.getElementById('sidebar');

        if (dashboardHamburger) {
            dashboardHamburger.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });
        }

        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 900) {
                if (!sidebar.contains(e.target) && !dashboardHamburger.contains(e.target)) {
                    sidebar.classList.remove('active');
                }
            }
        });