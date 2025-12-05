// Data for Steps
const stepsData = [
    {
      id: 1,
      title: "1. Deep dive into your goals and team structure.",
      description: "We take the time to understand your unique needs and goals. Our talent becomes an extension of your team, supporting your customer experience initiatives within your strategic direction."
    },
    {
      id: 2,
      title: "2. We design a customized solution for you.",
      description: "Within 1 week, we'll design a customized solution tailored to your unique needs. This includes selecting the right talent, customizing training and onboarding, and integrating with your existing processes."
    },
    {
      id: 3,
      title: "3. Review and assemble your dream team.",
      description: "Let us handle the screening and recruitment so you can build your dream team. We identify candidates who match your precise needs, coordinate interviews, and collect your feedback."
    },
    {
      id: 4,
      title: "4. We'll implement a dedicated training program.",
      description: "Our training, onboarding and assessments integrate with your processes while optimizing for scale and cultural nuance. We develop programs tailored to complement your approach."
    },
    {
      id: 5,
      title: "5. Go Live & schedule check-ins!",
      description: "Curtains Up - Your dedicated team is now fully operational. We will set up regular check-ins that work with your schedule, not ours."
    }
];

// Data for Reviews
const REVIEWS = [
    {
        quote: "SJ IT LTD completely transformed our customer support. Their team is proactive, professional, and culturally aligned.",
        author: "Sarah Jenkins",
        role: "VP of Operations",
        companySize: "Enterprise",
        industry: "Tech"
    },
    {
        quote: "Scaling our data operations was a nightmare until we partnered with them. The quality and speed are unmatched.",
        author: "Michael Chen",
        role: "CTO",
        companySize: "Mid-Market",
        industry: "Data Science"
    },
    {
        quote: "Best outsourcing decision we've made. They feel like true partners, not just vendors.",
        author: "Elena Rodriguez",
        role: "Head of CX",
        companySize: "Startup",
        industry: "Retail"
    },
    {
        quote: "The flexibility they offer is a game changer. We scaled up for the holidays in two weeks flat.",
        author: "Marcus Thorne",
        role: "Director of Support",
        companySize: "Enterprise",
        industry: "E-commerce"
    },
    {
        quote: "Their Trust & Safety team helped us reduce community violations by 40% in the first quarter.",
        author: "Priya Patel",
        role: "Community Lead",
        companySize: "Scale-up",
        industry: "Social Media"
    }
];

