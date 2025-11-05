/**
 * WEBSITE: https://themefisher.com
 * TWITTER: https://twitter.com/themefisher
 * FACEBOOK: https://www.facebook.com/themefisher
 * GITHUB: https://github.com/themefisher/
 */

let isSearchActive = false;
let originalArticles = [];

// Perform search when form is submitted
// Category filtering functionality
let currentCategory = '';

// Filter articles by category
function filterByCategory(category, event) {
	if (event) {
		event.preventDefault();
	}
	
	console.log(' Filtering by category:', category);
	
	// Update current category
	currentCategory = category;
	
	// Update UI - highlight selected category
	document.querySelectorAll('.category-filter').forEach(filter => {
		filter.classList.remove('active');
	});
	if (event && event.target) {
		event.target.classList.add('active');
	}
	
	// Perform search with current search term and new category
	const searchTerm = document.getElementById('searchInput') ? document.getElementById('searchInput').value.trim() : '';
	performCombinedSearch(searchTerm, category);
}

// Combined search function that handles both text search and category filtering
async function performCombinedSearch(searchTerm = '', category = '') {
	try {
		console.log('🔍 Combined search - Term:', searchTerm, 'Category:', category);
		
		// Show loading state
		showSearchLoading();
		
		let filteredArticles = [];
		
		// Get all articles first - ensure we have a proper array
		let allArticles = [];
		
		// Always use original articles if available, otherwise fetch from Firebase
		if (originalArticles && originalArticles.length > 0) {
			allArticles = originalArticles;
			console.log('Using stored original articles:', allArticles.length);
		} else if (window.allArticles && Array.isArray(window.allArticles) && window.allArticles.length > 0 && !isSearchActive) {
			// Only use window.allArticles if we're not currently in a search state AND it has articles
			allArticles = window.allArticles;
			originalArticles = [...allArticles]; // Store original for future searches
			console.log(' Using window.allArticles and storing as original:', allArticles.length);
		} else {
			// Fetch fresh articles from Firebase
			console.log(' Fetching articles from Firebase...');
			console.log(' Current state - originalArticles:', originalArticles?.length || 0, 'window.allArticles:', window.allArticles?.length || 0, 'isSearchActive:', isSearchActive);
			
			const result = await window.firebaseManager.getArticles(50); // Get more articles for filtering
			
			if (result.success && Array.isArray(result.articles)) {
				allArticles = result.articles;
				originalArticles = [...allArticles]; // Store original
				window.allArticles = [...allArticles]; // Store in window
				console.log(' Fetched from Firebase and stored:', allArticles.length);
			} else {
				console.error(' Firebase fetch failed:', result);
				throw new Error('Failed to get articles from Firebase: ' + (result.error || 'Unknown error'));
			}
		}
		
		console.log(' Total articles available for search:', allArticles.length);
		
		// Debug: Show all article titles
		if (allArticles.length > 0) {
			console.log(' Available articles:');
			allArticles.forEach((article, index) => {
				console.log(`${index + 1}. Title: "${article.title}" | Author: "${article.author}" | Category: "${article.category}"`);
			});
		}
		
		// Apply filters
		if (!searchTerm && !category) {
			// No filters - show all articles
			filteredArticles = allArticles;
			isSearchActive = false;
		} else {
			// Apply search and/or category filters
			filteredArticles = allArticles.filter(article => {
				let matchesSearch = true;
				let matchesCategory = true;
				
				// Text search filter
				if (searchTerm) {
					const searchLower = searchTerm.toLowerCase();
					
					// Debug: Log article data being searched
					console.log('🔍 Searching article:', {
						title: article.title,
						content: article.content ? article.content.substring(0, 100) + '...' : 'No content',
						summary: article.summary,
						author: article.author
					});
					
					// Enhanced search - check multiple fields with null safety
					const titleMatch = article.title && article.title.toLowerCase().includes(searchLower);
					const contentMatch = article.content && article.content.toLowerCase().includes(searchLower);
					const summaryMatch = article.summary && article.summary.toLowerCase().includes(searchLower);
					const authorMatch = article.author && article.author.toLowerCase().includes(searchLower);
					
					matchesSearch = titleMatch || contentMatch || summaryMatch || authorMatch;
					
					// Debug: Log search results
					console.log('🔍 Search matches:', {
						searchTerm: searchLower,
						titleMatch, contentMatch, summaryMatch, authorMatch,
						overall: matchesSearch
					});
				}
				
				// Category filter
				if (category) {
					matchesCategory = article.category === category;
				}
				
				return matchesSearch && matchesCategory;
			});
			isSearchActive = true;
		}
		
		console.log('Filtered articles:', filteredArticles.length);
		
		// Update display - force refresh with filtered results
		window.allArticles = filteredArticles;
		window.currentPage = 1;
		
		// Also update the global allArticles variable used by blog-posts.htm
		if (typeof window !== 'undefined' && window.allArticles !== undefined) {
			// Make sure both the global and window scoped variables are updated
			if (typeof allArticles !== 'undefined') {
				allArticles = filteredArticles;
			}
			// Force update currentPage in the global scope too
			if (typeof currentPage !== 'undefined') {
				currentPage = 1;
			}
		}
		
		// Force clear and re-render articles
		const container = document.getElementById('articlesContainer');
		const paginationContainer = document.getElementById('paginationContainer');
		
		if (container) {
			container.innerHTML = ''; // Clear existing content
			container.classList.remove('d-none'); // Make sure it's visible
		}
		
		// DIRECT RENDERING - bypass the original displayArticles function
		console.log(' Direct rendering of', filteredArticles.length, 'articles');
		
		if (filteredArticles.length > 0) {
			// Render articles directly with pagination
			const articlesPerPage = 5;
			const startIndex = (window.currentPage - 1) * articlesPerPage;
			const endIndex = startIndex + articlesPerPage;
			const articlesToShow = filteredArticles.slice(startIndex, endIndex);
			
			articlesToShow.forEach(article => {
				const articleHTML = createSimpleArticleHTML(article);
				container.innerHTML += articleHTML;
			});
			
			// Show the container
			container.classList.remove('d-none');
			
			// Handle pagination
			if (paginationContainer) {
				if (filteredArticles.length > articlesPerPage) {
					paginationContainer.classList.remove('d-none');
					setupCustomPagination(filteredArticles);
				} else {
					paginationContainer.classList.add('d-none');
				}
			}
			
			console.log(' Rendered', articlesToShow.length, 'articles directly (page', window.currentPage, ')');
		} else {
			// No results - show message
			container.innerHTML = `
				<div class="col-12 text-center py-5">
					<i class="icofont-search-1 display-1 text-muted mb-3"></i>
					<h4>Aucun article trouvé</h4>
					<p class="text-muted">Aucun article ne correspond à votre recherche.</p>
				</div>
			`;
			container.classList.remove('d-none');
			
			if (paginationContainer) {
				paginationContainer.classList.add('d-none');
			}
		}
		
		// Show search info
		showCombinedSearchInfo(searchTerm, category, filteredArticles.length);
		
		console.log('Combined search completed:', filteredArticles.length, 'articles found');
		
	} catch (error) {
		console.error(' Combined search error:', error.message);
		showSearchError();
		
		// Try to recover by loading fresh articles
		try {
			console.log(' Attempting to recover...');
			const result = await window.firebaseManager.getArticles(50);
			if (result.success && Array.isArray(result.articles)) {
				originalArticles = [...result.articles];
				window.allArticles = [...result.articles];
				if (typeof displayArticles === 'function') {
					displayArticles();
				}
				console.log(' Recovery successful');
			}
		} catch (recoveryError) {
			console.error(' Recovery failed:', recoveryError);
		}
	}
}

