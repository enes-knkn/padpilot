// Page anglaise ouverte par un navigateur en français : on passe à /fr/. Le lien « English » ajoute #en pour rester ici.
if (location.hash !== '#en' && /^fr\b/i.test(navigator.language || '')) location.replace('fr/' + location.hash);
