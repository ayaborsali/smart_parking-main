
//Il sert à vérifier que l’utilisateur connecté a le rôle operator avant d’autoriser l’accès à certaines routes, sinon il bloque l’accès avec un message d’erreur.

module.exports.isOperator = (req, res, next) => {
  try {
    if (!req.user || req.user.role !== 'operator') {  // <-- anglais
      return res.status(403).json({ message: 'Accès refusé : rôle opérateur requis' });
    }
    next();
  } catch (error) {
    console.error('Erreur middleware opérateur:', error);
    return res.status(500).json({ message: 'Erreur middleware opérateur' });
  }
};
