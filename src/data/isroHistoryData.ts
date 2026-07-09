import { Mission, Scientist, LaunchVehicle, Satellite, Centre, Project, RoadmapItem, QuizQuestion } from '../types';

export const scientists: Scientist[] = [
  {
    id: 'sarabhai',
    name: 'Dr. Vikram Sarabhai',
    title: 'Father of the Indian Space Programme',
    period: '1919 – 1971',
    bio: 'An Indian physicist and astronomer who initiated space research and helped develop nuclear power in India. He was convinced of the immense potential of space technology for national development and founded INCOSPAR (later ISRO).',
    keyAchievements: [
      'Established the Physical Research Laboratory (PRL) in Ahmedabad in 1947.',
      'Formulated the Indian National Committee for Space Research (INCOSPAR) in 1962.',
      'Set up the Thumba Equatorial Rocket Launching Station (TERLS) in Kerala.',
      'Conceived the Satellite Instructional Television Experiment (SITE) in 1975.'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Vikram_Sarabhai.jpg'
  },
  {
    id: 'dhawan',
    name: 'Prof. Satish Dhawan',
    title: 'Architect of Modern ISRO & Launch Systems',
    period: '1920 – 2002',
    bio: 'An extraordinary aerospace engineer and longest-serving Chairman of ISRO. He spearheaded the development of operational launch vehicle programs, including SLV-3, ASLV, and PSLV, setting India on the path of self-reliance.',
    keyAchievements: [
      'Led ISRO from 1972 to 1984 through its crucial formative years.',
      'Established the main launch centre at Sriharikota, now named SDSC Satish Dhawan Space Centre.',
      'Successfully integrated engineering and scientific disciplines under a single vision.',
      'Mentored major scientists including A. P. J. Abdul Kalam and U. R. Rao.'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Satish_Dhawan.jpg'
  },
  {
    id: 'kalam',
    name: 'Dr. A. P. J. Abdul Kalam',
    title: 'The Missile Man of India & SLV-3 Project Director',
    period: '1931 – 2015',
    bio: 'A visionary scientist, aerospace engineer, and the 11th President of India. He spent over four decades at ISRO and DRDO, serving as the Project Director of India\'s first indigenous Satellite Launch Vehicle (SLV-3) which successfully deployed Rohini.',
    keyAchievements: [
      'Project Director for India’s first indigenous Satellite Launch Vehicle (SLV-3).',
      'Developed critical composite materials and solid rocket propulsion technologies.',
      'Led the Integrated Guided Missile Development Programme (IGMDP) at DRDO.',
      'Served as President of India, inspiring millions of children towards science.'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/A._P._J._Abdul_Kalam_in_2008.jpg'
  },
  {
    id: 'rao',
    name: 'Prof. U. R. Rao',
    title: 'The Satellite Pioneer & Former ISRO Chairman',
    period: '1932 – 2017',
    bio: 'A world-renowned space scientist who was instrumental in establishing India\'s satellite program. Under his direction, India\'s first satellite "Aryabhata" was built and launched in 1975. He was also inducted into the Satellite Hall of Fame.',
    keyAchievements: [
      'Guided the design and fabrication of over 18 satellites, including Aryabhata, Bhaskara, and INSAT.',
      'Accelerated rocket development (GSLV and cryogenic engines).',
      'First Indian space scientist inducted into the International Astronautical Federation\'s Hall of Fame.'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Udupi_Ramachandra_Rao.jpg'
  },
  {
    id: 'kasturirangan',
    name: 'Dr. K. Kasturirangan',
    title: 'National Policy Architect & Former ISRO Chairman',
    period: 'Born 1940',
    bio: 'An acclaimed astrophysicist who guided ISRO through a decade of major operational advances (1994–2003). He drove the deployment of state-of-the-art Earth Observation and Communication satellites, and oversaw the legendary success of the PSLV.',
    keyAchievements: [
      'Oversaw the successful operationalization of PSLV and development of GSLV.',
      'Steered the creation of India\'s premier IRS (remote sensing) and INSAT series.',
      'Led the National Education Policy (NEP 2020) drafting committee.'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Dr._K_Kasturirangan_Director.jpg'
  },
  {
    id: 'nair',
    name: 'Dr. G. Madhavan Nair',
    title: 'Moon Mission Catalyst & Former ISRO Chairman',
    period: 'Born 1943',
    bio: 'Under his outstanding leadership (2003–2009), ISRO achieved several monumental milestones, most notably Chandrayaan-1, India\'s historic maiden mission to the Moon, which discovered water molecules on the lunar surface.',
    keyAchievements: [
      'Successfully launched 25 missions, including the landmark Chandrayaan-1.',
      'Operationalized GSLV and advanced the Indian Cryogenic Stage development.',
      'Greatly expanded commercial launch operations via Antrix Corporation.'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/41/G_Madhavan_Nair.jpg'
  },
  {
    id: 'sivan',
    name: 'Dr. K. Sivan',
    title: 'Rocket Scientist & Rocket Integration Master',
    period: 'Born 1957',
    bio: 'A distinguished aerospace engineer and former ISRO Chairman (2018–2022). Known as the "Rocket Man" of ISRO, he is famous for developing indigenous mission planning software, and leading the highly challenging Chandrayaan-2 and Gaganyaan initiation.',
    keyAchievements: [
      'Developed 6D Trajectory Simulation software used for all ISRO rockets.',
      'Successfully led the GSLV Mk III (LVM3) development and operationalization.',
      'Conceptualized and initiated the Gaganyaan human spaceflight programme.'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/K_Sivan.jpg'
  },
  {
    id: 'somanath',
    name: 'Shri S. Somanath',
    title: 'Current Chairman of ISRO & LVM3 Architect',
    period: 'Born 1963',
    bio: 'An eminent rocket scientist and the current Chairman of ISRO. He is widely celebrated for leading ISRO to its historic Chandrayaan-3 lunar landing at the South Pole, and the successful launch of Aditya-L1 (solar observatory) and XPoSat.',
    keyAchievements: [
      'Project Director for LVM3 (GSLV Mk III), India\'s heaviest operational launcher.',
      'Superheaded the spectacular success of the Chandrayaan-3 South Pole landing (August 2023).',
      'Launched Aditya-L1, XPoSat, and initiated testing for Gaganyaan escape systems.'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/19/S._Somanath_in_2024.jpg'
  }
];

export const missions: Mission[] = [
  // 1970s & 1980s
  {
    id: 'aryabhata',
    name: 'Aryabhata',
    category: 'satellite',
    launchDate: 'April 19, 1975',
    rocket: 'Soviet Kosmos-3M',
    objectives: [
      'To design and fabricate an indigenous spacecraft system.',
      'To conduct scientific experiments in X-ray astronomy, aeronomy, and solar physics.'
    ],
    results: 'Successful. It was India\'s first satellite, marking the birth of the nation\'s space satellite capability.',
    facts: [
      'It was named after the famous 5th-century Indian astronomer Aryabhata.',
      'Launched from Kapustin Yar, a Russian rocket launch site, under a mutual agreement.',
      'An image of this satellite was featured on Indian 2-rupee banknotes for many years.'
    ],
    link: 'https://www.isro.gov.in/Aryabhata.html',
    image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=600&auto=format&fit=crop',
    decade: '1970-1980'
  },
  {
    id: 'rohini',
    name: 'Rohini RS-1',
    category: 'satellite',
    launchDate: 'July 18, 1980',
    rocket: 'SLV-3 (E2)',
    objectives: [
      'To test the launch capability of the indigenous SLV-3 rocket.',
      'To evaluate the performance of satellite systems in orbit.'
    ],
    results: 'Successful. It was the first satellite to be successfully launched by an indigenous Indian launch vehicle (SLV-3).',
    facts: [
      'Made India the 8th country to possess independent satellite-launch capability.',
      'Successfully entered a low Earth orbit of 305 km x 919 km.',
      'Provided valuable data on launch dynamics and orbital behavior.'
    ],
    link: 'https://www.isro.gov.in/Rohini_RS1.html',
    image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=600&auto=format&fit=crop',
    decade: '1970-1980'
  },
  // 1990s
  {
    id: 'insat-2a',
    name: 'INSAT-2A',
    category: 'satellite',
    launchDate: 'July 10, 1992',
    rocket: 'Ariane-4',
    objectives: [
      'To provide multipurpose telecommunications, meteorology, and search-and-rescue services.',
      'To establish indigenous satellite design capabilities for operational communications.'
    ],
    results: 'Highly Successful. It was the first second-generation indigenous multipurpose communication satellite.',
    facts: [
      'Double the capacity of the first-generation INSAT-1 series.',
      'Remained operational for over 10 years, drastically enhancing Indian national broadcasting.',
      'Equipped with Very High Resolution Radiometer (VHRR) for high-quality weather imaging.'
    ],
    link: 'https://www.isro.gov.in/INSAT2A.html',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop',
    decade: '1990-2000'
  },
  {
    id: 'irs-1c',
    name: 'IRS-1C',
    category: 'satellite',
    launchDate: 'December 28, 1995',
    rocket: 'Russian Molniya',
    objectives: [
      'To establish state-of-the-art remote sensing capability.',
      'To provide high-spatial-resolution imagery for natural resource management.'
    ],
    results: 'Successful. It was considered the world\'s best civilian remote sensing satellite at the time.',
    facts: [
      'Carried a unique PAN camera capable of resolving details down to 5.8 meters.',
      'Provided critical data for agricultural monitoring, urban planning, and forestry.',
      'Established India as a global exporter of earth observation data.'
    ],
    link: 'https://www.isro.gov.in/IRS1C.html',
    image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=600&auto=format&fit=crop',
    decade: '1990-2000'
  },
  // 2000s
  {
    id: 'chandrayaan-1',
    name: 'Chandrayaan-1',
    category: 'moon',
    launchDate: 'October 22, 2008',
    rocket: 'PSLV-C11',
    objectives: [
      'To conduct high-resolution chemical, mineralogical, and photo-geological mapping of the Moon.',
      'To design and test an indigenous lunar orbiter.'
    ],
    results: 'Spectacular Success. The mission confirmed the presence of water molecules (hydroxyls) on the Moon.',
    facts: [
      'Carried India\'s Moon Impact Probe (MIP) which crashed near Shackleton Crater, scattering lunar soil.',
      'Equipped with NASA\'s Moon Mineralogy Mapper (M3) instrument which made the water discovery.',
      'Completed 95% of its scientific objectives before contact was lost in August 2009.'
    ],
    link: 'https://www.isro.gov.in/Chandrayaan_1.html',
    image: 'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?q=80&w=600&auto=format&fit=crop',
    decade: '2000-2010'
  },
  // 2010s
  {
    id: 'mangalyaan',
    name: 'Mangalyaan (Mars Orbiter Mission)',
    category: 'mars',
    launchDate: 'November 5, 2013',
    rocket: 'PSLV-C25',
    objectives: [
      'To develop technologies required for designing, planning, and operating an interplanetary mission.',
      'To explore Mars surface features, morphology, mineralogy, and Martian atmosphere.'
    ],
    results: 'Historic Success. India became the first nation to reach Martian orbit on its maiden attempt.',
    facts: [
      'The cheapest interplanetary mission ever executed globally, costing only about $74 million (cheaper than the movie Gravity).',
      'India was the 4th space agency to reach Mars, and the first in Asia.',
      'Designed to last 6 months but survived in orbit for nearly 8 full years until 2022.'
    ],
    link: 'https://www.isro.gov.in/MOM.html',
    image: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=600&auto=format&fit=crop',
    decade: '2010-2020'
  },
  {
    id: 'chandrayaan-2',
    name: 'Chandrayaan-2',
    category: 'moon',
    launchDate: 'July 22, 2019',
    rocket: 'GSLV Mk III-M1 (LVM3)',
    objectives: [
      'To land a rover (Pragyan) on the lunar South Pole and study the local topography and soil.',
      'To map lunar minerals and scan for water-ice from orbit.'
    ],
    results: 'Partially Successful. The Orbiter entered lunar orbit successfully and is active, but the Vikram lander crash-landed.',
    facts: [
      'The orbiter continues to transmit extremely high-resolution 3D images of the Moon.',
      'Paved the way for the Chandrayaan-3 software corrections and landing algorithms.',
      'Detected Chromium and Manganese on the lunar surface for the first time.'
    ],
    link: 'https://www.isro.gov.in/Chandrayaan2_Overview.html',
    image: 'https://images.unsplash.com/photo-1608178398319-48f814d0750c?q=80&w=600&auto=format&fit=crop',
    decade: '2010-2020'
  },
  // 2020s
  {
    id: 'chandrayaan-3',
    name: 'Chandrayaan-3',
    category: 'moon',
    launchDate: 'July 14, 2023',
    rocket: 'LVM3-M4',
    objectives: [
      'To demonstrate safe and soft landing on the Lunar South Pole.',
      'To demonstrate rover roving capabilities on the Moon.',
      'To conduct in-situ scientific experiments on lunar soil and plasma.'
    ],
    results: 'Historic Landmark Success. Soft-landed Vikram lander on August 23, 2023 at the "Shiv Shakti Point".',
    facts: [
      'India became the 4th country to land on the Moon, and the absolute FIRST to land near the South Pole.',
      'The Pragyan Rover successfully discovered Sulphur in the lunar soil, along with Fe, Al, Ca, and O.',
      'The landing date (August 23) was declared as "National Space Day" in India.'
    ],
    link: 'https://www.isro.gov.in/Chandrayaan3_details.html',
    image: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?q=80&w=600&auto=format&fit=crop',
    decade: '2020-2030'
  },
  {
    id: 'aditya-l1',
    name: 'Aditya-L1',
    category: 'sun',
    launchDate: 'September 2, 2023',
    rocket: 'PSLV-C57',
    objectives: [
      'To observe the dynamics of the Sun\'s outer atmosphere (chromosphere and corona).',
      'To study coronal heating, coronal mass ejections (CMEs), flares, and space weather.'
    ],
    results: 'Successful & Active. Entered its halo orbit around the Sun-Earth Lagrangian Point 1 (L1) in January 2024.',
    facts: [
      'India\'s first dedicated space-based observatory to study the Sun.',
      'Located 1.5 million km away from Earth, providing continuous, unhindered views of the Sun.',
      'Captured several high-resolution solar flares and CME sequences in 2024 and 2025.'
    ],
    link: 'https://www.isro.gov.in/Aditya_L1.html',
    image: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=600&auto=format&fit=crop',
    decade: '2020-2030'
  },
  {
    id: 'xposat',
    name: 'XPoSat (X-ray Polarimeter Satellite)',
    category: 'scientific',
    launchDate: 'January 1, 2024',
    rocket: 'PSLV-C58',
    objectives: [
      'To study the polarization of cosmic X-rays from astronomical sources.',
      'To investigate cosmic sources like black holes, neutron stars, and active galactic nuclei.'
    ],
    results: 'Successful & Active. It is conducting outstanding deep space scientific studies.',
    facts: [
      'Only the second space mission in the world dedicated to X-ray polarization (after NASA\'s IXPE).',
      'Operates two instruments: POLIX (Polarimeter Instrument) and XSPECT (X-ray Spectroscopy).',
      'Allows scientists to peer into the extreme physics surrounding rotating neutron stars.'
    ],
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=600&auto=format&fit=crop',
    decade: '2020-2030'
  }
];

export const launchVehicles: LaunchVehicle[] = [
  {
    id: 'slv',
    name: 'SLV-3 (Satellite Launch Vehicle)',
    status: 'Retired',
    payloadLEO: '40 kg',
    payloadGTO: 'N/A',
    stages: 4,
    height: '22.7 m',
    liftOffMass: '17 t',
    launchesCount: '4',
    successRate: '50%',
    description: 'India\'s first experimental launch vehicle. It was an all-solid four-stage vehicle designed to place a 40 kg payload into Low Earth Orbit (LEO).',
    image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=600&auto=format&fit=crop',
    specs: {
      'Propulsion': 'All Solid Motors',
      'First Launch': 'August 10, 1979',
      'Last Launch': 'April 17, 1983',
      'Notable Payload': 'Rohini Satellites'
    }
  },
  {
    id: 'aslv',
    name: 'ASLV (Augmented Satellite Launch Vehicle)',
    status: 'Retired',
    payloadLEO: '150 kg',
    payloadGTO: 'N/A',
    stages: 5,
    height: '24 m',
    liftOffMass: '40 t',
    launchesCount: '4',
    successRate: '50%',
    description: 'Designed to augment payload capacity and act as an intermediate vehicle to test crucial technologies like strap-on boosters, closed-loop guidance, and bulbous nose cones.',
    image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=600&auto=format&fit=crop',
    specs: {
      'Propulsion': 'All Solid, 2 Strap-on Boosters',
      'First Launch': 'March 24, 1987',
      'Last Launch': 'May 4, 1994',
      'Notable Payload': 'SROSS series'
    }
  },
  {
    id: 'pslv',
    name: 'PSLV (Polar Satellite Launch Vehicle)',
    status: 'Active',
    payloadLEO: '3,800 kg',
    payloadGTO: '1,425 kg',
    stages: 4,
    height: '44 m',
    liftOffMass: '320 t',
    launchesCount: '60+',
    successRate: '95%',
    description: 'The "Workhorse of ISRO". PSLV is a highly reliable, versatile launcher utilizing a mix of solid and liquid stages. It launched Chandrayaan-1, Mangalyaan, and deployed a world-record 104 satellites in a single flight (PSLV-C37).',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=600&auto=format&fit=crop',
    specs: {
      'Propulsion': 'Solid (S139), Liquid (Vikas), Solid (S7), Liquid (Vikas derivative)',
      'Famous Flight': 'PSLV-C37 (104 satellites)',
      'Notable Missions': 'Chandrayaan-1, MOM, Aditya-L1',
      'Reliability': 'One of the highest in the world'
    }
  },
  {
    id: 'gslv',
    name: 'GSLV (Geosynchronous Satellite Launch Vehicle)',
    status: 'Active',
    payloadLEO: '5,000 kg',
    payloadGTO: '2,250 kg',
    stages: 3,
    height: '49.1 m',
    liftOffMass: '414 t',
    launchesCount: '16',
    successRate: '75%',
    description: 'Developed to launch heavier communication satellites into Geosynchronous Transfer Orbit (GTO). It employs an indigenous Cryogenic Upper Stage (CUS), overcoming extreme technological embargos.',
    image: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?q=80&w=600&auto=format&fit=crop',
    specs: {
      'First Stage': 'Solid booster with 4 liquid strap-ons',
      'Second Stage': 'Liquid Vikas Engine',
      'Third Stage': 'Cryogenic Upper Stage (LH2 + LOX)',
      'Primary Payloads': 'INSAT, GSAT series'
    }
  },
  {
    id: 'lvm3',
    name: 'LVM3 / GSLV Mk III',
    status: 'Active',
    payloadLEO: '10,000 kg',
    payloadGTO: '4,000 kg',
    stages: 3,
    height: '43.5 m',
    liftOffMass: '640 t',
    launchesCount: '7',
    successRate: '100%',
    description: 'ISRO\'s heaviest and most powerful active launch vehicle. Lovingly dubbed "Fat Boy" or "Bahubali", LVM3 successfully launched Chandrayaan-2, Chandrayaan-3, and OneWeb constellations. It is also the designated launcher for Gaganyaan.',
    image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=600&auto=format&fit=crop',
    specs: {
      'Boosters': '2 x S200 Solid Rocket Boosters (largest solids)',
      'Core Stage': 'L110 Liquid Core Stage (twin Vikas engines)',
      'Upper Stage': 'C25 Cryogenic Stage (high thrust)',
      'Success Record': 'Perfect 100%'
    }
  },
  {
    id: 'sslv',
    name: 'SSLV (Small Satellite Launch Vehicle)',
    status: 'Active',
    payloadLEO: '500 kg',
    payloadGTO: 'N/A',
    stages: 3,
    height: '34 m',
    liftOffMass: '120 t',
    launchesCount: '3',
    successRate: '67%',
    description: 'Specifically engineered for the commercial market to offer low-cost, quick-turnaround launch access for nano, micro, and mini satellites.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop',
    specs: {
      'Propulsion': 'Three solid propulsion stages and a liquid Velocity Trimming Module (VTM)',
      'Turnaround Time': 'Just 72 hours with only 6 people',
      'Cost': 'Fraction of a traditional rocket'
    }
  }
];

export const satellites: Satellite[] = [
  {
    id: 'gsat-24',
    name: 'GSAT-24',
    category: 'Communication',
    launchDate: 'June 22, 2022',
    status: 'Active',
    purpose: 'DTH services and high-throughput connectivity across India.',
    description: 'A 24-Ku band communication satellite launched commercially by NewSpace India Limited (NSIL) to cater to Tata Play\'s pan-India DTH requirements.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'irnss-1a',
    name: 'IRNSS-1A (NavIC)',
    category: 'Navigation',
    launchDate: 'July 1, 2013',
    status: 'Decommissioned',
    purpose: 'Provide highly accurate position, velocity, and timing services.',
    description: 'The first satellite of the Indian Regional Navigation Satellite System (IRNSS), which provides independent GPS-like coverage over India and 1500 km around it.',
    image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'cartosat-3',
    name: 'Cartosat-3',
    category: 'Earth Observation',
    launchDate: 'November 27, 2019',
    status: 'Active',
    purpose: 'High-resolution urban planning, coastal land use, and defense mapping.',
    description: 'An advanced agile satellite with a spatial resolution of 25 cm, among the highest-resolution civilian earth observation imaging systems ever deployed.',
    image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'insat-3ds',
    name: 'INSAT-3DS',
    category: 'Weather',
    launchDate: 'February 17, 2024',
    status: 'Active',
    purpose: 'Meteorological monitoring, ocean observation, and weather forecasting.',
    description: 'A state-of-the-art meteorological satellite funded entirely by the Ministry of Earth Sciences. Launched via GSLV-F14 to enhance extreme weather forecasting.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'astrosat',
    name: 'Astrosat',
    category: 'Scientific',
    launchDate: 'September 28, 2015',
    status: 'Active',
    purpose: 'Multi-wavelength astronomy studying black holes and cosmic rays.',
    description: 'India\'s first dedicated multi-wavelength space telescope. It studies astronomical sources in X-ray, optical, and UV bands simultaneously.',
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=600&auto=format&fit=crop'
  }
];

export const centres: Centre[] = [
  {
    id: 'hq',
    name: 'ISRO Headquarters (Antariksh Bhavan)',
    abbreviation: 'ISRO HQ',
    location: 'Bengaluru, Karnataka',
    latitude: 50, // Approx Y grid coordinate (0 to 100 on standard visual map)
    longitude: 43, // Approx X grid coordinate (0 to 100)
    responsibilities: [
      'Coordination of overall Indian space activities.',
      'Formulating budgets, policies, and managing international relations.',
      'Hosting the office of the Chairman of ISRO.'
    ],
    achievements: [
      'Oversees all commercial, academic, and scientific wings of the agency.',
      'Headquarters for NSIL (commercial) and IN-SPACe (private promoter).'
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'vssc',
    name: 'Vikram Sarabhai Space Centre',
    abbreviation: 'VSSC',
    location: 'Thiruvananthapuram, Kerala',
    latitude: 78,
    longitude: 41,
    responsibilities: [
      'Design and development of launch vehicles (PSLV, GSLV, LVM3, SSLV).',
      'Solid rocket motor formulation and aerodynamics research.'
    ],
    achievements: [
      'Developed SLV-3, ASLV, and the operational PSLV/GSLV family.',
      'Key developer of RLV-TD (Reusable Launch Vehicle) and crew escape modules.'
    ],
    image: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'ursc',
    name: 'U R Rao Satellite Centre',
    abbreviation: 'URSC',
    location: 'Bengaluru, Karnataka',
    latitude: 52,
    longitude: 44,
    responsibilities: [
      'Design, testing, and integration of all Indian satellites.',
      'Research into advanced satellite communications and power systems.'
    ],
    achievements: [
      'Built India\'s first satellite Aryabhata in 1975.',
      'Engineered Chandrayaan, Mangalyaan, and Aditya spacecraft platforms.'
    ],
    image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'sdsc',
    name: 'Satish Dhawan Space Centre (SHAR)',
    abbreviation: 'SDSC SHAR',
    location: 'Sriharikota, Andhra Pradesh',
    latitude: 55,
    longitude: 48,
    responsibilities: [
      'Main spaceport of India with state-of-the-art launchpads.',
      'Solid propellant processing and launch vehicle tracking systems.'
    ],
    achievements: [
      'Successfully tracked and launched all national lunar and interplanetary flights.',
      'Houses the world\'s largest solid propellant mixing facilities.'
    ],
    image: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'sac',
    name: 'Space Applications Centre',
    abbreviation: 'SAC',
    location: 'Ahmedabad, Gujarat',
    latitude: 38,
    longitude: 25,
    responsibilities: [
      'Development of satellite payloads (sensors, transponders, cameras).',
      'Applications of remote sensing, GIS, and satellite meteorology.'
    ],
    achievements: [
      'Built high-resolution payloads for Cartosat, Oceansat, and Mars Orbiter.',
      'Pioneered telemedicine and tele-education projects in remote villages.'
    ],
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'nrsc',
    name: 'National Remote Sensing Centre',
    abbreviation: 'NRSC',
    location: 'Hyderabad, Telangana',
    latitude: 47,
    longitude: 41,
    responsibilities: [
      'Acquisition and processing of satellite remote sensing data.',
      'Disaster management support and aerial survey activities.'
    ],
    achievements: [
      'Supports the Indian government with real-time flood, cyclone, and forest fire tracking.',
      'Hosts the visual data repository Bhuvan portal.'
    ],
    image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=600&auto=format&fit=crop'
  }
];

export const currentProjects: Project[] = [
  {
    id: 'gaganyaan',
    name: 'Gaganyaan human spaceflight programme',
    status: 'Testing Phase',
    timeline: '2026 – 2027',
    description: 'India\'s first manned spaceflight mission. Gaganyaan will demonstrate indigenous human spaceflight capability by launching a 3-member crew to a 400 km orbit for a 3-day mission and landing them safely back in Indian sea waters.',
    progress: 85,
    objectives: [
      'Design an active, fully integrated Life Support System (ECLSS) for crew cabins.',
      'Develop the Human Rated LVM3 (HLVM3) vehicle with emergency escape routes.',
      'Successfully train astronaut-designates (Gaganauts) in Russia and India.'
    ],
    updates: [
      'Successful test-flight TV-D1 (Test Vehicle Demonstration 1) in late 2023 verifying crew escape safety systems.',
      'Selection of final 4 astronaut-designates from the Indian Air Force announced in 2024.',
      'Upcoming uncrewed test flights carrying Vyommitra, a humanoid robot, scheduled for late 2026.'
    ],
    image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'chandrayaan-4',
    name: 'Chandrayaan-4 (LUPEX)',
    status: 'In Progress',
    timeline: '2028',
    description: 'A joint Lunar Polar Exploration mission (LUPEX) partnered with Japan\'s JAXA. The mission aims to land a heavy rover in the Moon\'s permanently shadowed South Pole region to conduct direct analysis of subsurface water-ice.',
    progress: 40,
    objectives: [
      'Develop a joint landing system (ISRO lander, JAXA rover).',
      'Perform drilling and direct scientific analysis of deep water-ice fields.',
      'Demonstrate survival capability in the extreme 14-day freezing lunar night.'
    ],
    updates: [
      'Mission architecture finalized in late 2024.',
      'Bilateral planning between JAXA and ISRO teams currently in active testing phases.'
    ],
    image: 'https://images.unsplash.com/photo-1608178398319-48f814d0750c?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'venus',
    name: 'Shukrayaan (Venus Orbiter Mission)',
    status: 'Announced',
    timeline: '2028 – 2030',
    description: 'An interplanetary mission to orbit Venus to study its thick atmospheric chemistry, surface geological activity, and interactions with solar wind.',
    progress: 30,
    objectives: [
      'Map the Venusian subsurface using Synthetic Aperture Radar (SAR).',
      'Investigate Venus’ high-pressure sulfur clouds and volcanic anomalies.'
    ],
    updates: [
      'Cabinet approval granted with specific budget allocations in 2025.',
      'Sensor development and orbital path planning underway at SAC Ahmedabad.'
    ],
    image: 'https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?q=80&w=600&auto=format&fit=crop'
  }
];

export const roadmap: RoadmapItem[] = [
  {
    id: 'r1',
    year: '2026',
    missionName: 'Gaganyaan-1 (Uncrewed)',
    description: 'First uncrewed test flight of the Gaganyaan capsule carrying the humanoid robot Vyommitra.',
    type: 'Manned'
  },
  {
    id: 'r2',
    year: '2027',
    missionName: 'Gaganyaan-2 (Crewed)',
    description: 'Historic launch of Indian astronauts into space, placing them in 400km orbit for 3 days.',
    type: 'Manned'
  },
  {
    id: 'r3',
    year: '2028',
    missionName: 'Chandrayaan-4 (Lunar Sample Return)',
    description: 'Joint JAXA-ISRO mission to land, extract lunar soil, and launch it back to Earth.',
    type: 'Lunar'
  },
  {
    id: 'r4',
    year: '2028',
    missionName: 'Venus Orbiter Mission',
    description: 'Exploring the sulfuric atmosphere, sub-surface topography and vulcanism of Venus.',
    type: 'Interplanetary'
  },
  {
    id: 'r5',
    year: '2030',
    missionName: 'Mangalyaan-2 (Mars Lander)',
    description: 'India\'s second mission to Mars, this time featuring a scientific lander to study surface soils.',
    type: 'Interplanetary'
  },
  {
    id: 'r6',
    year: '2035',
    missionName: 'Bharatiya Antariksh Station (BAS)',
    description: 'Assembly and operationalization of India\'s sovereign crewed Space Station in orbit.',
    type: 'Space Station'
  },
  {
    id: 'r7',
    year: '2040',
    missionName: 'Indian Astronaut on the Moon',
    description: 'ISRO\'s ultimate long-term roadmap goal of landing a human astronaut on the lunar surface.',
    type: 'Manned'
  }
];

export const defaultQuizzes: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'In which year was the Indian Space Research Organisation (ISRO) officially established?',
    options: ['1947', '1962', '1969', '1975'],
    correctAnswer: 2,
    explanation: 'ISRO was formed on August 15, 1969, superseding the previous INCOSPAR committee.'
  },
  {
    id: 'q2',
    question: 'Who is recognized as the "Father of the Indian Space Programme"?',
    options: ['Dr. A. P. J. Abdul Kalam', 'Dr. Vikram Sarabhai', 'Prof. Satish Dhawan', 'Prof. U. R. Rao'],
    correctAnswer: 1,
    explanation: 'Dr. Vikram Sarabhai established the foundational structures of space sciences in India, leading to ISRO.'
  },
  {
    id: 'q3',
    question: 'Which launch vehicle is famously known as the "Workhorse of ISRO"?',
    options: ['SLV-3', 'ASLV', 'PSLV', 'GSLV'],
    correctAnswer: 2,
    explanation: 'PSLV earned its workhorse reputation with over 60 launches, demonstrating extreme reliability and versatility.'
  },
  {
    id: 'q4',
    question: 'What crucial discovery was made by India\'s maiden lunar mission, Chandrayaan-1?',
    options: ['Liquid water oceans', 'Water molecules on lunar soil', 'Helium-3 deposits', 'A hidden lunar biosphere'],
    correctAnswer: 1,
    explanation: 'Chandrayaan-1\'s Moon Mineralogy Mapper instrument detected hydroxyl/water-ice molecules on the Moon\'s surface.'
  },
  {
    id: 'q5',
    question: 'Where is the primary satellite launch spaceport of ISRO located?',
    options: ['Thiruvananthapuram, Kerala', 'Sriharikota, Andhra Pradesh', 'Ahmedabad, Gujarat', 'Bengaluru, Karnataka'],
    correctAnswer: 1,
    explanation: 'Satish Dhawan Space Centre (SHAR) is located in Sriharikota, Andhra Pradesh, and is India\'s primary space launch site.'
  },
  {
    id: 'q6',
    question: 'Which planet did ISRO orbit successfully on its very first try in 2014?',
    options: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
    correctAnswer: 1,
    explanation: 'ISRO successfully entered Martian orbit on September 24, 2014 with the Mars Orbiter Mission (MOM/Mangalyaan), achieving a historic first-attempt success.'
  }
];
