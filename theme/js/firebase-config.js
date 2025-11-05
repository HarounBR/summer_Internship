/**
 * WEBSITE: https://themefisher.com
 * TWITTER: https://twitter.com/themefisher
 * FACEBOOK: https://www.facebook.com/themefisher
 * GITHUB: https://github.com/themefisher/
 */

// Firebase Configuration (CDN Compatible)
// Replace these values with your actual Firebase config from the Firebase Console

const firebaseConfig = {
    apiKey: "AIzaSyB8zAQBMZrzmf27vCkZ3rWlqy2rlkDd5lc",
    authDomain: "docror-blog.firebaseapp.com",
    projectId: "docror-blog",
    storageBucket: "docror-blog.appspot.com",
    messagingSenderId: "29084367738",
    appId: "1:29084367738:web:b748a5d25379b88dfe34c3",
    measurementId: "G-T6CV6QLY8K"
};

// Global Firebase variables
let db;
let storage;

// Initialize Firebase when script loads
function initializeFirebaseConfig() {
    if (typeof firebase !== 'undefined') {
        try {
            // Initialize Firebase
            firebase.initializeApp(firebaseConfig);
            
            // Initialize Firestore
            db = firebase.firestore();
            
            // Initialize Storage (only if available)
            if (firebase.storage) {
                storage = firebase.storage();
                console.log("Firebase Storage initialized");
            } else {
                console.warn("Firebase Storage not available (script not loaded)");
                storage = null;
            }
            
            console.log("Firebase initialized successfully");
            return true;
        } catch (error) {
            console.error("Firebase initialization error:", error);
            return false;
        }
    } else {
        console.error("Firebase not loaded. Make sure to include Firebase CDN scripts.");
        return false;
    }
}

// Collection reference helper
function getArticlesCollection() {
    return db.collection('articles');
}

// Firestore Functions
class FirebaseArticleManager {
    
    // Add new article with image upload
    async addArticle(articleData, imageFile = null) {
        try {
            let imageURL = null;
            
            // Upload image if provided (Using Base64 to avoid CORS)
            if (imageFile) {
                if (imageFile instanceof Blob) {
                console.log('Converting image to base64 (avoiding CORS issues)...');
                try {
                    imageURL = await this.createImageDataURL(imageFile);
                    console.log('Image converted to base64 successfully');
                } catch (error) {
                    console.error('Failed to convert image to base64:', error.message);
                    imageURL = null;
                }
                } else if (typeof imageFile === 'string') {
                    // If imageFile is already a string (URL or SVG markup), use it directly
                    imageURL = imageFile;
                    console.log('Using image string directly as imageURL');
                } else {
                    console.warn('Invalid imageFile type:', typeof imageFile);
                    imageURL = null;
                }
                
            }
            
            // Prepare article data
            const articleToSave = {
                ...articleData,
                imageURL: imageURL,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            };
            
            // Add to Firestore
            const docRef = await db.collection('articles').add(articleToSave);
            console.log("Article added with ID: ", docRef.id);
            
            return { success: true, id: docRef.id, imageURL };
            
        } catch (error) {
            console.error("Error adding article: ", error);
            return { success: false, error: error.message };
        }
    }
    
    // Get all articles
    async getArticles(limitCount = 20) {
        try {
            const snapshot = await db.collection('articles')
                .orderBy('createdAt', 'desc')
                .limit(limitCount)
                .get();
            
            const articles = [];
            snapshot.forEach(doc => {
                const data = doc.data();
                articles.push({
                    id: doc.id,
                    ...data,
                    // Convert Firestore timestamps to JavaScript dates
                    createdAt: data.createdAt?.toDate(),
                    updatedAt: data.updatedAt?.toDate()
                });
            });
            
            return { success: true, articles };
            
        } catch (error) {
            console.error("Error getting articles: ", error);
            return { success: false, error: error.message };
        }
    }
    
