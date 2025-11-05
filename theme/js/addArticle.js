/**
 * WEBSITE: https://themefisher.com
 * TWITTER: https://twitter.com/themefisher
 * FACEBOOK: https://www.facebook.com/themefisher
 * GITHUB: https://github.com/themefisher/
 */

// Security: Check admin access on page load
        document.addEventListener('DOMContentLoaded', function() {
            checkAdminAccess();
            setupSecurityFeatures();
            
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('articleDate').value = today;
            
            // Initialize create mode
            switchMode();
            
            // Wait for Firebase ES6 module to load
            if (window.firebaseManager) {
                checkFirebaseStatus();
            } else {
                window.addEventListener('firebaseReady', checkFirebaseStatus);
            }
        });
        
        // Firebase Status Checker
        function checkFirebaseStatus() {
            console.log('🔥 Checking Firebase status...');
            
            if (!window.firebaseManager) {
                console.error('❌ Firebase Manager not loaded');
                showToast('Firebase Manager not loaded', 'error');
                return;
            }
            
            console.log('✅ Firebase ES6 Module loaded');
            console.log('✅ Firebase Manager loaded');
            showToast('🔥 Firebase prêt pour la publication!', 'success');
            
            // Add Firebase status indicator to the page
            addFirebaseStatusIndicator();
        }
        
        // Add Firebase status indicator
        function addFirebaseStatusIndicator() {
            const indicator = document.createElement('div');
            indicator.id = 'firebaseStatus';
            indicator.style.cssText = `
                position: fixed;
                top: 80px;
                right: 20px;
                background: #28a745;
                color: white;
                padding: 8px 15px;
                border-radius: 20px;
                font-size: 0.85rem;
                z-index: 10000;
                box-shadow: 0 2px 6px rgba(0,0,0,0.2);
            `;
            indicator.innerHTML = 'Firebase Connecté';
            document.body.appendChild(indicator);
            
            // Add click handler to test Firebase
            indicator.addEventListener('click', testFirebaseConnection);
            indicator.style.cursor = 'pointer';
            indicator.title = 'Cliquez pour tester Firebase';
        }
        
        // Test Firebase Connection
        async function testFirebaseConnection() {
            console.log('🧪 Testing Firebase connection...');
            showToast('🧪 Test de connexion Firebase...', 'info');
            
            try {
                if (!window.firebaseManager) {
                    throw new Error('Firebase Manager not available');
                }
                
                // Use the new detailed test method
                const result = await window.firebaseManager.testConnection();
                
                if (result.success) {
                    console.log('✅ Firebase test successful!', result);
                    showToast('✅ Test Firebase réussi! Toutes les permissions OK.', 'success');
                } else {
                    console.error('❌ Firebase test failed:', result);
                    showToast('❌ Test Firebase échoué: ' + result.error, 'error');
                    
                    // Show help message if available
                    if (result.help) {
                        setTimeout(() => {
                            alert('🔧 SOLUTION:\n\n' + result.help);
                        }, 1000);
                    }
                }
                
            } catch (error) {
                console.error('❌ Firebase test failed:', error);
                showToast('❌ Test Firebase échoué: ' + error.message, 'error');
            }
        }
        
        // Security function to check admin access
        function checkAdminAccess() {
            const adminAccess = localStorage.getItem("adminAccess");
            const accessTime = localStorage.getItem("adminAccessTime");
            const currentTime = new Date().getTime();
            const sessionTimeout = 30 * 60 * 1000; // 30 minutes in milliseconds
            
            // Check if user has access and session hasn't expired
            if (!adminAccess || adminAccess !== "true" || !accessTime || (currentTime - parseInt(accessTime)) > sessionTimeout) {
                // Clear any existing access data
                localStorage.removeItem("adminAccess");
                localStorage.removeItem("adminAccessTime");
                
                // Show access denied message and redirect
                document.body.innerHTML = `
                    <div style="
                        min-height: 100vh; 
                        display: flex; 
                        align-items: center; 
                        justify-content: center; 
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        font-family: Arial, sans-serif;
                    ">
                        <div style="
                            background: white; 
                            padding: 3rem; 
                            border-radius: 15px; 
                            text-align: center; 
                            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                            max-width: 400px;
                        ">
                            <h2 style="color: #dc3545; margin-bottom: 1rem;">🚫 Accès Refusé</h2>
                            <p style="color: #666; margin-bottom: 2rem;">
                                Vous n'êtes pas autorisé à accéder à cette page.<br>
                                Veuillez vous authentifier d'abord.
                            </p>
                            <button onclick="redirectToBlog()" style="
                                background: linear-gradient(135deg, #223ce9 0%, #4e73df 100%);
                                color: white;
                                border: none;
                                padding: 0.75rem 2rem;
                                border-radius: 8px;
                                cursor: pointer;
                                font-size: 1rem;
                            ">
                                Retour au Blog
                            </button>
                        </div>
                    </div>
                `;
                
                // Redirect after 3 seconds
                setTimeout(() => {
                    window.location.href = "blog-sidebar.html";
                }, 3000);
                
                return false;
            }
            
            // Update access time for session management
            localStorage.setItem("adminAccessTime", currentTime.toString());
            return true;
        }
        
        // Setup additional security features
        function setupSecurityFeatures() {
            // Prevent right-click context menu
            document.addEventListener('contextmenu', function(e) {
                e.preventDefault();
                showToast('Menu contextuel désactivé pour des raisons de sécurité.', 'error');
            });
            
            // Prevent common developer shortcuts
            document.addEventListener('keydown', function(e) {
                // Prevent F12, Ctrl+Shift+I, Ctrl+U, etc.
                if (e.key === 'F12' || 
                    (e.ctrlKey && e.shiftKey && e.key === 'I') ||
                    (e.ctrlKey && e.shiftKey && e.key === 'C') ||
                    (e.ctrlKey && e.key === 'u')) {
                    e.preventDefault();
                    showToast('Outils de développement désactivés.', 'error');
                }
            });
            
            // Clear access when page is about to be unloaded
            window.addEventListener('beforeunload', function() {
                // Clear admin access when leaving the page
                localStorage.removeItem("adminAccess");
                localStorage.removeItem("adminAccessTime");
            });
            
            // Add periodic session check
            setInterval(checkSessionValidity, 60000); // Check every minute
            
            // Add activity tracking
            trackUserActivity();
        }
        
        // Check session validity periodically
        function checkSessionValidity() {
            const accessTime = localStorage.getItem("adminAccessTime");
            const currentTime = new Date().getTime();
            const sessionTimeout = 30 * 60 * 1000; // 30 minutes
            
            if (!accessTime || (currentTime - parseInt(accessTime)) > sessionTimeout) {
                showToast('Session expirée. Redirection...', 'error');
                setTimeout(() => {
                    localStorage.removeItem("adminAccess");
                    localStorage.removeItem("adminAccessTime");
                    window.location.href = "blog-sidebar.html";
                }, 2000);
            }
        }
        
        // Track user activity to extend session
        function trackUserActivity() {
            const activities = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
            
            activities.forEach(activity => {
                document.addEventListener(activity, function() {
                    // Update access time on user activity
                    const currentTime = new Date().getTime();
                    localStorage.setItem("adminAccessTime", currentTime.toString());
                }, true);
            });
        }
        
        // Function for redirect button
        function redirectToBlog() {
            window.location.href = "blog-sidebar.html";
        }
        
        // Initialize EmailJS only if access is granted
        if (localStorage.getItem("adminAccess") === "true") {
            emailjs.init({
                publicKey: "3g10yB6ErlgYWHWM4",
            });
        }
        
        // Always show create mode
        function switchMode() {
            const createBtn = document.getElementById('createModeBtn');
            const createSection = document.getElementById('createSection');
            
            // Always set create mode to active
            createBtn.classList.add('active');
            createSection.classList.add('active');
        }
        
        // File upload handling
        //const uploadZone = document.getElementById('uploadZone');
        const fileInput = document.getElementById('fileInput');
        const fileInfo = document.getElementById('fileInfo');
        
        //uploadZone.addEventListener('click', () => fileInput.click());
        
        /*uploadZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadZone.classList.add('dragover');
        });
        
        uploadZone.addEventListener('dragleave', () => {
            uploadZone.classList.remove('dragover');
        });
        
        uploadZone.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadZone.classList.remove('dragover');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFile(files[0]);
            }
        });
        
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFile(e.target.files[0]);
            }
        });*/
        
        function handleFile(file) {
            const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            const maxSize = 10 * 1024 * 1024; // 10MB
            
            if (!allowedTypes.includes(file.type)) {
                showToast('Veuillez sélectionner uniquement un fichier PDF ou DOCX.', 'error');
                return;
            }
            
            if (file.size > maxSize) {
                showToast('La taille du fichier doit être inférieure à 10Mo.', 'error');
                return;
            }
            
            document.getElementById('fileName').textContent = file.name;
            document.getElementById('fileSize').textContent = formatFileSize(file.size);
            fileInfo.style.display = 'block';

            
        }
        
        function removeFile() {
            fileInput.value = '';
            fileInfo.style.display = 'none';
        }
        
        function formatFileSize(bytes) {
            if (bytes === 0) return '0 Octets';
            const k = 1024;
            const sizes = ['Octets', 'Ko', 'Mo', 'Go'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        }
        const pdfIconURL = '/images/pdf.png';    // or inline SVG string
        const docxIconURL = '/images/docx1.png';
        function getIconByExtension(fileName) {
        const ext = fileName.split('.').pop().toLowerCase();
            switch (ext) {
                case 'pdf':
                return pdfIconURL;
                case 'docx':
                return docxIconURL;
                default:
                return ;
            }
        }
        
        // Upload article function
        /*async function uploadArticle() {
            if (!fileInput.files[0]) {
                showToast('Veuillez sélectionner un fichier d\'abord.', 'error');
                return;
            }
            
            const category = document.getElementById('uploadCategory').value;
            if (!category) {
                showToast('Veuillez sélectionner une catégorie.', 'error');
                return;
            }
            
            const file = fileInput.files[0];
            const uploadDate = document.getElementById('uploadDate').value;
            const uploadSummary = document.getElementById('uploadSummary').value;
            
            // Show progress
            showToast('Importation de l\'article en cours...', 'success');
            
            try {
                const storageRef = window.firebase.storage().ref();
                const fileRef = storageRef.child(`articles/${Date.now()}_${file.name}`);
                await fileRef.put(file);
                const fileURL = await fileRef.getDownloadURL();
                // Wait for Firebase to be ready
                if (!window.firebaseManager) {
                    let attempts = 0;
                    while (!window.firebaseManager && attempts < 30) {
                        await new Promise(resolve => setTimeout(resolve, 100));
                        attempts++;
                    }
                }
                
                if (!window.firebaseManager) {
                    throw new Error('Firebase manager not available');
                }
                
                // Extract text from file (simplified approach)
                let extractedContent = '';
                if (file.type === 'application/pdf') {
                    extractedContent = `[Document PDF importé: ${file.name}]\n\nContenu du document PDF. Veuillez éditer ce texte pour ajouter le contenu réel du document.`;
                } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                    extractedContent = `[Document Word importé: ${file.name}]\n\nContenu du document Word. Veuillez éditer ce texte pour ajouter le contenu réel du document.`;
                } else {
                    extractedContent = `[Document importé: ${file.name}]\n\nContenu du document. Veuillez éditer ce texte pour ajouter le contenu réel du document.`;
                }
                
                
                // Create article data from imported file
                const articleData = {
                    title: file.name.replace(/\.[^/.]+$/, ""), // Remove file extension
                    category: category,
                    summary: uploadSummary || 'Article importé depuis un document',
                    content: extractedContent,
                    author: 'Importé depuis fichier',
                    date: uploadDate || new Date().toISOString().split('T')[0],
                    imported: true,
                    originalFileName: file.name,
                    fileType: file.type,
                    fileURL: fileURL 
                };
               const imageURL = getIconByExtension(file.name); 

                console.log('imageURL value:', imageURL);
                console.log('typeof imageURL:', typeof imageURL);

                // Save to Firebase passing imageURL separately
                const result = await window.firebaseManager.addArticle(articleData, imageURL);
                
                if (result.success) {
                    showToast('✅ Article importé et sauvegardé dans Firebase !', 'success');
                    console.log('Imported article ID:', result.id);
                    
                    // Reset form
                    removeFile();
                    document.getElementById('uploadCategory').value = '';
                    document.getElementById('uploadSummary').value = '';
                    
                    // Show success message with edit option
                    setTimeout(() => {
                        if (confirm('Article importé avec succès !\n\nVoulez-vous l\'éditer maintenant pour ajouter le contenu réel ?')) {
                            // Switch to create mode and pre-fill with imported data
                            switchMode();
                            document.getElementById('articleTitle').value = articleData.title;
                            document.getElementById('articleCategory').value = articleData.category;
                            document.getElementById('articleSummary').value = articleData.summary;
                            document.getElementById('articleContent').value = articleData.content;
                            document.getElementById('articleAuthor').value = articleData.author;
                            document.getElementById('articleDate').value = articleData.date;
                        }
                    }, 1000);
                } else {
                    throw new Error(result.error);
                }
                
            } catch (error) {
                console.error('Import error:', error);
                showToast('❌ Erreur lors de l\'importation: ' + error.message, 'error');
            }
        }*/
        
        // Article form submission
        document.getElementById('articleForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            console.log('Submitting article form...');
            const title = document.getElementById('articleTitle').value;
            const category = document.getElementById('articleCategory').value;
            const summary = document.getElementById('articleSummary').value;
            const content = document.getElementById('articleContent').value;
            const author = document.getElementById('articleAuthor').value;
            const date = document.getElementById('articleDate').value;
            const imageFile = window.selectedImageFile;
            
            if (!title || !category || !summary || !content) {
                showToast('Veuillez remplir tous les champs obligatoires.', 'error');
                return;
            }
            
            // Create article data for Firebase
            const articleData = {
                title: title,
                category: category,
                summary: summary,
                content: content,
                author: author || 'Auteur anonyme',
                date: date || new Date().toISOString().split('T')[0]
            };
            
            // Show publishing progress
            showToast('Publication de l\'article en cours...', 'success');
            
            try {
                // Wait for Firebase to be ready
                console.log('Waiting for Firebase...');
                if (typeof waitForFirebase === 'function') {
                    await waitForFirebase();
                } else {
                    // Wait for Firebase manager to be available
                    let attempts = 0;
                    while (!window.firebaseManager && attempts < 50) {
                        await new Promise(resolve => setTimeout(resolve, 100));
                        attempts++;
                    }
                }
                
                // Check if Firebase manager is available
                if (window.firebaseManager && typeof window.firebaseManager.addArticle === 'function') {
                    console.log('Using Firebase to save article...');
                    
                    // Save to Firebase with image upload
                    const result = await window.firebaseManager.addArticle(articleData, imageFile);
                    
                    if (result.success) {
                        let message = 'Article publié avec succès sur Firebase !';
                        if (imageFile && result.imageURL && result.imageURL.startsWith('data:')) {
                            message += ' (Image sauvée en base64 - Firebase Storage indisponible depuis localhost)';
                        }
                        showToast(message, 'success');
                        
                        // Reset form and image
                        this.reset();
                        removeImage();
                        const today = new Date().toISOString().split('T')[0];
                        document.getElementById('articleDate').value = today;
                        
                        // Offer to create another article
                        setTimeout(() => {
                            if (confirm('Article publié ! Voulez-vous créer un autre article ?')) {
                                // Form is already reset
                            } else {
                                // Close or redirect
                                if (window.opener) {
                                    window.close();
                                } else {
                                    window.location.href = 'blog-sidebar.html';
                                }
                            }
                        }, 2000);
                        return; // Exit function on success
                    } else {
                        throw new Error(result.error);
                    }
                } else {
                    throw new Error('Firebase manager not available');
                }
                
            } catch (error) {
                //console.error('Firebase publish error:', error);
                //showToast('❌ Erreur Firebase: '  'error');
                showToast('Impossible de publier l\'article sans Firebase'+ error.message, 'error');
            }
            console.log('Article form submitted:', articleData);
            showToast('Article publié avec succès !', 'success');
        });
        
        
        const imageInput = document.getElementById('articleImage');
        const imagePreviewZone = document.getElementById('imagePreviewZone');
        const imagePreview = document.getElementById('imagePreview');
        const imagePlaceholder = document.getElementById('imagePlaceholder');
        const imageControls = document.getElementById('imageControls');
        const imageInfo = document.getElementById('imageInfo');
        
        // Image drag and drop
        imagePreviewZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            imagePreviewZone.classList.add('dragover');
        });
        
        imagePreviewZone.addEventListener('dragleave', () => {
            imagePreviewZone.classList.remove('dragover');
        });
        
        imagePreviewZone.addEventListener('drop', (e) => {
            e.preventDefault();
            imagePreviewZone.classList.remove('dragover');
            const files = e.dataTransfer.files;
            if (files.length > 0 && (files[0].type === 'image/jpeg' || files[0].type === 'image/jpg' || files[0].type === 'image/png')) {
                handleImageFile(files[0]);
            } else if (files.length > 0) {
                showToast('Veuillez déposer uniquement un fichier JPEG ou PNG.', 'error');
            }
        });
        
        // Image input change
        imageInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleImageFile(e.target.files[0]);
            }
        });
        
        function handleImageFile(file) {
            const maxSize = 500 * 1024; // 500KB for base64 storage
            const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
            
            if (!allowedTypes.includes(file.type)) {
                showToast('Veuillez sélectionner uniquement un fichier JPEG ou PNG.', 'error');
                return;
            }
            
            if (file.size > maxSize) {
                showToast('La taille de l\'image doit être inférieure à 500KB (stockage base64).', 'error');
                return;
            }
            
            // Create file reader
            const reader = new FileReader();
            reader.onload = function(e) {
                imagePreview.src = e.target.result;
                imagePreview.style.display = 'block';
                imagePlaceholder.style.display = 'none';
                imageControls.style.display = 'block';
                imageInfo.textContent = `${file.name} (${formatFileSize(file.size)})`;
                
                // Add border to indicate image is loaded
                imagePreviewZone.style.border = '2px solid #28a745';
            };
            reader.readAsDataURL(file);
            
            // Store file for form submission
            window.selectedImageFile = file;
            const dt = new DataTransfer();
            dt.items.add(file);
            imageInput.files = dt.files;
        }
        
        function removeImage() {
            imageInput.value = '';
            imagePreview.src = '';
            imagePreview.style.display = 'none';
            imagePlaceholder.style.display = 'block';
            imageControls.style.display = 'none';
            imagePreviewZone.style.border = '2px dashed #dee2e6';
        }
        
        // Preview function
        function previewArticle() {
            const title = document.getElementById('articleTitle').value;
            const content = document.getElementById('articleContent').value;
            const author = document.getElementById('articleAuthor').value || 'Auteur anonyme';
            const date = document.getElementById('articleDate').value;
            const summary = document.getElementById('articleSummary').value;
            const image = document.getElementById('imagePreview').src;
            
            if (!title || !content) {
                showToast('Veuillez remplir le titre et le contenu d\'abord.', 'error');
                return;
            }
            
            // Create preview HTML with image
            let previewHTML = `
                <html>
                <head>
                    <title>Aperçu : ${title}</title>
                    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
                    <style>
                        .article-image { max-width: 100%; height: 300px; object-fit: cover; border-radius: 8px; }
                        .article-meta { color: #6c757d; border-bottom: 1px solid #dee2e6; padding-bottom: 1rem; margin-bottom: 2rem; }
                    </style>
                </head>
                <body>
                    <div class="container my-5">
                        <div class="row justify-content-center">
                            <div class="col-lg-8">
                                ${image ? `<img src="${image}" alt="${title}" class="article-image mb-4">` : ''}
                                <h1 class="mb-3">${title}</h1>
                                <div class="article-meta">
                                    <p class="mb-2"><strong>Auteur:</strong> ${author}</p>
                                    ${date ? `<p class="mb-2"><strong>Date:</strong> ${new Date(date).toLocaleDateString('fr-FR')}</p>` : ''}
                                    ${summary ? `<p class="mb-0"><strong>Résumé:</strong> ${summary}</p>` : ''}
                                </div>
                                <div class="article-content">
                                    ${content.replace(/\n/g, '<br>')}
                                </div>
                            </div>
                        </div>
                    </div>
                </body>
                </html>
            `;
            
            // Open preview in new window
            const previewWindow = window.open('', '_blank');
            previewWindow.document.write(previewHTML);
        }