/**
 * WEBSITE: https://themefisher.com
 * TWITTER: https://twitter.com/themefisher
 * FACEBOOK: https://www.facebook.com/themefisher
 * GITHUB: https://github.com/themefisher/
 */

// Article loading and display functionality
let currentPage = 1;
const articlesPerPage = 5;
let allArticles = [];

// Load articles when page loads
document.addEventListener('DOMContentLoaded', function() {
	console.log('🔄 Blog page loaded, waiting for Firebase...');
	
	// Wait for Firebase to be ready with timeout
	let attempts = 0;
	const maxAttempts = 50; // 5 seconds max wait
	
	const checkFirebase = () => {
		if (window.firebaseManager) {
			console.log('✅ Firebase manager found, loading articles...');
			loadArticles();
		} else if (attempts < maxAttempts) {
			attempts++;
			setTimeout(checkFirebase, 100);
		} else {
			console.error('❌ Firebase manager not found after waiting');
			showError();
		}
	};
	
	checkFirebase();
	
	// Also listen for the firebaseReady event as backup
	window.addEventListener('firebaseReady', function() {
		if (!window.firebaseManager) {
			console.log('🔄 FirebaseReady event received, trying again...');
			setTimeout(loadArticles, 500);
		}
	});
});

// Load articles from Firebase
async function loadArticles() {
	try {
		showLoading();
		
		// Check if Firebase manager is available
		if (!window.firebaseManager) {
			throw new Error('Firebase not initialized');
		}
		
		console.log('🔄 Fetching articles from Firebase...');
		const result = await window.firebaseManager.getArticles(20); // Get up to 20 articles
		
		if (result.success) {
			allArticles = result.articles;
			console.log(`✅ Loaded ${allArticles.length} articles`);
			
			if (allArticles.length === 0) {
				showNoArticles();
			} else {
				displayArticles();
				setupPagination();
			}
		} else {
			throw new Error(result.error);
		}
		
	} catch (error) {
		console.error('❌ Error loading articles:', error);
		showError();
	}
}

// Display articles for current page
function displayArticles() {
	const startIndex = (currentPage - 1) * articlesPerPage;
	const endIndex = startIndex + articlesPerPage;
	const articlesToShow = allArticles.slice(startIndex, endIndex);
	
	const container = document.getElementById('articlesContainer');
	container.innerHTML = '';
	
	articlesToShow.forEach(article => {
		const articleHTML = createArticleHTML(article);
		container.innerHTML += articleHTML;
	});
	
	hideLoading();
	container.classList.remove('d-none');
}

let articleToDelete = null;
let deleteModal = null;

async function deleteArticle(articleId) {
    articleToDelete = articleId;
    
 // Initialize modal if not already done
    if (!deleteModal) {
        const modalElement = document.getElementById('deleteArticleModal');
        deleteModal = new bootstrap.Modal(modalElement);
        initializeDeleteModal();
    }
    
    // Clear any previous values
    const passwordInput = document.getElementById('adminPassword');
    if (passwordInput) passwordInput.value = '';
    
    const errorDiv = document.getElementById('deleteError');
    if (errorDiv) errorDiv.classList.add('d-none');
    
    // Show the modal
    deleteModal.show();
}

