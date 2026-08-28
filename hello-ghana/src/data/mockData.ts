import type { School, SiteSettings, User, Booking } from '../types';

export const initialSiteSettings: SiteSettings = {
  officialWhatsAppNumber: '+233549876543',
  officialEmail: 'contact@helloghana.com',
  contactAddress: 'Oxford Street, Osu, Accra, Ghana',
  currencySymbol: '€',
  exchangeRateEurToGhs: 14.5,
  orangeMoneyInstructions: 'Composez le *144# ou utilisez votre application Orange Money vers le numéro marchand Hello Ghana: +233 54 987 6543 avec votre Référence de réservation.',
  mtnMoMoInstructions: 'Dial *170# or launch MTN MoMo App to Merchant Code 889012 (Hello Ghana Ltd). Input your Booking ID as reference.',
  whatsappPaymentNotice: 'Vous allez être redirigé vers WhatsApp afin qu\'un membre de notre équipe puisse vous accompagner dans la finalisation de votre paiement par carte bancaire.'
};

export const initialUsers: User[] = [
  {
    id: 'usr-1',
    firstName: 'Amadou',
    lastName: 'Diallo',
    email: 'amadou.diallo@example.com',
    phone: '+221 77 123 45 67',
    country: 'Sénégal',
    role: 'client',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'usr-admin',
    firstName: 'Kofi',
    lastName: 'Mensah',
    email: 'admin@helloghana.com',
    phone: '+233 50 111 2233',
    country: 'Ghana',
    role: 'admin',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
  }
];

