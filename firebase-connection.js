import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {initializeAppCheck,ReCaptchaEnterpriseProvider,getToken} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app-check.js';
import {getFirestore,collection,addDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
export const app=initializeApp({apiKey:"AIzaSyCKS8bk5LCziY3uDjCTvCgH58ASXHBZ9fU",authDomain:"futbolplan-b1f25.firebaseapp.com",projectId:"futbolplan-b1f25",storageBucket:"futbolplan-b1f25.firebasestorage.app",messagingSenderId:"770244436344",appId:"1:770244436344:web:c94144526315e5b249e88d"});
export const check=initializeAppCheck(app,{provider:new ReCaptchaEnterpriseProvider("6LctC1UuAAAAAHNPgdYTrBwiGjmlP0n8O3Osa_Wr"),isTokenAutoRefreshEnabled:true});
export const db=getFirestore(app);
export async function record(type,language){
 if(!['visit','excel_download','pdf_download'].includes(type)||!['ca','es'].includes(language))return;
 await getToken(check);
 await addDoc(collection(db,'usage_events'),{type,language,tool:'A01',createdAt:serverTimestamp()});
}