// WAIT FOR DOM
document.addEventListener('DOMContentLoaded', () => {

    // 1. RE-RENDER ICONS (Critical Fix for Services/Header)
    // Aggressive loading strategy
    const loadIcons = () => {
        if (window.lucide) {
            window.lucide.createIcons();
        } else {
            // Retry if library not ready yet
            setTimeout(loadIcons, 100);
        }
    };
    loadIcons();

    // 2. MOBILE MENU LOGIC (From Scratch - Overlay)
    const menuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const menuOverlay = document.getElementById('mobile-menu-overlay');
    const menuContent = document.getElementById('mobile-menu-content');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openMenu() {
        if(menuOverlay && menuContent) {
            menuOverlay.classList.remove('pointer-events-none', 'opacity-0');
            menuContent.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden'; // Lock Body Scroll
        }
    }

    function closeMenu() {
        if(menuOverlay && menuContent) {
            menuContent.classList.add('translate-x-full');
            // Delay hiding the overlay until animation finishes
            setTimeout(() => {
                menuOverlay.classList.add('pointer-events-none', 'opacity-0');
            }, 300);
            document.body.style.overflow = ''; // Unlock Body Scroll
        }
    }

    if(menuBtn) menuBtn.addEventListener('click', openMenu);
    if(closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
    
    // Close on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    // Close on clicking outside menu content
    if(menuOverlay) {
        menuOverlay.addEventListener('click', (e) => {
            if (e.target === menuOverlay || e.target.classList.contains('absolute')) {
                closeMenu();
            }
        });
    }

    // 3. STEPS ACCORDION LOGIC (Restored functionality)
const stepItems = document.querySelectorAll('.step-item');

stepItems.forEach(item => {
    item.addEventListener('click', function() {
        const id = parseInt(this.getAttribute('data-id'));

        stepItems.forEach(otherItem => {
            const content = otherItem.querySelector('.step-content');
            const titleH3 = otherItem.querySelector('h3');

            // FIXED selector
            const iconContainer = otherItem.querySelector('.p-2.rounded-full');
            const icon = iconContainer ? iconContainer.querySelector('i') : null;

            if (otherItem === item) {
                // Open
                content.classList.remove('max-h-0', 'opacity-0');
                content.classList.add('max-h-48', 'opacity-100');

                otherItem.classList.add('border-brand-500', 'shadow-lg', 'ring-1', 'ring-brand-100');
                otherItem.classList.remove('border-gray-200');

                titleH3.classList.remove('text-gray-900');
                titleH3.classList.add('text-brand-600');

                iconContainer.classList.remove('bg-gray-100', 'text-gray-600');
                iconContainer.classList.add('bg-brand-600', 'text-white');

                if(icon) icon.setAttribute('data-lucide', 'chevron-up');

            } else {
                // Close
                content.classList.add('max-h-0', 'opacity-0');
                content.classList.remove('max-h-48', 'opacity-100');

                otherItem.classList.remove('border-brand-500', 'shadow-lg', 'ring-1', 'ring-brand-100');
                otherItem.classList.add('border-gray-200');

                titleH3.classList.add('text-gray-900');
                titleH3.classList.remove('text-brand-600');

                iconContainer.classList.add('bg-gray-100', 'text-gray-600');
                iconContainer.classList.remove('bg-brand-600', 'text-white');

                if(icon) icon.setAttribute('data-lucide', 'chevron-down');
            }
        });

        // Refresh icons after updates
        if (window.lucide) window.lucide.createIcons();
    });
});

const stepNumber = document.getElementById("step-number");
const stepTitle = document.getElementById("step-title-visual");
const stepProgress = document.getElementById("step-progress");

document.querySelectorAll(".step-item").forEach(item => {
    item.addEventListener("click", () => {

        const id = item.getAttribute("data-id");
        const titleText = item.querySelector("h3").innerText;

        // Update right visual panel
        stepNumber.innerText = id;
        stepTitle.innerText = `Step ${id}`;
        stepProgress.style.width = (id * 20) + "%";
    });
});
    

    // 4. REVIEWS INJECTION
    const reviewTrack1 = document.getElementById('reviews-track');
    const reviewTrack2 = document.getElementById('reviews-track-2');

    function createReviewCard(review) {
        return `
        <div class="w-[400px] flex-shrink-0 bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative group cursor-default">
            <div class="absolute top-8 right-8 text-brand-100 w-12 h-12">
                 <i data-lucide="quote" class="w-12 h-12 fill-brand-50"></i>
            </div>
            
            <div class="flex text-yellow-400 mb-6 gap-1 fill-yellow-400">
                 ${Array(5).fill('<i data-lucide="star" class="w-4 h-4 fill-current"></i>').join('')}
            </div>
    
            <p class="text-gray-700 text-lg font-medium leading-relaxed mb-8 relative z-10">
                "${review.quote}"
            </p>
    
            <div class="flex items-center gap-4 border-t border-gray-50 pt-6 mt-auto">
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center text-brand-700 font-bold text-lg">
                    ${review.author.charAt(0)}
                </div>
                <div>
                    <h4 class="font-bold text-gray-900 leading-tight">${review.author}</h4>
                    <p class="text-sm text-gray-500">${review.role}</p>
                </div>
                <div class="ml-auto">
                     <span class="text-xs font-semibold px-2 py-1 bg-gray-50 text-gray-500 rounded-full border border-gray-100">
                        ${review.industry}
                     </span>
                </div>
            </div>
        </div>
        `;
    }

    if (reviewTrack1 && reviewTrack2) {
        const cardsHTML = REVIEWS.map(r => createReviewCard(r)).join('');
        reviewTrack1.innerHTML = cardsHTML;
        reviewTrack2.innerHTML = cardsHTML;
        loadIcons();
    }

    // 5. VIDEO MODAL PLAYER
    const videoTrigger = document.getElementById('video-trigger');
    const videoModal = document.getElementById('video-modal');
    const closeVideo = document.getElementById('close-video');
    const videoFrame = document.getElementById('video-frame');
    const VIDEO_URL = "#"; 

    if(videoTrigger && videoModal && videoFrame) {
        videoTrigger.addEventListener('click', () => {
            videoFrame.src = VIDEO_URL;
            videoModal.classList.remove('hidden');
            // Trigger reflow for transition
            void videoModal.offsetWidth;
            videoModal.classList.remove('opacity-0');
        });

        const hideModal = () => {
            videoModal.classList.add('opacity-0');
            setTimeout(() => {
                videoModal.classList.add('hidden');
                videoFrame.src = ""; // Stop video
            }, 300);
        }

        if(closeVideo) closeVideo.addEventListener('click', hideModal);
        videoModal.addEventListener('click', (e) => {
            if(e.target === videoModal) hideModal();
        });
    }

});

// need to fix form submission
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();  // prevent form from submitting normally
    
    // Change button text to 'Sent'
    const button = this.querySelector('button[type="submit"]');
    button.textContent = 'Sent';
    button.disabled = true;  // optionally disable button to prevent double submit
    
    // Clear all inputs and textarea
    this.querySelectorAll('input, textarea').forEach(el => el.value = '');
});