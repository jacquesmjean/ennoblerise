import type { ChallengeLang } from '@/lib/challengeData';

// Official Rules, from the draft prepared for Dr. Kas on December 9, 2026.
// Keep in step with the rules document and with CHALLENGE.consentVersion.

export type RuleSection = { title: string; body?: string[]; list?: string[]; after?: string[] };
export type Rules = { title: string; heading: string; draftNote: string; updated: string; sections: RuleSection[] };

const en: Rules = {
  title: 'Official Rules',
  heading: '"Voices of Love & Gratitude" Global Youth Challenge',
  draftNote: 'If the English and French versions differ, the English version applies.',
  updated: 'Version of December 12, 2026',
  sections: [
    { title: '1. Sponsor', body: ['EnnobleRise Global Trust, a 501(c)(3) charitable trust, 5720 Frisco Square Blvd, Suite 4020, Frisco, Texas 75034, USA (EIN 41-6941522). Contact: engage@ennoblerise.org.'] },
    { title: '2. No donation needed', body: ['No purchase or donation is necessary to enter, vote or win. Donating does not add votes and does not improve anyone’s chance of winning.'] },
    {
      title: '3. Dates',
      body: ['All times are US Central Time.'],
      list: [
        'Submissions open: December 14, 2026 at 12:00 am',
        'Submissions close: January 20, 2027 at 11:59 pm',
        'Review of entries: January 21 to 24, 2027',
        'Public voting: January 25, 2027 at 12:00 am to February 10, 2027 at 11:59 pm',
        'Winners announced: February 14, 2027 (Valentine’s Day), to honor the power of the Love of Humanity',
      ],
    },
    { title: '4. Who can enter', body: ['Young people aged 13 to 20 on January 20, 2027 who live in the United States, the United Kingdom, Belize, Haiti, Sri Lanka, India, South Africa, Nigeria or Cameroon. Entrants under 18, or under the age of adulthood where they live, need a parent or legal guardian to accept these rules. Trustees, staff, Advisory Board members, ambassadors and contractors of the Trust, and their immediate families and households, cannot enter. The challenge is void where the law does not allow it.'] },
    { title: '5. How to enter', body: ['Submit one video through the official entry page at ennoblerise.org/challenge. Complete the form: full name, date of birth, country, city, email or WhatsApp number, and language (English or French). Entrants under 18 also give a parent or guardian’s name and contact, and the parent or guardian gives consent. One entry per person. Entries must arrive by the closing time in section 3.'] },
    {
      title: '6. Video rules',
      list: [
        'Length: 2 to 3 minutes.',
        'Language: English or French. Subtitles are welcome.',
        'Subject: dedicated to someone who has made a positive impact on the entrant’s life.',
        'Format: MP4 or MOV, uploaded on the entry page, or a link to the video that anyone can open. 720p is enough and uploads faster.',
        'The video is the entrant’s own original work. No copyrighted music, film clips or images unless the entrant has the right to use them. Royalty free music or no music is best.',
        'Anyone else who appears in the video has agreed to appear. For a person under 18, their parent or guardian has agreed.',
        'No full names, home addresses, school names or phone numbers of anyone under 18.',
        'No hateful, violent, sexual, political campaign or advertising content.',
        'No AI generated faces or voices of real people.',
      ],
    },
    { title: '7. Review', body: ['From January 21 to 24, 2027 the Trust reviews every entry against these rules. The Trust may disqualify any entry that breaks them; its decision is final. Approved videos appear in the public voting gallery with the entrant’s first name and country only.'] },
    { title: '8. Voting', body: ['Anyone may vote during the voting period. Each person may cast one vote in total, confirmed with a single use code sent to their email or by signing in with a verified account. Votes cast by automated tools, bought, traded, or cast from fake or duplicate accounts do not count. The Trust may remove suspicious votes and may disqualify an entry that benefits from them.'] },
    { title: '9. Choosing the winners', body: ['The 10 approved entries with the most verified votes become finalists. A panel of three people chosen by the Trust scores the finalists: message and heart 40%, creativity 30%, clarity and delivery 30%. The three highest scores win. The panel breaks any tie. Panel members may not judge an entrant they know personally.'] },
    {
      title: '10. Prizes',
      list: [
        '1st place: US$100',
        '2nd place: US$75',
        '3rd place: US$50',
        'Every finalist receives a certificate of recognition. Every approved entrant receives a certificate of participation.',
      ],
      after: ['Prizes are paid by international wire, PayPal or local mobile money, as the law allows where the winner lives. The Trust pays the transfer fees. A prize for a winner under 18 is paid to their parent or guardian. Prizes cannot be exchanged. Winners are responsible for any tax due where they live.'],
    },
    { title: '11. Winner confirmation', body: ['Each winner, and the parent or guardian of a winner under 18, must confirm eligibility within 7 days of being contacted. The Trust may ask for proof of age and identity. If a winner cannot be confirmed in time, the prize goes to the next finalist by panel score.'] },
    { title: '12. Rights to the video', body: ['The entrant keeps the copyright in their video. By entering, the entrant, and the parent or guardian of an entrant under 18, give EnnobleRise Global Trust a free, worldwide, permanent, nonexclusive license to use, copy, edit for length, subtitle, translate, share and publish the video, together with the entrant’s first name, country and likeness, on its websites, social media, materials and fundraising initiatives. No payment is owed for this use. The entrant confirms they have the right to grant it. An entrant may ask to withdraw a video from the gallery before voting opens.'] },
    { title: '13. Privacy', body: ['The Trust uses entrants’ information only to run the challenge, contact entrants and pay prizes. It does not sell personal information. Contact details of entrants under 18 are never made public. Voters’ emails are used only to confirm their vote, and to send updates only if the voter asks for them. Information is kept no longer than needed.'] },
    { title: '14. Safety', body: ['The Trust may remove any entry or comment that is unsafe or breaks these rules. Concerns can be sent to engage@ennoblerise.org.'] },
    { title: '15. General', body: ['The Trust may change, pause or cancel the challenge in case of fraud, technical failure or events outside its control, and will post any change on the entry page. The Trust is not responsible for late, lost or incomplete uploads. These rules are governed by the laws of Texas, without limiting any rights an entrant has under the law where they live. If the English and French versions differ, the English version applies.'] },
    { title: '16. Winners list', body: ['The names (first name and country) of the winners will be posted at ennoblerise.org after February 14, 2027.'] },
  ],
};

