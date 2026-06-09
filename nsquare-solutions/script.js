// ==========================================================================
// Live API & Email Configurations
// ==========================================================================
// 1. Email Access Key (Web3Forms): Get your free key at https://web3forms.com/
// If set, inquiries and bookings will be sent directly to your registered email!
const EMAIL_ACCESS_KEY = '0ff5b58a-bb79-498c-94f8-661e3a85e31a'; 

// 2. Chatbot Live API Keys (Local / Testing only):
// Paste your API key here to turn your chatbot widget into a live AI assistant!
// WARNING: Do not deploy keys to a public server as they can be stolen from the browser source.
const GEMINI_API_KEY = ''; // Get a key at https://aistudio.google.com/
const OPENAI_API_KEY = ''; // Get a key at https://platform.openai.com/

// 3. Custom Chatbot AI API Endpoint (Alternative to direct keys):
// E.g., const CHAT_API_URL = 'https://api.yourdomain.com/v1/chat';
const CHAT_API_URL = '';

document.addEventListener('DOMContentLoaded', () => {

    // Populate hidden access keys for Web3Forms
    const contactAccessKey = document.getElementById('contactAccessKey');
    const bookingAccessKey = document.getElementById('bookingAccessKey');
    if (contactAccessKey) contactAccessKey.value = EMAIL_ACCESS_KEY;
    if (bookingAccessKey) bookingAccessKey.value = EMAIL_ACCESS_KEY;

    /* ==========================================================================
       Mobile Menu Toggle
       ========================================================================== */
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileNavOverlay = document.getElementById('mobileNavOverlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta-btn');
    
    function toggleMobileMenu() {
        const isOpen = mobileNavOverlay.style.display === 'block';
        if (isOpen) {
            mobileNavOverlay.style.display = 'none';
            document.body.style.overflow = '';
            mobileMenuToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>`;
        } else {
            mobileNavOverlay.style.display = 'block';
            document.body.style.overflow = 'hidden'; // prevent scrolling behind menu
            mobileMenuToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
        }
    }

    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking links
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNavOverlay.style.display = 'none';
            document.body.style.overflow = '';
            mobileMenuToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>`;
        });
    });

    /* ==========================================================================
       Interactive Card Spotlight Hover Effect
       ========================================================================== */
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    /* ==========================================================================
       AI Chatbot Assistant Simulator
       ========================================================================== */
    const chatMessages = document.getElementById('chatMessages');
    const chatChips = document.getElementById('chatChips');
    const chatInputForm = document.getElementById('chatInputForm');
    const chatInputField = document.getElementById('chatInputField');
    const floatingChatBtn = document.getElementById('floatingChatBtn');
    const heroTryChatbot = document.getElementById('heroTryChatbot');

    let userMessageCount = 0;
    const botResponses = {
        "AI Strategy & Transformation": "We align your business vision with state-of-the-art AI, building robust deployment roadmaps for maximum growth. Let's discuss your transformation—book a consultation via the Contact Us page!",
        "AI Chatbot Development": "Our custom conversational LLMs are engineered to seamlessly automate customer support and operational queries on WhatsApp, Slack, or Web. Let's scope your chatbot—book a consultation on our Contact Us page!",
        "Custom AI SaaS": "We develop production-grade, secure, and highly scalable AI-driven SaaS platforms designed to dominate your market. Let's map out your architecture—book a consultation on our Contact Us page!",
        "Book a Consultation": "Please visit our Contact Us page and fill out the inquiry form to schedule a consultation with our team.",
        "default": "N² Solutions designs next-generation AI systems, custom chatbots, scalable SaaS platforms, and digital strategies engineered to scale your operations. Please visit our Contact Us page and fill out the form to get started."
    };

    function formatTime(date = new Date()) {
        let hours = date.getHours();
        let minutes = date.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return `${hours}:${minutes} ${ampm}`;
    }

    function appendMessage(text, sender = 'assistant') {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chat-message', sender);
        
        const bubbleDiv = document.createElement('div');
        bubbleDiv.classList.add('message-bubble');
        bubbleDiv.textContent = text;
        
        const timeSpan = document.createElement('span');
        timeSpan.classList.add('message-time');
        timeSpan.textContent = formatTime();
        
        messageDiv.appendChild(bubbleDiv);
        messageDiv.appendChild(timeSpan);
        chatMessages.appendChild(messageDiv);
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showTypingIndicator() {
        const indicatorDiv = document.createElement('div');
        indicatorDiv.classList.add('chat-message', 'assistant', 'typing-indicator-msg');
        
        const bubbleDiv = document.createElement('div');
        bubbleDiv.classList.add('message-bubble');
        bubbleDiv.style.display = 'flex';
        bubbleDiv.style.alignItems = 'center';
        bubbleDiv.style.gap = '4px';
        bubbleDiv.style.padding = '0.5rem 1rem';
        bubbleDiv.innerHTML = `
            <span style="width: 6px; height: 6px; background-color: var(--text-muted); border-radius: 50%; display: inline-block; animation: pulse-dot 1s infinite alternate 0.1s"></span>
            <span style="width: 6px; height: 6px; background-color: var(--text-muted); border-radius: 50%; display: inline-block; animation: pulse-dot 1s infinite alternate 0.3s"></span>
            <span style="width: 6px; height: 6px; background-color: var(--text-muted); border-radius: 50%; display: inline-block; animation: pulse-dot 1s infinite alternate 0.5s"></span>
        `;
        
        // Inline animation style definition if not present
        if (!document.getElementById('typing-indicator-style')) {
            const style = document.createElement('style');
            style.id = 'typing-indicator-style';
            style.innerHTML = `
                @keyframes pulse-dot {
                    from { transform: translateY(0); opacity: 0.3; }
                    to { transform: translateY(-3px); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }
        
        indicatorDiv.appendChild(bubbleDiv);
        chatMessages.appendChild(indicatorDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return indicatorDiv;
    }

    async function handleBotReply(userMessage) {
        // Remove option chips if they exist
        if (chatChips) {
            chatChips.style.display = 'none';
        }
        
        // Show Typing Indicator
        const indicator = showTypingIndicator();
        
        // If Gemini API Key is configured, make a direct request to Gemini API
        if (GEMINI_API_KEY) {
            try {
                const instructions = `You are the N² Assistant, a helpful AI customer service representative for N² Solutions.
Follow these strict instructions:
1. Highlight our core services: AI Strategy & Digital Transformation, AI Chatbot & Virtual Assistant Development, Custom AI SaaS Development, CRM & Customer Intelligence, Retail & E-Commerce AI, and Generative AI.
2. DO NOT give any information about pricing models, rates, or figures. If asked about cost or price, politely direct the user to visit our Contact Us page to book a consultation.
3. For booking consultations or contact queries, simply instruct the user to visit our Contact Us page and fill out the form. Keep this extremely brief and professional. Do not write long-winded or overly promotional text.
4. If asked about building static websites, say "We sure can build the static website!" and invite them to book a consultation on our Contact Us page.
5. Keep your responses highly intriguing, exciting, and professional. Avoid dry, generic, or defensive statements. Make the customer feel like they are getting a bespoke, high-impact solution designed just for their scale.
${userMessageCount === 1 ? '6. Since this is the user\'s very first message, you MUST start your response with "Thanks for reaching out!" followed by your answer.' : '6. Since this is a subsequent message, DO NOT start your response with "Thanks for reaching out!". Jump straight to your answer.'}`;

                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{
                                text: `${instructions}\n\nUser query: ${userMessage}`
                            }]
                        }]
                    })
                });
                const data = await response.json();
                const replyText = data.candidates[0].content.parts[0].text;
                
                setTimeout(() => {
                    indicator.remove();
                    appendMessage(replyText, 'assistant');
                }, 600);
                return;
            } catch (error) {
                console.error("Gemini API error:", error);
            }
        }

        // If OpenAI API Key is configured, make a direct request to OpenAI API
        if (OPENAI_API_KEY) {
            try {
                const instructions = `You are the N² Assistant, a helpful AI customer service representative for N² Solutions.
Follow these strict instructions:
1. Highlight our core services: AI Strategy & Digital Transformation, AI Chatbot & Virtual Assistant Development, Custom AI SaaS Development, CRM & Customer Intelligence, Retail & E-Commerce AI, and Generative AI.
2. DO NOT give any information about pricing models, rates, or figures. If asked about cost or price, politely direct the user to visit our Contact Us page to book a consultation.
3. For booking consultations or contact queries, simply instruct the user to visit our Contact Us page and fill out the form. Keep this extremely brief and professional. Do not write long-winded or overly promotional text.
4. If asked about building static websites, say "We sure can build the static website!" and invite them to book a consultation on our Contact Us page.
5. Keep your responses highly intriguing, exciting, and professional. Avoid dry, generic, or defensive statements. Make the customer feel like they are getting a bespoke, high-impact solution designed just for their scale.
${userMessageCount === 1 ? '6. Since this is the user\'s very first message, you MUST start your response with "Thanks for reaching out!" followed by your answer.' : '6. Since this is a subsequent message, DO NOT start your response with "Thanks for reaching out!". Jump straight to your answer.'}`;

                const response = await fetch('https://api.openai.com/v1/chat/completions', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${OPENAI_API_KEY}`
                    },
                    body: JSON.stringify({
                        model: "gpt-4o-mini",
                        messages: [
                            {
                                role: "system",
                                content: instructions
                            },
                            {
                                role: "user",
                                content: userMessage
                            }
                        ]
                      })
                  });
                  const data = await response.json();
                  const replyText = data.choices[0].message.content;
                  
                  setTimeout(() => {
                      indicator.remove();
                      appendMessage(replyText, 'assistant');
                  }, 600);
                  return;
              } catch (error) {
                  console.error("OpenAI API error:", error);
              }
          }

        // If Custom Chatbot API URL is configured, send request to custom API
        if (CHAT_API_URL) {
            try {
                const response = await fetch(CHAT_API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: userMessage })
                });
                const data = await response.json();
                
                setTimeout(() => {
                    indicator.remove();
                    appendMessage(data.reply || data.response || "Received your message!", 'assistant');
                }, 800);
                return;
            } catch (error) {
                console.error("Backend error:", error);
                // Fallback to local simulation if backend fetch fails
            }
        }
        
        // Match standard replies or fallback to default
        let reply = botResponses.default;
        const msgLower = userMessage.toLowerCase();
        
        if (msgLower.includes("static") || msgLower.includes("website")) {
            reply = "We sure can build a beautiful, high-performance static website for you! Let's discuss your design and functionality—book a quick consultation on our Contact Us page to get started.";
        } else if (msgLower.includes("price") || msgLower.includes("cost") || msgLower.includes("how much") || msgLower.includes("rate")) {
            reply = "We engineer bespoke, high-impact AI systems tailored specifically to your business goals. Because our solutions are custom-built for maximum ROI, we don't use generic off-the-shelf pricing. Let's co-create a solution for your scale—book a quick consultation on our Contact Us page to discuss!";
        } else if (msgLower.includes("chatbot") || msgLower.includes("bot") || msgLower.includes("assistant") || msgLower.includes("conversational")) {
            reply = botResponses["AI Chatbot Development"];
        } else if (msgLower.includes("saas") || msgLower.includes("software") || msgLower.includes("platform") || msgLower.includes("product")) {
            reply = botResponses["Custom AI SaaS"];
        } else if (msgLower.includes("strategy") || msgLower.includes("transformation") || msgLower.includes("roadmap") || msgLower.includes("consulting")) {
            reply = botResponses["AI Strategy & Transformation"];
        } else if (msgLower.includes("crm") || msgLower.includes("customer") || msgLower.includes("intelligence") || msgLower.includes("retention")) {
            reply = "We build advanced AI-driven CRM and customer intelligence solutions that analyze customer behavior, predict churn, and hyper-personalize engagements. Let's explore how we can optimize your customer retention—book a quick consultation on our Contact Us page!";
        } else if (msgLower.includes("retail") || msgLower.includes("e-commerce") || msgLower.includes("ecommerce") || msgLower.includes("shop") || msgLower.includes("store")) {
            reply = "Our retail and e-commerce AI models customize shopping journeys, optimize stock forecasting, and maximize conversions with dynamic pricing. Let's grow your digital store—book a quick consultation on our Contact Us page!";
        } else if (msgLower.includes("generative") || msgLower.includes("content") || msgLower.includes("image") || msgLower.includes("gpt") || msgLower.includes("text")) {
            reply = "We implement state-of-the-art Generative AI pipelines to automate high-quality content creation, text summaries, and creative assets. Let's supercharge your creative workflow—book a quick consultation on our Contact Us page!";
        } else if (msgLower.includes("book") || msgLower.includes("consultation") || msgLower.includes("meeting") || msgLower.includes("call") || msgLower.includes("schedule")) {
            reply = botResponses["Book a Consultation"];
        } else if (msgLower.includes("hello") || msgLower.includes("hi") || msgLower.includes("hey")) {
            reply = "I am ready to help! You can ask me about our AI services (Strategy, Chatbots, custom SaaS, CRM, E-Commerce, Generative AI) or how to book a consultation.";
        }

        // Prepend greeting on first user message
        if (userMessageCount === 1) {
            reply = "Thanks for reaching out! " + reply;
        }

        setTimeout(() => {
            indicator.remove();
            appendMessage(reply, 'assistant');
        }, 1200);
    }

    // Preset Chip Click Event
    const chips = document.querySelectorAll('.chat-chip');
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            const prompt = chip.getAttribute('data-prompt');
            userMessageCount++;
            appendMessage(prompt, 'user');
            handleBotReply(prompt);
        });
    });

    // Custom Input Form Submission
    chatInputForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userMsg = chatInputField.value.trim();
        if (!userMsg) return;
        
        userMessageCount++;
        appendMessage(userMsg, 'user');
        chatInputField.value = '';
        handleBotReply(userMsg);
    });

    // Floating Chat Button Toggle (Scrolls to Chat Widget / Focuses it)
    floatingChatBtn.addEventListener('click', () => {
        const widget = document.getElementById('chatbot');
        widget.scrollIntoView({ behavior: 'smooth', block: 'center' });
        chatInputField.focus();
        // Dynamic effect
        widget.querySelector('.chat-widget').style.borderColor = 'var(--color-primary)';
        setTimeout(() => {
            widget.querySelector('.chat-widget').style.borderColor = 'var(--border-color)';
        }, 1500);
    });

    // Hero Try Chatbot CTA scroll
    if (heroTryChatbot) {
        heroTryChatbot.addEventListener('click', () => {
            const widget = document.getElementById('chatbot');
            widget.scrollIntoView({ behavior: 'smooth', block: 'center' });
            chatInputField.focus();
        });
    }

    /* ==========================================================================
       Consultation Booking Modal Logic
       ========================================================================== */
    const ctaModal = document.getElementById('ctaModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const closeCtaModal = document.getElementById('closeCtaModal');
    const openCtaModal = document.getElementById('openCtaModal');
    const consultationForm = document.getElementById('consultationForm');
    const formSuccessState = document.getElementById('formSuccessState');
    const closeSuccessBtn = document.getElementById('closeSuccessBtn');
    
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const formService = document.getElementById('formService');

    // Trigger modal selectors
    const bookBtns = document.querySelectorAll('.book-consultation-btn, .get-started-btn, .get-in-touch-btn');

    function openModal(titleText = "Book a Consultation", descText = "Fill out the form below, and our AI consultants will get in touch with you shortly.", selectedService = "") {
        modalTitle.textContent = titleText;
        modalDesc.textContent = descText;
        
        if (selectedService) {
            formService.value = selectedService;
        }

        ctaModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        ctaModal.classList.remove('active');
        document.body.style.overflow = '';
        // Reset form & states
        setTimeout(() => {
            consultationForm.style.display = 'flex';
            formSuccessState.style.display = 'none';
            consultationForm.reset();
            const submitBtn = consultationForm.querySelector('.form-submit-btn');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit Request';
        }, 300);
    }

    bookBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            let title = "Book a Consultation";
            let desc = "Book a strategy call with our AI engineering leads to map out your architecture.";
            let serviceValue = "strategy";

            // If clicked from get started/get in touch
            if (btn.classList.contains('get-in-touch-btn') || btn.classList.contains('get-started-btn')) {
                title = "Get In Touch";
                desc = "Let's collaborate! Leave a message detailing your software and business goals.";
            }

            // Adjust preselected options based on context if card is clicked
            const card = btn.closest('.service-card');
            if (card) {
                const cardTitle = card.querySelector('.service-title').textContent;
                title = `Consultation: ${cardTitle}`;
                desc = `Inquire about our specialized ${cardTitle} services.`;
                
                if (cardTitle.includes("Strategy")) serviceValue = "strategy";
                else if (cardTitle.includes("Chatbot")) serviceValue = "chatbot";
                else if (cardTitle.includes("SaaS")) serviceValue = "saas";
                else if (cardTitle.includes("CRM")) serviceValue = "crm";
                else if (cardTitle.includes("Retail")) serviceValue = "retail";
                else if (cardTitle.includes("Generative")) serviceValue = "generative";
            }

            openModal(title, desc, serviceValue);
        });
    });

    closeCtaModal.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    closeSuccessBtn.addEventListener('click', closeModal);

    // Form submission action
    consultationForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = consultationForm.querySelector('.form-submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processing request...';

        // If Email Access Key is configured, post to Web3Forms
        if (EMAIL_ACCESS_KEY) {
            try {
                const formData = new FormData(consultationForm);
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                
                if (response.ok) {
                    consultationForm.style.display = 'none';
                    formSuccessState.style.display = 'flex';
                    return;
                } else {
                    console.error("Form submission failed");
                }
            } catch (error) {
                console.error("Email API submit error:", error);
            }
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit Request';
            alert('Failed to send inquiry via Web3Forms. Falling back to local demonstration.');
        }

        // Simulate API network request locally
        setTimeout(() => {
            consultationForm.style.display = 'none';
            formSuccessState.style.display = 'flex';
        }, 1500);
    });

    /* ==========================================================================
       Inline Contact Form Submission
       ========================================================================== */
    const contactUsForm = document.getElementById('contactUsForm');
    const contactSuccessState = document.getElementById('contactSuccessState');

    if (contactUsForm) {
        contactUsForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = contactUsForm.querySelector('.form-submit-btn');
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <span style="display:inline-block; animation: spin 1s infinite linear;">⌛</span>';

            // Add simple inline spin animation stylesheet if not present
            if (!document.getElementById('spin-style')) {
                const style = document.createElement('style');
                style.id = 'spin-style';
                style.innerHTML = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
                document.head.appendChild(style);
            }

            if (EMAIL_ACCESS_KEY) {
                try {
                    const formData = new FormData(contactUsForm);
                    const response = await fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        body: formData
                    });
                    
                    if (response.ok) {
                        contactUsForm.style.display = 'none';
                        contactSuccessState.style.display = 'flex';
                        return;
                    }
                } catch (error) {
                    console.error("Email send error:", error);
                }
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Message';
                alert('Failed to submit message to Web3Forms. Falling back to local demonstration.');
            }

            // Simulated response
            setTimeout(() => {
                contactUsForm.style.display = 'none';
                contactSuccessState.style.display = 'flex';
            }, 1200);
        });
    }

});