// Show combined search info
function showCombinedSearchInfo(searchTerm, category, resultCount) {
	const searchInfo = document.getElementById('searchInfo');
	const categoryInfo = document.getElementById('categoryInfo');
	const clearBtn = document.getElementById('clearSearch');
	
	let message = '';
	
	if (searchTerm && category) {
		message = `"${searchTerm}" dans ${getCategoryName(category)}`;
	} else if (searchTerm) {
		message = `"${searchTerm}"`;
	} else if (category) {
		message = `Catégorie: ${getCategoryName(category)}`;
	}
	
	if (message) {
		if (resultCount === 0) {
			searchInfo.innerHTML = `<i class="icofont-info-circle me-1"></i>Aucun résultat pour ${message}`;
			searchInfo.className = 'mt-2 text-warning small';
		} else {
			searchInfo.innerHTML = `<i class="icofont-check-circled me-1"></i>${resultCount} article(s) trouvé(s) pour ${message}`;
			searchInfo.className = 'mt-2 text-success small';
		}
		
		searchInfo.classList.remove('d-none');
		clearBtn.classList.remove('d-none');
	}
	
	// Update category info
	if (categoryInfo && category) {
		categoryInfo.textContent = `Filtré par: ${getCategoryName(category)}`;
		categoryInfo.classList.remove('d-none');
	} else if (categoryInfo) {
		categoryInfo.classList.add('d-none');
	}
}

