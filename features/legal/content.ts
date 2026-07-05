/**
 * Static legal / policy documents shown in-app (Shipping, Privacy, Terms).
 * Kept here as structured data — not in the i18n JSON — because they're long
 * documents, not UI strings. The screen renders the version for the user's
 * current language. To edit a policy, change the text here (and bump `updated`).
 */

export type LegalKey = "shipping" | "privacy" | "terms";

export type LegalSection = {
  /** Bold section heading (e.g. "1. Introduction"). */
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Renders a tappable mailto link below the paragraphs. */
  email?: string;
};

export type LegalDoc = {
  title: string;
  /** Date as displayed (dd.mm.yyyy). */
  updated: string;
  sections: LegalSection[];
};

export const LEGAL_DOCS: Record<"en" | "fr", Record<LegalKey, LegalDoc>> = {
  fr: {
    shipping: {
      title: "Livraison",
      updated: "20.02.2025",
      sections: [
        { heading: "Expéditions et retours" },
        {
          heading: "Expédition de votre colis",
          paragraphs: [
            "Les colis sont généralement expédiés dans un délai de 2 jours après réception du paiement. Ils sont expédiés via UPS avec un numéro de suivi et remis sans signature. Les colis peuvent également être expédiés via UPS Extra et remis contre signature. Veuillez nous contacter avant de choisir ce mode de livraison, car il induit des frais supplémentaires. Quel que soit le mode de livraison choisi, nous vous envoyons un lien pour suivre votre colis en ligne.",
            "Les frais d'expédition incluent les frais de préparation et d'emballage ainsi que les frais de port. Les frais de préparation sont fixes, tandis que les frais de transport varient selon le poids total du colis. Nous vous recommandons de regrouper tous vos articles dans une seule commande. Nous ne pouvons regrouper deux commandes placées séparément et des frais d'expédition s'appliquent à chacune d'entre elles. Votre colis est expédié à vos propres risques, mais une attention particulière est portée aux objets fragiles.",
            "Les dimensions des boîtes sont appropriées et vos articles sont correctement protégés.",
          ],
        },
      ],
    },
    privacy: {
      title: "Politique de confidentialité",
      updated: "12.09.2025",
      sections: [
        {
          heading: "1. Introduction",
          paragraphs: [
            "Votre vie privée est importante pour nous. Cette politique de confidentialité explique quelles informations nous collectons, comment nous les utilisons, et les choix que vous avez à ce sujet. En utilisant notre site web, vous acceptez les pratiques décrites dans cette politique.",
          ],
        },
        {
          heading: "2. Informations que nous collectons",
          paragraphs: [
            "Nous collectons des informations que vous nous fournissez directement, telles que votre nom, adresse e-mail, et d'autres détails de contact lorsque vous vous inscrivez sur notre site. Nous collectons également des informations automatiquement via des cookies et d'autres technologies de suivi.",
          ],
        },
        {
          heading: "3. Comment nous utilisons vos informations",
          paragraphs: ["Nous utilisons vos informations pour :"],
          bullets: [
            "Fournir, exploiter et améliorer nos services.",
            "Vous envoyer des communications promotionnelles et des mises à jour sur nos produits.",
            "Répondre à vos demandes et fournir un service client.",
          ],
        },
        {
          heading: "4. Partage de vos informations",
          paragraphs: [
            "Nous ne partageons pas vos informations personnelles avec des tiers, sauf dans les cas suivants :",
          ],
          bullets: [
            "Avec votre consentement.",
            "Pour se conformer aux lois ou répondre à des demandes légales.",
            "Pour protéger nos droits et nos intérêts.",
          ],
        },
        {
          heading: "5. Sécurité de vos informations",
          paragraphs: [
            "Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles pour protéger vos informations contre l'accès non autorisé, la perte ou la divulgation.",
          ],
        },
        {
          heading: "6. Vos droits",
          paragraphs: ["Vous avez le droit de :"],
          bullets: [
            "Accéder à vos données personnelles.",
            "Demander la correction ou la suppression de vos données.",
            "Vous opposer au traitement de vos données à des fins marketing.",
          ],
        },
        {
          heading: "7. Modifications de cette politique",
          paragraphs: [
            "Nous nous réservons le droit de mettre à jour cette politique de confidentialité à tout moment. Nous vous informerons de tout changement en publiant la nouvelle politique sur notre site.",
          ],
        },
        {
          heading: "8. Contact",
          paragraphs: [
            "Si vous avez des questions concernant cette politique de confidentialité, veuillez nous contacter à :",
          ],
          email: "contact@taraji-store.com",
        },
      ],
    },
    terms: {
      title: "Conditions générales d'utilisation",
      updated: "12.09.2025",
      sections: [
        {
          heading: "1. Acceptation des conditions",
          paragraphs: [
            "En utilisant notre site web, vous acceptez de respecter ces conditions générales d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre site.",
          ],
        },
        {
          heading: "2. Services fournis",
          paragraphs: [
            "Nous offrons, à travers notre site web, une boutique en ligne dédiée à la vente des produits officiels de l'Espérance Sportive de Tunis (maillots, vestes, accessoires, équipements et articles dérivés).",
            "Nous nous réservons le droit de modifier, suspendre ou interrompre ces services, ainsi que la disponibilité de certains produits, à tout moment et sans préavis.",
          ],
        },
        {
          heading: "3. Utilisation du site",
          paragraphs: ["Vous acceptez de ne pas utiliser notre site pour :"],
          bullets: [
            "Télécharger, publier ou transmettre tout contenu illégal, nuisible ou offensant.",
            "Violer les droits de propriété intellectuelle de tiers.",
            "Interférer avec le bon fonctionnement du site.",
          ],
        },
        {
          heading: "4. Inscription et comptes",
          paragraphs: [
            "Pour accéder à certains services, vous devrez créer un compte. Vous êtes responsable de la confidentialité de vos identifiants et de toute activité effectuée sous votre compte.",
          ],
        },
        {
          heading: "5. Propriété intellectuelle",
          paragraphs: [
            "Tout le contenu de ce site, y compris les textes, graphiques, logos et images, est protégé par les lois sur la propriété intellectuelle. Vous ne pouvez pas reproduire, distribuer ou afficher publiquement ce contenu sans notre autorisation.",
          ],
        },
        {
          heading: "6. Limitation de responsabilité",
          paragraphs: [
            "Nous ne serons pas responsables des dommages directs, indirects, accidentels ou consécutifs résultant de votre utilisation de notre site.",
          ],
        },
        {
          heading: "7. Résiliation",
          paragraphs: [
            "Nous nous réservons le droit de résilier ou de suspendre votre accès à notre site, sans préavis, pour toute violation des présentes conditions générales.",
          ],
        },
        {
          heading: "8. Modifications des conditions",
          paragraphs: [
            "Nous pouvons modifier ces conditions générales à tout moment. Les modifications entreront en vigueur dès leur publication sur notre site.",
          ],
        },
        {
          heading: "9. Droit applicable",
          paragraphs: [
            "Ces conditions sont régies par les lois de Tunisie. Tout litige sera soumis à la juridiction exclusive des tribunaux de Tunisie.",
          ],
        },
        {
          heading: "10. Contact",
          paragraphs: [
            "Pour toute question concernant ces conditions, veuillez nous contacter à :",
          ],
          email: "Contact@taraji-store.com",
        },
      ],
    },
  },

  en: {
    shipping: {
      title: "Delivery",
      updated: "20.02.2025",
      sections: [
        { heading: "Shipping & Returns" },
        {
          heading: "Shipping your parcel",
          paragraphs: [
            "Parcels are generally shipped within 2 days of receiving payment. They are sent via UPS with a tracking number and delivered without signature. Parcels can also be sent via UPS Extra and delivered against signature. Please contact us before choosing this delivery method, as it incurs additional fees. Whatever delivery method you choose, we send you a link to track your parcel online.",
            "Shipping fees include preparation and packaging costs as well as postage. Preparation fees are fixed, while transport fees vary according to the total weight of the parcel. We recommend grouping all your items into a single order. We cannot combine two separately placed orders, and shipping fees apply to each of them. Your parcel is shipped at your own risk, but special care is taken with fragile items.",
            "Box dimensions are appropriate and your items are properly protected.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      updated: "12.09.2025",
      sections: [
        {
          heading: "1. Introduction",
          paragraphs: [
            "Your privacy is important to us. This privacy policy explains what information we collect, how we use it, and the choices you have about it. By using our website, you accept the practices described in this policy.",
          ],
        },
        {
          heading: "2. Information we collect",
          paragraphs: [
            "We collect information you provide directly, such as your name, email address, and other contact details when you register on our site. We also collect information automatically through cookies and other tracking technologies.",
          ],
        },
        {
          heading: "3. How we use your information",
          paragraphs: ["We use your information to:"],
          bullets: [
            "Provide, operate and improve our services.",
            "Send you promotional communications and updates about our products.",
            "Respond to your requests and provide customer service.",
          ],
        },
        {
          heading: "4. Sharing your information",
          paragraphs: [
            "We do not share your personal information with third parties, except in the following cases:",
          ],
          bullets: [
            "With your consent.",
            "To comply with the law or respond to legal requests.",
            "To protect our rights and interests.",
          ],
        },
        {
          heading: "5. Security of your information",
          paragraphs: [
            "We implement technical and organizational security measures to protect your information against unauthorized access, loss, or disclosure.",
          ],
        },
        {
          heading: "6. Your rights",
          paragraphs: ["You have the right to:"],
          bullets: [
            "Access your personal data.",
            "Request the correction or deletion of your data.",
            "Object to the processing of your data for marketing purposes.",
          ],
        },
        {
          heading: "7. Changes to this policy",
          paragraphs: [
            "We reserve the right to update this privacy policy at any time. We will notify you of any changes by publishing the new policy on our site.",
          ],
        },
        {
          heading: "8. Contact",
          paragraphs: [
            "If you have any questions about this privacy policy, please contact us at:",
          ],
          email: "contact@taraji-store.com",
        },
      ],
    },
    terms: {
      title: "Terms of Use",
      updated: "12.09.2025",
      sections: [
        {
          heading: "1. Acceptance of terms",
          paragraphs: [
            "By using our website, you agree to comply with these terms of use. If you do not accept these terms, please do not use our site.",
          ],
        },
        {
          heading: "2. Services provided",
          paragraphs: [
            "Through our website, we offer an online store dedicated to selling official products of Espérance Sportive de Tunis (jerseys, jackets, accessories, equipment and derived articles).",
            "We reserve the right to modify, suspend or discontinue these services, as well as the availability of certain products, at any time and without notice.",
          ],
        },
        {
          heading: "3. Use of the site",
          paragraphs: ["You agree not to use our site to:"],
          bullets: [
            "Upload, publish or transmit any illegal, harmful or offensive content.",
            "Infringe the intellectual property rights of third parties.",
            "Interfere with the proper functioning of the site.",
          ],
        },
        {
          heading: "4. Registration and accounts",
          paragraphs: [
            "To access certain services, you will need to create an account. You are responsible for keeping your credentials confidential and for all activity carried out under your account.",
          ],
        },
        {
          heading: "5. Intellectual property",
          paragraphs: [
            "All content on this site, including text, graphics, logos and images, is protected by intellectual property laws. You may not reproduce, distribute or publicly display this content without our authorization.",
          ],
        },
        {
          heading: "6. Limitation of liability",
          paragraphs: [
            "We will not be liable for any direct, indirect, incidental or consequential damages resulting from your use of our site.",
          ],
        },
        {
          heading: "7. Termination",
          paragraphs: [
            "We reserve the right to terminate or suspend your access to our site, without notice, for any violation of these terms of use.",
          ],
        },
        {
          heading: "8. Changes to the terms",
          paragraphs: [
            "We may modify these terms at any time. Changes take effect as soon as they are published on our site.",
          ],
        },
        {
          heading: "9. Governing law",
          paragraphs: [
            "These terms are governed by the laws of Tunisia. Any dispute will be subject to the exclusive jurisdiction of the courts of Tunisia.",
          ],
        },
        {
          heading: "10. Contact",
          paragraphs: [
            "For any questions about these terms, please contact us at:",
          ],
          email: "Contact@taraji-store.com",
        },
      ],
    },
  },
};
