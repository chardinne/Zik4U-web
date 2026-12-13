import { generatePageMetadata } from '@/lib/seo';
import { LegalPage, Section, P, Strong, List, Table, Mail, A } from '@/components/legal/LegalPage';

// COMPLY1e (Decision 103 = A, 19/10/2026) — French version of the Privacy Policy
// (claude/COMPLY1e-TEXTES-FR.md, adjusted by claude/COMPLY1f-TEXTES-FR.md; texts validated
// by Bertrand on 19/10/2026; long dashes replaced per the site rule).
// Guard: src/__tests__/comply1g-site.test.ts.

export const metadata = generatePageMetadata(
  'Politique de confidentialité',
  'Comment Zik4U collecte, utilise et protège vos données personnelles, et les choix dont vous disposez.',
  '/fr/legal/privacy',
);

const LAST_UPDATED = '12 décembre 2026';
const PRIVACY = 'privacy@zik4u.com';

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage
      crumb="Politique de confidentialité"
      title="Politique de confidentialité"
      lastUpdated={LAST_UPDATED}
      current="privacy"
      lang="fr"
      altHref="/legal/privacy"
    >
      <Section title="1. Qui sommes-nous">
        <P>
          Zik4U est une application et un site de réseau social musical (le « Service »). La personne responsable de vos
          données (le « responsable de traitement ») est <Strong>Bertrand Chardinne, fondateur, agissant pour Zik4U,
          société par actions simplifiée (SAS) de droit français en formation</Strong>. Une fois la société immatriculée,
          elle reprendra ce rôle et nous mettrons cette page à jour.
        </P>
        <P>
          Contact pour toute question sur vos données : <Mail to={PRIVACY} />.
        </P>
      </Section>

      <Section title="2. L'essentiel">
        <List
          items={[
            'Zik4U construit votre identité musicale à partir de ce que vous écoutez vraiment.',
            "Sur Android, l'app lit uniquement les notifications « en cours de lecture » des applications musicales, jamais vos messages ni vos autres notifications.",
            "Votre profil d'humeurs d'écoute est activé par défaut si vous avez 18 ans ou plus, et désactivé tant que vous ne l'activez pas si vous avez 16 ou 17 ans. Vous pouvez le désactiver à tout moment ; le désactiver le supprime.",
            "Vos humeurs d'écoute ne sont jamais partagées avec qui que ce soit. Votre archétype d'auditeur apparaît sur votre carte Music DNA.",
            "La recherche musicale est désactivée tant que vous ne l'activez pas. Les partenaires ne reçoivent que des tendances calculées sur 100 personnes ou plus, jamais vous.",
            "Nous ne vendons pas vos données personnelles. Nous n'affichons pas de publicité. Nous n'utilisons pas d'identifiant publicitaire.",
            'Notre base de données est hébergée aux États-Unis. La section 10 explique comment vos données y sont protégées.',
            "Vous pouvez télécharger ou supprimer vos données à tout moment depuis l'app.",
          ]}
        />
      </Section>

      <Section title="3. Les données que nous collectons">
        <P>
          <Strong>Compte.</Strong> Adresse e-mail, mot de passe (conservé sous forme chiffrée irréversible par notre
          fournisseur d&apos;authentification), nom d&apos;utilisateur, nom affiché, photo de profil, bio, et le mode de
          connexion utilisé (e-mail, Google ou Apple). Votre tranche d&apos;âge (16 ou 17 ans, ou 18 ans et plus) et, si
          vous la donnez, votre confirmation d&apos;avoir 18 ans ou plus pour Music Match et la recherche musicale. Un
          enregistrement de chacun de vos choix sur vos données (ce que vous avez choisi, quand, quelle version de nos
          conditions, et à quel endroit de l&apos;app). Si vous les ajoutez dans « Edit profile » : votre localisation
          (visible de vous seul), vos noms d&apos;utilisateur sur d&apos;autres réseaux
          proposés dans l&apos;app (par exemple Instagram, TikTok, X, Snapchat ou Facebook) et, si vous avez 18 ans ou plus, votre situation amoureuse (célibataire ou en
          couple). Ces trois informations sont facultatives et vous pouvez les retirer à tout moment.
        </P>
        <P>
          <Strong>Photo de profil.</Strong> Si vous en choisissez une, nous n&apos;en gardons qu&apos;une copie carrée,
          sans les informations que votre téléphone joint aux images (comme le lieu de la prise de vue). Elle est stockée
          de façon privée et affichée par des liens temporaires. Quand vous la changez ou la retirez, l&apos;ancienne est
          supprimée. Nous pouvons retirer une photo contraire à nos CGU ; nous vous en donnons alors la raison par e-mail.
        </P>
        <P>
          <Strong>Comptes que vous bloquez.</Strong> La liste des membres que vous avez bloqués. Elle sert uniquement à
          vous tenir à distance l&apos;un de l&apos;autre, ne leur est jamais montrée, et est effacée quand vous les
          débloquez ou supprimez votre compte.
        </P>
        <P>
          <Strong>Écoutes (captation).</Strong> Sur Android, si vous accordez à Zik4U l&apos;accès aux notifications,
          l&apos;app lit les notifications de lecture d&apos;une liste fermée d&apos;applications musicales et conserve :
          titre, artiste, album, durée, durée réellement écoutée, heure d&apos;écoute, application utilisée, une empreinte
          codée de l&apos;identifiant du titre dans cette application quand elle le fournit (jamais l&apos;identifiant
          lui-même) et lien vers la pochette. La durée écoutée distingue une vraie écoute d&apos;un titre zappé ou
          laissé tourner ; l&apos;empreinte distingue deux versions d&apos;un même titre. Les autres membres ne voient
          ni l&apos;une ni l&apos;autre. Elle ignore
          toutes les autres notifications. Les vidéos des chaînes qui ne sont pas de la musique (actualité, débats,
          publicités) ne sont pas gardées : une liste que nous tenons, et les chaînes que vous retirez vous-même avec
          « Not music ». Vous pouvez retirer l&apos;accès aux notifications à tout moment dans les
          réglages de votre téléphone ; la captation s&apos;arrête alors. Les écoutes faites en mode privé sont marquées
          comme privées.
        </P>
        <P>
          <Strong>Ce que vous créez et partagez.</Strong> Publications, commentaires, réactions, playlists, abonnements à
          d&apos;autres membres, messages privés et signalements que vous nous envoyez.
        </P>
        <P>
          <Strong>Profil d&apos;humeurs d&apos;écoute</Strong> (voir section 5). Calculé chaque nuit à partir de vos
          écoutes de la veille : une humeur d&apos;écoute dominante, déduite de quand et comment vous avez écouté (heure,
          nombre d&apos;artistes différents, réécoutes), et non de la musique elle-même ni de ce que vous ressentez ; un
          score d&apos;écoute du jour (variété, répétition, régularité) ; vos heures d&apos;écoute ; le nombre de
          publications et de mentions « j&apos;aime » faites ce jour-là ; et vos artistes principaux. Un archétype
          d&apos;auditeur est déduit de vos habitudes d&apos;écoute des 30 derniers jours.
        </P>
        <P>
          <Strong>Titres zappés.</Strong> Si votre miroir émotionnel est activé, Zik4U enregistre aussi
          les titres que vous lancez puis quittez après au moins 10 secondes, avant qu&apos;ils ne comptent comme une
          écoute (titre, artiste, app, moment où vous l&apos;avez lancé, durée écoutée, et si vous êtes passé à un autre
          titre ou avez fermé le lecteur). Ils ne sont jamais affichés ni comptés comme des écoutes. Ils aident à
          décrire votre façon d&apos;écouter.
        </P>
        <P>
          <Strong>Miroir émotionnel</Strong> (voir section 5), seulement si vous l&apos;activez : les émotions que vous
          donnez aux titres (et quand), votre miroir hebdomadaire, et votre façon de répondre (temps mis, délai depuis
          l&apos;écoute).
        </P>
        <P>
          <Strong>Music Match</Strong> (voir section 6) et <Strong>recherche musicale</Strong> (voir section 7),
          uniquement si vous les activez.
        </P>
        <P>
          <Strong>Achats (à l&apos;ouverture des abonnements).</Strong> Les abonnements s&apos;achètent sur l&apos;App
          Store d&apos;Apple ou Google Play. Nous recevons le produit, son statut et ses dates, et une référence de
          transaction du store, jamais vos données de carte. Notre prestataire de gestion des achats, RevenueCat, traite
          ces reçus.
        </P>
        <P>
          <Strong>Paiements des créateurs (à l&apos;ouverture des paiements).</Strong> Si vous êtes créateur, notre
          prestataire de paiement, Trolley, collecte les informations d&apos;identité, fiscales et bancaires nécessaires
          pour vous payer. Parce que la loi française nous oblige à déclarer les gains des créateurs à
          l&apos;administration fiscale (règles européennes dites DAC7), Trolley nous transmet aussi vos nom et prénom,
          adresse, date de naissance, numéro d&apos;identification fiscale, pays de résidence fiscale, régime et numéro de
          TVA, statut de particulier ou de professionnel, et le compte sur lequel vos versements sont faits. Nous
          conservons aussi les factures émises en votre nom.
        </P>
        <P>
          <Strong>Données de l&apos;appareil et données techniques.</Strong> Jeton de notification push, modèle de l&apos;appareil, système d&apos;exploitation, version de l&apos;app et signaux indiquant si la captation fonctionne. Rapports de plantage et d&apos;erreur (l&apos;erreur, le modèle de votre appareil, son système et la version de l&apos;app) via Sentry ; ces rapports ne sont pas reliés à votre compte. Nos hébergeurs traitent les adresses IP dans leurs journaux techniques. Notre système de connexion conserve aussi l&apos;adresse IP et le nom de l&apos;app ou du navigateur de chaque session ouverte, pour protéger votre compte ; cette trace est supprimée quand vous vous déconnectez, quand vous supprimez votre compte, ou après 12 mois sans utiliser l&apos;app sur cet appareil. Nous tenons aussi un journal des connexions, déconnexions et changements de mot de passe ou d&apos;adresse e-mail de votre compte (date, adresse IP, app ou navigateur), conservé un an pour protéger votre compte et enquêter sur un abus ; il est supprimé avec votre compte.
        </P>
        <P>
          <Strong>Ouvertures de l&apos;app.</Strong> Quand vous ouvrez l&apos;app, notre serveur note la date de votre
          dernière visite (une seule date, remplacée chaque jour). Elle sert uniquement à compter combien de membres
          utilisent Zik4U chaque jour, sous forme de totaux qui ne nomment personne, et à appliquer la règle des 3 ans
          d&apos;inactivité. Elle n&apos;est jamais utilisée pour vous envoyer des notifications, jamais croisée avec
          d&apos;autres données et jamais partagée.
        </P>
        <P>
          <Strong>Mesure d&apos;audience, uniquement si vous l&apos;acceptez.</Strong> Si vous acceptez la mesure
          d&apos;audience, nous enregistrons la façon dont vous utilisez l&apos;app. Firebase Analytics reçoit des
          événements d&apos;utilisation liés à un identifiant pseudonyme (un code court dérivé de votre compte, jamais
          votre nom ni votre e-mail). Notre propre base conserve la façon dont vous interagissez avec la musique sur les
          profils : le titre que vous touchez, écoutez en aperçu ou lancez, la durée d&apos;ouverture d&apos;un aperçu, et
          le profil sur lequel vous étiez. Ces enregistrements sont supprimés au bout de 13 mois. La mesure
          d&apos;audience est désactivée tant que vous ne l&apos;acceptez pas. Vous pouvez la désactiver à tout moment
          dans « Settings », ce qui arrête l&apos;enregistrement et supprime ces données.
        </P>
        <P>
          <Strong>Site.</Strong> Si vous vous inscrivez sur une liste d&apos;attente sur zik4u.com : votre adresse e-mail,
          le profil choisi (auditeur, créateur ou fan) et, pour les créateurs, votre nom d&apos;artiste. Le site n&apos;a
          ni connexion à un compte, ni mesure d&apos;audience, ni cookie publicitaire (section 13).
        </P>
        <P>
          <Strong>Vos messages.</Strong> Les e-mails que vous envoyez au support ou à l&apos;adresse privacy.
        </P>
      </Section>

      <Section title="4. Pourquoi nous utilisons vos données, et sur quelle base légale (UE/EEE et Royaume-Uni)">
        <Table
          head={['Finalité', 'Données', 'Base légale']}
          rows={[
            ['Faire fonctionner votre compte et le Service : captation, profil, fil, abonnés, messages, abonnements aux créateurs', 'Compte, écoutes, contenus, achats', 'Exécution de notre contrat avec vous'],
            ['Distinguer les vraies écoutes et reconnaître le titre exact que vous avez écouté', "Durée écoutée, empreinte codée de l'identifiant du titre", "Intérêt légitime : s'assurer que les écoutes comptées sur Zik4U, et payées aux créateurs, sont réelles, et reconnaître la version exacte que vous avez écoutée. Vous pouvez vous y opposer en nous écrivant."],
            ["Profil d'humeurs d'écoute et archétype d'auditeur", "Écoutes, profil d'humeurs d'écoute", "18 ans et plus : intérêt légitime (personnaliser votre identité musicale, qui est la raison d'être de Zik4U) ; vous pouvez vous y opposer à tout moment en le désactivant. 16 ou 17 ans : votre consentement (vous l'activez)"],
            ['Miroir émotionnel et vos réponses', 'Écoutes, titres zappés, vos réponses', "Votre consentement explicite (vous l'activez)"],
            ['Music Match', 'Écoutes, réglage Music Match, confirmation 18+', "Votre consentement (vous l'activez)"],
            ['Rapports de recherche musicale', 'Voir section 7', 'Votre consentement (désactivé par défaut)'],
            ["Mesure d'audience", "Événements d'utilisation", 'Votre consentement'],
            ["Compter combien de membres utilisent Zik4U chaque jour ; règle des 3 ans d'inactivité", 'Date de votre dernière visite', 'Intérêt légitime : savoir combien de personnes utilisent Zik4U et supprimer les comptes inactifs'],
            ['Notifications que vous avez autorisées', 'Jeton push', 'Exécution du contrat ; autorisation de votre téléphone'],
            ['Sécurité, modération, prévention de la fraude et des abus, rapports de plantage, sécurité du service', 'Contenus, signalements, données techniques', 'Intérêt légitime : garder Zik4U sûr et en état de marche'],
            ["Conserver l'enregistrement que la loi française impose aux hébergeurs", 'Pseudonyme, adresse e-mail, date de création du compte, identifiant, date et adresse IP de chaque publication, commentaire ou message publié', "Obligation légale (loi pour la confiance dans l'économie numérique, LCEN)"],
            ['Déclarer les gains des créateurs à l\'administration fiscale (DAC7) et émettre les factures en leur nom', 'Identité, informations fiscales et de versement des créateurs, factures', 'Obligation légale'],
            ['Paiement des créateurs, comptabilité et fiscalité', 'Achats, paiements', 'Obligation légale ; exécution du contrat'],
            ['Afficher sur votre profil les liens vers vos autres réseaux et votre situation amoureuse', "Noms d'utilisateur sur d'autres réseaux, situation amoureuse", 'Exécution de notre contrat avec vous : vous choisissez de les ajouter et pouvez les retirer à tout moment'],
            ["Listes d'attente", "E-mail, profil choisi, nom d'artiste", 'Votre consentement (vous vous inscrivez)'],
          ]}
        />
        <P>
          Nous ne prenons à votre sujet aucune décision fondée exclusivement sur un traitement automatisé produisant des
          effets juridiques ou vous affectant de manière significative de façon similaire.
        </P>
      </Section>

      <Section id="emotional-profile" title="5. Vos humeurs d'écoute et votre miroir émotionnel">
        <P>
          <Strong>Votre profil d&apos;humeurs d&apos;écoute.</Strong> Chaque nuit, Zik4U classe les écoutes de la veille
          en humeurs d&apos;écoute (par exemple Late Night, Explorer ou Deep Focus) selon quand et comment vous avez
          écouté, et déduit un archétype d&apos;auditeur de vos 30 derniers jours. Votre archétype apparaît sur votre
          carte Music DNA ; vos humeurs d&apos;écoute ne sont jamais partagées avec qui que ce soit. Si vous avez 18 ans
          ou plus, il est activé par défaut (intérêt légitime : votre identité musicale est la raison d&apos;être de
          Zik4U) ; si vous avez 16 ou 17 ans, il reste désactivé tant que vous ne l&apos;activez pas. Le désactiver
          supprime votre archétype et les humeurs qui le fondent.
        </P>
        <P>
          <Strong>Votre miroir émotionnel (18 ans et plus, seulement si vous l&apos;activez).</Strong> Zik4U décrit
          chaque titre par les émotions qu&apos;il porte habituellement (par exemple Nostalgia, Melancholy ou Joy),
          déduites du titre lui-même : son son et ce dont il parle. Zik4U n&apos;utilise jamais votre voix, votre visage
          ni aucun signal de votre corps. Avec votre permission, Zik4U utilise ces descriptions, vos écoutes et vos
          titres zappés pour vous montrer un miroir hebdomadaire privé, et vous invite, au plus une fois par semaine, à
          dire ce que quelques titres vous ont fait ressentir. Vos réponses sont privées, datées, et peuvent être
          modifiées ou supprimées une à une. Les autres membres voient seulement, pour un titre auquel 20 personnes
          différentes ou plus ont répondu, son émotion la plus fréquente, sans nom ni chiffre.
        </P>
        <P>
          <Strong>Ce que ce n&apos;est pas.</Strong> Il reflète la musique, pas votre santé. Zik4U ne fait aucune
          évaluation de santé ni de santé mentale, ne l&apos;utilise pas pour la publicité, et ne vous alerte jamais sur
          ce que vous ressentez.
        </P>
        <P>
          <Strong>Votre choix.</Strong> Votre miroir émotionnel repose sur votre consentement explicite, donné quand
          vous l&apos;activez. Désactivez-le à tout moment dans <Strong>« Settings › Privacy › Emotional mirror »</Strong>
          : votre miroir, vos réponses et vos titres zappés sont supprimés, et les tendances montrées aux autres sont
          recalculées sans vos réponses.
        </P>
      </Section>

      <Section id="music-match" title="6. Music Match">
        <List
          items={[
            "Music Match permet à des adultes de découvrir des personnes aux goûts musicaux compatibles. Il est désactivé tant que vous ne l'activez pas, et exige de confirmer que vous avez 18 ans ou plus.",
            "Il compare uniquement les écoutes : les artistes que vous avez en commun et le même titre écouté au même moment. Il n'utilise ni vos humeurs, ni votre photo, ni votre localisation, ni votre situation amoureuse.",
            "Vous n'êtes visible que des autres membres qui ont activé Music Match.",
            <>
              Désactivez-le à tout moment dans <Strong>« Settings › Privacy › Music Match »</Strong> : vous disparaissez
              immédiatement de tous les résultats.
            </>,
            "Bloquer quelqu'un le retire de vos résultats et empêche tout contact.",
          ]}
        />
      </Section>

      <Section id="research" title="7. Recherche musicale">
        <P>
          <Strong>Désactivée tant que vous ne l&apos;activez pas.</Strong> Zik4U fonctionne exactement de la même façon
          dans les deux cas. Seuls les membres qui ont confirmé avoir 18 ans ou plus peuvent l&apos;activer.
        </P>
        <P>
          <Strong>Ce que nous utilisons.</Strong> Les titres que vous écoutez après l&apos;avoir activée, le moment où
          vous les écoutez, les habitudes d&apos;écoute déduites du moment et de la façon dont vous écoutez (par exemple
          tard le soir, en boucle, ou en découvrant de nouveaux artistes), et votre archétype. Jamais les écoutes faites
          en mode privé. Jamais vos habitudes d&apos;écoute ni votre archétype si votre profil d&apos;humeurs d&apos;écoute
          est désactivé.
        </P>
        <P>
          <Strong>Ce que reçoivent les partenaires.</Strong> Des tendances hebdomadaires (par exemple, le nombre
          d&apos;auditeurs d&apos;un artiste, ou à quelles heures et selon quelles habitudes d&apos;écoute les gens ont
          écouté) calculées uniquement sur des groupes de <Strong>100 personnes ou plus</Strong>, avec un bruit
          statistique ajouté et des chiffres arrondis. Jamais votre nom, votre profil, vos titres, ni aucune donnée vous
          concernant individuellement. Les partenaires doivent s&apos;engager par contrat à ne jamais chercher à
          ré-identifier qui que ce soit.
        </P>
        <P>
          <Strong>Qui les reçoit.</Strong> Des entreprises de la musique (labels, éditeurs) et, plus tard, des
          organisations de recherche en intelligence artificielle. Zik4U peut être rémunéré pour ces rapports.
        </P>
        <P>
          <Strong>Votre choix.</Strong> Désactivez-la à tout moment dans{' '}
          <Strong>« Settings › Privacy › Music research »</Strong> : vos données sortent de tous les rapports futurs. Les
          rapports déjà livrés ne peuvent pas être modifiés, mais ils ne contiennent aucune donnée vous concernant
          individuellement. Chaque rapport que nous produisons est journalisé.
        </P>
      </Section>

      <Section id="public-profile" title="8. Ce que les autres peuvent voir">
        <P>
          <Strong>Ce que tout le monde peut voir.</Strong> Votre nom affiché, votre photo et votre bio sont publics. Tout
          le monde, y compris les visiteurs sans compte Zik4U, peut les voir sur votre page de profil. Si vous êtes
          créateur, vos formules d&apos;abonnement et leurs prix sont aussi publics.
        </P>
        <P>
          <Strong>Liens vers vos autres réseaux et situation amoureuse.</Strong> Si vous les ajoutez, ils sont affichés sur
          votre profil dans l&apos;app, aux membres connectés seulement : jamais aux visiteurs sans compte, jamais sur
          notre site. Sur un compte privé, seuls les abonnés que vous avez acceptés les voient. Votre situation amoureuse
          n&apos;est affichée que si vous avez 18 ans ou plus. Toucher l&apos;un de vos liens ouvre le réseau concerné,
          dont la propre politique de confidentialité s&apos;applique alors.
        </P>
        <P>
          <Strong>Moteurs de recherche et assistants d&apos;IA.</Strong> Ce profil public minimal (nom, photo, bio) peut
          être indexé par des moteurs de recherche comme Google et lu par des assistants d&apos;IA et leurs robots (par
          exemple ChatGPT, Claude, Gemini ou Perplexity). Si votre compte est privé, votre profil est exclu de notre plan
          du site et marqué pour que les moteurs de recherche et les robots d&apos;IA ne l&apos;indexent pas.
        </P>
        <P>
          <Strong>Ce qui reste protégé.</Strong> Votre historique d&apos;écoute, vos artistes et titres principaux, votre
          signature musicale, votre archétype d&apos;auditeur, votre activité et vos scores de compatibilité ne sont
          jamais montrés aux visiteurs sans compte. Sur un compte privé, ils ne sont visibles que des abonnés que vous
          avez acceptés. Sur le profil d&apos;un créateur réservé « aux abonnés », ils ne sont visibles que des abonnés
          actifs.
        </P>
        <P>
          <Strong>Les liens que vous partagez.</Strong> Quand vous partagez votre carte de profil depuis l&apos;app, le
          lien montre votre carte complète à toute personne qui l&apos;ouvre, même si votre compte est privé. C&apos;est
          vous qui choisissez de la partager. Les cartes partagées sont marquées pour que les moteurs de recherche et les
          robots d&apos;IA ne les indexent pas. La carte reste à jour de votre activité. Vous pouvez révoquer à tout
          moment tous les liens que vous avez partagés, dans les réglages de confidentialité de l&apos;app ; les liens
          révoqués ne montrent plus que votre profil public minimal.
        </P>
        <P>
          <Strong>Contenus des créateurs.</Strong> Partager la carte d&apos;un créateur ne donne jamais accès aux
          publications exclusives, drops ou salons d&apos;écoute, qui restent réservés aux abonnés.
        </P>
      </Section>

      <Section id="providers" title="9. Qui traite vos données pour nous">
        <P>
          Nous ne vendons jamais vos données personnelles. Nous les partageons uniquement avec les prestataires
          ci-dessous, qui les traitent sur nos instructions (Expo en a aussi un usage limité qui lui est propre, décrit
          plus bas), et avec les magasins d&apos;applications en tant que sociétés indépendantes.
        </P>
        <Table
          head={['Prestataire', 'Pour quoi', 'Où']}
          rows={[
            ['Supabase', 'Base de données, connexion, stockage, fonctions serveur', 'États-Unis (Virginie)'],
            ['Vercel', 'Hébergement du site', 'États-Unis et réseau mondial'],
            ['Expo', 'Envoi des notifications push', 'États-Unis'],
            ['Google Firebase', "Transport des notifications push ; mesure d'audience si vous l'acceptez", 'États-Unis'],
            ['Google / Apple', 'Connexion, si vous la choisissez', 'États-Unis'],
            ['Sentry', "Rapports de plantage et d'erreur", 'États-Unis'],
            ['Resend', 'E-mails de compte (confirmation, réinitialisation du mot de passe)', 'États-Unis'],
            ['RevenueCat', "Reçus d'achat (à l'ouverture des abonnements)", 'États-Unis'],
            ["App Store d'Apple / Google Play", 'Paiements, en tant que responsables indépendants', 'Leurs propres conditions'],
            ['Trolley', "Paiement des créateurs et vérification fiscale (à l'ouverture des paiements)", 'Canada'],
          ]}
        />
        <P>
          Expo utilise aussi des informations techniques sur votre appareil, comme son adresse IP, pour ses propres
          statistiques agrégées, en tant que responsable indépendant, selon sa propre politique (expo.dev/privacy).
        </P>
        <P>
          Pour les créateurs que nous payons, nous transmettons les informations exigées par la loi à
          l&apos;administration fiscale française (DGFiP), qui peut les communiquer à l&apos;administration fiscale de
          leur pays de résidence.
        </P>
        <P>
          Nous pouvons aussi communiquer des données lorsque la loi l&apos;exige, pour protéger la sécurité des
          personnes, ou à un successeur si l&apos;activité de Zik4U est cédée (nous vous en informerions d&apos;abord).
        </P>
      </Section>

      <Section id="transfers" title="10. Transferts internationaux">
        <P>
          Notre base de données principale est hébergée aux États-Unis, et plusieurs prestataires ci-dessus y sont
          établis. Lorsque vos données quittent l&apos;Espace économique européen ou le Royaume-Uni, elles sont protégées
          par les clauses contractuelles types de la Commission européenne incluses dans les contrats de traitement de
          nos prestataires et, lorsqu&apos;un prestataire est certifié, par le cadre de protection des données
          UE–États-Unis (Data Privacy Framework). Vous pouvez nous demander une copie de ces garanties à{' '}
          <Mail to={PRIVACY} />.
        </P>
      </Section>

      <Section id="retention" title="11. Combien de temps nous conservons vos données">
        <List
          items={[
            <><Strong>Le compte et tout ce qui s&apos;y rattache</Strong> (écoutes, contenus, messages, profil d&apos;humeurs d&apos;écoute, réglages) : tant que votre compte existe.</>,
            <><Strong>Quand vous supprimez votre compte</Strong> : il est effacé immédiatement de notre base en service, à l&apos;exception d&apos;un enregistrement minimal que la loi française impose aux hébergeurs de conserver un an, pour qu&apos;un juge puisse faire identifier l&apos;auteur d&apos;un contenu publié : votre pseudonyme, votre adresse e-mail, la date de création du compte, et l&apos;identifiant, la date et l&apos;adresse IP de chaque publication, commentaire ou message que vous avez publié (jamais leur contenu, et aucune de vos écoutes). Cet enregistrement est verrouillé, utilisé uniquement pour répondre à une demande légale, et supprimé au bout d&apos;un an. Les copies résiduelles dans les sauvegardes et les journaux techniques de nos prestataires disparaissent sous 30 jours.</>,
            <><Strong>Profil d&apos;humeurs d&apos;écoute</Strong> : vos humeurs d&apos;écoute quotidiennes sont conservées 13 mois, puis supprimées automatiquement ; tout est supprimé immédiatement quand vous le désactivez.</>,
            <><Strong>Miroir émotionnel</Strong> : vos réponses et votre miroir sont conservés tant qu&apos;il est activé ; tout est supprimé immédiatement quand vous le désactivez.</>,
            <><Strong>Titres zappés</Strong> : conservés 90 jours, puis seulement comptés par titre, sans l&apos;identité de personne ; supprimés immédiatement quand vous désactivez votre miroir émotionnel.</>,
            <><Strong>Comptes inactifs</Strong> : supprimés après 3 ans sans aucune activité. Nous vous écrivons 30 jours avant ; il suffit d&apos;ouvrir l&apos;app pour garder votre compte.</>,
            <><Strong>Sessions de connexion</Strong> : fermées et supprimées après 12 mois sans utilisation.</>,
            <><Strong>Journal des connexions</Strong> : 1 an, supprimé avec votre compte.</>,
            <><Strong>Journaux techniques que nous conservons</Strong> (par exemple les contrôles de bon fonctionnement du service) : 1 an. <Strong>Traces des actions réalisées dans notre outil d&apos;administration</Strong> : 3 ans, pour la sécurité.</>,
            <><Strong>Rapports de plantage et d&apos;erreur</Strong> : 90 jours au plus.</>,
            <><Strong>Achats, versements, factures et déclarations fiscales</Strong> : conservés aussi longtemps que l&apos;exigent les règles fiscales et comptables (jusqu&apos;à 10 ans en France).</>,
            <><Strong>Listes d&apos;attente</Strong> : jusqu&apos;à votre invitation au lancement, et au plus 24 mois, ou plus tôt si vous nous le demandez.</>,
            <><Strong>Totaux quotidiens des ouvertures de l&apos;app</Strong> : 25 mois. <Strong>Date de votre dernière visite</Strong> : jusqu&apos;à la suppression de votre compte.</>,
            <><Strong>Mesure d&apos;audience</Strong> (uniquement si vous l&apos;acceptez) : les enregistrements de notre base sont conservés 13 mois et effacés dès que vous la désactivez ; les événements déjà envoyés à Google Analytics sont conservés 2 mois par Google.</>,
            <><Strong>E-mails au support</Strong> : jusqu&apos;à 3 ans après notre dernier échange.</>,
            <><Strong>Rapports de recherche</Strong> : ils ne contiennent aucune donnée personnelle.</>,
          ]}
        />
      </Section>

      <Section id="rights" title="12. Vos droits">
        <P>
          <Strong>Tout le monde.</Strong> Où que vous viviez, vous pouvez :
        </P>
        <List
          items={[
            <><Strong>Télécharger vos données</Strong> dans <Strong>« Settings › My Data (GDPR / CCPA) »</Strong>.</>,
            <><Strong>Supprimer votre compte</Strong> dans <Strong>« Settings › Delete account »</Strong>, ou depuis le web sur <A href="/fr/delete-account">zik4u.com/fr/delete-account</A>.</>,
            <><Strong>Désactiver</Strong> à tout moment votre profil d&apos;humeurs d&apos;écoute, Music Match, la recherche musicale, la mesure d&apos;audience et les notifications.</>,
            <><Strong>Corriger</Strong> les informations de votre profil dans l&apos;app.</>,
            <><Strong>Nous poser</Strong> toute question à <Mail to={PRIVACY} />. Nous répondons dans un délai d&apos;un mois.</>,
          ]}
        />
        <P>
          <Strong>UE/EEE et Royaume-Uni.</Strong> Vous disposez aussi des droits d&apos;accès, de rectification,
          d&apos;effacement, de limitation, de portabilité, d&apos;opposition (y compris au profil d&apos;humeurs
          d&apos;écoute, en le désactivant), du droit de retirer à tout moment votre consentement à votre miroir
          émotionnel, et du droit de retirer votre consentement à tout moment, sans remettre en cause ce qui a été fait
          avant. Vous pouvez introduire une réclamation auprès de l&apos;autorité française de
          protection des données, la <Strong>CNIL</Strong> (<A href="https://www.cnil.fr">www.cnil.fr</A>), ou de
          l&apos;autorité du pays où vous vivez.
        </P>
        <P>
          <Strong>Californie et autres États américains.</Strong> Vous avez le droit de savoir quelles informations
          personnelles nous collectons, utilisons et communiquons ; d&apos;y accéder, de les corriger et de les
          supprimer ; et de ne pas subir de discrimination pour avoir exercé ces droits.{' '}
          <Strong>Nous ne vendons ni ne partageons vos informations personnelles</Strong> à des fins de publicité
          comportementale, et nous n&apos;utilisons pas d&apos;informations personnelles sensibles pour déduire des
          caractéristiques à votre sujet au-delà de la fourniture du Service. Les rapports de recherche ne contiennent
          que des informations agrégées et dé-identifiées. Si votre navigateur envoie un signal Global Privacy Control,
          nous le traitons comme une demande d&apos;opposition à la vente ou au partage. Vous pouvez passer par un
          mandataire ; nous vérifierons la demande. Si nous refusons une demande, vous pouvez faire appel en répondant à
          notre réponse.
        </P>
      </Section>

      <Section id="cookies" title="13. Cookies et technologies similaires">
        <P>
          <Strong>Site.</Strong> zik4u.com n&apos;utilise aucun cookie publicitaire ou de mesure d&apos;audience et
          n&apos;a pas de connexion à un compte. Si votre navigateur envoie un signal Global Privacy Control, nous
          déposons un cookie technique pour nous en souvenir. Aucun bandeau cookies n&apos;est nécessaire, car aucun
          cookie n&apos;exige votre consentement.
        </P>
        <P>
          <Strong>App.</Strong> L&apos;app n&apos;utilise pas d&apos;identifiant publicitaire. La mesure d&apos;audience
          (Firebase) ne fonctionne que si vous l&apos;acceptez.
        </P>
      </Section>

      <Section id="age" title="14. Âge">
        <P>
          Zik4U est destiné aux personnes de <Strong>16 ans et plus</Strong>. Music Match et la recherche musicale sont
          réservés aux personnes de <Strong>18 ans et plus</Strong>. L&apos;âge est déclaré par vous ; nous ne vérifions
          pas de pièce d&apos;identité. Si nous apprenons qu&apos;un compte appartient à une personne de moins de 16 ans,
          nous le supprimons. Pour en signaler un, écrivez à <Mail to={PRIVACY} />. Si vous nous indiquez avoir 16 ou 17
          ans, votre profil d&apos;humeurs d&apos;écoute reste désactivé tant que vous ne l&apos;activez pas.
        </P>
      </Section>

      <Section id="security" title="15. Sécurité">
        <P>
          Les données sont chiffrées pendant leur transport (TLS) et au repos par notre hébergeur. Des règles
          d&apos;accès dans la base limitent chaque membre aux données qu&apos;il a le droit de voir. L&apos;accès
          d&apos;administration exige une clé de sécurité physique. Si une violation de données est susceptible de porter
          atteinte à vos droits, nous la notifions à la CNIL dans les 72 heures et vous en informons dans les meilleurs
          délais lorsque le risque est élevé.
        </P>
      </Section>

      <Section id="changes" title="16. Modifications de cette politique">
        <P>
          Quand nous modifions cette politique, nous mettons à jour la date en haut de page. Quand une modification est
          importante, l&apos;app vous la présente avant qu&apos;elle ne s&apos;applique.
        </P>
      </Section>

      <Section id="prospects" title="17. Les professionnels que nous contactons (prospects)">
        <P>
          Cette section vous concerne si Zik4U vous a écrit, ou pourrait vous écrire, à titre professionnel (label,
          management d&apos;artistes, agence de booking, artiste, curateur ou animateur de communauté).
        </P>
        <List
          items={[
            <><Strong>Qui est responsable.</Strong> Bertrand Chardinne, fondateur, agissant pour Zik4U, société par actions simplifiée (SAS) en cours de constitution. Contact : <Mail to={PRIVACY} />.</>,
            <><Strong>Ce que nous gardons.</Strong> Vos nom, fonction et structure ; l&apos;adresse e-mail professionnelle publiée sur votre site ou celui de votre structure ; votre pays et votre langue ; la page où nous l&apos;avons trouvée et la date ; de courtes notes sur votre activité professionnelle publique (par exemple une sortie récente, une tournée, ou un chiffre public comme le nombre de vos membres payants), qui servent uniquement à rendre notre message pertinent pour vous ; et nos échanges. Nous ne gardons jamais d&apos;adresse personnelle ou privée. La seule coordonnée que nous pouvons prendre sur LinkedIn est l&apos;adresse e-mail professionnelle que vous partagez avec vos relations ; nous ne collectons rien sur Instagram ou d&apos;autres réseaux sociaux.</>,
            <><Strong>D&apos;où cela vient.</Strong> De pages publiques publiées par vous ou votre structure. Nous pouvons aussi vous connaître parce que vous faites partie des relations LinkedIn de notre fondateur ; dans ce cas, nous pouvons écrire une fois à l&apos;adresse e-mail professionnelle que vous partagez avec vos relations. Notre premier message indique la page, ou que nous vous connaissons par LinkedIn.</>,
            <><Strong>Pourquoi, et sur quelle base légale.</Strong> Pour vous présenter Zik4U et vous proposer une relation professionnelle (profil de créateur fondateur, partenariat label, ou un échange avec le fondateur). Notre base légale est notre intérêt légitime à joindre les professionnels de la musique pour lesquels le service est conçu (RGPD art. 6, 1, f). Chaque message est lu et envoyé par une personne, jamais automatiquement. Nous classons les personnes que nous pourrions contacter selon l&apos;intérêt de Zik4U pour leur activité ; ce classement n&apos;a aucun effet juridique ni d&apos;effet significatif similaire sur vous.</>,
            <><Strong>Qui les traite pour nous.</Strong> Supabase (base de données, Union européenne), Google (Gmail, États-Unis), Anthropic (assistant d&apos;IA qui nous aide à rechercher des informations publiques et à rédiger, États-Unis), Hostinger (envoi des e-mails). Les transferts hors de l&apos;EEE et du Royaume-Uni sont couverts par les garanties décrites à la section 10. Nous ne vendons ni ne partageons jamais vos données.</>,
            <><Strong>Combien de temps.</Strong> Sans réponse de votre part, ou si vous répondez ne pas être intéressé, nous supprimons vos informations 12 mois après notre dernier message. Si vous vous opposez, nous les supprimons aussitôt et ne gardons que votre adresse e-mail dans une liste « ne plus contacter », pour ne plus jamais vous écrire.</>,
            <><Strong>Vos droits.</Strong> <Strong>Vous pouvez vous opposer à tout moment, sans motif : répondez « non » à notre message ou écrivez à <Mail to={PRIVACY} />.</Strong> Vous pouvez aussi demander l&apos;accès, la rectification ou l&apos;effacement, et saisir la CNIL (<A href="https://www.cnil.fr">www.cnil.fr</A>) ou l&apos;autorité de votre pays.</>,
          ]}
        />
      </Section>

      <Section id="contact" title="18. Contact">
        <P>
          <Mail to={PRIVACY} /> : Bertrand Chardinne, pour Zik4U (SAS de droit français en formation).
        </P>
      </Section>
    </LegalPage>
  );
}
