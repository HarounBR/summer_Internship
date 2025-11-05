/**
 * WEBSITE: https://themefisher.com
 * TWITTER: https://twitter.com/themefisher
 * FACEBOOK: https://www.facebook.com/themefisher
 * GITHUB: https://github.com/themefisher/
 */

/**
 * WEBSITE: https://themefisher.com
 * TWITTER: https://twitter.com/themefisher
 * FACEBOOK: https://www.facebook.com/themefisher
 * GITHUB: https://github.com/themefisher/
 */

console.log("script.js loaded");
(function ($) {
	'use strict';

	// navbarDropdown
	if ($(window).width() < 992) {
		$('.navigation .dropdown-toggle').on('click', function () {
			$(this).siblings('.dropdown-menu').animate({
				height: 'toggle'
			}, 300);
		});
  }

	// scroll to top button
	$(window).on('scroll', function () { 
		if ($(window).scrollTop() > 70) {
			$('.backtop').addClass('reveal');
		} else {
			$('.backtop').removeClass('reveal');  
		}
	}); 
	// scroll-to-top
  $('.scroll-top-to').on('click', function () {
    $('body,html').animate({ 
      scrollTop: 0
    }, 500);
    return false;
  });

	$('.portfolio-single-slider').slick({
		infinite: true,
		arrows: false,
		autoplay: true,
		autoplaySpeed: 2000
	});

	$('.clients-logo').slick({
		infinite: true,
		arrows: false,
		autoplay: true,
		slidesToShow: 6,
		slidesToScroll: 6,
		autoplaySpeed: 6000,
		responsive: [{
				breakpoint: 1024,
				settings: {
					slidesToShow: 6,
					slidesToScroll: 6,
					infinite: true,
					dots: true
				}
			},
			{
				breakpoint: 900,
				settings: {
					slidesToShow: 4,
					slidesToScroll: 4
				}
			}, {
				breakpoint: 600,
				settings: {
					slidesToShow: 4,
					slidesToScroll: 4
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 2, 
					slidesToScroll: 2
				}
			}

		]
	});

	$('.testimonial-wrap').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		infinite: true,
		dots: true,
		arrows: false,
		autoplay: true,
		vertical: true,
		verticalSwiping: true,
		autoplaySpeed: 6000,
		responsive: [{
				breakpoint: 1024,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					infinite: true,
					dots: true
				}
			},
			{
				breakpoint: 900,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1
				}
			}, {
				breakpoint: 600,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1
				}
			}

		]
	});

	$('.testimonial-wrap-2').slick({
		slidesToShow: 2,
		slidesToScroll: 2,
		infinite: true,
		dots: true,
		arrows: false,
		autoplay: true,
		autoplaySpeed: 6000,
		responsive: [{
				breakpoint: 1024,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 2,
					infinite: true,
					dots: true
				}
			},
			{
				breakpoint: 900,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1
				}
			}, {
				breakpoint: 600,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1
				}
			}

		]
	});


	// counter
	function counter() {
		var oTop;
		if ($('.counter').length !== 0) {
			oTop = $('.counter').offset().top - window.innerHeight;
		}
		if ($(window).scrollTop() > oTop) {
			$('.counter').each(function () {
				var $this = $(this),
					countTo = $this.attr('data-count');
				$({
					countNum: $this.text()
				}).animate({
					countNum: countTo
				}, {
					duration: 500,
					easing: 'swing',
					step: function () {
						$this.text(Math.floor(this.countNum));
					},
					complete: function () {
						$this.text(this.countNum);
					}
				});
			});
		}
  }
  $(window).on('scroll', function () {
		counter();
	});


	// Shuffle js filter and masonry
	if ($('.shuffle-wrapper').length !== 0) {
		var Shuffle = window.Shuffle;
		var jQuery = window.jQuery;

		var myShuffle = new Shuffle(document.querySelector('.shuffle-wrapper'), {
			itemSelector: '.shuffle-item',
			buffer: 1
		});
		jQuery('input[name="shuffle-filter"]').on('change', function (evt) {
			var input = evt.currentTarget;
			if (input.checked) {
				myShuffle.filter(input.value);
			}
		});     
	} 

})(jQuery);


