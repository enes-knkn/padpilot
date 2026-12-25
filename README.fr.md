<img src="docs/logo.png" width="72" alt="">

# PadPilot

Maintenez une touche : le pavé tactile de votre portable devient un panneau de contrôle (volume, luminosité, musique, boutons, raccourcis). Relâchez : le pavé redevient normal.

Application gratuite pour Windows, avec une première bêta pour Mac. [Télécharger](https://github.com/enes-knkn/padpilot/releases) · [Site](https://enes-knkn.github.io/padpilot/fr/) · [English version](README.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/panel-dark.png">
  <img src="docs/panel-light.png" width="640" alt="Le panneau complet : volume à gauche, luminosité à droite, quatre boutons en haut, lecture en bas.">
</picture>

## Installer

| Votre ordinateur | Fichier |
|---|---|
| Windows 10 (version 2004) ou 11, 64 bits, pavé tactile de précision | `PadPilot-Windows-….zip` |
| Mac à puce M1 ou plus récente, macOS 14 ou plus récent | `PadPilot-Mac-AppleSilicon-….zip` |
| Mac à processeur Intel, macOS 14 ou plus récent | `PadPilot-Mac-Intel-….zip` |

Décompressez et ouvrez. Rien à installer, aucun compte à créer. Sur Mac, placez d'abord PadPilot dans Applications.

**La version Mac est toute nouvelle et n'a pas encore été essayée sur beaucoup de machines.** Certaines actions manquent.

### Premier lancement

PadPilot n'est pas signé avec un certificat payant de Microsoft ou d'Apple : le système prévient donc qu'il ne sait pas qui l'a fait. Continuez seulement si votre fichier vient de cette page GitHub.

- **Windows** : dans « Windows a protégé votre ordinateur », choisissez **Informations complémentaires**, puis **Exécuter quand même**. Les PC avec le Contrôle intelligent des applications bloquent les apps non signées sans laisser le choix ; PadPilot n'y fonctionne pas.
- **Mac** : ouvrez PadPilot, choisissez **Terminé** dans l'avertissement, puis dans l'heure allez dans **Réglages Système > Confidentialité et sécurité > Sécurité** et choisissez **Ouvrir quand même**. PadPilot demande ensuite l'autorisation **Accessibilité**. Après chaque nouvelle version, il faut parfois le retirer de cette liste puis l'ajouter de nouveau.

## Utiliser

Maintenez **Verr. Maj.** sous Windows ou **Commande droite** sur Mac (un appui bref garde sa fonction normale ; la touche se change), puis utilisez le pavé. Le curseur reste figé tant que la touche est tenue.

| Geste | Effet |
|---|---|
| Glisser le long du bord gauche | Volume |
| Glisser le long du bord droit | Luminosité |
| Poser un doigt en haut, glisser, lever | Lance le bouton choisi ; descendre avant de lever annule |
| Rester 0,7 s sur un bouton du haut, lever | Sa seconde action, s'il en a une |
| Toucher en bas à gauche / au milieu / à droite | Piste précédente / lecture ou pause / piste suivante |
| Balayer le centre à gauche / à droite | Bureau de droite / de gauche |
| Balayer le centre vers le haut / le bas | Toutes les fenêtres / afficher le bureau |

C'est la disposition de départ. La barre du haut contient de un à cinq boutons et peut changer selon l'application au premier plan. Un guide fait essayer chaque geste au premier lancement.

Ce qu'un bouton peut faire :

- **Son** : lecture, pistes, couper le son ou le micro, changer de sortie audio, mode cours (coupe son et micro, puis les remet comme avant).
- **Discord** : couper le micro, sourdine, quitter le vocal, partage d'écran.
- **Applications et texte** : ouvrir une app ou un site, script, raccourci clavier, texte tout prêt, collage sans mise en forme.
- **Windows** : capture, verrouillage, bureaux virtuels, ranger ou épingler une fenêtre, historique du presse-papiers.
- **Petits plus** : enchaînement de six actions au plus, minuteur silencieux, garder le PC éveillé, heure et batterie, pile ou face.

Par défaut, PadPilot ne montre qu'une petite bulle quand il se passe quelque chose. Le panneau complet, ou aucun affichage, se choisit dans les réglages. L'interface est en français ou en anglais.

## Vie privée

- Pas de compte, pas de suivi, pas de statistiques. PadPilot n'enregistre pas ce que vous tapez.
- Sous Windows, il va en ligne seulement pour demander à GitHub, une fois par jour, s'il existe une nouvelle version. Elle n'est installée que si sa signature est bonne, et l'ancienne est remise si elle ne démarre pas. Cela se désactive dans les réglages. La version Mac ne va pas en ligne.
- Les réglages restent sur votre ordinateur, dans `%APPDATA%\PadPilot` sous Windows. Les textes tout prêts sont enregistrés en clair : n'y mettez pas de mot de passe.

## Limites

- Un ou deux doigts seulement ; les gestes à trois et quatre doigts restent ceux du système.
- Une souris externe est figée elle aussi tant que la touche est tenue.
- Sous Windows, sans effet quand une fenêtre administrateur est au premier plan.
- La luminosité se règle sur les écrans que le système sait piloter, en général l'écran intégré.
- Les actions **Discord** passent par ses raccourcis clavier. « Configurer Discord » ferme Discord après un avertissement, ajoute les raccourcis manquants à ses fichiers, puis le rouvre. Discord ne l'a pas prévu : une de ses mises à jour peut l'empêcher, et le réglage à la main reste possible. PadPilot ne voit pas si votre micro est vraiment coupé.
- Changer de sortie audio utilise une fonction de Windows non documentée, qui peut changer un jour.

Un souci ? **Signaler un problème**, dans l'app, prépare un rapport que vous pouvez lire ; ensuite, [ouvrez un ticket](https://github.com/enes-knkn/padpilot/issues/new/choose).

## Désinstaller

- **Windows** : décochez « Lancer au démarrage » dans le menu de l'icône, puis quittez. Supprimez `PadPilot.exe` et les dossiers `%APPDATA%\PadPilot`, `%LOCALAPPDATA%\PadPilot` et `%LOCALAPPDATA%\Programs\PadPilot`. Dans `%TEMP%`, supprimez aussi `PadPilot.log` et `.net\PadPilot`.
- **Mac** : quittez, mettez PadPilot à la corbeille et retirez-le de la liste Accessibilité.

## Licence

[Gratuit, tous droits réservés](LICENSE) : le code n'est pas ouvert. Projet indépendant, sans lien avec Microsoft, Apple ou Discord.