export const initialSchools: School[] = [
  {
    id: 'school-1',
    name: 'Ghana English Academy',
    logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=200&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80'
    ],
    city: 'Accra',
    neighborhood: 'East Legon',
    address: '14 Lagos Avenue, East Legon, Accra',
    lat: 5.6358,
    lng: -0.1601,
    shortDescription: 'L\'académie de référence à East Legon pour une progression rapide en anglais général et des affaires.',
    description: 'Fondée en 2012 au cœur du quartier résidentiel et dynamique d\'East Legon à Accra, Ghana English Academy offre un environnement d\'apprentissage moderne et stimulant. Nos salles de classe climatisées, notre centre multimédia et notre campus verdoyant accueillent des étudiants de plus de 18 pays d\'Afrique francophone et d\'Amérique du Sud.',
    history: 'Créée par d\'anciens enseignants diplômés de Cambridge et de l\'Université du Ghana, l\'académie a formé plus de 4 500 étudiants internationaux. Notre pédagogie est axée sur la pratique orale intensive, la confiance en soi et l\'immersion socioculturelle.',
    foundedYear: 2012,
    totalStudents: 450,
    internationalRatio: '85% d\'étudiants internationaux',
    teachingMethods: [
      'Méthode communicative directe',
      'Ateliers d\'expression orale quotidiens',
      'Simulations de situations réelles et professionnelles',
      'Laboratoire de prononciation assisté par ordinateur'
    ],
    campusAmenities: [
      'Wifi Haut Débit Gratuit',
      'Résidence étudiante intégrée',
      'Cafétéria & Lounge extérieur',
      'Bibliothèque & Médiathèque',
      'Navette aéroport gratuite'
    ],
    website: 'https://ghanaenglishacademy.com',
    phone: '+233 24 123 9988',
    email: 'admissions@ghanaenglishacademy.com',
    accreditation: 'Accrédité par le Ghana Education Service (GES) & British Council Partner',
    verified: true,
    rating: 4.9,
    reviewsCount: 128,
    startingPriceEur: 120,
    hasAccommodation: true,
    courses: [
      {
        id: 'c-101',
        schoolId: 'school-1',
        name: 'English General Standard',
        category: 'general',
        description: 'Cours idéal pour consolider la grammaire, enrichir le vocabulaire et acquérir une grande aisance à l\'oral.',
        minDurationWeeks: 4,
        maxDurationWeeks: 24,
        hoursPerWeek: 15,
        registrationFeeEur: 50,
        tuitionFeePerWeekEur: 120,
        materialIncluded: true,
        examIncluded: false,
        certificateAwarded: 'Certificat d\'Anglais Général GES',
        levelRequired: 'Tous niveaux (A1 à C1)',
        enrollmentRequirements: [
          'Pièce d\'identité ou passeport valide',
          'Test de niveau en ligne obligatoire avant l\'arrivée',
          'Avoir au moins 16 ans'
        ]
      },
      {
        id: 'c-102',
        schoolId: 'school-1',
        name: 'Intensive English Immersion',
        category: 'intensive',
        description: 'Programme accéléré de 25h/semaine comprenant des ateliers de débat, d\'écriture et de prononciation.',
        minDurationWeeks: 2,
        maxDurationWeeks: 48,
        hoursPerWeek: 25,
        registrationFeeEur: 50,
        tuitionFeePerWeekEur: 175,
        materialIncluded: true,
        examIncluded: true,
        certificateAwarded: 'Certificat Intensif d\'Anglais & Bilan de Compétences',
        levelRequired: 'Tous niveaux',
        enrollmentRequirements: [
          'Passeport en cours de validité',
          'Engagement à participer aux activités socioculturelles'
        ]
      },
      {
        id: 'c-103',
        schoolId: 'school-1',
        name: 'Business English & Leadership',
        category: 'business',
        description: 'Conçu pour les professionnels et étudiants souhaitant animer des réunions, négocier et rédiger des emails en anglais.',
        minDurationWeeks: 4,
        maxDurationWeeks: 16,
        hoursPerWeek: 20,
        registrationFeeEur: 60,
        tuitionFeePerWeekEur: 195,
        materialIncluded: true,
        examIncluded: true,
        certificateAwarded: 'Executive Business English Certification',
        levelRequired: 'Niveau B1 minimum requis',
        enrollmentRequirements: [
          'CV à jour ou attestation de niveau B1',
          'Lettre de motivation facultative'
        ]
      }
    ],
    certificates: [
      {
        id: 'cert-1',
        name: 'Ghana Certificate of English Proficiency',
        organization: 'Ghana Education Service (GES)',
        minWeeksRequired: 4,
        description: 'Certificat officiel reconnu au Ghana et dans la sous-région, attestant des compétences orales et écrites acquises.',
        sampleImageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80'
      }
    ],
    testimonials: [
      {
        id: 't-1',
        schoolId: 'school-1',
        studentName: 'Fatou Kante',
        studentCountry: 'Côte d\'Ivoire 🇨🇮',
        studentPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        courseTaken: 'Intensive English Immersion',
        durationWeeks: 8,
        rating: 5,
        comment: 'Mon séjour à Ghana English Academy à East Legon a été une vraie révélation ! En 2 mois, suis passée d\'un niveau débutant effrayé par l\'oral à une pratique fluide. L\'équipe m\'a accueillie dès l\'aéroport.',
        date: '15 Juillet 2026'
      },
      {
        id: 't-2',
        schoolId: 'school-1',
        studentName: 'Marc-André Ndombe',
        studentCountry: 'Cameroun 🇨🇲',
        studentPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        courseTaken: 'Business English & Leadership',
        durationWeeks: 12,
        rating: 5,
        comment: 'Les cours de Business English sont extrêmement concrets. J\'ai appris à présenter mes projets en anglais devant un auditoire. Je recommande Hello Ghana pour la simplicité de la réservation !',
        date: '02 Juin 2026'
      }
    ]
  },
  {
    id: 'school-2',
    name: 'Accra International Language Institute',
    logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=200&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
    ],
    city: 'Accra',
    neighborhood: 'Airport Residential Area',
    address: '8 Liberation Road, Airport Residential, Accra',
    lat: 5.6037,
    lng: -0.1870,
    shortDescription: 'Institut haut de gamme spécialisé dans la préparation aux examens internationaux et l\'anglais exécutif.',
    description: 'Implanté dans le quartier huppé de Airport Residential à 5 minutes de l\'aéroport d\'Accra, l\'AILI est réputé pour ses standards d\'excellence et son corps professoral natif anglophone. L\'institut dispose de salles équipées d\'écrans interactifs et propose des logements de type studio avec piscine.',
    history: 'Établi en 2008, l\'institut a signé des partenariats stratégiques avec plusieurs universités ghanéennes et britanniques pour offrir des passerelles directes vers les études supérieures.',
    foundedYear: 2008,
    totalStudents: 600,
    internationalRatio: '90% d\'étudiants internationaux',
    teachingMethods: [
      'Pédagogie Oxford & Cambridge',
      'Classes restreintes (max 10 étudiants)',
      'Tests blancs hebdomadaires examens IELTS/TOEFL'
    ],
    campusAmenities: [
      'Piscine & Salle de Fitness',
      'Studios climatisés avec kitchenette',
      'Service de conciergerie 24/7',
      'Accès gratuit aux banques de tests TOEFL'
    ],
    website: 'https://aili-accra.org',
    phone: '+233 30 277 4411',
    email: 'info@aili-accra.org',
    accreditation: 'Accréditation Internationale British Council & ETS TOEFL Approved Center',
    verified: true,
    rating: 4.95,
    reviewsCount: 94,
    startingPriceEur: 160,
    hasAccommodation: true,
    courses: [
      {
        id: 'c-201',
        schoolId: 'school-2',
        name: 'IELTS & TOEFL Academic Preparation',
        category: 'exam_prep',
        description: 'Préparation intensive pour obtenir les scores requis dans les universités anglophones.',
        minDurationWeeks: 4,
        maxDurationWeeks: 16,
        hoursPerWeek: 20,
        registrationFeeEur: 50,
        tuitionFeePerWeekEur: 180,
        materialIncluded: true,
        examIncluded: true,
        certificateAwarded: 'Attestation de Préparation Officielle TOEFL/IELTS',
        levelRequired: 'Niveau B1 minimum',
        enrollmentRequirements: [
          'Passer le test diagnostique gratuit en ligne',
          'Passeport valide au moins 6 mois'
        ]
      },
      {
        id: 'c-202',
        schoolId: 'school-2',
        name: 'English for Absolute Beginners',
        category: 'beginners',
        description: 'Accompagnement bienveillant et structuré pour les personnes n\'ayant aucune base en anglais.',
        minDurationWeeks: 4,
        maxDurationWeeks: 24,
        hoursPerWeek: 18,
        registrationFeeEur: 50,
        tuitionFeePerWeekEur: 160,
        materialIncluded: true,
        examIncluded: false,
        certificateAwarded: 'Certificat Fondamental d\'Anglais A2',
        levelRequired: 'Débutant complet (A0/A1)',
        enrollmentRequirements: ['Aucun prérequis linguistique']
      }
    ],
    certificates: [
      {
        id: 'cert-2',
        name: 'AILI International Diploma',
        organization: 'Accra International Language Institute',
        minWeeksRequired: 4,
        description: 'Diplôme attestant du niveau CECRL avec détail analytique des compétences écrites et orales.',
        sampleImageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80'
      }
    ],
    testimonials: [
      {
        id: 't-3',
        schoolId: 'school-2',
        studentName: 'Serge Lawson',
        studentCountry: 'Togo 🇹🇬',
        studentPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        courseTaken: 'IELTS Preparation',
        durationWeeks: 6,
        rating: 5,
        comment: 'Grâce à l\'AILI, j\'ai obtenu un score de 7.5 au test IELTS ! L\'hébergement en studio sur place est ultra confortable et très sécurisé.',
        date: '20 Mai 2026'
      }
    ]
  },
  {
    id: 'school-3',
    name: 'Cape Coast Cultural & Language Institute',
    logo: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=200&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80'
    ],
    city: 'Cape Coast',
    neighborhood: 'University Hill',
    address: '15 Cape Coast Castle Road, Cape Coast',
    lat: 5.1054,
    lng: -1.2466,
    shortDescription: 'Apprenez l\'anglais dans le berceau historique et culturel du Ghana au bord de l\'océan.',
    description: 'Situé sur les collines bordant la mer à Cape Coast, cet institut offre un cadre paisible et propice à la concentration. Idéal pour ceux qui souhaitent allier apprentissage de la langue anglaise et découvertes historiques (châteaux de Cape Coast et Elmina, parc national de Kakum).',
    history: 'Créé en 2015 en association avec des acteurs culturels locaux pour offrir une immersion combinant cours d\'anglais du matin et excursions historiques l\'après-midi.',
    foundedYear: 2015,
    totalStudents: 280,
    internationalRatio: '80% d\'étudiants internationaux',
    teachingMethods: [
      'Immersion culturelle et linguistique',
      'Projets de groupe et rencontres locales',
      'Ateliers d\'anglais appliqué au tourisme et à l\'histoire'
    ],
    campusAmenities: [
      'Vue panoramique sur l\'océan',
      'Jardin tropical & espace de détente',
      'Excursions guidées le week-end incluses',
      'Familles d\'accueil partenaires sélectionnées'
    ],
    phone: '+233 33 213 5544',
    email: 'contact@capecoast-english.edu.gh',
    accreditation: 'Accréditation Régionale Ghana Tourism Authority & Ministry of Education',
    verified: true,
    rating: 4.85,
    reviewsCount: 62,
    startingPriceEur: 105,
    hasAccommodation: true,
    courses: [
      {
        id: 'c-301',
        schoolId: 'school-3',
        name: 'English & Cultural Immersion',
        category: 'general',
        description: 'Combinaison unique de cours d\'anglais général et d\'excursions culturelles à travers la région de Cape Coast.',
        minDurationWeeks: 4,
        maxDurationWeeks: 12,
        hoursPerWeek: 15,
        registrationFeeEur: 45,
        tuitionFeePerWeekEur: 105,
        materialIncluded: true,
        examIncluded: false,
        certificateAwarded: 'Certificat d\'Anglais & Immersion Culturelle',
        levelRequired: 'Tous niveaux',
        enrollmentRequirements: ['Passeport en cours de validité']
      }
    ],
    certificates: [
      {
        id: 'cert-3',
        name: 'Cape Coast Heritage Certificate',
        organization: 'Cape Coast Language Institute',
        minWeeksRequired: 4,
        description: 'Certificat célébrant les compétences en anglais et l\'intégration culturelle au Ghana.',
        sampleImageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80'
      }
    ],
    testimonials: [
      {
        id: 't-4',
        schoolId: 'school-3',
        studentName: 'Aïcha Traoré',
        studentCountry: 'Mali 🇲🇱',
        studentPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        courseTaken: 'English & Cultural Immersion',
        durationWeeks: 8,
        rating: 5,
        comment: 'Cape Coast est une ville d\'une gentillesse incroyable. La famille d\'accueil m\'a préparé de délicieux plats et m\'a permis de parler anglais du matin au soir !',
        date: '10 Avril 2026'
      }
    ]
  },
  {
    id: 'school-4',
    name: 'Ashanti Heritage English Academy',
    logo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=200&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80'
    ],
    city: 'Kumasi',
    neighborhood: 'Ridge',
    address: '42 Ashanti Road, Ridge, Kumasi',
    lat: 6.6885,
    lng: -1.6244,
    shortDescription: 'Formation d\'anglais accessible et rigoureuse au cœur de la capitale culturelle ashanti.',
    description: 'Implantée à Kumasi, deuxième plus grande ville du Ghana et hub universitaire majeur, cette académie offre un cadre de travail stimulant avec des tarifs très compétitifs. Idéal pour les étudiants recherchant un coût de la vie abordable.',
    history: 'Fondée en 2010 pour accompagner les étudiants d\'Afrique centrale et de l\'ouest se préparant aux diplômes universitaires ghanéens.',
    foundedYear: 2010,
    totalStudents: 500,
    internationalRatio: '75% d\'étudiants internationaux',
    teachingMethods: [
      'Approche académique structurée',
      'Suivi pédagogique individuel hebdomadaire',
      'Clubs de conversation du soir'
    ],
    campusAmenities: [
      'Bibliothèque numérique',
      'Résidence étudiante économique',
      'Terrain de sport & cafétéria'
    ],
    phone: '+233 32 209 8811',
    email: 'info@ashantienglish.edu.gh',
    accreditation: 'Agréé par le National Accreditation Board (NAB) Ghana',
    verified: true,
    rating: 4.8,
    reviewsCount: 51,
    startingPriceEur: 95,
    hasAccommodation: true,
    courses: [
      {
        id: 'c-401',
        schoolId: 'school-4',
        name: 'Academic English Intensive',
        category: 'intensive',
        description: 'Cours ciblant les exigences des études universitaires et de la rédaction académique.',
        minDurationWeeks: 4,
        maxDurationWeeks: 36,
        hoursPerWeek: 20,
        registrationFeeEur: 40,
        tuitionFeePerWeekEur: 95,
        materialIncluded: true,
        examIncluded: true,
        certificateAwarded: 'Certificat d\'Anglais Académique Ashanti',
        levelRequired: 'Niveau A2/B1',
        enrollmentRequirements: ['Bulletins de notes ou passeport']
      }
    ],
    certificates: [
      {
        id: 'cert-4',
        name: 'Ashanti Academic Certificate',
        organization: 'Ashanti Heritage Academy',
        minWeeksRequired: 4,
        description: 'Certificat valide pour les équivalences universitaires ghanéennes.',
        sampleImageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80'
      }
    ],
    testimonials: [
      {
        id: 't-5',
        schoolId: 'school-4',
        studentName: 'Bienvenu Mbala',
        studentCountry: 'RD Congo 🇨🇩',
        studentPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        courseTaken: 'Academic English Intensive',
        durationWeeks: 16,
        rating: 5,
        comment: 'Kumasi est une ville vivante et très économique. J\'ai pu me loger à petit prix tout en ayant des cours d\'anglais de très haut niveau.',
        date: '05 Mars 2026'
      }
    ]
  }
];

export const initialBookings: Booking[] = [
  {
    id: 'HG-2026-9812',
    userId: 'usr-1',
    schoolId: 'school-1',
    courseId: 'c-102',
    schoolName: 'Ghana English Academy',
    courseName: 'Intensive English Immersion',
    startDate: '2026-09-01',
    durationWeeks: 8,
    tuitionFeeEur: 1400,
    registrationFeeEur: 50,
    accommodationOption: 'shared_dorm',
    accommodationFeeEur: 400,
    totalAmountEur: 1850,
    paymentMethod: 'orange_money',
    paymentStatus: 'Confirmée',
    paymentReference: 'OM-GH-8823901',
    createdAt: '2026-08-01',
    studentName: 'Amadou Diallo',
    studentEmail: 'amadou.diallo@example.com',
    studentPhone: '+221 77 123 45 67',
    studentCountry: 'Sénégal',
    notes: 'Souhaite être placé dans une chambre avec d\'autres étudiants internationaux non francophones pour pratiquer le plus possible.'
  }
];
