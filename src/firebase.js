import {initializeApp} from 'firebase/app';import {getAuth} from 'firebase/auth';import {getFirestore} from 'firebase/firestore';
export const cfg={apiKey:"AIzaSyDzcLPD3dTvkUFtGztS12hv1RF4GU5uFMQ",authDomain:"emeliasorganicproducts.firebaseapp.com",projectId:"emeliasorganicproducts",storageBucket:"emeliasorganicproducts.firebasestorage.app",messagingSenderId:"961970106463",appId:"1:961970106463:web:271707f01ea7104604abea"};
export const app=initializeApp(cfg);export const auth=getAuth(app);export const db=getFirestore(app);
