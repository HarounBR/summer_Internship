# Novena - Medical Website

Novena is a modern and responsive medical website template designed for clinics, hospitals, doctor consultation centers, and other healthcare facilities. This customized version integrates Firebase for dynamic features like a blog with comments and multi-language support.

## Features

- **Responsive Design:** Fully responsive layout that works on all devices.
- **Multi-language Support:** Easily switch between French and Arabic.
- **Dynamic Blog:** Articles are fetched from a Firestore database.
- **Commenting System:** Users can comment on blog articles.
- **Admin Functionality:** Includes a page for adding new articles to the blog.
- **Contact Form:** Integrated with EmailJS for sending emails.
- **Google Maps Integration:** Displays a map with a marker for the clinic's location.
- **Built with Gulp:** Uses Gulp for an efficient development workflow with live reloading.

## Technologies Used

- HTML5
- CSS3 (SCSS)
- JavaScript
- Bootstrap
- [Gulp.js](https://gulpjs.com/) for build automation
- [Firebase](https://firebase.google.com/) (Firestore) for the database
- [EmailJS](https://www.emailjs.com/) for the contact form
- [i18next](https://www.i18next.com/) for translations

## Setup and Installation

### Prerequisites

- [Node.js](https://nodejs.org/en/download/)
- [Gulp CLI](https://gulpjs.com/docs/en/getting-started/quick-start) installed globally:
  ```
  npm install --global gulp-cli
  ```

### Local Development

1.  **Clone the repository (or download the source code):**
    ```
    git clone <your-repository-url>
    cd novena-bootstrap-main
    ```

2.  **Install dependencies:**
    ```
    npm install
    ```

3.  **Firebase Configuration:**
    - Create a Firebase project in the [Firebase console](https://console.firebase.google.com/).
    - Create a `.env` file in the root of the project by copying the `.env.example` file.
    - Add your Firebase project's configuration to the `.env` file.
    - Set up Firestore and define the security rules from `firestore.rules`.

4.  **Run the development server:**
    ```
    npm run dev
    ```
    This will open a preview of the template in your default browser and watch for changes to the source files, with live reloading.

### Production Build

To create a production-ready build, run:
```
npm run build
```
This will generate a `theme` folder with all the optimized files, which you can deploy to your web server.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.