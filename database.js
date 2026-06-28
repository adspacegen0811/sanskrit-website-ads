// Sanskrit Scripture Library Database
const SCRIPTURE_DB = {
  scriptures: [
    {
      id: "bhagavad-gita",
      name: "Bhagavad Gita",
      description: "The celestial song spoken by Lord Krishna to Arjuna on the battlefield of Kurukshetra. It forms chapters 23–40 of the Bhishma Parva of the Mahabharata. Containing 700 verses across 18 chapters, the Gita guides humanity through the moral dilemmas of life, emphasizing duty (Dharma), knowledge (Jnana), devotion (Bhakti), and selfless action (Karma).",
      coverImage: "assets/cover_gita.jpg",
      totalAdhyayas: 18,
      category: "Smriti",
      adhyayas: [
        {
          number: 1,
          name: "Arjuna-Viṣāda Yoga",
          description: "The Yoga of Arjuna's Dejection. Standing on the battlefield of Kurukshetra, Arjuna is overwhelmed by grief and despair seeing his relatives, teachers, and friends prepared to fight and kill each other. He lays down his bow and seeks Krishna's guidance.",
          shlokas: [
            {
              number: 1,
              sanskrit: "धृतराष्ट्र उवाच |\nधर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः |\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय || १ ||",
              transliteration: "dhṛtarāṣṭra uvāca |\ndharmakṣetre kurukṣetre samavetā yuyutsavaḥ |\nmāmakāḥ pāṇḍavāścaiva kimakurvata sañjaya || 1 ||",
              translation: "Dhritarashtra said: O Sanjaya, assembled on the holy field of Kurukshetra, eager to fight, what did my sons and the sons of Pandu do?",
              sandhi: [
                { term: "धर्मक्षेत्रे (dharmakṣetre)", breakdown: "धर्म (dharma) + क्षेत्रे (kṣetre)", meaning: "In the field of righteousness (Dharma)." },
                { term: "कुरुक्षेत्रे (kurukṣetre)", breakdown: "कुरु (kuru) + क्षेत्रे (kṣetre)", meaning: "In the field of the Kurus (battlefield)." },
                { term: "पाण्डवाश्चैव (pāṇḍavāścaiva)", breakdown: "पाण्डवाः (pāṇḍavāḥ) + च (ca) + एव (eva)", meaning: "And indeed the sons of Pandu." },
                { term: "किमकुर्वत (kimakurvata)", breakdown: "किम् (kim) + अकुर्वत (akurvata)", meaning: "What did they do?" }
              ],
              audio: "assets/audio/gita_1_1.mp3"
            },
            {
              number: 2,
              sanskrit: "सञ्जय उवाच |\nदृष्ट्वा तु पाण्डवानीकं व्यूढं दुर्योधनस्तदा |\nआचार्यमुपसङ्गम्य राजा वचनमब्रवीत् || २ ||",
              transliteration: "sañjaya uvāca |\ndṛṣṭvā tu pāṇḍavānīkaṁ vyūḍhaṁ duryodhanastadā |\nācāryamupasaṅgamya rājā vacanamabravīt || 2 ||",
              translation: "Sanjaya said: But then, seeing the Pandava army marshaled in battle array, King Duryodhana approached his teacher (Drona) and spoke these words.",
              sandhi: [
                { term: "पाण्डवानीकम् (pāṇḍavānīkaṁ)", breakdown: "पाण्डव (pāṇḍava) + अनीकम् (anīkaṁ)", meaning: "The army of the Pandavas." },
                { term: "दुर्योधनस्तदा (duryodhanastadā)", breakdown: "दुर्योधनः (duryodhanaḥ) + तदा (tadā)", meaning: "Duryodhana then." },
                { term: "आचार्यमुपसङ्गम्य (ācāryamupasaṅgamya)", breakdown: "आचार्यम् (ācāryam) + उपसङ्गम्य (upasaṅgamya)", meaning: "Approaching the teacher (Drona)." },
                { term: "वचनमब्रवीत् (vacanamabravīt)", breakdown: "वचनम् (vacanam) + अब्रवीत् (abravīt)", meaning: "Spoke words." }
              ],
              audio: "assets/audio/gita_1_2.mp3"
            }
          ]
        },
        {
          number: 2,
          name: "Sāṅkhya Yoga",
          description: "The Yoga of Knowledge. Lord Krishna begins His divine instructions. He explains the eternal, immortal nature of the soul (Atman), the necessity of performing one's duty without attachment to fruits (Karma Yoga), and describes the attributes of a person of steady wisdom (Sthitaprajna).",
          shlokas: [
            {
              number: 20,
              sanskrit: "न जायते म्रियते वा कदाचि-\nन्नायं भूत्वा भविता वा न भूयः |\nअजो नित्यः शाश्वतोऽयं पुराणो\nन हन्यते हन्यमाने शरीरे || २० ||",
              transliteration: "na jāyate mriyate vā kadāci-\nnāyaṁ bhūtvā bhavitā vā na bhūyaḥ |\najo nityaḥ śāśvato'yaṁ purāṇo\nn hanyate hanyamāne śarīre || 20 ||",
              translation: "The soul is never born nor dies at any time; nor does it come into being again after having once been. It is unborn, eternal, permanent, and primeval. It is not destroyed when the body is destroyed.",
              sandhi: [
                { term: "नायम् (nāyaṁ)", breakdown: "न (na) + अयम् (ayam)", meaning: "Nor this (soul)." },
                { term: "शाश्वतोऽयम् (śāśvato'yaṁ)", breakdown: "शाश्वतः (śāśvataḥ) + अयम् (ayam)", meaning: "Eternal is this." },
                { term: "हन्यमाने (hanyamāne)", breakdown: "हन्यमाने (hanyamāne)", meaning: "When being slain/killed." }
              ],
              audio: "assets/audio/gita_2_20.mp3"
            },
            {
              number: 47,
              sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन |\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि || ४७ ||",
              transliteration: "karmaṇyevādhikāraste mā phaleṣu kadācana |\nmā karmaphalaheturbhūrmā te saṅgo'stvakarmaṇi || 47 ||",
              translation: "You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions. Never consider yourself to be the cause of the results of your activities, nor be attached to inaction.",
              sandhi: [
                { term: "कर्मण्येव (karmaṇyeva)", breakdown: "कर्मणि (karmaṇi) + एव (eva)", meaning: "In action alone." },
                { term: "अधिकारस्ते (adhikāraste)", breakdown: "अधिकारः (adhikāraḥ) + ते (te)", meaning: "Your right/entitlement." },
                { term: "कर्मफलहेतुः (karmaphalahetuḥ)", breakdown: "कर्म (karma) + फल (phala) + हेतुः (hetuḥ)", meaning: "Motivated by the fruits of action." },
                { term: "सङ्गोऽस्तु (saṅgo'stu)", breakdown: "सङ्गः (saṅgaḥ) + अस्तु (astu)", meaning: "Let there be attachment." },
                { term: "अकर्मणि (akarmaṇi)", breakdown: "अकर्मणि (akarmaṇi)", meaning: "In inaction." }
              ],
              audio: "assets/audio/gita_2_47.mp3"
            }
          ]
        }
      ]
    },
    {
      id: "isha-upanishad",
      name: "Isha Upanishad",
      description: "One of the shortest and most profound Upanishads, attached to the Shukla Yajurveda. It represents the pinnacle of ancient Indian philosophical thought, resolving the apparent conflict between spiritual contemplation and worldly action, revealing the omnipresent nature of the supreme reality (Isha).",
      coverImage: "assets/cover_upanishad.jpg",
      totalAdhyayas: 1,
      category: "Shruti",
      adhyayas: [
        {
          number: 1,
          name: "Core Verses",
          description: "The complete set of 18 verses detailing the omnipresence of the Divine, the path of renunciation and duty, and the nature of knowledge (Vidya) and ignorance (Avidya).",
          shlokas: [
            {
              number: 1,
              sanskrit: "ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत् |\nतेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम् || १ ||",
              transliteration: "īśā vāsyamidaṁ sarvaṁ yatkiñca jagatyāṁ jagat |\ntea tyaktena bhuñjīthā mā gṛdhaḥ kasyasviddhanam || 1 ||",
              translation: "All this, whatsoever moves in this moving world, is enveloped by the Divine. Therefore, find your enjoyment in renunciation; do not covet what belongs to others.",
              sandhi: [
                { term: "ईशावास्यमिदम् (īśāvāsyamidaṁ)", breakdown: "ईशा (īśā) + वास्यम् (vāsyam) + इदम् (idam)", meaning: "Enveloped by the Lord is this." },
                { term: "यत्किञ्च (yatkiñca)", breakdown: "यत् (yat) + किञ्च (kiñca)", meaning: "Whatever." },
                { term: "कस्यस्विद्धनम् (kasyasviddhanam)", breakdown: "कस्यस्वित् (kasyasvit) + धनम् (dhanam)", meaning: "Whose-so-ever wealth." }
              ],
              audio: "assets/audio/isha_1.mp3"
            },
            {
              number: 2,
              sanskrit: "कुर्वन्नेवेह कर्माणि जिजीविषेच्छतं समाः |\nएवं त्वयि नान्यथेतोऽस्ति न कर्म लिप्यते नरे || २ ||",
              transliteration: "kurvanneveha karmāṇi jijīviṣecchataṁ samāḥ |\nevaṁ tvayi nānyatheto'sti na karma lipyate nare || 2 ||",
              translation: "Doing verily works in this world, one should wish to live a hundred years. Thus it is in you and not otherwise; action cleaves not to a man.",
              sandhi: [
                { term: "कुर्वन्नेवेह (kurvanneveha)", breakdown: "कुर्वन् (kurvan) + एव (eva) + इह (iha)", meaning: "Performing indeed here." },
                { term: "जिजीविषेच्छतम् (jijīviṣecchataṁ)", breakdown: "जिजीविषेत् (jijīviṣet) + शतम् (śatam)", meaning: "Should wish to live a hundred." },
                { term: "नान्यथेतोऽस्ति (nānyatheto'sti)", breakdown: "न (na) + अन्यथा (anyathā) + इतः (itaḥ) + अस्ति (asti)", meaning: "Not otherwise than this it is." }
              ],
              audio: "assets/audio/isha_2.mp3"
            }
          ]
        }
      ]
    },
    {
      id: "rig-veda",
      name: "Rig Veda Hymns",
      description: "The Rig Veda is the oldest known Vedic Sanskrit text and one of the four sacred canonical texts of Hinduism (Shruti). It is a collection of 1,028 hymns (Suktas) divided into 10 books (Mandalas), dedicated to cosmic order (Rta), deities of nature, and philosophical questionings.",
      coverImage: "assets/cover_vedas.jpg",
      totalAdhyayas: 10,
      category: "Shruti",
      adhyayas: [
        {
          number: 1,
          name: "Sacred Chants & Hymns",
          description: "Selection of timeless hymns from the Rig Veda including the sacred Gayatri Mantra (from Mandala 3) and the foundational Purusha Sukta (Mandala 10).",
          shlokas: [
            {
              number: 1,
              sanskrit: "ॐ भूर्भुवः स्वः |\nतत्सवितुर्वरेण्यं |\nभर्गो देवस्य धीमहि |\nधियो यो नः प्रचोदयात् ||",
              transliteration: "oṁ bhūr bhuvaḥ svaḥ |\ntat savitur vareṇyaṁ |\nbhargo devasya dhīmahi |\ndhiyo yo naḥ pracodayāt ||",
              translation: "O Divine Source, we meditate upon Your supreme, adorable light. May it illuminate our intellects and guide our minds toward truth and righteousness.",
              sandhi: [
                { term: "भूर्भुवःस्वः (bhūrbhuvaḥsvaḥ)", breakdown: "भूः (bhūḥ) + भुवः (bhuvaḥ) + स्वः (svaḥ)", meaning: "The physical realm, the mental realm, and the spiritual realm." },
                { term: "तत्सवितुः (tat savitur)", breakdown: "तत् (tat) + सवितुः (savitur)", meaning: "Of that divine sun/creator." }
              ],
              audio: "assets/audio/gayatri.mp3"
            },
            {
              number: 2,
              sanskrit: "ॐ सहस्रशीर्षा पुरुषः सहस्राक्षः सहस्रपात् |\nस भूमिं विश्वतो वृत्वात्यतिष्ठद्दशाङ्गुलम् || १ ||",
              transliteration: "oṁ sahasraśīrṣā puruṣaḥ sahasrākṣaḥ sahasrapāt |\nsa bhūmiṁ viśvato vṛtvātyatiṣṭhaddaśāṅgulam || 1 ||",
              translation: "The Cosmic Being (Purusha) has a thousand heads, a thousand eyes, and a thousand feet. Pervading the earth on all sides, He fills it and extends beyond it by ten fingers' width.",
              sandhi: [
                { term: "वृत्वात्यतिष्ठत् (vṛtvātyatiṣṭhat)", breakdown: "वृत्वा (vṛtvā) + अतिष्ठत् (atiṣṭhat)", meaning: "Pervading, he stood." },
                { term: "दशाङ्गुलम् (daśāṅgulam)", breakdown: "दश (daśa) + अङ्गुलम् (aṅgulam)", meaning: "Ten finger-widths." }
              ],
              audio: "assets/audio/purusha_1.mp3"
            }
          ]
        }
      ]
    }
  ]
};

// Export if in Node context (for testing), else make available globally in browser
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SCRIPTURE_DB;
}