// Helper function to create simple article HTML for manual display
function createSimpleArticleHTML(article) {
	const formattedDate = article.createdAt ? 
		new Date(article.createdAt).toLocaleDateString('fr-FR', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
	}) : 'Date non disponible';

	const imageHTML = article.imageURL ? 
		`<img src="${article.imageURL}" alt="${article.title}" class="img-fluid w-100" style="height: 250px; object-fit: cover;">` : 
		`<div class="bg-light d-flex align-items-center justify-content-center" style="height: 250px;">
			<i class="icofont-image display-4 text-muted"></i>
		</div>`;
	
	const summary = article.summary || (article.content ? article.content.substring(0, 150) + '...' : 'Pas de résumé disponible');
	const categoryDisplay = getCategoryName(article.category || 'other');
    
    
 const actionButton = article.title
  ? `<a href="blog-single.html?name=${encodeURIComponent(article.title)}" class="btn btn-main btn-icon btn-round-full">
       <span data-translate="blog.read_more">Lire la suite</span>
       <i class="icofont-simple-right ml-2"></i>
     </a>`
  : '';
	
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
                    </div>
                    <h2 class="mb-3"><a href="blog-single.html?name=${encodeURIComponent(article.title)}">${article.title}</a></h2>
                    <p class="mb-4">${summary}</p>
                    ${actionButton}
                </div>
            </div>
        </div>`;
}

// Simple pagination for search results
function setupCustomPagination(articles) {
	const paginationContainer = document.getElementById('paginationContainer');
	const paginationLinks = document.getElementById('paginationLinks');
	
	if (!paginationContainer || !paginationLinks) return;
	
	const articlesPerPage = 5;
	const totalPages = Math.ceil(articles.length / articlesPerPage);
	
	if (totalPages <= 1) {
		paginationContainer.classList.add('d-none');
		return;
	}
	
	let paginationHTML = '';
	
	for (let i = 1; i <= totalPages; i++) {
		const isActive = i === window.currentPage ? 'active' : '';
		paginationHTML += `
			<a href="#" class="page-link ${isActive}" onclick="goToSearchPage(${i}, event)">${i}</a>
		`;
	}
	
	paginationLinks.innerHTML = paginationHTML;
	paginationContainer.classList.remove('d-none');
}

// Navigate to specific page in search results
function goToSearchPage(page, event) {
	if (event) event.preventDefault();
	
	window.currentPage = page;
	
	// Get current search term and category
	const searchTerm = document.getElementById('searchInput')?.value.trim() || '';
	const category = currentCategory || '';
	
	// Re-run the search with the same parameters
	performCombinedSearch(searchTerm, category);
}

// Get category display name
function getCategoryName(category) {
	const categories = {
		'medicine': 'Médecine',
		'equipment': 'Équipements', 
		'heart': 'Cardiologie',
		'counselling': 'Consultation Gratuite',
		'lab': 'Test de Laboratoire'
	};
	return categories[category] || category;
}

// Enhanced search functionality with category support
async function performSearch(event) {
	if (event) {
		event.preventDefault();
	}
	
	console.log('🔎 performSearch called!');
	const searchTerm = document.getElementById('searchInput').value.trim();
	console.log('🔎 Search term:', searchTerm);
	
	// Use the combined search function
	await performCombinedSearch(searchTerm, currentCategory);
}

// Clear search and restore original articles
function clearSearch() {
	document.getElementById('searchInput').value = '';
	currentCategory = ''; // Clear category filter
	
	// Reset category filter UI
	document.querySelectorAll('.category-filter').forEach(filter => {
		filter.classList.remove('active');
	});
	// Activate "All categories" filter
	const allCategoriesFilter = document.querySelector('.category-filter[data-category=""]');
	if (allCategoriesFilter) {
		allCategoriesFilter.classList.add('active');
	}
	
	// Restore original articles
	if (originalArticles && originalArticles.length > 0) {
		window.allArticles = [...originalArticles];
		window.currentPage = 1;
		isSearchActive = false;
		
		console.log('Search cleared, restoring', originalArticles.length, 'original articles');
		
		// Update display
		if (typeof displayArticles === 'function') {
			displayArticles();
			if (typeof setupPagination === 'function') {
				setupPagination();
			}
		}
	} else {
		console.log(' No original articles to restore, reloading from Firebase...');
		// If no original articles, reload from Firebase
		performCombinedSearch('', '');
	}
	
	// Hide search UI elements
	hideSearchInfo();
}

// Show search loading state
function showSearchLoading() {
	const searchInfo = document.getElementById('searchInfo');
	searchInfo.innerHTML = '<i class="icofont-spinner-alt-2 fa-spin me-1"></i>Recherche en cours...';
	searchInfo.classList.remove('d-none');
}

// Show search results info
function showSearchInfo(searchTerm, resultCount) {
	const searchInfo = document.getElementById('searchInfo');
	const clearBtn = document.getElementById('clearSearch');
	
	if (resultCount === 0) {
		searchInfo.innerHTML = `<i class="icofont-info-circle me-1"></i>Aucun résultat pour "${searchTerm}"`;
		searchInfo.className = 'mt-2 text-warning small';
	} else {
		searchInfo.innerHTML = `<i class="icofont-check-circled me-1"></i>${resultCount} article(s) trouvé(s) pour "${searchTerm}"`;
		searchInfo.className = 'mt-2 text-success small';
	}
	
	searchInfo.classList.remove('d-none');
	clearBtn.classList.remove('d-none');
}

// Show search error
function showSearchError() {
	const searchInfo = document.getElementById('searchInfo');
	searchInfo.innerHTML = '<i class="icofont-warning me-1"></i>Erreur lors de la recherche';
	searchInfo.className = 'mt-2 text-danger small';
	searchInfo.classList.remove('d-none');
}

// Hide search info
function hideSearchInfo() {
	const searchInfo = document.getElementById('searchInfo');
	const categoryInfo = document.getElementById('categoryInfo');
	const clearBtn = document.getElementById('clearSearch');
	
	if (searchInfo) {
		searchInfo.classList.add('d-none');
	}
	if (categoryInfo) {
		categoryInfo.classList.add('d-none');
	}
	if (clearBtn) {
		clearBtn.classList.add('d-none');
	}
}

// Real-time search (optional - search as you type)
let searchTimeout;
function enableRealTimeSearch() {
	const searchInput = document.getElementById('searchInput');
	
	searchInput.addEventListener('input', function() {
		clearTimeout(searchTimeout);
		
		const searchTerm = this.value.trim();
		
		// Clear search if input is empty
		if (!searchTerm) {
			clearSearch();
			return;
		}
		
		// Debounce search - wait 500ms after user stops typing
		searchTimeout = setTimeout(() => {
			performSearch({ preventDefault: () => {} });
		}, 500);
	});
}

// Initialize search when page loads
document.addEventListener('DOMContentLoaded', function() {
	// Wait for Firebase and articles to load
	setTimeout(() => {
		if (window.firebaseManager) {
			console.log(' Search functionality initialized');
			
			// Initialize articles array if not already done
			if (!window.allArticles) {
				console.log('Initializing articles array...');
				window.allArticles = [];
			}
			
			// Debug function to check articles (temporary)
			window.debugArticles = function() {
				console.log(' DEBUG: Current articles in window.allArticles:');
				if (window.allArticles && window.allArticles.length > 0) {
					window.allArticles.forEach((article, index) => {
						console.log(`Article ${index + 1}:`, {
							title: article.title,
							author: article.author,
							category: article.category,
							content_preview: article.content ? article.content.substring(0, 50) + '...' : 'No content'
						});
					});
				} else {
					console.log('No articles found in window.allArticles');
				}
			};
			
			// Force load articles from Firebase
			window.forceLoadArticles = async function() {
				console.log(' Force loading articles from Firebase...');
				try {
					if (!window.firebaseManager) {
						console.error(' Firebase manager not available');
						return;
					}
					
					const result = await window.firebaseManager.getArticles(50);
					console.log(' Firebase result:', result);
					
					if (result.success && Array.isArray(result.articles)) {
						window.allArticles = [...result.articles];
						originalArticles = [...result.articles];
						isSearchActive = false;
						
						console.log(' Force loaded', result.articles.length, 'articles');
						console.log(' Loaded articles:', result.articles.map(a => a.title));
						
						// Update display if function exists
						if (typeof displayArticles === 'function') {
							displayArticles();
							if (typeof setupPagination === 'function') {
								setupPagination();
							}
						}
						
						return result.articles;
					} else {
						console.error(' Failed to load articles:', result.error);
						return [];
					}
				} catch (error) {
					console.error(' Error force loading articles:', error);
					return [];
				}
			};
			
			// Debug function to test search (temporary)
			window.testSearch = function(term) {
				console.log(` Testing search for: "${term}"`);
				performCombinedSearch(term, '');
			};
			
			// Uncomment next line to enable real-time search
			// enableRealTimeSearch();
		} else {
			console.warn(' Firebase manager not available for search');
		}
	}, 1000);
});