    // Delete article
    async deleteArticle(articleId) {
        try {
            await db.collection('articles').doc(articleId).delete();
            return { success: true };
        } catch (error) {
            console.error("Error deleting article: ", error);
            return { success: false, error: error.message };
        }
    }
    
    // Update article
    async updateArticle(articleId, updateData) {
        try {
            await db.collection('articles').doc(articleId).update({
                ...updateData,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            return { success: true };
        } catch (error) {
            console.error("Error updating article: ", error);
            return { success: false, error: error.message };
        }
    }
    
    // Upload image to Firebase Storage
    async uploadImage(imageFile, fileName) {
        try {
            // Check if storage is available
            if (!storage) {
                throw new Error('Firebase Storage not initialized');
            }
            
            const storageRef = storage.ref();
            const imageRef = storageRef.child(`articles/${fileName}`);
            
            // Upload file
            const snapshot = await imageRef.put(imageFile);
            
            // Get download URL
            const downloadURL = await snapshot.ref.getDownloadURL();
            
            return { success: true, url: downloadURL };
            
        } catch (error) {
            console.error("Error uploading image: ", error);
            return { success: false, error: error.message };
        }
    }
    
    // Create base64 data URL for images (with size optimization)
    async createImageDataURL(imageFile) {
        return new Promise((resolve, reject) => {
            // Check file size (Firestore has 1MB document limit, so we need to be careful)
            const maxSize = 500 * 1024; // 500KB limit for base64 to stay under Firestore limits
            
            if (imageFile.size > maxSize) {
                console.warn(`Image size (${this.formatFileSize(imageFile.size)}) exceeds recommended limit for base64 storage`);
                // You could implement image compression here if needed
            }
            
            const reader = new FileReader();
            reader.onload = function(e) {
                const base64Data = e.target.result;
                console.log(`Image converted to base64: ${Math.round(base64Data.length / 1024)}KB`);
                resolve(base64Data);
            };
            reader.onerror = function(e) {
                console.error('Error reading image file:', e);
                reject(e);
            };
            reader.readAsDataURL(imageFile);
        });
    }
    
    // Helper function for file size formatting
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    // Search articles
    async searchArticles(searchTerm = '', category = '') {
        try {
            let query = db.collection('articles');
            
            // Filter by category if provided
            if (category) {
                query = query.where('category', '==', category);
            }
            
            const snapshot = await query.orderBy('createdAt', 'desc').get();
            const articles = [];
            
            snapshot.forEach(doc => {
                const data = doc.data();
                
                // Simple client-side text search
                if (searchTerm) {
                    const searchLower = searchTerm.toLowerCase();
                    const titleMatch = data.title && data.title.toLowerCase().includes(searchLower);
                    const contentMatch = data.content && data.content.toLowerCase().includes(searchLower);
                    const summaryMatch = data.summary && data.summary.toLowerCase().includes(searchLower);
                    const authorMatch = data.author && data.author.toLowerCase().includes(searchLower);
                    
                    if (titleMatch || contentMatch || summaryMatch || authorMatch) {
                        articles.push({
                            id: doc.id,
                            ...data,
                            createdAt: data.createdAt?.toDate(),
                            updatedAt: data.updatedAt?.toDate()
                        });
                    }
                } else {
                    articles.push({
                        id: doc.id,
                        ...data,
                        createdAt: data.createdAt?.toDate(),
                        updatedAt: data.updatedAt?.toDate()
                    });
                }
            });
            
            return { success: true, articles };
            
        } catch (error) {
            console.error("Error searching articles: ", error);
            return { success: false, error: error.message };
        }
    }

    async getDownloadURL(storagePath) {
    try {
        if (!storage) {
            throw new Error('Firebase Storage not initialized');
        }
        
        // Validate storage path
        if (!storagePath || 
            storagePath === 'undefined' || 
            storagePath === 'null' || 
            storagePath.trim() === '') {
            throw new Error('Invalid storage path provided');
        }

        console.log('Original storage path:', storagePath); // Debug log

        // Clean up the storage path - remove leading/trailing slashes and spaces
        let cleanPath = storagePath.toString().trim();
        
        // Handle different path formats
        if (cleanPath.startsWith('/images/')) {
            cleanPath = cleanPath.substring(1); // Remove leading slash
        } else if (cleanPath.startsWith('images/')) {
            // Already in correct format
        } else if (!cleanPath.includes('/')) {
            // If it's just a filename, assume it's in images folder
            cleanPath = `images/${cleanPath}`;
        }

        console.log('Cleaned storage path:', cleanPath); // Debug log
        
        // Get a reference to the file in Firebase Storage
        const storageRef = storage.ref(cleanPath);
        
        // Get download URL directly without preflight request
        const url = await storageRef.getDownloadURL();
        
        console.log('Firebase download URL:', url); // Debug log
        
        return { 
            success: true, 
            url: url // Use the direct URL from Firebase
        };
        
    } catch (error) {
        console.error('Error getting download URL:', error.message);
        console.error('Failed path was:', storagePath); // Debug log
        return { 
            success: false, 
            error: `Failed to get download URL: ${error.message}` 
        };
    }
}
    
    // Get single article by ID
    async getArticle(articleId) {
        try {
            const doc = await db.collection('articles').doc(articleId).get();
            
            if (doc.exists) {
                const data = doc.data();
                return {
                    success: true,
                    article: {
                        id: doc.id,
                        ...data,
                        createdAt: data.createdAt?.toDate(),
                        updatedAt: data.updatedAt?.toDate()
                    }
                };
            } else {
                return { success: false, error: 'Article not found' };
            }
            
        } catch (error) {
            console.error("Error getting article: ", error.message);
            return { success: false, error: error.message };
        }
    }
    
    // Test Firebase connection with detailed error reporting
    async testConnection() {
        try {
            console.log('🧪 Testing Firebase connection...');
            
            // Test 1: Check if Firebase is initialized
            if (!db) {
                throw new Error('Firestore database not initialized');
            }
            console.log('✅ Firebase initialized');
            
            // Test 2: Try to read from Firestore (this will test read permissions)
            console.log('📖 Testing read permissions...');
            const testQuery = await db.collection('articles').limit(1).get();
            console.log('✅ Read permissions OK, found docs:', testQuery.size);
            
            // Test 3: Try to write to Firestore (this will test write permissions)
            console.log('✍️ Testing write permissions...');
            const testDoc = {
                title: 'Connection Test',
                content: 'Test document',
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                isTest: true
            };
            
            const docRef = await db.collection('test').add(testDoc);
            console.log('✅ Write permissions OK, doc ID:', docRef.id);
            
            // Clean up test document
            await docRef.delete();
            console.log('✅ Delete permissions OK');
            
            return { 
                success: true, 
                message: 'All Firebase operations successful' 
            };
            
        } catch (error) {
            console.error('❌ Firebase test failed:', error);
            
            // Provide specific error help
            let helpMessage = '';
            if (error.code === 'permission-denied') {
                helpMessage = `
🔧 SOLUTION:
1. Go to Firebase Console: https://console.firebase.google.com
2. Select project: docror-blog
3. Go to Firestore Database → Rules
4. Replace rules with:
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if true;
       }
     }
   }
5. Click Publish`;
            }
            
            return { 
                success: false, 
                error: error.message,
                code: error.code,
                help: helpMessage
            };
        }
    }
}

// Create instance when Firebase is ready
let firebaseManager;

// Initialize everything when the script loads
document.addEventListener('DOMContentLoaded', function() {
    if (initializeFirebaseConfig()) {
        firebaseManager = new FirebaseArticleManager();
        console.log("✅ Firebase Article Manager ready");
        
        // Make it globally available
        window.firebaseManager = firebaseManager;
        
        // Dispatch ready event
        window.dispatchEvent(new CustomEvent('firebaseReady'));
    } else {
        console.error("❌ Failed to initialize Firebase");
    }
});
