 // src/firebase.js
import { initializeApp } from "firebase/app";
import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
  listAll,
  deleteObject,
} from "firebase/storage";

// ✅ Firebase Config from .env
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

/**
 * 🔼 Upload a certificate file to Firebase Storage under `certificates/` folder.
 * @param {File} file - The file user selects
 * @param {Function} onProgress - Callback(percent)
 * @returns {Promise<{ name: string, origName: string, url: string }>}
 */
export function uploadCertificate(file, onProgress = () => {}) {
  return new Promise((resolve, reject) => {
    const safeName = file.name.replace(/\s+/g, "_"); // space hatao
    const filename = `${Date.now()}_${safeName}`;
    const storageRef = ref(storage, `certificates/${filename}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const percent = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );
        onProgress(percent);
      },
      (error) => reject(error),
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref);
        resolve({ name: filename, origName: file.name, url });
      }
    );
  });
}

/**
 * 📂 List all certificates
 * @returns {Promise<Array<{ name: string, url: string }>>}
 */
export async function listCertificates() {
  const listRef = ref(storage, "certificates/");
  const res = await listAll(listRef);
  const items = await Promise.all(
    res.items.map(async (itemRef) => {
      const url = await getDownloadURL(itemRef);
      return { name: itemRef.name, url };
    })
  );
  // Newest first
  return items.sort((a, b) => b.name.localeCompare(a.name));
}

/**
 * ❌ Delete a certificate
 * @param {string} storageName - File name in Firebase storage
 */
export async function deleteCertificate(storageName) {
  const delRef = ref(storage, `certificates/${storageName}`);
  return deleteObject(delRef);
}