function initializeDeleteModal() {
    const modalElement = document.getElementById('deleteArticleModal');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('adminPassword');
    const confirmDelete = document.getElementById('confirmDelete');
    const eyeIcon = document.getElementById('eyeIcon');
    const deleteError = document.getElementById('deleteError');
    const closeButton = modalElement.querySelector('.btn-close');
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            deleteModal.hide();
        });
    }

	const cancelButton = modalElement.querySelector('.btn-secondary');
    if (cancelButton) {
        cancelButton.addEventListener('click', () => {
            deleteModal.hide();
        });
    }

	modalElement.addEventListener('hidden.bs.modal', () => {
        if (passwordInput) {
            passwordInput.value = '';
            passwordInput.setAttribute('type', 'password');
        }
        const eyeIcon = togglePassword?.querySelector('i');
        if (eyeIcon) {
            eyeIcon.classList.remove('icofont-eye-blocked');
            eyeIcon.classList.add('icofont-eye-alt');
        }
    });
    // Toggle password visibility
    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            eyeIcon.classList.toggle('icofont-eye');
            eyeIcon.classList.toggle('icofont-eye-blocked');
        });
    }

    // Handle delete confirmation
    if (confirmDelete) {
        confirmDelete.addEventListener('click', async () => {
            const password = passwordInput.value;
            
            try {
                if (password === "f7e99f064a660c08") {
                    const db = firebase.firestore();
                    await db.collection('articles').doc(articleToDelete).delete();
                    deleteModal.hide();
                    showToast('Article supprimé avec succès!', 'success');
                    setTimeout(() => window.location.reload(), 1500);
                } else {
                    deleteError.textContent = 'Mot de passe incorrect.';
                    deleteError.classList.remove('d-none');
                    showToast('Mot de passe incorrect!', 'danger');
                }
            } catch (error) {
                console.error("Error deleting article:", error);
                showToast('Erreur lors de la suppression: ' + error.message, 'danger');
            }
        });
    }

    // Reset form when modal is hidden
    modalElement.addEventListener('hidden.bs.modal', () => {
        // Reset password field
        if (passwordInput) {
            passwordInput.value = '';
            passwordInput.setAttribute('type', 'password');
        }
        
        // Reset eye icon
        if (eyeIcon) {
            eyeIcon.classList.remove('icofont-eye-blocked');
            eyeIcon.classList.add('icofont-eye');
        }
        
        // Hide error message
        if (deleteError) {
            deleteError.classList.add('d-none');
        }
    });
}
// Add toast function if not already present
function showToast(message, type = 'success') {
    const toastHTML = `
        <div class="toast-container position-fixed bottom-0 end-0 p-3">
            <div class="toast align-items-center text-white bg-${type} border-0" role="alert" aria-atomic="true">
                <div class="d-flex">
                    <div class="toast-body">${message}</div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            </div>
        </div>
    `;

    // Remove existing toast container if any
    const existingContainer = document.querySelector('.toast-container');
    if (existingContainer) {
        existingContainer.remove();
    }

    // Add new toast
    document.body.insertAdjacentHTML('beforeend', toastHTML);
    const toastElement = document.querySelector('.toast');
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
}

// Create HTML for a single article
function createArticleHTML(article) {
	const formattedDate = article.createdAt ? 
		new Date(article.createdAt).toLocaleDateString('fr-FR', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		}) : 'Date non disponible'
	;
	
	const imageHTML = article.imageURL ? 
		`<img src="${article.imageURL}" alt="${article.title}" class="img-fluid w-100" style="height: 250px; object-fit: cover;">` : 
		`<div class="bg-light d-flex align-items-center justify-content-center" style="height: 250px;">
			<i class="icofont-image display-4 text-muted"></i>
		</div>`
	;
	
	const summary = article.summary || article.content.substring(0, 150) + '...';
	const categoryDisplay = getCategoryDisplay(article.category);
    
	const actionButton = article.title
  ? `<a href="blog-single.html?name=${encodeURIComponent(article.title)}" class="btn btn-main btn-icon btn-round-full">
       <span data-translate="blog.read_more">Lire la suite</span>
       <i class="icofont-simple-right ml-2" ></i>
     </a>`
  : '';
  const deleteButton = `
        <button onclick="deleteArticle('${article.id}')" 
                class="btn btn-danger btn-sm ms-2" 
                title="Delete Article">
            <i class="icofont-trash"></i>
        </button>
    `;
    
    return ` 
        <div class="col-lg-12 col-md-12 mb-5">
            <div class="blog-item">
                <div class="blog-thumb">
                    ${imageHTML}
                </div>
                <div class="blog-item-content">
                    <div class="blog-item-meta mb-3">
                        <span class="text-color-2 text-capitalize me-3">
                            <i class="icofont-bookmark me-2"></i>${categoryDisplay}
                        </span>
                        <span class="text-muted">
                            <i class="icofont-ui-calendar me-2"></i>${formattedDate}
                        </span>
                        ${article.author ? `
                        <span class="text-muted ms-3">
                            <i class="icofont-user me-2"></i>${article.author}
                        </span>` : ''}
						 <div class="admin-controls">
                            ${deleteButton}
                        </div>
                    </div>
                    <h2 class="mb-3"><a href="blog-single.html?id=${article.id}">${article.title}</a></h2>
                    <p class="mb-4">${summary}</p>
                    ${actionButton}
                </div>
            </div>
        </div>`
	;
}

