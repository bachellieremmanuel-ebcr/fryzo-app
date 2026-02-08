import React, { useState, useEffect } from 'react';

// ============================================
// FRYZO APP v6 - FIREBASE EDITION
// ============================================
// Config Firebase: fryzo-app
// Date: 08/02/2026
// ============================================

// Firebase imports (à ajouter dans package.json: npm install firebase)
// import { initializeApp } from 'firebase/app';
// import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
// import { getFirestore, doc, setDoc, getDoc, collection, addDoc, deleteDoc, query, where, getDocs, onSnapshot } from 'firebase/firestore';
// import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// Configuration Firebase - PRODUCTION
const firebaseConfig = {
  apiKey: "AIzaSyBu3pEAlkE-rOVrRoljhq9wtg3pnbolOUI",
  authDomain: "fryzo-app.firebaseapp.com",
  projectId: "fryzo-app",
  storageBucket: "fryzo-app.firebasestorage.app",
  messagingSenderId: "256558985087",
  appId: "1:256558985087:web:2b404d3b6833fbc2e7f44a"
};

// MODE DEMO: Simulation Firebase pour test local
// En production, décommenter les imports Firebase ci-dessus et commenter ce bloc
const DEMO_MODE = true;

const FryzoApp = () => {
  // Language state
  const [lang, setLang] = useState('fr');

  // Translations
  const t = {
    fr: {
      slogan1: "Zéro souci, zéro gaspi",
      slogan2: "L'application qu'il te faut",
      login: "Connexion",
      register: "Créer un compte",
      email: "Email",
      password: "Mot de passe",
      confirmPassword: "Confirmer le mot de passe",
      loginBtn: "Se connecter",
      registerBtn: "S'inscrire",
      noAccount: "Pas encore de compte ?",
      hasAccount: "Déjà un compte ?",
      createAccount: "Créer un compte",
      logout: "Déconnexion",
      congelo: "Congélo",
      frigo: "Frigo",
      back: "Retour",
      addProduct: "Ajouter un produit",
      newProduct: "Nouveau produit",
      photo: "Photo",
      optional: "optionnel",
      productName: "Nom du produit",
      productPlaceholder: "Ex: Poulet, Lait, Tomates...",
      dateAdded: "Date d'ajout",
      expiryDate: "Date de péremption",
      cancel: "Annuler",
      save: "Enregistrer",
      noProducts: "Aucun produit dans cette catégorie",
      product: "produit",
      products: "produits",
      addedOn: "Ajouté le",
      expired: "Périmé",
      daysLeft: "j restants",
      expiresToday: "Expire aujourd'hui !",
      expiresTomorrow: "Expire demain",
      expiresIn: "Expire dans",
      days: "jours",
      expiryAlerts: "Alertes péremption",
      tapZone: "Touchez une zone pour gérer vos produits",
      tapAddPhoto: "Touchez pour ajouter une photo",
      emailRequired: "Email et mot de passe requis",
      invalidEmail: "Email invalide",
      passwordMin: "Mot de passe minimum 6 caractères",
      passwordMismatch: "Les mots de passe ne correspondent pas",
      emailExists: "Cet email est déjà utilisé",
      wrongCredentials: "Email ou mot de passe incorrect",
      loading: "Chargement...",
      saving: "Enregistrement...",
      categories: {
        viandes: "Viandes",
        poissons: "Poissons & Fruits de mer",
        'fruits-legumes': "Fruits & Légumes",
        laitiers: "Produits laitiers",
        feculents: "Féculents & Pain",
        autres: "Autres & Plats préparés"
      }
    },
    en: {
      slogan1: "Zero worry, zero waste",
      slogan2: "The app you need",
      login: "Login",
      register: "Create account",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm password",
      loginBtn: "Log in",
      registerBtn: "Sign up",
      noAccount: "Don't have an account?",
      hasAccount: "Already have an account?",
      createAccount: "Create account",
      logout: "Log out",
      congelo: "Freezer",
      frigo: "Fridge",
      back: "Back",
      addProduct: "Add product",
      newProduct: "New product",
      photo: "Photo",
      optional: "optional",
      productName: "Product name",
      productPlaceholder: "Ex: Chicken, Milk, Tomatoes...",
      dateAdded: "Date added",
      expiryDate: "Expiry date",
      cancel: "Cancel",
      save: "Save",
      noProducts: "No products in this category",
      product: "product",
      products: "products",
      addedOn: "Added on",
      expired: "Expired",
      daysLeft: "d left",
      expiresToday: "Expires today!",
      expiresTomorrow: "Expires tomorrow",
      expiresIn: "Expires in",
      days: "days",
      expiryAlerts: "Expiry alerts",
      tapZone: "Tap a zone to manage your products",
      tapAddPhoto: "Tap to add a photo",
      emailRequired: "Email and password required",
      invalidEmail: "Invalid email",
      passwordMin: "Password minimum 6 characters",
      passwordMismatch: "Passwords don't match",
      emailExists: "This email is already used",
      wrongCredentials: "Wrong email or password",
      loading: "Loading...",
      saving: "Saving...",
      categories: {
        viandes: "Meat",
        poissons: "Fish & Seafood",
        'fruits-legumes': "Fruits & Vegetables",
        laitiers: "Dairy products",
        feculents: "Starches & Bread",
        autres: "Other & Prepared meals"
      }
    }
  };

  const txt = t[lang];

  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [authView, setAuthView] = useState('login');
  const [authForm, setAuthForm] = useState({ email: '', password: '', confirmPassword: '' });
  const [authError, setAuthError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // App state
  const [currentView, setCurrentView] = useState('home');
  const [selectedZone, setSelectedZone] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState({ frigo: [], congelo: [] });
  const [showAddForm, setShowAddForm] = useState(false);
  const [temperatures, setTemperatures] = useState({ congelo: -18, frigo: 4 });
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    dateAdded: new Date().toISOString().split('T')[0],
    expiryDate: '',
    photo: null
  });

  const categories = [
    { id: 'viandes', icon: '🥩', color: '#DC2626' },
    { id: 'poissons', icon: '🐟', color: '#0EA5E9' },
    { id: 'fruits-legumes', icon: '🥬', color: '#22C55E' },
    { id: 'laitiers', icon: '🧀', color: '#F59E0B' },
    { id: 'feculents', icon: '🍞', color: '#D97706' },
    { id: 'autres', icon: '📦', color: '#8B5CF6' }
  ];

  // ============================================
  // FIREBASE FUNCTIONS (MODE DEMO avec localStorage)
  // ============================================
  
  const simpleHash = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash.toString(36);
  };

  // Auth functions
  const firebaseRegister = async (email, password) => {
    if (DEMO_MODE) {
      // Simulation locale
      const users = JSON.parse(localStorage.getItem('fryzo_users') || '[]');
      if (users.find(u => u.email === email)) {
        throw new Error('auth/email-already-in-use');
      }
      const newUser = {
        uid: 'demo_' + Date.now(),
        email: email,
        password: simpleHash(password),
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      localStorage.setItem('fryzo_users', JSON.stringify(users));
      return { user: { uid: newUser.uid, email: newUser.email } };
    }
    // Production Firebase
    // const auth = getAuth();
    // return createUserWithEmailAndPassword(auth, email, password);
  };

  const firebaseLogin = async (email, password) => {
    if (DEMO_MODE) {
      const users = JSON.parse(localStorage.getItem('fryzo_users') || '[]');
      const user = users.find(u => u.email === email && u.password === simpleHash(password));
      if (!user) {
        throw new Error('auth/wrong-password');
      }
      return { user: { uid: user.uid, email: user.email } };
    }
    // Production Firebase
    // const auth = getAuth();
    // return signInWithEmailAndPassword(auth, email, password);
  };

  const firebaseLogout = async () => {
    if (DEMO_MODE) {
      localStorage.removeItem('fryzo_session');
      return;
    }
    // Production Firebase
    // const auth = getAuth();
    // return signOut(auth);
  };

  // Firestore functions
  const saveUserData = async (userId, data) => {
    if (DEMO_MODE) {
      localStorage.setItem(`fryzo_data_${userId}`, JSON.stringify(data));
      return;
    }
    // Production Firebase
    // const db = getFirestore();
    // await setDoc(doc(db, 'users', userId), data, { merge: true });
  };

  const loadUserData = async (userId) => {
    if (DEMO_MODE) {
      const data = localStorage.getItem(`fryzo_data_${userId}`);
      return data ? JSON.parse(data) : null;
    }
    // Production Firebase
    // const db = getFirestore();
    // const docSnap = await getDoc(doc(db, 'users', userId));
    // return docSnap.exists() ? docSnap.data() : null;
  };

  // Storage function for photos
  const uploadPhoto = async (file, userId) => {
    if (DEMO_MODE) {
      // Convert to base64 for demo
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    }
    // Production Firebase Storage
    // const storage = getStorage();
    // const storageRef = ref(storage, `users/${userId}/photos/${Date.now()}_${file.name}`);
    // await uploadBytes(storageRef, file);
    // return getDownloadURL(storageRef);
  };

  // ============================================
  // EFFECTS
  // ============================================

  useEffect(() => {
    const savedLang = localStorage.getItem('fryzo_lang');
    if (savedLang) setLang(savedLang);

    // Check existing session
    const session = localStorage.getItem('fryzo_session');
    if (session) {
      const user = JSON.parse(session);
      setCurrentUser(user);
      setIsAuthenticated(true);
      loadUserDataFromFirebase(user.uid);
    }
  }, []);

  const toggleLang = () => {
    const newLang = lang === 'fr' ? 'en' : 'fr';
    setLang(newLang);
    localStorage.setItem('fryzo_lang', newLang);
  };

  const loadUserDataFromFirebase = async (userId) => {
    setIsLoading(true);
    try {
      const data = await loadUserData(userId);
      if (data) {
        setProducts(data.products || { frigo: [], congelo: [] });
        setTemperatures(data.temperatures || { congelo: -18, frigo: 4 });
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setIsLoading(false);
  };

  const saveUserDataToFirebase = async (newProducts, newTemps) => {
    if (currentUser) {
      await saveUserData(currentUser.uid, {
        products: newProducts || products,
        temperatures: newTemps || temperatures,
        updatedAt: new Date().toISOString()
      });
    }
  };

  const updateProducts = async (newProducts) => {
    setProducts(newProducts);
    await saveUserDataToFirebase(newProducts, temperatures);
  };

  const updateTemperatures = async (newTemps) => {
    setTemperatures(newTemps);
    await saveUserDataToFirebase(products, newTemps);
  };

  // ============================================
  // AUTH HANDLERS
  // ============================================

  const handleRegister = async () => {
    setAuthError('');
    if (!authForm.email || !authForm.password) {
      setAuthError(txt.emailRequired);
      return;
    }
    if (!authForm.email.includes('@')) {
      setAuthError(txt.invalidEmail);
      return;
    }
    if (authForm.password.length < 6) {
      setAuthError(txt.passwordMin);
      return;
    }
    if (authForm.password !== authForm.confirmPassword) {
      setAuthError(txt.passwordMismatch);
      return;
    }

    setIsLoading(true);
    try {
      const result = await firebaseRegister(authForm.email, authForm.password);
      const user = { uid: result.user.uid, email: result.user.email };
      localStorage.setItem('fryzo_session', JSON.stringify(user));
      setCurrentUser(user);
      setIsAuthenticated(true);
      setProducts({ frigo: [], congelo: [] });
      setTemperatures({ congelo: -18, frigo: 4 });
      setAuthForm({ email: '', password: '', confirmPassword: '' });
    } catch (error) {
      if (error.message.includes('email-already-in-use')) {
        setAuthError(txt.emailExists);
      } else {
        setAuthError(error.message);
      }
    }
    setIsLoading(false);
  };

  const handleLogin = async () => {
    setAuthError('');
    if (!authForm.email || !authForm.password) {
      setAuthError(txt.emailRequired);
      return;
    }

    setIsLoading(true);
    try {
      const result = await firebaseLogin(authForm.email, authForm.password);
      const user = { uid: result.user.uid, email: result.user.email };
      localStorage.setItem('fryzo_session', JSON.stringify(user));
      setCurrentUser(user);
      setIsAuthenticated(true);
      await loadUserDataFromFirebase(user.uid);
      setAuthForm({ email: '', password: '', confirmPassword: '' });
    } catch (error) {
      setAuthError(txt.wrongCredentials);
    }
    setIsLoading(false);
  };

  const handleLogout = async () => {
    await firebaseLogout();
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentView('home');
    setProducts({ frigo: [], congelo: [] });
  };

  // ============================================
  // PRODUCT HANDLERS
  // ============================================

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsLoading(true);
      try {
        const photoUrl = await uploadPhoto(file, currentUser?.uid);
        setNewProduct(prev => ({ ...prev, photo: photoUrl }));
      } catch (error) {
        console.error('Error uploading photo:', error);
      }
      setIsLoading(false);
    }
  };

  const handleAddProduct = async () => {
    if (!newProduct.name.trim()) return;

    const product = {
      id: Date.now().toString(),
      name: newProduct.name.trim(),
      category: selectedCategory,
      dateAdded: newProduct.dateAdded,
      expiryDate: newProduct.expiryDate,
      photo: newProduct.photo,
      createdAt: new Date().toISOString()
    };

    const zone = selectedZone;
    const newProducts = {
      ...products,
      [zone]: [...products[zone], product]
    };

    await updateProducts(newProducts);
    setNewProduct({
      name: '',
      category: '',
      dateAdded: new Date().toISOString().split('T')[0],
      expiryDate: '',
      photo: null
    });
    setShowAddForm(false);
  };

  const handleDeleteProduct = async (productId) => {
    const zone = selectedZone;
    const newProducts = {
      ...products,
      [zone]: products[zone].filter(p => p.id !== productId)
    };
    await updateProducts(newProducts);
  };

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================

  const getDaysUntilExpiry = (expiryDate) => {
    if (!expiryDate) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(expiryDate);
    expiry.setHours(0, 0, 0, 0);
    const diff = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const getExpiryStatus = (days) => {
    if (days === null) return 'none';
    if (days < 0) return 'expired';
    if (days <= 3) return 'warning';
    return 'ok';
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US');
  };

  const countProductsInZone = (zone) => {
    return products[zone]?.length || 0;
  };

  const countProductsInCategory = (zone, categoryId) => {
    return products[zone]?.filter(p => p.category === categoryId).length || 0;
  };

  const getExpiringProducts = () => {
    return products.frigo?.filter(p => {
      const days = getDaysUntilExpiry(p.expiryDate);
      return days !== null && days <= 3;
    }) || [];
  };

  // ============================================
  // RENDER: AUTH SCREEN
  // ============================================

  if (!isAuthenticated) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        fontFamily: "'Poppins', -apple-system, sans-serif",
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
          
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(5deg); }
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
          
          .ice-cube {
            font-size: 80px;
            animation: float 3s ease-in-out infinite;
            filter: drop-shadow(0 10px 30px rgba(79, 209, 197, 0.4));
          }
          
          .auth-input {
            width: 100%;
            background: rgba(255,255,255,0.1);
            border: 2px solid rgba(255,255,255,0.15);
            border-radius: 12px;
            padding: 16px;
            color: white;
            font-family: inherit;
            font-size: 16px;
            transition: all 0.2s;
            box-sizing: border-box;
          }
          
          .auth-input:focus {
            outline: none;
            border-color: #4fd1c5;
            background: rgba(255,255,255,0.15);
          }
          
          .auth-input::placeholder {
            color: rgba(255,255,255,0.4);
          }
          
          .auth-btn {
            width: 100%;
            background: linear-gradient(135deg, #4fd1c5 0%, #38b2ac 100%);
            border: none;
            color: white;
            padding: 16px;
            border-radius: 12px;
            cursor: pointer;
            font-family: inherit;
            font-size: 16px;
            font-weight: 700;
            transition: all 0.2s;
          }
          
          .auth-btn:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(79, 209, 197, 0.4);
          }
          
          .auth-btn:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }
          
          .loading-spinner {
            animation: pulse 1s ease-in-out infinite;
          }
        `}</style>

        <button 
          onClick={toggleLang}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '20px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          🌐 {lang === 'fr' ? 'EN' : 'FR'}
        </button>

        <div className="ice-cube">🧊</div>
        
        <h1 style={{
          fontSize: '48px',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #4fd1c5 0%, #81e6d9 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: '20px 0 5px',
          letterSpacing: '-1px'
        }}>
          Fryzo
        </h1>

        <p style={{
          color: 'rgba(255,255,255,0.7)',
          textAlign: 'center',
          marginBottom: '40px',
          fontSize: '16px'
        }}>
          {txt.slogan1}<br/>{txt.slogan2}
        </p>

        <div style={{
          width: '100%',
          maxWidth: '360px',
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '24px',
          padding: '32px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}>
          <h2 style={{
            color: 'white',
            textAlign: 'center',
            marginBottom: '24px',
            fontSize: '24px',
            fontWeight: '600'
          }}>
            {authView === 'login' ? txt.login : txt.register}
          </h2>

          {authError && (
            <div style={{
              background: 'rgba(220, 38, 38, 0.2)',
              border: '1px solid rgba(220, 38, 38, 0.4)',
              borderRadius: '12px',
              padding: '12px',
              marginBottom: '20px',
              color: '#fca5a5',
              fontSize: '14px',
              textAlign: 'center'
            }}>
              {authError}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <input
              type="email"
              className="auth-input"
              placeholder={txt.email}
              value={authForm.email}
              onChange={e => setAuthForm(prev => ({ ...prev, email: e.target.value }))}
            />
            
            <input
              type="password"
              className="auth-input"
              placeholder={txt.password}
              value={authForm.password}
              onChange={e => setAuthForm(prev => ({ ...prev, password: e.target.value }))}
            />

            {authView === 'register' && (
              <input
                type="password"
                className="auth-input"
                placeholder={txt.confirmPassword}
                value={authForm.confirmPassword}
                onChange={e => setAuthForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
              />
            )}

            <button
              className="auth-btn"
              onClick={authView === 'login' ? handleLogin : handleRegister}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="loading-spinner">{txt.loading}</span>
              ) : (
                authView === 'login' ? txt.loginBtn : txt.registerBtn
              )}
            </button>
          </div>

          <p style={{
            color: 'rgba(255,255,255,0.5)',
            textAlign: 'center',
            marginTop: '24px',
            fontSize: '14px'
          }}>
            {authView === 'login' ? txt.noAccount : txt.hasAccount}
            <button
              onClick={() => {
                setAuthView(authView === 'login' ? 'register' : 'login');
                setAuthError('');
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#4fd1c5',
                cursor: 'pointer',
                fontWeight: '600',
                marginLeft: '5px'
              }}
            >
              {authView === 'login' ? txt.createAccount : txt.login}
            </button>
          </p>
        </div>

        <p style={{
          position: 'fixed',
          bottom: '20px',
          color: 'rgba(255,255,255,0.3)',
          fontSize: '12px'
        }}>
          {DEMO_MODE ? '🔧 Mode démo (localStorage)' : '🔥 Firebase Production'}
        </p>
      </div>
    );
  }

  // ============================================
  // RENDER: HOME SCREEN (Frigo/Congélo view)
  // ============================================

  if (currentView === 'home') {
    const expiringProducts = getExpiringProducts();

    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        fontFamily: "'Poppins', -apple-system, sans-serif",
        padding: '20px'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
          
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-5px) rotate(3deg); }
          }
          
          .zone-card {
            background: rgba(255,255,255,0.08);
            border-radius: 20px;
            padding: 24px;
            cursor: pointer;
            transition: all 0.3s ease;
            border: 2px solid transparent;
          }
          
          .zone-card:hover {
            transform: translateY(-4px);
            background: rgba(255,255,255,0.12);
          }
          
          .zone-congelo:hover {
            border-color: rgba(56, 189, 248, 0.5);
            box-shadow: 0 10px 40px rgba(56, 189, 248, 0.2);
          }
          
          .zone-frigo:hover {
            border-color: rgba(79, 209, 197, 0.5);
            box-shadow: 0 10px 40px rgba(79, 209, 197, 0.2);
          }
          
          .temp-slider {
            -webkit-appearance: none;
            width: 100%;
            height: 6px;
            border-radius: 3px;
            outline: none;
            margin: 10px 0;
          }
          
          .temp-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            cursor: pointer;
          }
          
          .temp-slider-congelo {
            background: linear-gradient(90deg, #0ea5e9, #38bdf8);
          }
          
          .temp-slider-congelo::-webkit-slider-thumb {
            background: #38bdf8;
            box-shadow: 0 0 10px rgba(56, 189, 248, 0.6);
          }
          
          .temp-slider-frigo {
            background: linear-gradient(90deg, #14b8a6, #4fd1c5);
          }
          
          .temp-slider-frigo::-webkit-slider-thumb {
            background: #4fd1c5;
            box-shadow: 0 0 10px rgba(79, 209, 197, 0.6);
          }
          
          .alert-badge {
            background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
            color: white;
            padding: 4px 10px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 600;
            animation: pulse 2s infinite;
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
        `}</style>

        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '36px', animation: 'float 3s ease-in-out infinite' }}>🧊</span>
            <span style={{
              fontSize: '28px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #4fd1c5 0%, #81e6d9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Fryzo
            </span>
          </div>
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={toggleLang}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white',
                padding: '8px 14px',
                borderRadius: '10px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              🌐 {lang === 'fr' ? 'EN' : 'FR'}
            </button>
            <button 
              onClick={handleLogout}
              style={{
                background: 'rgba(220, 38, 38, 0.2)',
                border: 'none',
                color: '#fca5a5',
                padding: '8px 14px',
                borderRadius: '10px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              {txt.logout}
            </button>
          </div>
        </div>

        {/* Expiry Alerts */}
        {expiringProducts.length > 0 && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '16px',
            padding: '16px',
            marginBottom: '24px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#fca5a5',
              fontWeight: '600',
              marginBottom: '10px'
            }}>
              ⚠️ {txt.expiryAlerts}
              <span className="alert-badge">{expiringProducts.length}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {expiringProducts.slice(0, 5).map(p => (
                <span key={p.id} style={{
                  background: 'rgba(255,255,255,0.1)',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '13px'
                }}>
                  {p.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Zones */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* CONGELO - En haut */}
          <div 
            className="zone-card zone-congelo"
            onClick={() => {
              setSelectedZone('congelo');
              setCurrentView('categories');
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '40px' }}>❄️</span>
                <div>
                  <div style={{ color: 'white', fontSize: '22px', fontWeight: '700' }}>
                    {txt.congelo}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>
                    {countProductsInZone('congelo')} {countProductsInZone('congelo') <= 1 ? txt.product : txt.products}
                  </div>
                </div>
              </div>
              <div style={{
                background: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
                padding: '8px 16px',
                borderRadius: '12px',
                color: 'white',
                fontWeight: '700',
                fontSize: '18px'
              }}>
                {temperatures.congelo}°C
              </div>
            </div>
            <input
              type="range"
              min="-30"
              max="-10"
              value={temperatures.congelo}
              className="temp-slider temp-slider-congelo"
              onClick={e => e.stopPropagation()}
              onChange={e => updateTemperatures({ ...temperatures, congelo: parseInt(e.target.value) })}
            />
          </div>

          {/* FRIGO - En bas */}
          <div 
            className="zone-card zone-frigo"
            onClick={() => {
              setSelectedZone('frigo');
              setCurrentView('categories');
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '40px' }}>🧊</span>
                <div>
                  <div style={{ color: 'white', fontSize: '22px', fontWeight: '700' }}>
                    {txt.frigo}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>
                    {countProductsInZone('frigo')} {countProductsInZone('frigo') <= 1 ? txt.product : txt.products}
                  </div>
                </div>
              </div>
              <div style={{
                background: 'linear-gradient(135deg, #14b8a6 0%, #4fd1c5 100%)',
                padding: '8px 16px',
                borderRadius: '12px',
                color: 'white',
                fontWeight: '700',
                fontSize: '18px'
              }}>
                {temperatures.frigo}°C
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={temperatures.frigo}
              className="temp-slider temp-slider-frigo"
              onClick={e => e.stopPropagation()}
              onChange={e => updateTemperatures({ ...temperatures, frigo: parseInt(e.target.value) })}
            />
          </div>
        </div>

        <p style={{
          color: 'rgba(255,255,255,0.3)',
          textAlign: 'center',
          marginTop: '30px',
          fontSize: '13px'
        }}>
          {txt.tapZone}
        </p>

        <p style={{
          position: 'fixed',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'rgba(255,255,255,0.2)',
          fontSize: '11px'
        }}>
          {DEMO_MODE ? '🔧 Demo' : '🔥 Firebase'} • v6.0
        </p>
      </div>
    );
  }

  // ============================================
  // RENDER: CATEGORIES SCREEN
  // ============================================

  if (currentView === 'categories') {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        fontFamily: "'Poppins', -apple-system, sans-serif",
        padding: '20px'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
          
          .category-card {
            background: rgba(255,255,255,0.08);
            border-radius: 16px;
            padding: 20px;
            cursor: pointer;
            transition: all 0.2s ease;
            border: 2px solid transparent;
            display: flex;
            align-items: center;
            gap: 16px;
          }
          
          .category-card:hover {
            transform: translateX(4px);
            background: rgba(255,255,255,0.12);
          }
          
          .category-card:active {
            transform: scale(0.98);
          }
        `}</style>

        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '30px'
        }}>
          <button
            onClick={() => setCurrentView('home')}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              color: 'white',
              padding: '10px 16px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            ← {txt.back}
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '32px' }}>
              {selectedZone === 'congelo' ? '❄️' : '🧊'}
            </span>
            <span style={{
              color: 'white',
              fontSize: '24px',
              fontWeight: '700'
            }}>
              {selectedZone === 'congelo' ? txt.congelo : txt.frigo}
            </span>
          </div>

          <button 
            onClick={toggleLang}
            style={{
              marginLeft: 'auto',
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              color: 'white',
              padding: '8px 14px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            🌐 {lang === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>

        {/* Categories Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {categories.map(cat => {
            const count = countProductsInCategory(selectedZone, cat.id);
            return (
              <div
                key={cat.id}
                className="category-card"
                style={{ borderColor: `${cat.color}30` }}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setCurrentView('products');
                }}
              >
                <div style={{
                  width: '56px',
                  height: '56px',
                  background: `${cat.color}20`,
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px'
                }}>
                  {cat.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: 'white', fontSize: '17px', fontWeight: '600' }}>
                    {txt.categories[cat.id]}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>
                    {count} {count <= 1 ? txt.product : txt.products}
                  </div>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '20px' }}>→</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ============================================
  // RENDER: PRODUCTS SCREEN
  // ============================================

  if (currentView === 'products') {
    const categoryData = categories.find(c => c.id === selectedCategory);
    const filteredProducts = products[selectedZone]?.filter(p => p.category === selectedCategory) || [];

    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        fontFamily: "'Poppins', -apple-system, sans-serif",
        padding: '20px',
        paddingBottom: '100px'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
          
          .product-card {
            background: rgba(255,255,255,0.08);
            border-radius: 16px;
            padding: 16px;
            display: flex;
            align-items: center;
            gap: 14px;
            margin-bottom: 12px;
            transition: all 0.2s;
          }
          
          .product-card:hover {
            background: rgba(255,255,255,0.12);
          }
          
          .product-photo {
            width: 60px;
            height: 60px;
            background: rgba(255,255,255,0.1);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
            overflow: hidden;
          }
          
          .product-photo img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          
          .expiry-ok { color: #4ade80; }
          .expiry-warning { color: #fbbf24; }
          .expiry-expired { color: #f87171; }
          
          .add-btn {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #4fd1c5 0%, #38b2ac 100%);
            border: none;
            color: white;
            padding: 16px 32px;
            border-radius: 30px;
            cursor: pointer;
            font-family: inherit;
            font-size: 16px;
            font-weight: 700;
            box-shadow: 0 10px 30px rgba(79, 209, 197, 0.4);
            transition: all 0.2s;
          }
          
          .add-btn:hover {
            transform: translateX(-50%) translateY(-2px);
          }
          
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            z-index: 1000;
          }
          
          .modal {
            background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
            border-radius: 24px;
            padding: 28px;
            width: 100%;
            max-width: 400px;
            max-height: 90vh;
            overflow-y: auto;
          }
          
          .form-input {
            width: 100%;
            background: rgba(255,255,255,0.1);
            border: 2px solid rgba(255,255,255,0.15);
            border-radius: 12px;
            padding: 14px;
            color: white;
            font-family: inherit;
            font-size: 16px;
            box-sizing: border-box;
            transition: all 0.2s;
          }
          
          .form-input:focus {
            outline: none;
            border-color: #4fd1c5;
          }
          
          .photo-upload {
            width: 100%;
            height: 120px;
            background: rgba(255,255,255,0.05);
            border: 2px dashed rgba(255,255,255,0.2);
            border-radius: 16px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
            overflow: hidden;
          }
          
          .photo-upload:hover {
            border-color: #4fd1c5;
          }
          
          .photo-upload img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          
          .delete-btn {
            background: rgba(239, 68, 68, 0.2);
            border: none;
            padding: 10px;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.2s;
          }
          
          .delete-btn:hover {
            background: rgba(239, 68, 68, 0.4);
          }
        `}</style>

        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '24px'
        }}>
          <button
            onClick={() => setCurrentView('categories')}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              color: 'white',
              padding: '10px 16px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            ← {txt.back}
          </button>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flex: 1
          }}>
            <span style={{
              width: '44px',
              height: '44px',
              background: `${categoryData?.color}20`,
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>
              {categoryData?.icon}
            </span>
            <span style={{
              color: 'white',
              fontSize: '18px',
              fontWeight: '600'
            }}>
              {txt.categories[selectedCategory]}
            </span>
          </div>

          <button 
            onClick={toggleLang}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              color: 'white',
              padding: '8px 14px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            🌐 {lang === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>

        {/* Products List */}
        {filteredProducts.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: 'rgba(255,255,255,0.4)'
          }}>
            <div style={{ fontSize: '60px', marginBottom: '16px', opacity: 0.5 }}>
              {categoryData?.icon}
            </div>
            <div>{txt.noProducts}</div>
          </div>
        ) : (
          filteredProducts.map(product => {
            const days = getDaysUntilExpiry(product.expiryDate);
            const status = getExpiryStatus(days);
            
            return (
              <div key={product.id} className="product-card">
                <div className="product-photo">
                  {product.photo ? (
                    <img src={product.photo} alt={product.name} />
                  ) : (
                    categoryData?.icon
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: 'white', fontSize: '16px', fontWeight: '600' }}>
                    {product.name}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>
                    📅 {txt.addedOn} {formatDate(product.dateAdded)}
                  </div>
                  {selectedZone === 'frigo' && product.expiryDate && (
                    <div className={`expiry-${status}`} style={{ fontSize: '13px', marginTop: '4px' }}>
                      {status === 'expired' ? `❌ ${txt.expired}` :
                       status === 'warning' ? `⚠️ ${days}${txt.daysLeft}` :
                       `✅ ${days}${txt.daysLeft}`}
                    </div>
                  )}
                </div>
                <button 
                  className="delete-btn"
                  onClick={() => handleDeleteProduct(product.id)}
                >
                  🗑️
                </button>
              </div>
            );
          })
        )}

        {/* Add Button */}
        <button className="add-btn" onClick={() => setShowAddForm(true)}>
          ➕ {txt.addProduct}
        </button>

        {/* Add Product Modal */}
        {showAddForm && (
          <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <h3 style={{
                color: 'white',
                fontSize: '20px',
                fontWeight: '600',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                {categoryData?.icon} {txt.newProduct}
              </h3>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', display: 'block', marginBottom: '8px' }}>
                  {txt.photo} ({txt.optional})
                </label>
                <label className="photo-upload">
                  {newProduct.photo ? (
                    <img src={newProduct.photo} alt="Preview" />
                  ) : (
                    <>
                      <div style={{ fontSize: '32px', marginBottom: '8px' }}>📸</div>
                      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>
                        {txt.tapAddPhoto}
                      </div>
                    </>
                  )}
                  <input 
                    type="file" 
                    accept="image/*" 
                    style={{ display: 'none' }}
                    onChange={handlePhotoUpload}
                  />
                </label>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', display: 'block', marginBottom: '8px' }}>
                  {txt.productName} *
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder={txt.productPlaceholder}
                  value={newProduct.name}
                  onChange={e => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', display: 'block', marginBottom: '8px' }}>
                  {txt.dateAdded}
                </label>
                <input
                  type="date"
                  className="form-input"
                  value={newProduct.dateAdded}
                  onChange={e => setNewProduct(prev => ({ ...prev, dateAdded: e.target.value }))}
                />
              </div>

              {selectedZone === 'frigo' && (
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', display: 'block', marginBottom: '8px' }}>
                    {txt.expiryDate}
                  </label>
                  <input
                    type="date"
                    className="form-input"
                    value={newProduct.expiryDate}
                    onChange={e => setNewProduct(prev => ({ ...prev, expiryDate: e.target.value }))}
                  />
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => setShowAddForm(false)}
                  style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: 'white',
                    padding: '14px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '15px',
                    fontWeight: '600'
                  }}
                >
                  {txt.cancel}
                </button>
                <button
                  onClick={handleAddProduct}
                  disabled={isLoading || !newProduct.name.trim()}
                  style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #4fd1c5 0%, #38b2ac 100%)',
                    border: 'none',
                    color: 'white',
                    padding: '14px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '15px',
                    fontWeight: '700',
                    opacity: (!newProduct.name.trim() || isLoading) ? 0.5 : 1
                  }}
                >
                  {isLoading ? txt.saving : txt.save}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default FryzoApp;
