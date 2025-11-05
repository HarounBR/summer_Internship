# Firebase Firestore Permission Fix Instructions

## The Problem
You're getting "Missing or insufficient permissions" because Firebase Firestore has default security rules that deny all read/write operations unless you're authenticated.

## Solution: Update Firestore Security Rules

### Option 1: Using Firebase Console (Recommended)
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project: `docror-blog`
3. Navigate to **Firestore Database** → **Rules**
4. Replace the existing rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to all documents for development
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

5. Click **Publish** to deploy the rules

### Option 2: Using Firebase CLI (If you have it installed)
1. Open terminal in your project folder
2. Run: `firebase deploy --only firestore:rules`

### Option 3: For Production (Secure Rules)
For production, you should implement proper authentication:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Articles collection - allow read for everyone, write only for authenticated users
    match /articles/{articleId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Test collection - for development only
    match /test/{testId} {
      allow read, write: if true;
    }
  }
}
```

## What This Fixes
- ✅ Allows reading articles from Firestore
- ✅ Allows writing new articles to Firestore  
- ✅ Allows updating existing articles
- ✅ Allows deleting articles
- ✅ Enables the Firebase connection test to pass

## Testing After Fix
1. Open your admin page: `admin-add-article.html`
2. Click the green "🔥 Firebase Connecté" indicator at the top right
3. You should see: "✅ Test Firebase réussi!"

## Security Note
The rule `allow read, write: if true;` allows anyone to access your database. This is fine for development but should be secured for production with proper authentication.

## Files Updated
- `firestore.rules` - Updated with proper Firestore rules
- `storage.rules` - Created for Firebase Storage (images)
- `firebase-config.js` - Added detailed connection testing
- `admin-add-article.html` - Enhanced error reporting

## Next Steps
1. Deploy the Firestore rules using Option 1 above
2. Test the connection by clicking the Firebase indicator
3. Try creating an article to verify everything works