// Get display name for category
function getCategoryDisplay(category) {
	const categoryMap = {
		'medicine': 'Médecine',
		'equipment': 'Équipements',
		'heart': 'Cardiologie',
		'counselling': 'Consultation Gratuite',
		'lab': 'Test de Laboratoire'
	};
	return categoryMap[category] || category;
}

// Setup pagination
function setupPagination() {
	const totalPages = Math.ceil(allArticles.length / articlesPerPage);
	
	if (totalPages <= 1) {
		return; // No pagination needed
	}
	
	const paginationContainer = document.getElementById('paginationContainer');
	const paginationLinks = document.getElementById('paginationLinks');
	
	let paginationHTML = '';
	
	// Previous button
	if (currentPage > 1) {
		paginationHTML += `<a class="page-numbers" href="#" onclick="changePage(${currentPage - 1})">
			<i class="icofont-thin-double-left"></i>
		</a>`;
	}
	
	// Page numbers
	for (let i = 1; i <= totalPages; i++) {
		if (i === currentPage) {
			paginationHTML += `<span aria-current="page" class="page-numbers current">${i}</span>`;
		} else {
			paginationHTML += `<a class="page-numbers" href="#" onclick="changePage(${i})">${i}</a>`;
		}
	}
	
	// Next button
	if (currentPage < totalPages) {
		paginationHTML += `<a class="page-numbers" href="#" onclick="changePage(${currentPage + 1})">
			<i class="icofont-thin-double-right"></i>
		</a>`;
	}
	
	paginationLinks.innerHTML = paginationHTML;
	paginationContainer.classList.remove('d-none');
}

// Change page
function changePage(page) {
	currentPage = page;
	displayArticles();
	setupPagination();
	
	// Scroll to top of articles
	document.getElementById('articlesContainer').scrollIntoView({ 
		behavior: 'smooth' 
	});
}

// UI State Management
function showLoading() {
	document.getElementById('articlesLoading').classList.remove('d-none');
	document.getElementById('articlesError').classList.add('d-none');
	document.getElementById('noArticles').classList.add('d-none');
	document.getElementById('articlesContainer').classList.add('d-none');
	document.getElementById('paginationContainer').classList.add('d-none');
}

function showError() {
	document.getElementById('articlesLoading').classList.add('d-none');
	document.getElementById('articlesError').classList.remove('d-none');
	document.getElementById('noArticles').classList.add('d-none');
	document.getElementById('articlesContainer').classList.add('d-none');
	document.getElementById('paginationContainer').classList.add('d-none');
}

function showNoArticles() {
	document.getElementById('articlesLoading').classList.add('d-none');
	document.getElementById('articlesError').classList.add('d-none');
	document.getElementById('noArticles').classList.remove('d-none');
	document.getElementById('articlesContainer').classList.add('d-none');
	document.getElementById('paginationContainer').classList.add('d-none');
}

function hideLoading() {
	document.getElementById('articlesLoading').classList.add('d-none');
	document.getElementById('articlesError').classList.add('d-none');
	document.getElementById('noArticles').classList.add('d-none');
}