const fr: Rules = {
  title: 'Règlement officiel',
  heading: 'Défi Mondial des Jeunes « Voix d’Amour et de Gratitude »',
  draftNote: 'En cas de différence entre les versions anglaise et française, la version anglaise prévaut.',
  updated: 'Version du 12 décembre 2026',
  sections: [
    { title: '1. Organisateur', body: ['EnnobleRise Global Trust, fiducie caritative reconnue au titre de l’article 501(c)(3) du code fiscal américain, 5720 Frisco Square Blvd, bureau 4020, Frisco, Texas 75034, États-Unis (EIN 41-6941522). Contact : engage@ennoblerise.org.'] },
    { title: '2. Aucun achat ni don requis', body: ['Aucun achat ni don n’est nécessaire pour participer, voter ou gagner. Un don n’ajoute aucun vote et n’augmente pas les chances de gagner.'] },
    {
      title: '3. Dates',
      body: ['Toutes les heures sont celles du centre des États-Unis (US Central Time).'],
      list: [
        'Ouverture des inscriptions : 14 décembre 2026 à 0 h 00',
        'Clôture des inscriptions : 20 janvier 2027 à 23 h 59',
        'Vérification des vidéos : du 21 au 24 janvier 2027',
        'Vote du public : du 25 janvier 2027 à 0 h 00 au 10 février 2027 à 23 h 59',
        'Annonce des gagnants : le 14 février 2027 (Saint-Valentin), pour célébrer la force de l’amour au sein de l’humanité',
      ],
    },
    { title: '4. Qui peut participer', body: ['Peuvent participer les jeunes âgés de 13 à 20 ans au 20 janvier 2027 et résidant aux États-Unis, au Royaume-Uni, au Belize, en Haïti, au Sri Lanka, en Inde, en Afrique du Sud, au Nigeria ou au Cameroun. Les participants de moins de 18 ans, ou n’ayant pas atteint l’âge de la majorité là où ils vivent, doivent obtenir l’accord d’un parent ou d’un tuteur légal. Les fiduciaires, le personnel, les membres du Conseil consultatif, les ambassadeurs et les prestataires de la fiducie, ainsi que leur famille proche et les personnes vivant sous leur toit, ne peuvent pas participer. Le défi n’est pas valable là où la loi l’interdit.'] },
    { title: '5. Comment participer', body: ['Déposez une seule vidéo sur la page officielle d’inscription : ennoblerise.org/fr/challenge. Remplissez le formulaire : nom complet, date de naissance, pays, ville, adresse courriel ou numéro WhatsApp, et langue (français ou anglais). Les participants de moins de 18 ans indiquent aussi le nom et les coordonnées d’un parent ou tuteur, qui donne son accord. Une seule participation par personne est acceptée et doit être reçue avant la clôture indiquée à l’article 3.'] },
    {
      title: '6. Règles pour la vidéo',
      list: [
        'Durée : de 2 à 3 minutes.',
        'Langue : français ou anglais. Les sous-titres sont les bienvenus.',
        'Sujet : la vidéo doit être dédiée à une personne qui a eu un impact positif sur la vie du participant.',
        'Format : MP4 ou MOV, téléversé sur la page d’inscription, ou un lien public permettant à tout le monde d’accéder à la vidéo. Une résolution de 720p suffit et permet un envoi plus rapide.',
        'La vidéo est une création originale du participant. La vidéo ne doit contenir aucune musique, aucun extrait de film ni aucune image protégés par le droit d’auteur, sauf si le participant a le droit de les utiliser. Il est préférable d’utiliser une musique libre de droits ou de ne pas mettre de musique.',
        'Toute autre personne visible dans la vidéo doit avoir accepté d’y apparaître. Pour une personne de moins de 18 ans, son parent ou tuteur doit avoir donné son accord.',
        'La vidéo ne doit révéler le nom complet, l’adresse, le nom de l’école ni le numéro de téléphone d’une personne de moins de 18 ans.',
        'La vidéo ne doit contenir aucun contenu haineux, violent ou sexuel, ni aucun contenu de campagne politique ou publicitaire.',
        'Les visages et les voix de personnes réelles créés par intelligence artificielle sont interdits.',
      ],
    },
    { title: '7. Vérification des vidéos', body: ['Du 21 au 24 janvier 2027, la fiducie examine chaque vidéo au regard du présent règlement. Elle peut disqualifier toute vidéo qui ne le respecte pas ; sa décision est définitive. Les vidéos acceptées apparaissent dans la galerie de vote avec seulement le prénom et le pays du participant.'] },
    { title: '8. Vote', body: ['Tout le monde peut voter pendant la période de vote. Chaque personne dispose d’un seul vote au total, confirmé par un code à usage unique envoyé par courriel ou en se connectant à un compte vérifié. Les votes automatisés, achetés, échangés ou provenant de comptes fictifs ou en double ne comptent pas. La fiducie peut retirer les votes suspects et disqualifier une vidéo qui en bénéficie.'] },
    { title: '9. Désignation des gagnants', body: ['Les 10 vidéos acceptées ayant reçu le plus de votes vérifiés deviennent finalistes. Un jury de trois personnes choisies par la fiducie note les finalistes : force du message et émotion 40 %, créativité 30 %, clarté et présentation 30 %. Les trois meilleures notes gagnent. Le jury départage les ex æquo. Un membre du jury ne peut pas noter un participant qu’il connaît personnellement.'] },
    {
      title: '10. Prix',
      list: [
        '1er prix : 100 dollars américains',
        '2e prix : 75 dollars américains',
        '3e prix : 50 dollars américains',
        'Chaque finaliste reçoit un certificat de reconnaissance. Chaque participant dont la vidéo est acceptée reçoit un certificat de participation.',
      ],
      after: ['Les prix sont versés par virement international, PayPal ou paiement mobile local, selon ce que la loi permet dans le pays du gagnant. La fiducie paie les frais de transfert. Le prix d’un gagnant de moins de 18 ans est versé à son parent ou tuteur. Les prix ne sont pas échangeables. Les gagnants sont responsables des impôts éventuels dans leur pays.'],
    },
    { title: '11. Confirmation des gagnants', body: ['Chaque gagnant, et le parent ou tuteur d’un gagnant de moins de 18 ans, doit confirmer son admissibilité dans les 7 jours suivant la prise de contact. La fiducie peut demander une preuve d’âge et d’identité. Si l’admissibilité d’un gagnant ne peut pas être confirmée à temps, le prix revient au finaliste suivant selon la note du jury.'] },
    { title: '12. Droits sur la vidéo', body: ['Le participant conserve le droit d’auteur sur sa vidéo. En participant, le participant, et le parent ou tuteur d’un participant de moins de 18 ans, accordent à EnnobleRise Global Trust une licence gratuite, mondiale, perpétuelle et non exclusive pour utiliser, copier, modifier la durée, sous-titrer, traduire, partager et publier la vidéo, avec le prénom, le pays et l’image du participant, sur ses sites, ses réseaux sociaux, ses supports de communication et ses actions de collecte de fonds. Aucun paiement n’est dû pour cette utilisation. Le participant confirme qu’il a le droit d’accorder cette licence. Un participant peut demander le retrait de sa vidéo de la galerie avant l’ouverture du vote.'] },
    { title: '13. Confidentialité', body: ['La fiducie utilise les informations des participants uniquement pour organiser le défi, les contacter et verser les prix. Elle ne vend aucune information personnelle. Les coordonnées des participants de moins de 18 ans ne sont jamais rendues publiques. L’adresse courriel des votants sert uniquement à confirmer leur vote et, seulement s’ils le demandent, à leur envoyer des actualités. Les informations ne sont pas conservées plus longtemps que nécessaire.'] },
    { title: '14. Sécurité', body: ['La fiducie peut retirer toute vidéo ou tout commentaire dangereux ou contraire au présent règlement. Tout problème peut être signalé à engage@ennoblerise.org.'] },
    { title: '15. Dispositions générales', body: ['La fiducie peut modifier, suspendre ou annuler le défi en cas de fraude, de panne technique ou de circonstances indépendantes de sa volonté ; tout changement sera publié sur la page d’inscription. La fiducie n’est pas responsable des participations tardives, perdues ou incomplètes. Le présent règlement est régi par le droit du Texas, sans limiter les droits dont dispose un participant selon la loi de son pays. En cas de différence entre les versions anglaise et française, la version anglaise prévaut.'] },
    { title: '16. Liste des gagnants', body: ['Le prénom et le pays des gagnants seront publiés sur ennoblerise.org après le 14 février 2027.'] },
  ],
};

export const challengeRules: Record<ChallengeLang, Rules> = { en, fr };
