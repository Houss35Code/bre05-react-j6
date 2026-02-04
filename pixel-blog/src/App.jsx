// Import du hook useState pour gérer l'état
import { useState, useEffect } from "react";
import Blog from "./Blog.jsx";
import Post from "./Post.jsx";
import './App.css'

function App() {
    // ═══════════════════════════════════════════════════════════════
    // INITIALISATION DU STATE DEPUIS LE LOCALSTORAGE
    // ═══════════════════════════════════════════════════════════════
    
    // Fonction pour récupérer l'état initial depuis le localStorage
    // Cette fonction s'exécute UNE SEULE FOIS lors de la création du composant
    const getInitialState = () => {
        // Tentative de récupération de l'état sauvegardé
        const savedState = localStorage.getItem('appState');
        
        // Si un état existe dans le localStorage
        if (savedState) {
            // On le parse (conversion de JSON string vers objet JavaScript)
            return JSON.parse(savedState);
        }
        
        // Sinon, on retourne l'état par défaut
        return { page: "blog", post: null };
    };
    
    // Initialisation du state avec la fonction getInitialState
    // Au lieu de useState({ page: "blog", post: null })
    // On utilise useState(getInitialState())
    const [state, setState] = useState(getInitialState());
    
    // ═══════════════════════════════════════════════════════════════
    // SAUVEGARDE DU STATE DANS LE LOCALSTORAGE À CHAQUE MODIFICATION
    // ═══════════════════════════════════════════════════════════════
    
    // useEffect qui surveille les changements du state
    useEffect(() => {
        // À chaque fois que 'state' change, on le sauvegarde dans le localStorage
        // JSON.stringify convertit l'objet JavaScript en string JSON
        localStorage.setItem('appState', JSON.stringify(state));
        
        // POURQUOI FAIRE ÇA ?
        // - Persistance des données : l'utilisateur garde sa page même après F5
        // - Si l'utilisateur est sur un article et rafraîchit, il reste sur l'article
        // - Meilleure expérience utilisateur
        
    }, [state]); 
    // ↑ Le tableau [state] signifie : "exécute cet effet chaque fois que state change"
    // À chaque appel de setState(), cet useEffect se déclenche automatiquement
    
    // ═══════════════════════════════════════════════════════════════
    // GESTIONNAIRES D'ÉVÉNEMENTS
    // ═══════════════════════════════════════════════════════════════
    
    // Fonction appelée quand on clique sur un article
    function showPost(post) {
        // Création du nouvel état
        let newState = { page: "post", post: post };
        // Mise à jour du state
        // → Déclenche automatiquement le useEffect ci-dessus
        // → Le nouvel état sera sauvegardé dans le localStorage
        setState(newState);
    }
    
    // Fonction appelée quand on clique sur "Retour à l'accueil"
    function backToBlog(event) {
        // Empêche le rechargement de la page
        event.preventDefault();
        // Réinitialisation du state
        let newState = { page: "blog", post: null };
        // Mise à jour du state
        // → Déclenche automatiquement le useEffect
        // → Le nouvel état sera sauvegardé dans le localStorage
        setState(newState);
    }
    
    // ═══════════════════════════════════════════════════════════════
    // AFFICHAGE CONDITIONNEL
    // ═══════════════════════════════════════════════════════════════
    
    // Si on est sur la page "blog" (liste des articles)
    if (state.page === "blog") {
        return (
            <>
                <Blog showPost={showPost}/>
            </>
        )
    }
    // Sinon, on est sur la page "post" (détail d'un article)
    else {
        return (
            <>
                <a href="index.html" className="back-link" onClick={backToBlog}>
                    ← Retour à l'accueil
                </a>
                <Post post={state.post}/>
            </>
        )
    }
}

// Export du composant
export default App

// ═══════════════════════════════════════════════════════════════
// NOTES SUR LE LOCALSTORAGE
// ═══════════════════════════════════════════════════════════════

/*
COMMENT FONCTIONNE LE LOCALSTORAGE ?

1. localStorage.setItem(clé, valeur)
   → Sauvegarde une donnée (la valeur doit être une string)
   
2. localStorage.getItem(clé)
   → Récupère une donnée (retourne null si inexistant)
   
3. localStorage.removeItem(clé)
   → Supprime une donnée
   
4. localStorage.clear()
   → Efface tout le localStorage

CYCLE DE VIE AVEC LOCALSTORAGE :

┌──────────────────────────────────────────────────────────┐
│ 1. PREMIÈRE VISITE (localStorage vide)                   │
├──────────────────────────────────────────────────────────┤
│ getInitialState()                                        │
│ → localStorage.getItem('appState') = null               │
│ → return { page: "blog", post: null }                   │
│                                                          │
│ User clique sur article #3                              │
│ → setState({ page: "post", post: {...} })               │
│ → useEffect déclenché                                   │
│ → localStorage.setItem('appState', '{"page":"post",...}')│
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│ 2. RAFRAÎCHISSEMENT DE LA PAGE (F5)                      │
├──────────────────────────────────────────────────────────┤
│ getInitialState()                                        │
│ → localStorage.getItem('appState') = '{"page":"post",...}'│
│ → JSON.parse(...) = { page: "post", post: {...} }       │
│ → return { page: "post", post: {...} }                  │
│                                                          │
│ → L'utilisateur voit directement l'article #3           │
│ → Pas de retour forcé à la liste !                      │
└──────────────────────────────────────────────────────────┘

EXEMPLE DE DONNÉES DANS LE LOCALSTORAGE :

Clé : 'appState'
Valeur : '{"page":"post","post":{"id":3,"title":"Animation de Sprite",...}}'

POURQUOI JSON.stringify ET JSON.parse ?

- localStorage ne stocke QUE des strings
- JSON.stringify : objet JavaScript → string JSON
- JSON.parse : string JSON → objet JavaScript

Exemple :
const obj = { page: "post", post: null };
const str = JSON.stringify(obj);
// str = '{"page":"post","post":null}'

const parsed = JSON.parse(str);
// parsed = { page: "post", post: null }

TESTER LE LOCALSTORAGE :

1. Dans la console du navigateur (F12) :
   localStorage.getItem('appState')
   
2. Pour voir tout le localStorage :
   console.log(localStorage)
   
3. Pour effacer et tester à nouveau :
   localStorage.clear()

LIMITES DU LOCALSTORAGE :

- Capacité limitée : ~5-10 MB selon les navigateurs
- Stockage synchrone : peut ralentir si données volumineuses
- Données en clair : pas sécurisé pour infos sensibles
- Pas de date d'expiration : données persistantes jusqu'à suppression manuelle
*/