 // src/firebase.js
import { initializeApp } from "firebase/app";
import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
  listAll,
  deleteObject
} from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCqlnl_4FeFeCZduGhV8BcvOdHb0bojVdQ",
  authDomain: "my-portfolio-fac71.firebaseapp.com",
  projectId: "my-portfolio-fac71",
  storageBucket: "my-portfolio-fac71.appspot.com",  // ✅ fix here
  messagingSenderId: "96113354362",
  appId: "1:96113354362:web:b34695f1e0c7ef097ebdc3",
};

const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

// ✅ Functions
export function uploadCertificate(file, onProgress = () => {}) {
  return new Promise((resolve, reject) => {
    const safeName = file.name.replace(/\s+/g, "_");
    const filename = `${Date.now()}_${safeName}`;
    const storageRef = ref(storage, `certificates/${filename}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const percent = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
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

export async function listCertificates() {
  const listRef = ref(storage, "certificates/");
  const res = await listAll(listRef);
  return Promise.all(
    res.items.map(async (itemRef) => {
      const url = await getDownloadURL(itemRef);
      return { name: itemRef.name, url };
    })
  );
}

export async function deleteCertificate(storageName) {
  const delRef = ref(storage, `certificates/${storageName}`);
  return deleteObject(delRef);
}