function showToast(message,type='success'){
	const toast = document.createElement('div');
	toast.textContent = message;
	toast.style.cssText = `
        min-width: 250px;
        margin-bottom: 10px;
        padding: 15px 20px;
        color: white;
        border-radius: 5px;
        font-family: sans-serif;
        background-color: ${type === 'success' ? '#4caf50' : '#f44336'};
        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        opacity: 0;
        transition: opacity 0.5s ease;
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
    `;
    
    // Get or create toast container
    let contit = document.getElementById('toast');
    if (!contit) {
        contit = document.createElement('div');
        contit.id = 'toast';
        contit.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(contit);
    }
    
	contit.appendChild(toast);
	
	setTimeout(() => {
		toast.style.opacity = '1';
	}, 100);
	
	setTimeout(() => {
		toast.style.opacity = '0';
		setTimeout(() => {
			if (toast.parentNode) {
				toast.remove();
			}
		}, 500);
	}, 4000);
}




document.addEventListener('DOMContentLoaded',()=>{
	"use strict";  
	const form=document.getElementById('contact-form')
	console.log("Form loaded: ", form);
	form.addEventListener("submit",async(e)=>{
		e.preventDefault();
		try{
			const response=await emailjs.sendForm("service_5oxlysg","template_aos5du8",form);
			
			await emailjs.sendForm("service_5oxlysg","template_dp9fdgr",form);
			form.reset();
			showToast("Message envoyé avec succès!",'success');
		}catch(error){
			showToast("Erreur d'envoi du message : "+"\n"+error.text,'error');
		}	
	});
});


document.addEventListener('DOMContentLoaded',()=>{
	"use strict";  
	const form1=document.getElementById('appoinment')
	console.log("Form 1 loaded: ", form1);
	form1.addEventListener("submit",async(e)=>{
		e.preventDefault();
		try{
			const response=await emailjs.sendForm("service_up6uf7n","template_ficm1lr",form1);
			console.log("EmailJS response:", response);
			showToast("Message envoyé avec succès!",'success');
			form1.reset();
		}catch(error){
			showToast("Erreur d'envoi du message : "+"\n"+error.text,'error');
		}
	});
});

// Toggle password visibility
document.addEventListener('DOMContentLoaded', () => {
    const togglePassword = document.getElementById('togglePassword');
    const passwordField = document.getElementById('adminSecret');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (togglePassword && passwordField && eyeIcon) {
        // Add hover effects
        togglePassword.addEventListener('mouseenter', function() {
            eyeIcon.classList.remove('text-muted');
            eyeIcon.classList.add('text-primary');
            this.style.backgroundColor = '#f8f9fa';
        });
        
        togglePassword.addEventListener('mouseleave', function() {
            eyeIcon.classList.remove('text-primary');
            eyeIcon.classList.add('text-muted');
            this.style.backgroundColor = 'transparent';
        });
        
        togglePassword.addEventListener('click', function() {
            // Toggle the type attribute
            const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordField.setAttribute('type', type);
            
            // Toggle the eye icon with smooth transition
            if (type === 'text') {
                eyeIcon.className = 'icofont-eye-blocked text-muted';
                eyeIcon.style.fontSize = '18px';
            } else {
                eyeIcon.className = 'icofont-eye text-muted';
                eyeIcon.style.fontSize = '18px';
            }
        });
    }
});

// Rate limiting for brute force protection
let failedAttempts = 0;
const MAX_ATTEMPTS = 3;
const LOCKOUT_TIME = 5 * 60 * 1000; // 5 minutes

// Get current failed attempts from localStorage
function getCurrentAttempts() {
    return parseInt(localStorage.getItem('failedAttempts') || '0');
}

// Clear all failed attempts data
function clearFailedAttempts() {
    localStorage.removeItem('failedAttempts');
    localStorage.removeItem('lastFailedAttempt');
    failedAttempts = 0;
    console.log('Failed attempts cleared');
}

function checkRateLimiting() {
    const lastAttempt = localStorage.getItem('lastFailedAttempt');
    const attempts = getCurrentAttempts();
    
    // Update global variable to match localStorage
    failedAttempts = attempts;
    
    console.log(`Checking rate limiting: ${attempts}/${MAX_ATTEMPTS} attempts`);
    
    if (attempts >= MAX_ATTEMPTS && lastAttempt) {
        const timeSinceLastAttempt = new Date().getTime() - parseInt(lastAttempt);
        if (timeSinceLastAttempt < LOCKOUT_TIME) {
            const remainingTime = Math.ceil((LOCKOUT_TIME - timeSinceLastAttempt) / 1000 / 60);
            showToast(`Trop de tentatives échouées. Réessayez dans ${remainingTime} minutes.`, 'error');
            return false;
        } else {
            // Reset after lockout period
            console.log('Lockout period expired, resetting attempts');
            clearFailedAttempts();
        }
    }
    return true;
}

