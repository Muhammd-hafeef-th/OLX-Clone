import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signOut } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { collection, getDocs, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC0hZGoCJf9lO5vsoQY4sthMDyqFuOA0U8",
  authDomain: "olx-clone-88d9b.firebaseapp.com",
  projectId: "olx-clone-88d9b",
  storageBucket: "olx-clone-88d9b.appspot.com", 
  messagingSenderId: "715008865369",
  appId: "1:715008865369:web:133da88ebbfb65e7f4ad48"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app); 
const fireStore = getFirestore(app);

const fetchFromFireStore = async () => {
  try {
    const productCollection = collection(fireStore, "Products");
    const productSnapshot = await getDocs(productCollection);
    const productList = productSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    console.log("Fetching products from Firestore", productList);
    return productList;
  } catch (error) {
    console.error("Error fetching products from Firestore", error);
    return [];
  }
};
const Logout = async () => {
    try {
        await signOut(auth)
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '));
    }
};

export {
  auth,
  provider,
  storage,
  fireStore,
  fetchFromFireStore,
  Logout,
};
