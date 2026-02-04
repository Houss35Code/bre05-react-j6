// Import du composant PostCard
import PostCard from "./PostCard.jsx";

// Import des hooks React
import { useState, useEffect } from "react";

// Import des données
import data from "./data.js";

const Blog = (props) => {
    // ═══════════════════════════════════════════════════════════
    // INITIALISATION DU STATE
    // ═══════════════════════════════════════════════════════════
    
    // Création d'un state pour stocker les articles
    // Au départ, le tableau est vide []
    const [articles, setArticles] = useState([]);
    
    // ═══════════════════════════════════════════════════════════
    // CHARGEMENT DES DONNÉES AVEC useEffect
    // ═══════════════════════════════════════════════════════════
    
    // useEffect s'exécute APRÈS le premier render
    useEffect(() => {
        // On charge les données dans le state
        setArticles(data);
        
        // Cette fonction s'exécute une seule fois au montage du composant
        // grâce au tableau vide [] en deuxième paramètre
    }, []); // ← Tableau vide = exécution unique au montage
    
    // ═══════════════════════════════════════════════════════════
    // RENDU DU COMPOSANT
    // ═══════════════════════════════════════════════════════════
    
    return (
        <div className="blog-grid">
            {
                // AVANT : data.map(...)
                // MAINTENANT : articles.map(...)
                // On utilise le state au lieu de la variable importée
                
                articles.map((post, index) =>
                    <PostCard 
                        key={index} 
                        post={post} 
                        showPost={props.showPost}
                    />
                )
            }
        </div>
    );
}

export default Blog;