function recordFailedAttempt() {
    // Get current attempts from localStorage to ensure consistency
    let currentAttempts = getCurrentAttempts();
    currentAttempts++;
    
    // Update localStorage
    localStorage.setItem('failedAttempts', currentAttempts.toString());
    localStorage.setItem('lastFailedAttempt', new Date().getTime().toString());
    
    // Update global variable to match
    failedAttempts = currentAttempts;
    
    console.log(`Failed attempt recorded: ${currentAttempts}/${MAX_ATTEMPTS}`);
    
    // Check if max attempts reached
    if (currentAttempts >= MAX_ATTEMPTS) {
        console.log('Max attempts reached, user will be locked out');
        showToast(`Trop de tentatives échouées. Vous êtes bloqué pendant ${LOCKOUT_TIME/1000/60} minutes.`, 'error');
    }
    
    return currentAttempts;
}

// Handler for verify button with loading state
function handleVerifyClick() {
    const verifyBtn = document.getElementById('verifyBtn');
    const input = document.getElementById("adminSecret");
    
    // Check if elements exist
    if (!verifyBtn || !input) {
        console.error("Admin verification elements not found");
        return;
    }
    
    if (!input.value.trim()) {
        showToast("Veuillez entrer le code secret.", 'error');
        return;
    }
    
    // Check rate limiting before proceeding
    if (!checkRateLimiting()) {
        return;
    }
    
    // Disable button and show loading state
    verifyBtn.disabled = true;
    verifyBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Vérification...';
    
    // Call the verification function
    verifyAdminKey();
}

async function verifyAdminKey() {
	console.log("Verifying admin key...");
    const input = document.getElementById("adminSecret");
    const errorMsg = document.getElementById("keyError");
    let verifyBtn = document.getElementById('verifyBtn');
    
    // Fallback: try to find button by different selectors if verifyBtn is not found
    if (!verifyBtn) {
        verifyBtn = document.querySelector('button[onclick*="verifyAdminKey"]') || 
            document.querySelector('button[onclick*="handleVerifyClick"]') ||
            document.querySelector('.modal-footer .btn-primary');
    }
    
    // Check if required elements exist
    if (!input || !errorMsg) {
        console.error("Required admin elements not found:", {
            input: !!input,
            errorMsg: !!errorMsg,
            verifyBtn: !!verifyBtn
        });
        return;
    }
    
    // Wait for environment config to load with timeout
    let configLoadAttempts = 0;
    while (!window.envConfig && configLoadAttempts < 10) {
        await new Promise(resolve => setTimeout(resolve, 100)); // Wait 100ms
        configLoadAttempts++;
    }
    
    if (!window.envConfig) {
        errorMsg.textContent = "Erreur de configuration. Veuillez recharger la page.";
        errorMsg.classList.remove("d-none");
        if (verifyBtn) {
            verifyBtn.disabled = false;
            verifyBtn.textContent = "Vérifier";
        }
        return;
    }
    
    // Wait a bit more for config to fully initialize
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Get admin secret from environment config
    const adminSecret = window.envConfig.get('ADMIN_SECRET');

    if (input.value === adminSecret) {
      errorMsg.classList.add("d-none");
      const modalEl = document.getElementById('adminKeyModal');
      if (modalEl) {
          modalEl.style.display = 'none';
      }
      
      // Clear failed attempts on successful login
      clearFailedAttempts();
      
      // Set admin access with timestamp for session management
	  const currentTime = Date.now();
	  localStorage.setItem("adminAccess", "true");
	  localStorage.setItem("adminAccessTime", currentTime.toString());

      // Clear the input field for security
      input.value = '';
      
      // Show success message
      if (verifyBtn) {
          verifyBtn.innerHTML = '<i class="icofont-check me-2"></i>Accès autorisé';
          verifyBtn.classList.remove('btn-primary');
          verifyBtn.classList.add('btn-success');
      }
      
      // Add a small delay before redirect for better UX
      setTimeout(() => {
          window.location.href = "admin-add-article.html";
      }, 1000);
      
    } else {
      const currentAttempts = recordFailedAttempt();
      
      // Display error with current attempt count
      errorMsg.textContent = `Code secret incorrect. Tentative ${currentAttempts}/${MAX_ATTEMPTS}`;
      errorMsg.classList.remove("d-none");
      
      // Clear the input field on wrong password
      input.value = '';
      
      // Reset button state after delay
      if (verifyBtn) {
          setTimeout(() => {
              verifyBtn.disabled = false;
              verifyBtn.textContent = "Vérifier";
          }, 2000);
      }
    }
}

// Add these variables at the top of your file
let isAdminMode = false;
let adminModal = null;

// Add this HTML dynamically when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Add admin authentication modal
    const modalHTML = `
        <div class="modal fade custom-modal" id="adminAuthModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content p-3">
                    <div class="modal-header">
                        <h5 class="modal-title">
                            <i class="icofont-lock mr-2"></i> Authentification Administrateur
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="form-group">
                            <label for="adminAuthPassword" class="form-label">
                                <i class="icofont-key mr-2"></i>Entrez le mot de passe administrateur
                            </label>
                            <div class="input-group">
                                <input type="password" class="form-control" id="adminAuthPassword" 
                                       placeholder="•••••••">
                                <button class="btn btn-outline-light border-0 px-3" type="button" id="toggleAuthPassword"
                                        style="background: transparent; border-left: 1px solid #dee2e6 !important;">
                                    <i class="icofont-eye text-muted" id="authEyeIcon"></i>
                                </button>
                            </div>
                            <div class="text-danger mt-2 d-none" id="authError">
                                <i class="icofont-warning-alt mr-1"></i> Mot de passe incorrect
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                            <i class="icofont-close mr-1"></i> Annuler
                        </button>
                        <button type="button" class="btn btn-primary" id="confirmAuth">
                            <i class="icofont-unlock mr-1"></i> Accéder
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Hide all delete buttons initially
    hideDeleteButtons();

    // Initialize admin mode button
    const adminModeBtn = document.getElementById('adminModeBtn');
    if (adminModeBtn) {
        adminModeBtn.addEventListener('click', toggleAdminMode);
    }

    // Initialize admin auth modal
    initializeAdminAuthModal();
});

// Function to hide all admin controls
function hideDeleteButtons() {
    const adminControls = document.querySelectorAll('.admin-controls');
    adminControls.forEach(control => {
        control.classList.remove('show');
    });
}

// Function to show all admin controls
function showDeleteButtons() {
    const adminControls = document.querySelectorAll('.admin-controls');
    adminControls.forEach(control => {
        control.classList.add('show');
    });
}

// Function to toggle admin mode
function toggleAdminMode() {
    if (!isAdminMode) {
        // Show admin auth modal
        if (!adminModal) {
            adminModal = new bootstrap.Modal(document.getElementById('adminAuthModal'));
        }
        adminModal.show();
    } else {
        // Exit admin mode
        isAdminMode = false;
        hideDeleteButtons();
        const adminModeBtn = document.getElementById('adminModeBtn');
        if (adminModeBtn) {
            adminModeBtn.innerHTML = '<i class="icofont-lock"></i> Mode Admin';
            adminModeBtn.classList.remove('btn-danger');
            adminModeBtn.classList.add('btn-outline-primary');
        }
        showToast('Mode administrateur désactivé', 'info');
    }
}

// Initialize admin authentication modal
function initializeAdminAuthModal() {
    const modalElement = document.getElementById('adminAuthModal');
    const togglePassword = document.getElementById('toggleAuthPassword');
    const passwordInput = document.getElementById('adminAuthPassword');
    const confirmAuth = document.getElementById('confirmAuth');
    
    // Toggle password visibility
    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = togglePassword.querySelector('i');
            icon.classList.toggle('icofont-eye');
            icon.classList.toggle('icofont-eye-blocked');
        });
    }

    // Handle authentication
    if (confirmAuth) {
        confirmAuth.addEventListener('click', async () => {
            const password = passwordInput.value;
            
            if (password === "f7e99f064a660c08") {
                isAdminMode = true;
                adminModal.hide();
                showDeleteButtons();
                
                // Update admin mode button
                const adminModeBtn = document.getElementById('adminModeBtn');
                if (adminModeBtn) {
                    adminModeBtn.innerHTML = '<i class="icofont-unlock"></i> Quitter Mode Admin';
                    adminModeBtn.classList.remove('btn-outline-primary');
                    adminModeBtn.classList.add('btn-danger');
                }
                
                showToast('Mode administrateur activé', 'success');
            } else {
                const errorDiv = document.getElementById('authError');
                if (errorDiv) {
                    errorDiv.classList.remove('d-none');
                }
                showToast('Mot de passe incorrect!', 'danger');
            }
            
            // Clear password
            passwordInput.value = '';
        });
    }

    // Reset form when modal is hidden
    modalElement.addEventListener('hidden.bs.modal', () => {
        if (passwordInput) {
            passwordInput.value = '';
            passwordInput.setAttribute('type', 'password');
        }
        const icon = togglePassword?.querySelector('i');
        if (icon) {
            icon.classList.remove('icofont-eye-blocked');
            icon.classList.add('icofont-eye');
        }
        const errorDiv = document.getElementById('authError');
        if (errorDiv) {
            errorDiv.classList.add('d-none');
        }
    });
}