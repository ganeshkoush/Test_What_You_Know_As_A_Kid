/**
 * Quest Learning Adventure - Core Game Engine
 * Features: 56 categories (15 MCQs each = 840 total questions), Custom Web Audio Synth,
 * 4 Themes, 4 Modes, Dual-Adapter Auth, Daily Streaks, Daily Missions, Boss Battles,
 * Achievements, & Sequential Unlocks.
 */

// --- DUAL MODE AUTH ADAPTER CONFIG ---
const USE_FIREBASE = false;
const FIREBASE_CONFIG = {};

const MOCK_STORAGE_KEY_USERS = "qla_mock_users";
const MOCK_STORAGE_KEY_CURRENT = "qla_mock_current_user";

const AVATARS = ["🧙‍♂️", "🥷", "🧑‍🚀", "🤖", "🐯", "🦄", "🦊", "🦁", "👑", "🦸‍♂️", "🧝‍♂️", "🧚‍♀️", "🐼", "🐨", "🦖", "🛸"];

// --- 840 MULTIPLE CHOICE QUESTIONS DATABASE ---
const QUEST_DATABASE = {
  // === LEARNING / KIDS QUESTS (20 Categories) ===
  vehicles: [
    { q: "Which vehicle flies in the sky?", a: ["Car", "Bicycle", "Airplane", "Bus"], c: 2 },
    { q: "What vehicle runs on metal tracks?", a: ["Train", "Motorcycle", "Helicopter", "Submarine"], c: 0 },
    { q: "Which vehicle moves underwater?", a: ["Boat", "Submarine", "Rocket", "Truck"], c: 1 },
    { q: "What do you use to paddle on water?", a: ["Car", "Canoe", "Airplane", "Train"], c: 1 },
    { q: "Which vehicle has only two wheels?", a: ["Bicycle", "Car", "Bus", "Van"], c: 0 },
    { q: "What vehicle is used by astronauts to go to space?", a: ["Helicopter", "Rocket", "Jet", "Hot Air Balloon"], c: 1 },
    { q: "What vehicle is yellow and carries kids to school?", a: ["Taxi", "Police Car", "School Bus", "Ambulance"], c: 2 },
    { q: "Which of these has no engine and relies on wind?", a: ["Sailboat", "Speedboat", "Cruise Ship", "Submarine"], c: 0 },
    { q: "What vehicle is used by firefighters to extinguish fires?", a: ["Ambulance", "Police Car", "Fire Truck", "Mail Truck"], c: 2 },
    { q: "Which vehicle is best for carrying massive piles of dirt?", a: ["Sedan", "Dump Truck", "Scooter", "Bicycle"], c: 1 },
    { q: "What vehicle flies and can hover in one spot?", a: ["Airplane", "Glider", "Helicopter", "Jet"], c: 2 },
    { q: "What vehicle has tracks instead of wheels to move on snow?", a: ["Snowmobile", "Bicycle", "Skateboard", "Tractor"], c: 0 },
    { q: "Which vehicle is used to rescue sick people?", a: ["Ambulance", "Fire Truck", "Bus", "Taxi"], c: 0 },
    { q: "What do we call a small two-wheeled vehicle with a motor?", a: ["Scooter", "Tractor", "Canoe", "Truck"], c: 0 },
    { q: "Which vehicle helps farmers harvest crops?", a: ["Tractor", "Race Car", "Tram", "Subway"], c: 0 }
  ],
  countries: [
    { q: "Which country is home to the Pyramids of Giza?", a: ["Mexico", "Egypt", "India", "China"], c: 1 },
    { q: "In which country can you visit the Eiffel Tower?", a: ["France", "Italy", "Spain", "Germany"], c: 0 },
    { q: "Which country is famous for sushi and cherry blossoms?", a: ["China", "South Korea", "Japan", "Thailand"], c: 2 },
    { q: "In which country is the Taj Mahal located?", a: ["India", "Pakistan", "Nepal", "Bangladesh"], c: 0 },
    { q: "Which country is also a continent, home to kangaroos?", a: ["New Zealand", "Australia", "South Africa", "Brazil"], c: 1 },
    { q: "In which country is the ancient Colosseum?", a: ["Greece", "Italy", "Turkey", "Egypt"], c: 1 },
    { q: "Which country is the largest in South America?", a: ["Argentina", "Peru", "Colombia", "Brazil"], c: 3 },
    { q: "Which country is famous for maple syrup and hockey?", a: ["USA", "Canada", "Greenland", "Sweden"], c: 1 },
    { q: "Which country is known for the Great Wall?", a: ["China", "Mongolia", "Russia", "Vietnam"], c: 0 },
    { q: "Where did the Olympic Games originate?", a: ["Italy", "Egypt", "Greece", "United Kingdom"], c: 2 },
    { q: "Which island country is famous for the Statue of Liberty?", a: ["UK", "USA", "France", "Japan"], c: 1 },
    { q: "Which country is shaped like a boot?", a: ["Spain", "Italy", "Greece", "Portugal"], c: 1 },
    { q: "Which country is famous for its chocolate, watches, and Alps?", a: ["Switzerland", "Belgium", "Austria", "Sweden"], c: 0 },
    { q: "In which country can you visit the ancient ruins of Machu Picchu?", a: ["Chile", "Mexico", "Peru", "Ecuador"], c: 2 },
    { q: "Which country is famous for wind mills and tulips?", a: ["Denmark", "Netherlands", "Norway", "Germany"], c: 1 }
  ],
  space: [
    { q: "Which is the closest star to Earth?", a: ["Proxima Centauri", "Polaris", "The Sun", "Sirius"], c: 2 },
    { q: "Which planet is known as the Red Planet?", a: ["Venus", "Mars", "Jupiter", "Saturn"], c: 1 },
    { q: "What is the largest planet in our solar system?", a: ["Saturn", "Uranus", "Neptune", "Jupiter"], c: 3 },
    { q: "Which planet is famous for its beautiful rings?", a: ["Mars", "Saturn", "Jupiter", "Neptune"], c: 1 },
    { q: "Which is the smallest planet in our solar system?", a: ["Mars", "Mercury", "Venus", "Pluto"], c: 1 },
    { q: "What force keeps us on the ground and planets in orbit?", a: ["Magnetism", "Gravity", "Friction", "Wind"], c: 1 },
    { q: "What is the name of our galaxy?", a: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"], c: 1 },
    { q: "Who was the first human to step on the Moon?", a: ["Yuri Gagarin", "Buzz Aldrin", "Neil Armstrong", "John Glenn"], c: 2 },
    { q: "Which planet is closest to the Sun?", a: ["Mercury", "Venus", "Earth", "Mars"], c: 0 },
    { q: "What do we call a rocky body that flies through space?", a: ["Planet", "Star", "Asteroid", "Black Hole"], c: 2 },
    { q: "Which planet is the hottest in our solar system?", a: ["Mercury", "Venus", "Mars", "Jupiter"], c: 1 },
    { q: "How many planets are in our solar system?", a: ["7", "8", "9", "10"], c: 1 },
    { q: "What do we call a star that explodes?", a: ["Supernova", "Nebula", "Black Hole", "Red Giant"], c: 0 },
    { q: "Which planet rotates on its side?", a: ["Saturn", "Jupiter", "Uranus", "Neptune"], c: 2 },
    { q: "What is the shape of planet orbits around the sun?", a: ["Perfect Circle", "Oval / Ellipse", "Square", "Straight Line"], c: 1 }
  ],
  dinosaurs: [
    { q: "Which dinosaur was the giant 'King of the Tyrant Lizards'?", a: ["Triceratops", "Stegosaurus", "Tyrannosaurus Rex", "Velociraptor"], c: 2 },
    { q: "Which dinosaur had three horns on its face?", a: ["Velociraptor", "Triceratops", "Brachiosaurus", "Ankylosaurus"], c: 1 },
    { q: "Which dinosaur was famous for the plates on its back and spikes on its tail?", a: ["Stegosaurus", "Diplodocus", "Spinosaurus", "Iguanodon"], c: 0 },
    { q: "What did herbivores dinosaurs eat?", a: ["Meat", "Fish", "Plants", "Insects"], c: 2 },
    { q: "Which dinosaur had an extremely long neck to eat leaves from high trees?", a: ["Velociraptor", "Brachiosaurus", "Allosaurus", "Pterodactyl"], c: 1 },
    { q: "What happened to the dinosaurs 66 million years ago?", a: ["They migrated", "They went extinct", "They hid in caves", "They learned to swim"], c: 1 },
    { q: "What flying reptile lived at the same time as dinosaurs?", a: ["Pterodactyl", "Spinosaurus", "Megalodon", "Plesiosaur"], c: 0 },
    { q: "Which dinosaur had a large sail on its back and ate fish?", a: ["Tyrannosaurus Rex", "Spinosaurus", "Stegosaurus", "Velociraptor"], c: 1 },
    { q: "What do we call scientists who study dinosaur fossils?", a: ["Archaeologists", "Paleontologists", "Geologists", "Astronomers"], c: 1 },
    { q: "What did carnivorous dinosaurs eat?", a: ["Plants", "Meat", "Rocks", "Leaves"], c: 1 },
    { q: "Which of these dinosaurs was small, quick, and had feathers?", a: ["Velociraptor", "Diplodocus", "Brachiosaurus", "Triceratops"], c: 0 },
    { q: "How did dinosaurs reproduce?", a: ["Giving live birth", "Laying eggs", "Splitting in two", "From seeds"], c: 1 },
    { q: "Which dinosaur had an armored club tail?", a: ["Ankylosaurus", "Stegosaurus", "Allosaurus", "Iguanodon"], c: 0 },
    { q: "Where are dinosaur fossils found?", a: ["Only in America", "Only in Europe", "Every Continent", "Only in Africa"], c: 2 },
    { q: "Which dinosaur was the longest, stretching up to 100 feet?", a: ["Tyrannosaurus", "Diplodocus", "Velociraptor", "Ankylosaurus"], c: 1 }
  ],
  places: [
    { q: "Where can you go to read and borrow books?", a: ["Gym", "Supermarket", "Library", "Cinema"], c: 2 },
    { q: "Where do you go to board an airplane?", a: ["Bus Station", "Airport", "Train Station", "Harbor"], c: 1 },
    { q: "Where do you go when you are very sick?", a: ["School", "Restaurant", "Hospital", "Museum"], c: 2 },
    { q: "Where can you go to see lions, giraffes, and monkeys?", a: ["Park", "Zoo", "Aquarium", "Farm"], c: 1 },
    { q: "Which place is designed to display historical art and skeletons?", a: ["Library", "Museum", "Theater", "Mall"], c: 1 },
    { q: "Where do children go to learn and study?", a: ["Office", "Playground", "School", "Store"], c: 2 },
    { q: "Where can you buy fresh bread and pastries?", a: ["Butcher", "Bakery", "Pharmacy", "Florist"], c: 1 },
    { q: "Where can you go to send a letter or parcel?", a: ["Bank", "Post Office", "Police Station", "Library"], c: 1 },
    { q: "Where do you go to buy groceries and vegetables?", a: ["Supermarket", "Gym", "Toy Store", "Hotel"], c: 0 },
    { q: "Which place has sand, waves, and seashells?", a: ["Forest", "Beach", "Mountain", "Desert"], c: 1 },
    { q: "Where do you go to watch a movie on a giant screen?", a: ["Theater", "Cinema", "Museum", "Arcade"], c: 1 },
    { q: "Where does the president or prime minister of a country work?", a: ["Parliament / Capital", "School", "Hospital", "Stadium"], c: 0 },
    { q: "Where do you go to watch a live soccer or baseball game?", a: ["Gym", "Stadium", "Park", "Cinema"], c: 1 },
    { q: "Where can you go to get money or deposit check?", a: ["Bank", "Post Office", "Supermarket", "Police Station"], c: 0 },
    { q: "Where can you go to play on swings and slides?", a: ["Library", "Office", "Playground", "Airport"], c: 2 }
  ],
  sea_creatures: [
    { q: "Which sea creature is known as the smartest and loves jumping?", a: ["Shark", "Jellyfish", "Dolphin", "Crab"], c: 2 },
    { q: "Which is the largest animal ever to live on Earth?", a: ["Blue Whale", "Megalodon", "Elephant", "Giant Squid"], c: 0 },
    { q: "How many arms does an octopus have?", a: ["6", "8", "10", "12"], c: 1 },
    { q: "Which sea creature has sharp teeth and is a top predator?", a: ["Clownfish", "Shark", "Sea Turtle", "Starfish"], c: 1 },
    { q: "What sea creature is shaped like a star?", a: ["Starfish", "Jellyfish", "Sea Urchin", "Stingray"], c: 0 },
    { q: "Which sea creature lives in a shell and walks sideways?", a: ["Lobster", "Crab", "Shrimp", "Clam"], c: 1 },
    { q: "What sea creature looks like a horse and males carry the eggs?", a: ["Seahorse", "Sea Dragon", "Walrus", "Manatee"], c: 0 },
    { q: "Which creature has a soft umbrella body and stinging tentacles?", a: ["Jellyfish", "Octopus", "Sea Cucumber", "Squid"], c: 0 },
    { q: "What sea animal is known for migrating long distances and has a hard shell?", a: ["Sea Turtle", "Seal", "Dolphin", "Otter"], c: 0 },
    { q: "Which small bright orange fish lives among stinging anemones?", a: ["Goldfish", "Clownfish", "Angelfish", "Pufferfish"], c: 1 },
    { q: "Which sea mammal has long tusks and loves cold Arctic ice?", a: ["Walrus", "Dolphin", "Manatee", "Whale"], c: 0 },
    { q: "What sea creature can puff up into a spiky ball when scared?", a: ["Swordfish", "Pufferfish", "Starfish", "Jellyfish"], c: 1 },
    { q: "Which deep-sea squid can grow up to 40 feet long?", a: ["Cuttlefish", "Giant Squid", "Nautilus", "Octopus"], c: 1 },
    { q: "What gives coral reefs their vibrant colors?", a: ["Colored rocks", "Tiny algae", "Plastic", "Sunlight reflection"], c: 1 },
    { q: "Which marine creature is a mammal, warm-blooded, and breathes air?", a: ["Shark", "Whale", "Tuna", "Salmon"], c: 1 }
  ],
  birds: [
    { q: "Which bird can mimic human speech?", a: ["Eagle", "Parrot", "Pigeon", "Owl"], c: 1 },
    { q: "Which bird is flightless but can run exceptionally fast?", a: ["Ostrich", "Penguin", "Sparrow", "Eagle"], c: 0 },
    { q: "Which bird is active at night and has excellent hearing?", a: ["Hawk", "Owl", "Crow", "Flamingo"], c: 1 },
    { q: "Which bird has a beautiful blue-green tail it opens like a fan?", a: ["Swan", "Peacock", "Parrot", "Pelican"], c: 1 },
    { q: "Which tiny bird can fly backwards?", a: ["Sparrow", "Hummingbird", "Robin", "Finched"], c: 1 },
    { q: "Which bird is the symbol of peace?", a: ["Eagle", "Dove", "Raven", "Falcon"], c: 1 },
    { q: "Which bird has a giant pouch beak to scoop up fish?", a: ["Pelican", "Seagull", "Woodpecker", "Toucan"], c: 0 },
    { q: "Which bird is a top predator with incredibly sharp eyesight?", a: ["Eagle", "Pigeon", "Robin", "Duck"], c: 0 },
    { q: "Which pink bird stands on one leg in shallow waters?", a: ["Stork", "Flamingo", "Swan", "Heron"], c: 1 },
    { q: "Which bird drills holes into trees to find insects?", a: ["Woodpecker", "Crow", "Sparrow", "Eagle"], c: 0 },
    { q: "Which bird swims in water, has webbed feet, and says 'quack'?", a: ["Goose", "Swan", "Duck", "Seagull"], c: 2 },
    { q: "Which bird lives in the cold Antarctic and swims instead of flying?", a: ["Ostrich", "Penguin", "Puffin", "Albatross"], c: 1 },
    { q: "Which bird has a massive colorful curved beak and lives in rainforests?", a: ["Toucan", "Macaw", "Parrot", "Hornbill"], c: 0 },
    { q: "Which bird has the largest wingspan and flies over oceans for days?", a: ["Albatross", "Eagle", "Falcon", "Hawk"], c: 0 },
    { q: "What are bird feathers made of?", a: ["Hair", "Keratin", "Scales", "Cotton"], c: 1 }
  ],
  insects: [
    { q: "Which insect makes sweet honey?", a: ["Ant", "Bee", "Butterfly", "Mosquito"], c: 1 },
    { q: "Which insect undergoes a stunning change from a caterpillar?", a: ["Moth", "Ladybug", "Butterfly", "Beetle"], c: 2 },
    { q: "Which insect can carry up to 50 times its own body weight?", a: ["Ant", "Fly", "Grasshopper", "Spider"], c: 0 },
    { q: "Which red insect has black spots on its round shell?", a: ["Beetle", "Ladybug", "Cockroach", "Bee"], c: 1 },
    { q: "Which insect is famous for jumping very high and chirping?", a: ["Ant", "Grasshopper", "Caterpillar", "Fly"], c: 1 },
    { q: "Which insect lights up at night to find partners?", a: ["Moth", "Firefly", "Mosquito", "Cicada"], c: 1 },
    { q: "Which insect makes a high-pitched buzz and bites to drink blood?", a: ["Flea", "Mosquito", "Wasp", "Fly"], c: 1 },
    { q: "How many legs do all adult insects have?", a: ["4", "6", "8", "10"], c: 1 },
    { q: "Which insect can rub its wings together to make a loud buzzing sound in summer?", a: ["Cicada", "Bee", "Fly", "Dragonfly"], c: 0 },
    { q: "Which green insect looks like a leaf or stem and stands like it's praying?", a: ["Praying Mantis", "Grasshopper", "Stick Insect", "Beetle"], c: 0 },
    { q: "Which insect has large, clear wings and eats mosquitoes mid-air?", a: ["Dragonfly", "Butterfly", "Moth", "Wasp"], c: 0 },
    { q: "What do we call the silk nest a caterpillar makes to transform?", a: ["Shell", "Cocoon / Chrysalis", "Hive", "Web"], c: 1 },
    { q: "Which insect lives in large underground colonies with a Queen?", a: ["Ant", "Bee", "Termite", "All of these"], c: 3 },
    { q: "What is the hard outer skeleton of an insect called?", a: ["Shell", "Exoskeleton", "Bone", "Skin"], c: 1 },
    { q: "Which insect is attracted to lights at night and looks like a brown butterfly?", a: ["Moth", "Cicada", "Ladybug", "Wasp"], c: 0 }
  ],
  weather: [
    { q: "What do we call frozen ice crystals that fall from the sky?", a: ["Rain", "Snow", "Hail", "Dew"], c: 1 },
    { q: "What causes wind?", a: ["Tree waving", "Differences in air pressure", "Ocean waves", "Clouds spinning"], c: 1 },
    { q: "What color is a lightning bolt usually seen as?", a: ["Green", "White/Blue-Purple", "Red", "Yellow"], c: 1 },
    { q: "What instrument is used to measure air temperature?", a: ["Barometer", "Thermometer", "Anemometer", "Rain Gauge"], c: 1 },
    { q: "What beautiful light arch forms when sunlight shines through raindrops?", a: ["Aurora", "Rainbow", "Lightning", "Halo"], c: 1 },
    { q: "What do we call a violent spinning funnel of wind?", a: ["Hurricane", "Tornado", "Blizzard", "Monsoon"], c: 1 },
    { q: "Which clouds look like giant fluffy cotton balls?", a: ["Stratus", "Cumulus", "Cirrus", "Nimbus"], c: 1 },
    { q: "What is a major storm forming over warm tropical oceans called?", a: ["Tornado", "Hurricane / Cyclone", "Blizzard", "Gale"], c: 1 },
    { q: "What do we call thick clouds that form very close to the ground?", a: ["Rain", "Fog", "Snow", "Frost"], c: 1 },
    { q: "What falls from the sky during a thunderstorm in frozen hard lumps?", a: ["Snow", "Hail", "Rain", "Sleet"], c: 1 },
    { q: "What causes thunder?", a: ["Clouds colliding", "Rapid expansion of air from lightning", "Wind whistling", "Ocean tides"], c: 1 },
    { q: "What season has the hot weather and longest days?", a: ["Spring", "Summer", "Autumn", "Winter"], c: 1 },
    { q: "What is the science of studying and predicting weather called?", a: ["Geology", "Astronomy", "Meteorology", "Biology"], c: 2 },
    { q: "What gas makes up most of Earth's atmosphere?", a: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], c: 2 },
    { q: "What do we call a long period without any rain?", a: ["Flood", "Drought", "Blizzard", "Monsoon"], c: 1 }
  ],
  time: [
    { q: "How many hours are in one full day?", a: ["12", "24", "60", "365"], c: 1 },
    { q: "How many days are in a standard year?", a: ["30", "100", "365", "366"], c: 2 },
    { q: "How many days are in a leap year?", a: ["364", "365", "366", "367"], c: 2 },
    { q: "How many minutes are in one hour?", a: ["24", "50", "60", "100"], c: 2 },
    { q: "How many seconds are in one minute?", a: ["30", "60", "100", "120"], c: 1 },
    { q: "What month has only 28 or 29 days?", a: ["January", "February", "March", "December"], c: 1 },
    { q: "How many months are in a year?", a: ["10", "12", "24", "52"], c: 1 },
    { q: "How many weeks are in one year?", a: ["12", "30", "52", "365"], c: 2 },
    { q: "What does A.M. stand for in time telling?", a: ["After Midday", "Ante Meridiem", "Always Morning", "After Midnight"], c: 1 },
    { q: "What does P.M. stand for?", a: ["Post Meridiem", "Past Morning", "Prior Midday", "Phone Message"], c: 0 },
    { q: "How many days are in a week?", a: ["5", "7", "10", "12"], c: 1 },
    { q: "On a clock, what does the short hand show?", a: ["Seconds", "Minutes", "Hours", "Days"], c: 2 },
    { q: "What do we call a period of 100 years?", a: ["Decade", "Century", "Millennium", "Era"], c: 1 },
    { q: "How many days are usually in July?", a: ["28", "29", "30", "31"], c: 3 },
    { q: "What do we call a period of 10 years?", a: ["Century", "Decade", "Millennium", "Score"], c: 1 }
  ],
  history: [
    { q: "Who was the first president of the United States?", a: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], c: 2 },
    { q: "Which ancient civilization built the Colosseum in Rome?", a: ["Greeks", "Egyptians", "Romans", "Aztecs"], c: 2 },
    { q: "What was the name of the famous ship that sank in 1912?", a: ["Mayflower", "Titanic", "Santa Maria", "Queen Mary"], c: 1 },
    { q: "Who wrote the play 'Romeo and Juliet'?", a: ["Mark Twain", "Charles Dickens", "William Shakespeare", "Jane Austen"], c: 2 },
    { q: "Which queen ruled Egypt and was famous for her beauty and intellect?", a: ["Nefertiti", "Cleopatra", "Hatshepsut", "Athena"], c: 1 },
    { q: "Who was famous for discovering gravity when an apple fell on his head?", a: ["Albert Einstein", "Galileo Galilei", "Isaac Newton", "Charles Darwin"], c: 2 },
    { q: "What country gifted the Statue of Liberty to the United States?", a: ["United Kingdom", "France", "Germany", "Italy"], c: 1 },
    { q: "Who was the first woman to fly solo across the Atlantic Ocean?", a: ["Amelia Earhart", "Sally Ride", "Marie Curie", "Rosa Parks"], c: 0 },
    { q: "What ancient civilization used hieroglyphics as a writing system?", a: ["Romans", "Greeks", "Egyptians", "Maya"], c: 2 },
    { q: "Who is famous for painting the ceiling of the Sistine Chapel?", a: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"], c: 1 },
    { q: "In which war did the United States fight against itself?", a: ["World War I", "Revolutionary War", "Civil War", "World War II"], c: 2 },
    { q: "Who was the famous civil rights leader who gave the 'I Have a Dream' speech?", a: ["Malcolm X", "Martin Luther King Jr.", "Nelson Mandela", "John F. Kennedy"], c: 1 },
    { q: "What is the ancient Greek city famous for its martial prowess and warriors?", a: ["Athens", "Sparta", "Thebes", "Troy"], c: 1 },
    { q: "Which famous Italian explorer sailed the ocean blue in 1492?", a: ["Marco Polo", "Amerigo Vespucci", "Christopher Columbus", "Ferdinand Magellan"], c: 2 },
    { q: "What was the system of visual communication using clay tablets in Mesopotamia?", a: ["Hieroglyphics", "Cuneiform", "Alphabet", "Runes"], c: 1 }
  ],
  body: [
    { q: "Which organ pumps blood around your body?", a: ["Lungs", "Brain", "Heart", "Stomach"], c: 2 },
    { q: "What is the hardest substance in the human body?", a: ["Bones", "Tooth Enamel", "Skull", "Fingernails"], c: 1 },
    { q: "Which organ helps us breathe oxygen from the air?", a: ["Heart", "Lungs", "Liver", "Kidneys"], c: 1 },
    { q: "What is the largest organ of the human body?", a: ["Brain", "Skin", "Lungs", "Liver"], c: 1 },
    { q: "How many senses do humans typically use to experience the world?", a: ["3", "4", "5", "6"], c: 2 },
    { q: "Which bone protects your brain?", a: ["Ribcage", "Spine", "Skull", "Pelvis"], c: 2 },
    { q: "What gives our skin and hair its color?", a: ["Melanin", "Keratin", "Chlorophyll", "Calcium"], c: 0 },
    { q: "Which organ filters waste from our blood and makes urine?", a: ["Lungs", "Kidneys", "Stomach", "Heart"], c: 1 },
    { q: "What is the main control center of the human body?", a: ["Heart", "Brain", "Lungs", "Spine"], c: 1 },
    { q: "What is the red liquid that carries oxygen through your veins?", a: ["Water", "Plasma", "Blood", "Lymph"], c: 2 },
    { q: "Which system helps you digest food and get energy?", a: ["Nervous", "Respiratory", "Digestive", "Circulatory"], c: 2 },
    { q: "How many bones are in a fully grown adult human?", a: ["106", "206", "306", "406"], c: 1 },
    { q: "Which part of your eye detects light and color?", a: ["Lens", "Pupil", "Retina", "Iris"], c: 2 },
    { q: "What connects your muscles to your bones?", a: ["Tendons", "Ligaments", "Cartilage", "Veins"], c: 0 },
    { q: "What do we call the tiny organisms that live inside us and help digest food?", a: ["Viruses", "Bacteria", "Fungi", "Parasites"], c: 1 }
  ],
  plants: [
    { q: "What green chemical in leaves absorbs light for energy?", a: ["Melanin", "Chlorophyll", "Keratin", "Carotene"], c: 1 },
    { q: "What do plants absorb from the soil through their roots?", a: ["Oxygen", "Water and Minerals", "Sunlight", "Carbon Dioxide"], c: 1 },
    { q: "What gas do plants release into the air that humans need to breathe?", a: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Helium"], c: 2 },
    { q: "What is the main process plants use to make their own food?", a: ["Respiration", "Photosynthesis", "Pollination", "Germination"], c: 1 },
    { q: "Which part of the plant holds it upright and carries water to leaves?", a: ["Root", "Stem", "Flower", "Seed"], c: 1 },
    { q: "What do we call a baby plant that is just starting to grow from a seed?", a: ["Sapling", "Sprout / Seedling", "Bush", "Spore"], c: 1 },
    { q: "Which insect is famous for transferring pollen between flowers?", a: ["Ant", "Bee", "Mosquito", "Spider"], c: 1 },
    { q: "What is the tallest type of grass in the world?", a: ["Wheat", "Bamboo", "Sugarcane", "Rice"], c: 1 },
    { q: "Which flower turns its head to follow the sun across the sky?", a: ["Rose", "Tulip", "Sunflower", "Daisy"], c: 2 },
    { q: "What is the hard, protective outer layer of a tree trunk called?", a: ["Skin", "Bark", "Shell", "Leaf"], c: 1 },
    { q: "What do we call plants that grow in extremely dry deserts and have needles?", a: ["Ferns", "Cacti", "Mosses", "Pines"], c: 1 },
    { q: "What is the sweet liquid flowers produce to attract insects?", a: ["Sap", "Nectar", "Honey", "Syrup"], c: 1 },
    { q: "Which of these plants eats insects to get extra nutrients?", a: ["Fern", "Venus Flytrap", "Rose", "Maple"], c: 1 },
    { q: "What do deciduous trees do in the autumn season?", a: ["Grow flowers", "Shed their leaves", "Grow fruits", "Die"], c: 1 },
    { q: "What is the study of plants called?", a: ["Zoology", "Botany", "Geology", "Meteorology"], c: 1 }
  ],
  safety: [
    { q: "What is the standard emergency phone number in the US?", a: ["911", "411", "0", "111"], c: 0 },
    { q: "What should you do if your clothes catch fire?", a: ["Run and scream", "Stop, Drop, and Roll", "Pour oil", "Hide under a blanket"], c: 1 },
    { q: "What color on a traffic light means STOP?", a: ["Green", "Yellow", "Red", "Blue"], c: 2 },
    { q: "What color means GO?", a: ["Red", "Yellow", "Green", "White"], c: 2 },
    { q: "What color warns you to slow down or prepare to stop?", a: ["Red", "Blue", "Yellow", "Green"], c: 2 },
    { q: "What is the safest place to cross a busy street?", a: ["Anywhere", "Between parked cars", "At a pedestrian crossing", "At a corner"], c: 2 },
    { q: "What protective gear should you always wear when riding a bicycle?", a: ["Gloves", "Helmet", "Sunglasses", "Boots"], c: 1 },
    { q: "What should you do if an earthquake starts and you are indoors?", a: ["Run outside immediately", "Drop, Cover, and Hold On", "Stand near a window", "Call a friend"], c: 1 },
    { q: "Who should you never share your personal information or passwords with online?", a: ["Your parents", "Your teacher", "Strangers", "Your sibling"], c: 2 },
    { q: "What device detects smoke in a house and sounds a loud alarm?", a: ["Thermometer", "Smoke Detector", "Barometer", "Compass"], c: 1 },
    { q: "What should you do before crossing any street?", a: ["Look left, right, and left again", "Close your eyes and run", "Walk backwards", "Look at your phone"], c: 0 },
    { q: "Who is a safe community helper you can approach if you get lost?", a: ["A stranger", "A police officer or store worker", "Nobody", "Another child"], c: 1 },
    { q: "Why should we never touch electrical outlets or exposed wires?", a: ["They are dirty", "They can cause a dangerous electric shock", "They are hot", "They are sharp"], c: 1 },
    { q: "What is a plan for escaping a building safely during a fire called?", a: ["Treasure map", "Fire Escape Plan", "Weekly schedule", "Game guide"], c: 1 },
    { q: "What should you wear when riding in a car to keep you safe in a crash?", a: ["Helmet", "Seatbelt", "Gloves", "Heavy coat"], c: 1 }
  ],
  jobs: [
    { q: "Who diagnoses and treats illnesses in sick people?", a: ["Teacher", "Doctor", "Pilot", "Chef"], c: 1 },
    { q: "Who flies airplanes and navigates flights across the sky?", a: ["Driver", "Pilot", "Sailor", "Engineer"], c: 1 },
    { q: "Who helps students learn new things at school?", a: ["Librarian", "Teacher", "Coach", "Principal"], c: 1 },
    { q: "Who prepares delicious meals in a restaurant kitchen?", a: ["Waiter", "Chef", "Baker", "Cashier"], c: 1 },
    { q: "Who extinguishes fires and rescues people from burning buildings?", a: ["Police Officer", "Firefighter", "Paramedic", "Soldier"], c: 1 },
    { q: "Who designs blueprints and plans for building houses and bridges?", a: ["Carpenter", "Architect", "Plumber", "Electrician"], c: 1 },
    { q: "Who grows crops and raises animals on a farm?", a: ["Gardener", "Farmer", "Butcher", "Florist"], c: 1 },
    { q: "Who enforces laws and protects the community from danger?", a: ["Judge", "Police Officer", "Lawyer", "Firefighter"], c: 1 },
    { q: "Who repairs leaky pipes and installs sinks and toilets?", a: ["Electrician", "Plumber", "Painter", "Bricklayer"], c: 1 },
    { q: "Who travels into outer space in a rocket ship?", a: ["Pilot", "Astronaut", "Astronomer", "Astrologer"], c: 1 },
    { q: "Who treats sick or injured animals?", a: ["Doctor", "Veterinarian (Vet)", "Biologist", "Farmer"], c: 1 },
    { q: "Who writes computer code to build games and apps?", a: ["Software Engineer", "Writer", "Designer", "Clerk"], c: 0 },
    { q: "Who acts in movies or plays characters on a stage?", a: ["Director", "Actor", "Singer", "Dancer"], c: 1 },
    { q: "Who cuts and styles people's hair in a salon?", a: ["Tailor", "Hairdresser / Barber", "Beautician", "Jeweler"], c: 1 },
    { q: "Who cleans teeth and helps you keep your smile healthy?", a: ["Doctor", "Dentist", "Optometrist", "Pharmacist"], c: 1 }
  ],
  dinosaurs_advanced: [
    { q: "Which geological era is known as the 'Age of Dinosaurs'?", a: ["Paleozoic", "Cenozoic", "Mesozoic", "Precambrian"], c: 2 },
    { q: "Which dinosaur had the largest teeth, measuring up to 12 inches?", a: ["Velociraptor", "Spinosaurus", "Tyrannosaurus Rex", "Giganotosaurus"], c: 2 },
    { q: "What was the largest flying reptile of the Mesozoic era?", a: ["Pterodactyl", "Pteranodon", "Quetzalcoatlus", "Archaeopteryx"], c: 2 },
    { q: "Which dinosaur is famous for having four wings and feathers?", a: ["Velociraptor", "Microraptor", "Archaeopteryx", "Deinonychus"], c: 1 },
    { q: "Which predator dinosaur was actually larger than the T-Rex?", a: ["Allosaurus", "Carnotaurus", "Spinosaurus", "Velociraptor"], c: 2 },
    { q: "What is the earliest known bird-like dinosaur?", a: ["Microraptor", "Archaeopteryx", "Pterodactyl", "Oviraptor"], c: 1 },
    { q: "Which dinosaur had two horns over its eyes and a bull-like face?", a: ["Triceratops", "Carnotaurus", "Ceratosaurus", "Albertosaurus"], c: 1 },
    { q: "What do we call dinosaur footprints preserved in stone?", a: ["Coprolites", "Trace Fossils", "Mold Fossils", "Cast Fossils"], c: 1 },
    { q: "What is fossilized dinosaur poop called?", a: ["Amber", "Coprolite", "Brimstone", "Obsidian"], c: 1 },
    { q: "Which plant-eating dinosaur had a thick skull dome used for head-butting?", a: ["Stegosaurus", "Pachycephalosaurus", "Ankylosaurus", "Parasaurolophus"], c: 1 },
    { q: "Which dinosaur had a long curved hollow crest on its head to make trumpet sounds?", a: ["Triceratops", "Parasaurolophus", "Hadrosaur", "Iguanodon"], c: 1 },
    { q: "What dinosaur group did long-necked giants like Brachiosaurus belong to?", a: ["Theropods", "Sauropods", "Ceratopsians", "Ornithopods"], c: 1 },
    { q: "What dinosaur group did bipedal meat-eaters belong to?", a: ["Sauropods", "Theropods", "Ankylosaurs", "Stegosaurs"], c: 1 },
    { q: "What metal is highly abundant in the rock layer that marks the end of the dinosaurs?", a: ["Iron", "Gold", "Iridium", "Platinum"], c: 2 },
    { q: "Which dinosaur had massive claws on its hands, up to 3 feet long?", a: ["Velociraptor", "Therizinosaurus", "Spinosaurus", "Allosaurus"], c: 1 }
  ],
  geography: [
    { q: "Which is the longest river on planet Earth?", a: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"], c: 1 },
    { q: "Which is the tallest mountain above sea level?", a: ["K2", "Mount Kilimanjaro", "Mount Everest", "Mount Fuji"], c: 2 },
    { q: "What is the largest hot desert in the world?", a: ["Gobi Desert", "Kalahari Desert", "Sahara Desert", "Mojave Desert"], c: 2 },
    { q: "Which continent is home to the Amazon Rainforest?", a: ["Africa", "Asia", "South America", "Australia"], c: 2 },
    { q: "Which country is the largest in the world by land area?", a: ["Canada", "USA", "Russia", "China"], c: 2 },
    { q: "What is the capital city of Australia?", a: ["Sydney", "Melbourne", "Canberra", "Brisbane"], c: 2 },
    { q: "What is the imaginary line that divides Earth into Northern and Southern hemispheres?", a: ["Prime Meridian", "Equator", "Tropic of Cancer", "Antarctic Circle"], c: 1 },
    { q: "What is the deepest point in the world's oceans?", a: ["Puerto Rico Trench", "Java Trench", "Mariana Trench", "Sundar Deep"], c: 2 },
    { q: "Which country has the largest population in the world?", a: ["India", "China", "USA", "Indonesia"], c: 0 },
    { q: "Which ocean lies between the Americas and Europe/Africa?", a: ["Pacific", "Indian", "Atlantic", "Arctic"], c: 2 },
    { q: "What is the capital city of Canada?", a: ["Toronto", "Vancouver", "Ottawa", "Montreal"], c: 2 },
    { q: "What chain of volcanic islands is located in the Pacific Ring of Fire?", a: ["Hawaii", "Japan", "Philippines", "All of these"], c: 3 },
    { q: "Which European country is famous for its fjords and northern lights?", a: ["Spain", "Norway", "Greece", "Italy"], c: 1 },
    { q: "What is the smallest continent by land area?", a: ["Europe", "Antarctica", "Australia / Oceania", "South America"], c: 2 },
    { q: "What body of water lies between Florida and Mexico?", a: ["Caribbean Sea", "Gulf of Mexico", "Red Sea", "Mediterranean Sea"], c: 1 }
  ],
  inventions: [
    { q: "Who is credited with inventing the lightbulb?", a: ["Nikola Tesla", "Alexander Graham Bell", "Thomas Edison", "Benjamin Franklin"], c: 2 },
    { q: "Who invented the telephone?", a: ["Guglielmo Marconi", "Alexander Graham Bell", "Thomas Edison", "Albert Einstein"], c: 1 },
    { q: "What invention revolutionized transportation around 3500 BC?", a: ["The Engine", "The Sailboat", "The Wheel", "The Compass"], c: 2 },
    { q: "Who invented the printing press, allowing books to be made easily?", a: ["Johannes Gutenberg", "Galileo Galilei", "Isaac Newton", "Leonardo da Vinci"], c: 0 },
    { q: "Who designed and flew the first successful airplane?", a: ["Wright Brothers", "Montgolfier Brothers", "Ford Brothers", "Tesla Brothers"], c: 0 },
    { q: "What network of computers was created in the late 20th century to connect the world?", a: ["Intranet", "The Internet", "Ethernet", "ARPANET"], c: 1 },
    { q: "Who invented the vaccine for polio?", a: ["Louis Pasteur", "Alexander Fleming", "Jonas Salk", "Edward Jenner"], c: 2 },
    { q: "Who discovered penicillin, the first modern antibiotic?", a: ["Jonas Salk", "Alexander Fleming", "Louis Pasteur", "Marie Curie"], c: 1 },
    { q: "Who is famous for formulating the theory of relativity?", a: ["Isaac Newton", "Albert Einstein", "Stephen Hawking", "Niels Bohr"], c: 1 },
    { q: "What invention by steam engine engineers powered the Industrial Revolution?", a: ["Solar Panel", "Steam Engine", "Dynamo", "Battery"], c: 1 },
    { q: "What device was invented to display moving pictures into homes?", a: ["Radio", "Television", "Telephone", "Gramophone"], c: 1 },
    { q: "What device is used to store electrical energy chemically?", a: ["Generator", "Battery", "Capacitor", "Resistor"], c: 1 },
    { q: "What mechanical clock was invented in ancient China using water?", a: ["Sundial", "Water Clock", "Hourglass", "Pendulum Clock"], c: 1 },
    { q: "What system of code represents letters as dots and dashes?", a: ["Binary Code", "Morse Code", "Unicode", "ASCII"], c: 1 },
    { q: "Who is credited with building the first mechanical computer?", a: ["Alan Turing", "Charles Babbage", "Ada Lovelace", "Bill Gates"], c: 1 }
  ],
  space_advanced: [
    { q: "What is the boundary surrounding a black hole called, past which nothing escapes?", a: ["Accretion Disk", "Singularity", "Event Horizon", "Schwarzschild Radius"], c: 2 },
    { q: "What is the primary fuel burned by stars in their main sequence?", a: ["Helium", "Hydrogen", "Oxygen", "Carbon"], c: 1 },
    { q: "What do we call the glowing loop of plasma ejected from the sun?", a: ["Solar Flare", "Solar Prominence", "Sunspot", "Corona"], c: 1 },
    { q: "What is the closest spiral galaxy to our own Milky Way?", a: ["Large Magellanic Cloud", "Andromeda Galaxy", "Triangulum Galaxy", "Sombrero Galaxy"], c: 1 },
    { q: "What planet has the most moons in our solar system?", a: ["Jupiter", "Saturn", "Uranus", "Neptune"], c: 1 },
    { q: "What do we call a neutron star that spins rapidly and emits beams of radiation?", a: ["Quasar", "Pulsar", "Magnetar", "Red Giant"], c: 1 },
    { q: "What are the rings of Saturn mostly made of?", a: ["Rock and Dust", "Water Ice and Rock", "Liquid Methane", "Iron Ore"], c: 1 },
    { q: "Which moon in our solar system has a thick nitrogen atmosphere and liquid methane lakes?", a: ["Europa", "Ganymede", "Titan", "Enceladus"], c: 2 },
    { q: "What force causes the universe's expansion to accelerate?", a: ["Gravity", "Dark Matter", "Dark Energy", "Electromagnetism"], c: 2 },
    { q: "How long does it take for light from the Sun to reach Earth?", a: ["8 seconds", "8 minutes", "8 hours", "8 days"], c: 1 },
    { q: "What is the massive black hole at the center of the Milky Way called?", a: ["Sagittarius A*", "Cygnus X-1", "M87*", "Orion A"], c: 0 },
    { q: "Which spacecraft was the first to fly past Pluto?", a: ["Voyager 1", "Voyager 2", "New Horizons", "Cassini"], c: 2 },
    { q: "What is the cloud of comets that surrounds the outer edges of our solar system?", a: ["Asteroid Belt", "Kuiper Belt", "Oort Cloud", "Hills Cloud"], c: 2 },
    { q: "What type of star is our Sun classified as?", a: ["Red Dwarf", "Yellow Dwarf (G2V)", "Blue Giant", "White Dwarf"], c: 1 },
    { q: "What is the temperature of the cosmic microwave background radiation?", a: ["0 Kelvin", "2.7 Kelvin", "100 Kelvin", "273 Kelvin"], c: 1 }
  ],
  animals_pets: [
    { q: "What is a baby dog called?", a: ["Kitten", "Calf", "Puppy", "Cub"], c: 2 },
    { q: "What is a baby cat called?", a: ["Puppy", "Kitten", "Foal", "Piglet"], c: 1 },
    { q: "Which animal is famous for hopping, has long ears, and loves carrots?", a: ["Hamster", "Squirrel", "Rabbit", "Ferret"], c: 2 },
    { q: "What is a popular small pet rodent that loves running on a wheel?", a: ["Rabbit", "Hamster", "Guinea Pig", "Rat"], c: 1 },
    { q: "What type of pet fish is bright orange and kept in bowls or tanks?", a: ["Guppy", "Goldfish", "Betta", "Tetra"], c: 1 },
    { q: "What do we call a baby rabbit?", a: ["Cub", "Kitten / Kit", "Bunny / Kit", "Both Kit & Bunny"], c: 3 },
    { q: "What pet bird is famous for its colorful feathers and talking ability?", a: ["Canary", "Parrot", "Pigeon", "Finched"], c: 1 },
    { q: "Which pet reptile is famous for moving slowly and has a hard shell?", a: ["Lizard", "Snake", "Turtle / Tortoise", "Chameleon"], c: 2 },
    { q: "What do dogs wag when they are happy?", a: ["Paws", "Ears", "Tail", "Nose"], c: 2 },
    { q: "What sound does a happy cat make?", a: ["Bark", "Meow", "Purr", "Hiss"], c: 2 },
    { q: "What pet rodent is larger than a hamster and has no tail?", a: ["Gerbil", "Mouse", "Guinea Pig", "Chinchilla"], c: 2 },
    { q: "Which dog breed is famous for its excellent sense of smell and police work?", a: ["Poodle", "German Shepherd", "Chihuahua", "Pug"], c: 1 },
    { q: "What is the main food for pet rabbits?", a: ["Meat", "Hay and Vegetables", "Seeds", "Bread"], c: 1 },
    { q: "Which pet bird is small, usually yellow, and famous for its singing?", a: ["Parrot", "Canary", "Owl", "Crow"], c: 1 },
    { q: "What pet amphibian starts as a tadpole and swims?", a: ["Lizard", "Frog", "Newt", "Salamander"], c: 1 }
  ],

  // === GAME-LIKE QUESTS (18 Categories) ===
  adventure: [
    { q: "What item is used by adventurers to navigate in forests?", a: ["Shield", "Compass", "Key", "Mirror"], c: 1 },
    { q: "Which magical item gives you infinite health or revives you?", a: ["Elixir of Life", "Phoenix Down", "Invisibility Cloak", "Bomb"], c: 1 },
    { q: "Who guides the hero on their quest in RPGs?", a: ["The Boss", "The NPC / Mentor", "The Goblin", "The Merchant"], c: 1 },
    { q: "What is a dragon's favorite place to sleep?", a: ["A cloud", "A cave of gold", "Under the ocean", "In a house"], c: 1 },
    { q: "What weapon is usually chosen by stealthy elven heroes?", a: ["Broadsword", "Bow and Arrow", "War Hammer", "Shield"], c: 1 },
    { q: "Which magical boot helps you run super fast?", a: ["Gravity Boots", "Speed Boots", "Iron Boots", "Winged Boots"], c: 1 },
    { q: "What do you open with a rusty dungeon key?", a: ["Window", "Treasure Chest", "Book", "Map"], c: 1 },
    { q: "What creature is small, green, and loves stealing coins?", a: ["Elf", "Goblin", "Unicorn", "Centaur"], c: 1 },
    { q: "What color are health potions usually?", a: ["Blue", "Red", "Green", "Yellow"], c: 1 },
    { q: "What color are mana/magic potions?", a: ["Red", "Blue", "Purple", "Gold"], c: 1 },
    { q: "What do you call a massive enemy at the end of a dungeon?", a: ["Minion", "Boss", "Merchant", "Villager"], c: 1 },
    { q: "Which element is highly effective against ice monsters?", a: ["Water", "Fire", "Earth", "Air"], c: 1 },
    { q: "What structure do kings and queens live in?", a: ["Cave", "Castle", "Tavern", "Hut"], c: 1 },
    { q: "Which elven creature is known for pointy ears and magic?", a: ["Dwarf", "Elf", "Orc", "Giant"], c: 1 },
    { q: "What do you earn after completing a quest?", a: ["Game Over", "XP and Loot", "More Health", "Nothing"], c: 1 }
  ],
  puzzle_master: [
    { q: "What has keys but open no locks, and space but no room?", a: ["Map", "Keyboard", "Library", "Clock"], c: 1 },
    { q: "What gets wetter the more it dries?", a: ["Water", "Towel", "Rain", "Sponge"], c: 1 },
    { q: "I have branches, but no fruit, trunk or leaves. What am I?", a: ["Tree", "Bank", "River", "Flower"], c: 1 },
    { q: "What is full of holes but still holds water?", a: ["Cloud", "Sponge", "Bucket", "Net"], c: 1 },
    { q: "What has hands but cannot clap?", a: ["Baby", "Clock", "Tree", "Robot"], c: 1 },
    { q: "What has one eye but cannot see?", a: ["Needle", "Storm", "Cyclone", "All of these"], c: 3 },
    { q: "What goes up but never comes down?", a: ["Balloon", "Your Age", "Kite", "Smoke"], c: 1 },
    { q: "The more of them you take, the more you leave behind. What are they?", a: ["Coins", "Footsteps", "Leaves", "Photos"], c: 1 },
    { q: "What has a head and a tail but no body?", a: ["Snake", "Coin", "Worm", "Tadpole"], c: 1 },
    { q: "If you feed me, I live. If you give me water, I die. What am I?", a: ["Plant", "Fire", "Human", "Dog"], c: 1 },
    { q: "What belongs to you but other people use it more?", a: ["Name", "Phone", "Money", "House"], c: 0 },
    { q: "What can you catch but not throw?", a: ["Cold", "Ball", "Frisbee", "Fish"], c: 0 },
    { q: "What has a neck but no head?", a: ["Giraffe", "Bottle", "Guitar", "Both Bottle & Guitar"], c: 3 },
    { q: "What has teeth but cannot bite?", a: ["Comb", "Saw", "Zipper", "All of these"], c: 3 },
    { q: "I have cities but no houses, mountains but no trees, water but no fish. What am I?", a: ["Book", "Globe", "Map", "Painting"], c: 2 }
  ],
  treasure_hunt: [
    { q: "What marked spot shows where treasure is buried on a map?", a: ["O", "X", "T", "Z"], c: 1 },
    { q: "What chest material is the most valuable?", a: ["Wood", "Iron", "Gold", "Diamond"], c: 3 },
    { q: "What do pirates yell when boarding?", a: ["Hello", "Ahoy", "Good morning", "Help"], c: 1 },
    { q: "Which gemstone is bright green?", a: ["Ruby", "Sapphire", "Emerald", "Amethyst"], c: 2 },
    { q: "Which gemstone is bright red?", a: ["Emerald", "Sapphire", "Ruby", "Diamond"], c: 2 },
    { q: "Which gemstone is bright blue?", a: ["Topaz", "Ruby", "Sapphire", "Emerald"], c: 2 },
    { q: "What mythical metal is said to be stronger than steel but light?", a: ["Copper", "Mithril", "Gold", "Lead"], c: 1 },
    { q: "What do you call gold bars?", a: ["Coins", "Ingots", "Nuggets", "Slabs"], c: 1 },
    { q: "What is a pirate's ship flag called?", a: ["Skull Flag", "Jolly Roger", "Black Banner", "Crossbones"], c: 1 },
    { q: "Where do pirates bury treasure?", a: ["In the sky", "Desert Island", "In the school", "In a mall"], c: 1 },
    { q: "What do you call a chest that mimics a box but attacks you?", a: ["Mimic", "Ghost", "Goblin", "Trap"], c: 0 },
    { q: "What instrument helps you find buried metal?", a: ["Compass", "Metal Detector", "Telescope", "Radar"], c: 1 },
    { q: "What color is pure gold?", a: ["Silver", "Yellow", "Copper", "White"], c: 1 },
    { q: "What do pirates use to look at distant ships?", a: ["Glasses", "Spyglass", "Mirror", "Lens"], c: 1 },
    { q: "What is a chest full of precious stones called?", a: ["Trash", "Loot / Booty", "Supplies", "Weapons"], c: 1 }
  ],
  mythical_creatures: [
    { q: "Which creature breathes fire?", a: ["Unicorn", "Dragon", "Horse", "Rabbit"], c: 1 },
    { q: "What creature is half-horse and has a single spiral horn?", a: ["Pegasus", "Unicorn", "Centaur", "Minotaur"], c: 1 },
    { q: "What creature is half-human and half-fish?", a: ["Mermaid", "Centaur", "Harpy", "Siren"], c: 0 },
    { q: "Which bird rises from its own ashes?", a: ["Phoenix", "Griffin", "Pegasus", "Dragon"], c: 0 },
    { q: "What creature is half-lion and half-eagle?", a: ["Sphinx", "Griffin", "Chimera", "Pegasus"], c: 1 },
    { q: "What giant wolf is destined to fight in Norse myth?", a: ["Cerberus", "Fenrir", "Werewolf", "Direwolf"], c: 1 },
    { q: "What three-headed dog guards the Greek Underworld?", a: ["Hydra", "Cerberus", "Chimera", "Minotaur"], c: 1 },
    { q: "What monster has snakes for hair and turns you to stone?", a: ["Medusa", "Harpy", "Sphinx", "Hydra"], c: 0 },
    { q: "What giant snake is said to wrap around the world?", a: ["Loch Ness", "Jormungandr", "Basilisk", "Python"], c: 1 },
    { q: "What horse has beautiful feathered wings to fly?", a: ["Unicorn", "Pegasus", "Centaur", "Kelpie"], c: 1 },
    { q: "What creature is half-man, half-bull, locked in a labyrinth?", a: ["Centaur", "Minotaur", "Satyr", "Sphinx"], c: 1 },
    { q: "What creature is half-man, half-horse?", a: ["Centaur", "Minotaur", "Satyr", "Griffin"], c: 0 },
    { q: "What tiny mischievous forest fairy loves magic?", a: ["Pixie", "Goblin", "Giant", "Orc"], c: 0 },
    { q: "What serpentine monster regrows two heads for every one cut off?", a: ["Chimera", "Hydra", "Medusa", "Cerberus"], c: 1 },
    { q: "Which snowy giant is said to live in the Himalayan mountains?", a: ["Bigfoot", "Yeti", "Orc", "Troll"], c: 1 }
  ],
  challenges: [
    { q: "What is 15 multiplied by 4?", a: ["45", "50", "60", "75"], c: 2 },
    { q: "How many bones are in an adult human body?", a: ["106", "206", "306", "406"], c: 1 },
    { q: "What is the hardest natural substance on Earth?", a: ["Gold", "Iron", "Diamond", "Quartz"], c: 2 },
    { q: "What gas do humans need to breathe to live?", a: ["Hydrogen", "Carbon Dioxide", "Oxygen", "Nitrogen"], c: 2 },
    { q: "How many oceans are on Earth?", a: ["3", "4", "5", "7"], c: 2 },
    { q: "Which of these is a prime number?", a: ["4", "9", "13", "15"], c: 2 },
    { q: "Which is the largest ocean on Earth?", a: ["Atlantic", "Indian", "Pacific", "Arctic"], c: 2 },
    { q: "What is the chemical formula for water?", a: ["CO2", "H2O", "O2", "NaCl"], c: 1 },
    { q: "Who painted the famous 'Mona Lisa'?", a: ["Van Gogh", "Da Vinci", "Picasso", "Michelangelo"], c: 1 },
    { q: "What is the speed of light approximately?", a: ["300,000 km/s", "100,000 km/s", "500,000 km/s", "1,000,000 km/s"], c: 0 },
    { q: "Which planet is known for its extreme greenhouse effect?", a: ["Mars", "Venus", "Mercury", "Jupiter"], c: 1 },
    { q: "What is the square root of 144?", a: ["10", "11", "12", "14"], c: 2 },
    { q: "What is the capital city of Japan?", a: ["Kyoto", "Osaka", "Tokyo", "Hiroshima"], c: 2 },
    { q: "Which organ pumps blood throughout the human body?", a: ["Lungs", "Brain", "Heart", "Liver"], c: 2 },
    { q: "How many degrees are in a perfect right angle?", a: ["45", "90", "180", "360"], c: 1 }
  ],
  daily_missions: [
    { q: "What should you do to stay healthy?", a: ["Eat junk food", "Exercise & sleep well", "Watch TV all day", "Never drink water"], c: 1 },
    { q: "How many times a day should you brush your teeth?", a: ["Never", "Once a week", "At least twice", "Ten times"], c: 2 },
    { q: "What is the best way to prevent spreading germs?", a: ["Wiping hands on clothes", "Washing hands with soap", "Sneezing into air", "Nothing"], c: 1 },
    { q: "What primary fuel do our bodies get from healthy foods?", a: ["Sugar", "Nutrients and Energy", "Fat", "Water"], c: 1 },
    { q: "What percentage of the human body is made of water?", a: ["10%", "30%", "60%", "90%"], c: 2 },
    { q: "What vegetable gives Popeye his strength?", a: ["Potato", "Carrot", "Spinach", "Cucumber"], c: 2 },
    { q: "Which food is high in calcium for strong bones?", a: ["Soda", "Milk", "Candy", "Chips"], c: 1 },
    { q: "What is the main source of Vitamin D for humans?", a: ["Apples", "Sunlight", "Water", "Meat"], c: 1 },
    { q: "How many hours of sleep do children need daily?", a: ["4 hours", "6 hours", "8 to 10 hours", "15 hours"], c: 2 },
    { q: "Which of these is a healthy snack option?", a: ["Potato Chips", "Chocolate Bar", "Apple slices", "Gummy Bears"], c: 2 },
    { q: "Why should we recycle paper and plastic?", a: ["To reduce waste", "To save resources", "Both", "Neither"], c: 2 },
    { q: "What gas do plants release that we breathe in?", a: ["Nitrogen", "Oxygen", "Carbon Dioxide", "Helium"], c: 1 },
    { q: "What is the safest way to cross a busy road?", a: ["Run across", "Use a pedestrian crossing", "Close eyes", "Cross anywhere"], c: 1 },
    { q: "Which organ helps us think, remember, and feel?", a: ["Heart", "Lungs", "Brain", "Kidney"], c: 2 },
    { q: "How do you stay hydrated on hot summer days?", a: ["Drink soda", "Drink plenty of water", "Eat ice cream", "Drink juice only"], c: 1 }
  ],
  skill_tests: [
    { q: "If a clock shows 3:15, what angle do the hands make approximately?", a: ["Acute", "Obtuse", "Right Angle", "Straight"], c: 0 },
    { q: "Select the odd one out.", a: ["Apple", "Banana", "Carrot", "Grape"], c: 2 },
    { q: "Complete: 2, 4, 8, 16, ...?", a: ["20", "24", "32", "64"], c: 2 },
    { q: "If all cats are animals, and Simba is a cat, then Simba is an...", a: ["Dog", "Animal", "Bird", "Fish"], c: 1 },
    { q: "Which word is spelled correctly?", a: ["Receive", "Recieve", "Receve", "Recive"], c: 0 },
    { q: "How many letters are in the English alphabet?", a: ["24", "26", "28", "30"], c: 1 },
    { q: "If you mix blue and yellow paint, what color do you get?", a: ["Red", "Orange", "Green", "Purple"], c: 2 },
    { q: "What is the opposite of 'Ancient'?", a: ["Old", "Modern", "Historic", "Antique"], c: 1 },
    { q: "Which number is a multiple of 7?", a: ["15", "21", "25", "30"], c: 1 },
    { q: "If yesterday was Tuesday, what day is tomorrow?", a: ["Wednesday", "Thursday", "Friday", "Monday"], c: 1 },
    { q: "What is the Roman Numeral for 10?", a: ["V", "X", "L", "C"], c: 1 },
    { q: "What is the synonym of 'Happy'?", a: ["Sad", "Joyful", "Angry", "Tired"], c: 1 },
    { q: "Which of these is a liquid?", a: ["Wood", "Water", "Ice", "Rock"], c: 1 },
    { q: "What is the product of 9 and 8?", a: ["64", "72", "81", "90"], c: 1 },
    { q: "Which gas do plants absorb from the air?", a: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], c: 1 }
  ],
  random_quest: [
    { q: "Which insect undergoes a cocoon stage?", a: ["Bee", "Ant", "Butterfly", "Spider"], c: 2 },
    { q: "Which planet has the Great Red Spot?", a: ["Saturn", "Jupiter", "Neptune", "Mars"], c: 1 },
    { q: "Who painted the ceiling of the Sistine Chapel?", a: ["Da Vinci", "Michelangelo", "Raphael", "Donatello"], c: 1 },
    { q: "Which country is famous for kangaroos?", a: ["Africa", "Australia", "India", "Canada"], c: 1 },
    { q: "Which shape has no corners?", a: ["Square", "Triangle", "Circle", "Pentagon"], c: 2 },
    { q: "What is the capital city of France?", a: ["Berlin", "London", "Paris", "Rome"], c: 2 },
    { q: "How many continents are on Earth?", a: ["5", "6", "7", "8"], c: 2 },
    { q: "Which animal is known for changing colors?", a: ["Frog", "Chameleon", "Snake", "Lizard"], c: 1 },
    { q: "What is the square of 9?", a: ["18", "72", "81", "99"], c: 2 },
    { q: "Which organ filters our blood?", a: ["Heart", "Lungs", "Kidneys", "Brain"], c: 2 },
    { q: "How many stars are on the US Flag?", a: ["48", "50", "52", "60"], c: 1 },
    { q: "What is the freezing point of water?", a: ["0°C", "32°C", "100°C", "0°C & 32°F"], c: 3 },
    { q: "Which language is spoken by the most native speakers?", a: ["English", "Mandarin", "Spanish", "Hindi"], c: 1 },
    { q: "What do we call a baby dog?", a: ["Kitten", "Puppy", "Cub", "Calf"], c: 1 },
    { q: "Which animal has the longest lifespan?", a: ["Elephant", "Blue Whale", "Giant Tortoise", "Human"], c: 2 }
  ],
  rpg_bosses: [
    { q: "What spells are used to heal your allies in classic RPGs?", a: ["Fireball", "White Magic / Cure", "Lightning Strike", "Poison Cloud"], c: 1 },
    { q: "What creature guards the gates of the underworld?", a: ["Goblin", "Cerberus", "Unicorn", "Orc"], c: 1 },
    { q: "What legendary sword is pulled from a stone by King Arthur?", a: ["Excalibur", "Masamune", "Mithril Saber", "Claymore"], c: 0 },
    { q: "What potion boosts your magical energy (MP)?", a: ["Health Potion", "Mana Potion", "Antidote", "Strength Elixir"], c: 1 },
    { q: "Which character class in RPGs is known for high defense and armor?", a: ["Mage", "Rogue", "Warrior / Knight", "Cleric"], c: 2 },
    { q: "Which character class relies on stealth, lockpicking, and critical hits?", a: ["Wizard", "Rogue / Thief", "Paladin", "Bard"], c: 1 },
    { q: "What legendary beast has a lion's head, a goat's body, and a serpent's tail?", a: ["Centaur", "Griffin", "Chimera", "Minotaur"], c: 2 },
    { q: "What is the most effective element against undead or dark monsters?", a: ["Ice", "Shadow", "Light / Holy", "Earth"], c: 2 },
    { q: "Which legendary bird has feathers of fire and revives upon death?", a: ["Eagle", "Griffin", "Phoenix", "Sylph"], c: 2 },
    { q: "Which shield is legendary for blocking absolute dragon fire?", a: ["Wooden Buckler", "Dragon Scale Shield", "Iron Aegis", "Leather Shield"], c: 1 },
    { q: "Who brews powerful magical potions in classical game villages?", a: ["Blacksmith", "Alchemist", "Merchant", "Innkeeper"], c: 1 },
    { q: "What status effect slowly drains a player's HP every turn?", a: ["Stun", "Silence", "Poison", "Blind"], c: 2 },
    { q: "What status effect prevents a wizard from casting spells?", a: ["Sleep", "Silence", "Poison", "Freeze"], c: 1 },
    { q: "What item is used to teleport immediately out of a dark dungeon?", a: ["Smoke Bomb", "Escape Scroll", "Health Potion", "Rusty Key"], c: 1 },
    { q: "What classification is given to the ultimate final enemy in a game?", a: ["Mini-boss", "Boss / Final Boss", "Minion", "Goblin"], c: 1 }
  ],
  cyber_trivia: [
    { q: "What does AI stand for in technology?", a: ["Apple Internet", "Artificial Intelligence", "Advanced Integration", "Automatic Input"], c: 1 },
    { q: "What is the primary brain of the computer called?", a: ["RAM", "Hard Drive", "CPU", "Motherboard"], c: 2 },
    { q: "What classic arcade game involves eating dots while avoiding ghosts?", a: ["Space Invaders", "Pac-Man", "Tetris", "Donkey Kong"], c: 1 },
    { q: "What programming language is most famous for building interactive web logic?", a: ["HTML", "CSS", "JavaScript", "Python"], c: 2 },
    { q: "What code format uses only 0s and 1s to communicate with computers?", a: ["Morse Code", "Binary", "Python", "Hexadecimal"], c: 1 },
    { q: "What does HTML stand for in web development?", a: ["Hypertext Markup Language", "High Tech Machine Logic", "Hyperlink Text Management", "Home Tool Markup Language"], c: 0 },
    { q: "What retro game involves fitting falling brick shapes together?", a: ["Pac-Man", "Tetris", "Pong", "Minecraft"], c: 1 },
    { q: "What type of computer memory is temporary and cleared when turned off?", a: ["ROM", "SSD", "RAM", "Flash Memory"], c: 2 },
    { q: "What is the global network of computers that connects the world?", a: ["Intranet", "The Internet", "Ethernet", "Usenet"], c: 1 },
    { q: "What is a malicious software program designed to steal data or damage systems called?", a: ["Anti-virus", "Computer Virus", "Firewall", "Cookie"], c: 1 },
    { q: "What device is used to route internet signals wirelessly into your home?", a: ["Modem", "Router", "Switch", "Hub"], c: 1 },
    { q: "What does WWW stand for in a website URL?", a: ["World Wide Web", "World Web Wireless", "Wide Web World", "Web World Wide"], c: 0 },
    { q: "Which company created the Windows operating system?", a: ["Apple", "Google", "Microsoft", "IBM"], c: 2 },
    { q: "What does CPU stand for?", a: ["Computer Processing Unit", "Central Processing Unit", "Central Power Unit", "Core Program Utility"], c: 1 },
    { q: "What classic sandbox game allows players to build structures out of 3D pixel blocks?", a: ["Roblox", "Minecraft", "Terraria", "Fortnite"], c: 1 }
  ],
  escape_room: [
    { q: "What is the most crucial item needed to open a locked wooden door?", a: ["Mirror", "Key", "Flashlight", "Map"], c: 1 },
    { q: "If you find a code 'B-A-G' in a room, and A=1, B=2, C=3, what is the numeric lock code?", a: ["123", "217", "312", "721"], c: 1 },
    { q: "What device is used to read hidden clues written in glowing invisible ink?", a: ["Magnifying Glass", "UV Flashlight", "Mirror", "Candle"], c: 1 },
    { q: "What is a false path or misleading puzzle designed to waste time called?", a: ["Red Herring", "Secret Pass", "Clue Card", "Key Card"], c: 0 },
    { q: "If a mirror reflects a clock showing 9:00, what is the actual time?", a: ["9:00", "3:00", "6:00", "12:00"], c: 1 },
    { q: "What do you call a hidden door that blends perfectly into a library wall?", a: ["Trapdoor", "Secret Passage / Bookcase Door", "Vault", "Window"], c: 1 },
    { q: "What code utilizes tactile raised dots to read in the dark?", a: ["Morse Code", "Braille", "Binary", "Pigpen Cipher"], c: 1 },
    { q: "What cipher replaces letters by shifting them 3 spaces down the alphabet?", a: ["Caesar Cipher", "Pigpen Cipher", "Vigenere Cipher", "Binary"], c: 0 },
    { q: "What indicates where a magnetic key should be placed on a wall?", a: ["A red cross", "A subtle compass symbol", "A glowing light", "Nothing"], c: 1 },
    { q: "If you find a puzzle with a compass rose, and the clues point 'North, East, South', what code should you enter?", a: ["NES", "SEN", "ENS", "SNE"], c: 0 },
    { q: "What tool helps you inspect dark, tight spaces under a floorboard?", a: ["Mirror", "Flashlight", "Hammer", "Lighter"], c: 1 },
    { q: "What do you call a lock that opens when you line up specific letters in a row?", a: ["Key Lock", "Combination Lock / Word Lock", "Padlock", "Magnetic Lock"], c: 1 },
    { q: "What do you find inside a hollowed-out book on a library shelf?", a: ["More pages", "A hidden key or safe", "A map", "A coin"], c: 1 },
    { q: "What should you do first when entering any escape room?", a: ["Sit down", "Search the room for clues and items", "Scream for help", "Try to break the door"], c: 1 },
    { q: "What classic paper cipher shows hidden letters when wrapped around a cylinder?", a: ["Caesar Disk", "Scytale", "Pigpen", "Enigma"], c: 1 }
  ],
  strategy: [
    { q: "Which chess piece can only move diagonally?", a: ["Rook", "Knight", "Bishop", "Pawn"], c: 2 },
    { q: "Which chess piece can hop over other pieces?", a: ["Queen", "Knight", "Rook", "Bishop"], c: 1 },
    { q: "What is the ultimate goal in a standard game of chess?", a: ["Capture all pawns", "Checkmate the King", "Capture the Queen", "Clear the board"], c: 1 },
    { q: "How many squares are on a standard chessboard?", a: ["32", "48", "64", "100"], c: 2 },
    { q: "Which piece in chess is the most powerful and can move any number of squares in any direction?", a: ["King", "Rook", "Queen", "Knight"], c: 2 },
    { q: "What is the opening phase of a strategy game usually called?", a: ["Endgame", "Opening / Early Game", "Midgame", "Rush"], c: 1 },
    { q: "What strategy term describes giving up a small piece to gain a larger advantage later?", a: ["Blunder", "Gambit / Sacrifice", "Check", "Fork"], c: 1 },
    { q: "In chess, how many pawns does each player start with?", a: ["4", "6", "8", "16"], c: 2 },
    { q: "What move allows a player to protect their king and activate their rook simultaneously?", a: ["En Passant", "Castling", "Promotion", "Fork"], c: 1 },
    { q: "In strategy board games, what represents the gold, wood, and iron you gather?", a: ["Score", "Resources", "Loot", "Mana"], c: 1 },
    { q: "What term describes attacking two enemy pieces at the same time with one of your own?", a: ["Pin", "Skewer", "Fork", "Check"], c: 2 },
    { q: "What strategy involves building up defenses and waiting for the enemy to attack?", a: ["Rush", "Turtling / Defensive Play", "Flank", "Blitz"], c: 1 },
    { q: "What chess piece starts on the corners of the board?", a: ["Knight", "Bishop", "Rook", "Pawn"], c: 2 },
    { q: "What do we call a pawn that reaches the opposite side of the board and becomes a queen?", a: ["Evolution", "Promotion", "Upgrade", "Castle"], c: 1 },
    { q: "What strategy game term describes attacking the enemy from the sides instead of the front?", a: ["Frontal Assault", "Flanking", "Siege", "Raid"], c: 1 }
  ],
  detective: [
    { q: "What unique markings on your fingers are used by detectives to identify suspects?", a: ["Scars", "Fingerprints", "Moles", "Wrinkles"], c: 1 },
    { q: "What tool does a detective use to magnify tiny clues or fibers?", a: ["Telescope", "Magnifying Glass", "Compass", "Mirror"], c: 1 },
    { q: "What is the primary document where a detective records all clues and interviews?", a: ["Storybook", "Case File / Notebook", "Map", "Novel"], c: 1 },
    { q: "What is a person suspected of committing a crime called?", a: ["Witness", "Suspect", "Detective", "Client"], c: 1 },
    { q: "What do we call a person who saw a crime happen and can describe it?", a: ["Suspect", "Witness", "Accomplice", "Judge"], c: 1 },
    { q: "What is a false clue left behind to throw detectives off the track?", a: ["Proof", "Red Herring", "Alibi", "Motive"], c: 1 },
    { q: "What is a suspect's claim or proof that they were elsewhere when a crime happened?", a: ["Motive", "Alibi", "Evidence", "Verdict"], c: 1 },
    { q: "What is the reason or purpose behind a suspect committing a crime?", a: ["Alibi", "Motive", "Evidence", "Clue"], c: 1 },
    { q: "What science is used by detectives to analyze blood, soil, and DNA in a lab?", a: ["Botany", "Forensics", "Geology", "Astronomy"], c: 1 },
    { q: "What is the protective tape placed around a crime scene to preserve evidence?", a: ["Duct Tape", "Police Line Tape", "Masking Tape", "Bandage"], c: 1 },
    { q: "What do detectives call items like clothing fibers, hair, or glass pieces found at a scene?", a: ["Trash", "Trace Evidence", "Junk", "Clutter"], c: 1 },
    { q: "What is a statement given by a suspect under oath about what they did?", a: ["Alibi", "Testimony", "Motive", "Verdict"], c: 1 },
    { q: "What famous fictional detective lives at 221B Baker Street?", a: ["Hercule Poirot", "Sherlock Holmes", "Nancy Drew", "Perry Mason"], c: 1 },
    { q: "What do detectives use to lift invisible fingerprints off smooth surfaces?", a: ["Glue", "Dusting Powder and Tape", "Water", "Soap"], c: 1 },
    { q: "What is the final decision made by a jury in a court trial?", a: ["Alibi", "Verdict", "Testimony", "Motive"], c: 1 }
  ],
  riddler: [
    { q: "What has a head and a tail but no body?", a: ["Snake", "Coin", "Worm", "Kite"], c: 1 },
    { q: "What is full of holes but still holds water?", a: ["Net", "Cloud", "Sponge", "Bucket"], c: 2 },
    { q: "What has keys but opens no locks, and space but no room?", a: ["Keyboard", "Clock", "Library", "Book"], c: 0 },
    { q: "I have branches, but no fruit, trunk, or leaves. What am I?", a: ["Tree", "River", "Bank", "Flower"], c: 2 },
    { q: "What gets wetter the more it dries?", a: ["Water", "Sponge", "Towel", "Rain"], c: 2 },
    { q: "What has hands but cannot clap?", a: ["Clock", "Robot", "Baby", "Gloves"], c: 0 },
    { q: "What goes up but never comes down?", a: ["Kite", "Smoke", "Your Age", "Balloon"], c: 2 },
    { q: "The more of them you take, the more you leave behind. What are they?", a: ["Photos", "Footsteps", "Coins", "Minutes"], c: 1 },
    { q: "If you feed me, I live. If you give me water, I die. What am I?", a: ["Plant", "Human", "Fire", "Fish"], c: 2 },
    { q: "What belongs to you, but other people use it more?", a: ["Your Phone", "Your Name", "Your Money", "Your House"], c: 1 },
    { q: "What has a neck but no head?", a: ["Giraffe", "Guitar", "Bottle", "Both Bottle & Guitar"], c: 3 },
    { q: "What has teeth but cannot bite?", a: ["Saw", "Comb", "Zipper", "All of these"], c: 3 },
    { q: "What can you catch but not throw?", a: ["A cold", "A ball", "A fish", "A frisbee"], c: 0 },
    { q: "I have cities but no houses, mountains but no trees, water but no fish. What am I?", a: ["Globe", "Map", "Painting", "Book"], c: 1 },
    { q: "What is light as a feather, but even the strongest giant cannot hold it for long?", a: ["A bubble", "Your breath", "A feather", "Water"], c: 1 }
  ],
  survival_skills: [
    { q: "What is the rule of three in survival concerning water?", a: ["3 hours without shelter", "3 days without water", "3 weeks without food", "All of these"], c: 3 },
    { q: "What tool is used to find magnetic North in a forest?", a: ["Spyglass", "Compass", "Map", "Radar"], c: 1 },
    { q: "What is the best material to use as tinder to start a fire?", a: ["Green leaves", "Dry twigs / Birch bark", "Damp grass", "Rocks"], c: 1 },
    { q: "How can you safely purify lake water to drink?", a: ["Filter through cloth", "Boil it thoroughly", "Add salt", "Leave it in the sun"], c: 1 },
    { q: "What type of shelter is easiest to build quickly using branches and leaves?", a: ["Log Cabin", "Debris Hut / Lean-To", "Snow Cave", "Teepee"], c: 1 },
    { q: "What plant is famous for having leaves in clusters of three and causes severe itching?", a: ["Dandelion", "Poison Ivy", "Fern", "Oak"], c: 1 },
    { q: "What is the internationally recognized distress signal for help?", a: ["SOS", "HELP", "MAYDAY", "All of these"], c: 3 },
    { q: "How can you find direction at night in the Northern Hemisphere without a compass?", a: ["Follow the Moon", "Find the North Star (Polaris)", "Follow the wind", "Look at tree moss"], c: 1 },
    { q: "What is the best way to keep wild animals away from your campsite?", a: ["Leave food open", "Store food in airtight bags away from camp", "Play loud music", "Build a massive wall"], c: 1 },
    { q: "What simple tool can start a fire even when wet?", a: ["Matches", "Ferrocerium Rod / Flint & Steel", "Magnifying glass", "Lighter"], c: 1 },
    { q: "What should you do if you get completely lost in a forest?", a: ["Run in any direction", "Stop, Stay Calm, and Stay Put (S.T.O.P.)", "Scream constantly", "Try to climb the tallest tree"], c: 1 },
    { q: "What represents the best clothing material to keep you warm even when wet?", a: ["Cotton", "Wool", "Denim", "Silk"], c: 1 },
    { q: "What do you call the dry fluffy material used to catch a spark?", a: ["Kindling", "Tinder", "Fuel", "Log"], c: 1 },
    { q: "How should you treat a severe burn in the wilderness?", a: ["Apply butter", "Cool with clean running water", "Pop any blisters", "Wrap tightly in cloth"], c: 1 },
    { q: "What is the safest way to sleep in a swampy or wet forest?", a: ["On the ground", "Elevated platform or hammock", "Under a log", "In a cave"], c: 1 }
  ],
  arcade_classics: [
    { q: "What shape are the blocks in the classic game Tetris?", a: ["Squares", "Triangles", "Tetrominoes (4 squares)", "Circles"], c: 2 },
    { q: "What color is Pac-Man?", a: ["Red", "Blue", "Yellow", "Green"], c: 2 },
    { q: "What was the first commercially successful video game, simulating table tennis?", a: ["Space Invaders", "Pac-Man", "Pong", "Asteroids"], c: 2 },
    { q: "In Pac-Man, what are the enemies trying to catch you?", a: ["Monsters", "Ghosts", "Dragons", "Spiders"], c: 1 },
    { q: "What game involves defending Earth from waves of descending alien pixel ships?", a: ["Centipede", "Galaga", "Space Invaders", "Asteroids"], c: 2 },
    { q: "What classic game has a frog trying to cross a busy highway and river?", a: ["Frogger", "Q*bert", "Donkey Kong", "Pitfall!"], c: 0 },
    { q: "Which arcade game introduced the character Mario, originally called Jumpman?", a: ["Pac-Man", "Donkey Kong", "Centipede", "Joust"], c: 1 },
    { q: "What is the highest possible score in Pac-Man?", a: ["1,000,000", "3,333,360", "9,999,999", "5,000,000"], c: 1 },
    { q: "What color is the ghost Blinky in Pac-Man?", a: ["Pink", "Cyan", "Red", "Orange"], c: 2 },
    { q: "What color is the ghost Inky?", a: ["Cyan", "Pink", "Red", "Orange"], c: 0 },
    { q: "What color is the ghost Pinky?", a: ["Red", "Cyan", "Pink", "Orange"], c: 2 },
    { q: "What color is the ghost Clyde?", a: ["Orange", "Pink", "Cyan", "Red"], c: 0 },
    { q: "What game involves controlling a triangular ship and shooting floating rocks?", a: ["Galaxian", "Asteroids", "Defender", "Missile Command"], c: 1 },
    { q: "What game features a yellow circle eating dots in a maze?", a: ["Pac-Man", "Dig Dug", "Q*bert", "Tempest"], c: 0 },
    { q: "What classic gaming company built the VCS 2600 console and Pong cabinets?", a: ["Nintendo", "Sega", "Atari", "Sony"], c: 2 }
  ],
  fantasy_worlds: [
    { q: "What Pointy-eared creatures in fantasy are famous for archery and magic?", a: ["Dwarves", "Orcs", "Elves", "Goblins"], c: 2 },
    { q: "What stocky mountain-dwelling creatures are famous for mining and axes?", a: ["Elves", "Dwarves", "Hobbits", "Giants"], c: 1 },
    { q: "What is a magical doorway that instantly transports you to another world called?", a: ["Bridge", "Window", "Portal / Gate", "Tunnel"], c: 2 },
    { q: "What mythical creature has a lion's body, a human face, and wings?", a: ["Centaur", "Sphinx", "Griffin", "Chimera"], c: 1 },
    { q: "Who brews magical potions and casts spells in a fantasy tower?", a: ["Blacksmith", "Wizard / Mage", "Knight", "Rogue"], c: 1 },
    { q: "What tiny, peaceful creatures live in cozy underground holes in Middle-earth?", a: ["Elves", "Hobbits", "Orcs", "Dwarves"], c: 1 },
    { q: "What metal is said to be as light as leather but stronger than steel?", a: ["Titanium", "Mithril", "Adamantium", "Bronze"], c: 1 },
    { q: "What giant snake-like creatures guard massive piles of gold inside caves?", a: ["Goblins", "Dragons", "Basilisks", "Hydras"], c: 1 },
    { q: "What magical wand material is said to contain core fibers of phoenix feather?", a: ["Oak", "Elder / Magic Wand", "Maple", "Pine"], c: 1 },
    { q: "What beast is half-eagle and half-horse?", a: ["Griffin", "Pegasus", "Hippogriff", "Centaur"], c: 2 },
    { q: "What mythological horse has a golden spiral horn and runs on rainbows?", a: ["Pegasus", "Unicorn", "Alicorn", "Kelpie"], c: 1 },
    { q: "What green-skinned, brutal creatures make up the armies of dark lords?", a: ["Elves", "Dwarves", "Orcs", "Fairies"], c: 2 },
    { q: "What magical item makes the wearer completely invisible?", a: ["Ring of Power", "Invisibility Cloak / Ring", "Aegis Shield", "Iron Boots"], c: 1 },
    { q: "Who is the legendary wizard who guides Frodo on his quest in Middle-earth?", a: ["Merlin", "Gandalf", "Dumbledore", "Voldemort"], c: 1 },
    { q: "What three-headed dog guards the entrance to the underworld in mythology?", a: ["Cerberus", "Hydra", "Charybdis", "Scylla"], c: 0 }
  ],
  superheroes: [
    { q: "What is Superman's only weakness?", a: ["Fire", "Kryptonite", "Silver", "Water"], c: 1 },
    { q: "What is Batman's real secret identity?", a: ["Clark Kent", "Bruce Wayne", "Peter Parker", "Tony Stark"], c: 1 },
    { q: "Who gained superpowers after being bitten by a radioactive spider?", a: ["Iron Man", "Spider-Man", "The Hulk", "Thor"], c: 1 },
    { q: "What metal is Captain America's shield made of?", a: ["Adamantium", "Vibranium / Proto-Adamantium", "Steel", "Titanium"], c: 1 },
    { q: "Which hero is the Norse God of Thunder and wields a hammer?", a: ["Hulk", "Thor", "Iron Man", "Loki"], c: 1 },
    { q: "What is the name of Thor's magical hammer?", a: ["Mjolnir", "Stormbreaker", "Aegis", "Excalibur"], c: 0 },
    { q: "Who is the brilliant billionaire in a high-tech armored suit?", a: ["Bruce Wayne", "Tony Stark (Iron Man)", "Lex Luthor", "Peter Parker"], c: 1 },
    { q: "What superhero group includes Iron Man, Captain America, and Thor?", a: ["Justice League", "The Avengers", "X-Men", "Fantastic Four"], c: 1 },
    { q: "Which hero turns into a giant green monster when angry?", a: ["Wolverine", "The Hulk", "Beast", "Shrek"], c: 1 },
    { q: "What is Spider-Man's real secret name?", a: ["Peter Parker", "Miles Morales", "Clark Kent", "Both Peter & Miles"], c: 3 },
    { q: "Which Amazonian princess wields the Lasso of Truth?", a: ["Supergirl", "Wonder Woman", "Batgirl", "Catwoman"], c: 1 },
    { q: "Which hero is extremely fast and wears a red suit with lightning?", a: ["The Flash", "Quicksilver", "Superman", "Iron Man"], c: 0 },
    { q: "What metal claws are bonded to Wolverine's skeleton?", a: ["Vibranium", "Adamantium", "Mithril", "Steel"], c: 1 },
    { q: "What is the secret island home of Wonder Woman?", a: ["Atlantis", "Themyscira / Paradise Island", "Wakanda", "Asgard"], c: 1 },
    { q: "Which superhero is the king of Atlantis and can talk to fish?", a: ["Sub-Mariner", "Aquaman", "Poseidon", "Fishman"], c: 1 }
  ],

  // === EDUCATIONAL QUESTS (18 Categories) ===
  numbers: [
    { q: "What number comes after 19?", a: ["18", "20", "21", "22"], c: 1 },
    { q: "Which number is even?", a: ["5", "7", "8", "9"], c: 2 },
    { q: "Which number is odd?", a: ["2", "4", "6", "9"], c: 3 },
    { q: "What is 10 plus 15?", a: ["20", "25", "30", "35"], c: 1 },
    { q: "What is 30 minus 12?", a: ["18", "20", "22", "28"], c: 0 },
    { q: "How do you write the number 8 in words?", a: ["Ate", "Eight", "Eigth", "Eigt"], c: 1 },
    { q: "Which is the largest number?", a: ["89", "98", "88", "90"], c: 1 },
    { q: "Count in 5s: 5, 10, 15, ...?", a: ["16", "20", "25", "30"], c: 1 },
    { q: "Which number represents half of a dozen?", a: ["6", "12", "18", "24"], c: 0 },
    { q: "How many tens are in the number 70?", a: ["7", "10", "70", "0"], c: 0 },
    { q: "What is the value of 5 x 6?", a: ["25", "30", "35", "40"], c: 1 },
    { q: "What number is 10 less than 100?", a: ["80", "90", "95", "110"], c: 1 },
    { q: "Which number is prime?", a: ["6", "8", "7", "9"], c: 2 },
    { q: "What is 100 divided by 4?", a: ["20", "25", "30", "50"], c: 1 },
    { q: "Which number represents a dozen?", a: ["6", "10", "12", "24"], c: 2 }
  ],
  alphabet: [
    { q: "Which letter is a vowel?", a: ["B", "E", "F", "G"], c: 1 },
    { q: "What letter comes after 'M' in the alphabet?", a: ["L", "N", "O", "P"], c: 1 },
    { q: "What letter comes before 'G'?", a: ["F", "H", "E", "I"], c: 0 },
    { q: "Which is a capital letter?", a: ["a", "b", "G", "d"], c: 2 },
    { q: "How many vowels are in the English alphabet?", a: ["5", "6", "21", "26"], c: 0 },
    { q: "Which letter sounds like the buzzing of a bee?", a: ["B", "S", "Z", "V"], c: 2 },
    { q: "Which word starts with the letter 'P'?", a: ["Apple", "Banana", "Pear", "Orange"], c: 2 },
    { q: "How many consonants are in the English alphabet?", a: ["5", "21", "26", "28"], c: 1 },
    { q: "Which letter is the last letter of the alphabet?", a: ["Y", "Z", "X", "W"], c: 1 },
    { q: "What letter makes the 'Sss' sound like a snake?", a: ["C", "S", "Z", "F"], c: 1 },
    { q: "What letter comes after 'T'?", a: ["S", "U", "V", "W"], c: 1 },
    { q: "Which of these is a lowercase letter?", a: ["A", "m", "K", "D"], c: 1 },
    { q: "Which letter comes between 'H' and 'J'?", a: ["G", "I", "K", "L"], c: 1 },
    { q: "What is the first letter of the alphabet?", a: ["A", "B", "Z", "O"], c: 0 },
    { q: "Which word has three vowels?", a: ["Cat", "Banana", "Dog", "Fly"], c: 1 }
  ],
  colors: [
    { q: "Which color is made by mixing red and yellow?", a: ["Green", "Orange", "Blue", "Purple"], c: 1 },
    { q: "Which color is made by mixing blue and yellow?", a: ["Red", "Orange", "Green", "Purple"], c: 2 },
    { q: "Which color is made by mixing red and blue?", a: ["Green", "Orange", "Blue", "Purple"], c: 3 },
    { q: "What are the three primary colors?", a: ["Green, Orange, Purple", "Red, Yellow, Blue", "Black, White, Grey", "Pink, Brown, Cyan"], c: 1 },
    { q: "What color do you get when you mix black and white?", a: ["Brown", "Grey", "Beige", "Charcoal"], c: 1 },
    { q: "What color is a ripe banana?", a: ["Red", "Yellow", "Green", "Blue"], c: 1 },
    { q: "What color is spinach?", a: ["Yellow", "Orange", "Green", "Purple"], c: 2 },
    { q: "What color are rubies?", a: ["Blue", "Green", "Red", "Yellow"], c: 2 },
    { q: "What color is made by mixing white and red?", a: ["Pink", "Orange", "Purple", "Magenta"], c: 0 },
    { q: "Which color represents a clear daylight sky?", a: ["Red", "Green", "Blue", "Yellow"], c: 2 },
    { q: "What color do you get if you mix yellow and red and blue?", a: ["White", "Brown", "Purple", "Pink"], c: 1 },
    { q: "What color is the cross in the Swiss Flag?", a: ["Red", "White", "Blue", "Green"], c: 1 },
    { q: "What color are flamingos?", a: ["Blue", "Green", "Pink", "Yellow"], c: 2 },
    { q: "Which color is formed by adding white to blue?", a: ["Navy", "Light Blue", "Teal", "Indigo"], c: 1 },
    { q: "What is the color of a classic fire engine?", a: ["Yellow", "Blue", "Red", "Green"], c: 2 }
  ],
  shapes: [
    { q: "Which shape has 3 sides?", a: ["Circle", "Triangle", "Square", "Oval"], c: 1 },
    { q: "Which shape is perfectly round like a coin?", a: ["Square", "Circle", "Rectangle", "Oval"], c: 1 },
    { q: "Which shape has 4 equal sides and 4 corners?", a: ["Triangle", "Rectangle", "Square", "Pentagon"], c: 2 },
    { q: "Which shape looks like a stretched out square with two long sides?", a: ["Circle", "Rectangle", "Oval", "Triangle"], c: 1 },
    { q: "How many sides does a pentagon have?", a: ["5", "6", "8", "10"], c: 0 },
    { q: "How many sides does a hexagon have?", a: ["5", "6", "8", "10"], c: 1 },
    { q: "How many sides does an octagon have?", a: ["5", "6", "8", "10"], c: 2 },
    { q: "What 3D shape looks like a party hat or an ice cream bottom?", a: ["Cube", "Cylinder", "Cone", "Sphere"], c: 2 },
    { q: "What 3D shape looks like a cardboard box?", a: ["Cylinder", "Sphere", "Cube", "Cone"], c: 2 },
    { q: "What 3D shape is perfectly round like a basketball?", a: ["Circle", "Sphere", "Cylinder", "Cone"], c: 1 },
    { q: "How many corners does a circle have?", a: ["0", "1", "4", "infinite"], c: 0 },
    { q: "What shape has 5 points like a night sky light?", a: ["Pentagon", "Star", "Oval", "Diamond"], c: 1 },
    { q: "Which shape is named after a diamond deck card?", a: ["Rhombus / Diamond", "Square", "Ovals", "Trapezoid"], c: 0 },
    { q: "What do you call a shape with 10 sides?", a: ["Decagon", "Octagon", "Hexagon", "Pentagon"], c: 0 },
    { q: "What shape has 4 sides but is skewed (slanted)?", a: ["Parallelogram", "Triangle", "Hexagon", "Circle"], c: 0 }
  ],
  math: [
    { q: "What is 8 + 7?", a: ["13", "14", "15", "16"], c: 2 },
    { q: "What is 14 - 6?", a: ["7", "8", "9", "10"], c: 1 },
    { q: "What is 3 x 4?", a: ["7", "10", "12", "15"], c: 2 },
    { q: "What is 16 divided by 2?", a: ["6", "7", "8", "9"], c: 2 },
    { q: "If you have 5 apples and buy 8 more, how many do you have?", a: ["12", "13", "14", "15"], c: 1 },
    { q: "What is half of 50?", a: ["20", "25", "30", "40"], c: 1 },
    { q: "What is 20 + 30 - 10?", a: ["30", "40", "50", "60"], c: 1 },
    { q: "What is 9 multiplied by 3?", a: ["24", "27", "30", "36"], c: 1 },
    { q: "What is 40 divided by 5?", a: ["6", "7", "8", "9"], c: 2 },
    { q: "If you share 12 cookies equally among 3 friends, how many does each get?", a: ["3", "4", "5", "6"], c: 1 },
    { q: "What is 100 - 45?", a: ["45", "55", "65", "75"], c: 1 },
    { q: "What is 2 x 2 x 2?", a: ["6", "8", "10", "12"], c: 1 },
    { q: "What is 70 + 80?", a: ["130", "140", "150", "160"], c: 2 },
    { q: "What number is double of 14?", a: ["24", "26", "28", "30"], c: 2 },
    { q: "What is 0 multiplied by 99?", a: ["0", "99", "100", "990"], c: 0 }
  ],
  science: [
    { q: "Which gas do plants need to absorb for photosynthesis?", a: ["Oxygen", "Carbon Dioxide", "Hydrogen", "Helium"], c: 1 },
    { q: "What is the center of an atom called?", a: ["Electron", "Proton", "Nucleus", "Neutron"], c: 2 },
    { q: "How many states of matter are commonly found on Earth?", a: ["2", "3", "4", "5"], c: 1 },
    { q: "What temperature does water boil at?", a: ["50°C", "100°C", "150°C", "200°C"], c: 1 },
    { q: "Which organ allows us to breathe oxygen?", a: ["Lungs", "Heart", "Stomach", "Liver"], c: 0 },
    { q: "What covers most of planet Earth's surface?", a: ["Dirt", "Water", "Ice", "Forests"], c: 1 },
    { q: "What force pulls things towards the ground?", a: ["Wind", "Magnetism", "Gravity", "Electricity"], c: 2 },
    { q: "What turns liquid water into gas?", a: ["Freezing", "Evaporation", "Condensation", "Melting"], c: 1 },
    { q: "What do we call the path Earth takes around the Sun?", a: ["Road", "Orbit", "Gravity", "Spin"], c: 1 },
    { q: "What is the study of living things called?", a: ["Physics", "Chemistry", "Biology", "Geology"], c: 2 },
    { q: "Which is the largest organ of the human body?", a: ["Brain", "Liver", "Skin", "Lungs"], c: 2 },
    { q: "What are the skeletons of humans made of?", a: ["Wood", "Cartilage", "Bones", "Steel"], c: 2 },
    { q: "Which planet is famous for being very cold and having blue gas?", a: ["Mars", "Venus", "Neptune", "Mercury"], c: 2 },
    { q: "What are clouds made of?", a: ["Smoke", "Cotton", "Water droplets / Ice", "Gas"], c: 2 },
    { q: "Which part of the plant absorbs water from the soil?", a: ["Leaves", "Stem", "Roots", "Flower"], c: 2 }
  ],
  music: [
    { q: "Which instrument has black and white keys and is played with fingers?", a: ["Guitar", "Violin", "Piano", "Flute"], c: 2 },
    { q: "Which instrument has six strings and is plucked or strummed?", a: ["Piano", "Drum", "Guitar", "Trumpet"], c: 2 },
    { q: "What do we call a person who leads a grand musical orchestra?", a: ["Director", "Conductor", "Singer", "Drummer"], c: 1 },
    { q: "Which percussion instrument do you strike with sticks?", a: ["Flute", "Violin", "Drum", "Piano"], c: 2 },
    { q: "How many notes are in a basic major musical scale?", a: ["5", "7", "8", "12"], c: 1 },
    { q: "Which instrument is played by blowing air through a metal tube with keys?", a: ["Flute", "Guitar", "Violin", "Drum"], c: 0 },
    { q: "What do we call the speed or pace of a musical piece?", a: ["Pitch", "Tempo", "Volume", "Scale"], c: 1 },
    { q: "Which instrument has a brass horn and keys, popular in jazz?", a: ["Flute", "Saxophone", "Violin", "Harp"], c: 1 },
    { q: "What do you call the highness or lowness of a sound?", a: ["Pitch", "Tempo", "Volume", "Beat"], c: 0 },
    { q: "Which string instrument is rested on the shoulder and played with a bow?", a: ["Guitar", "Harp", "Violin", "Cello"], c: 2 },
    { q: "What do you call a group of people singing together?", a: ["Band", "Choir", "Duet", "Orchestra"], c: 1 },
    { q: "Which brass instrument has three valves and a bright, loud chirp?", a: ["Trombone", "Tuba", "Trumpet", "French Horn"], c: 2 },
    { q: "Which instrument is very large, triangular, and has 47 strings?", a: ["Guitar", "Harp", "Violin", "Piano"], c: 1 },
    { q: "What do you call a song played by exactly two musicians?", a: ["Solo", "Duet", "Trio", "Quartet"], c: 1 },
    { q: "What are written symbols for musical sounds called?", a: ["Letters", "Notes", "Lyrics", "Numbers"], c: 1 }
  ],
  nature: [
    { q: "What process do green leaves use sunlight to make food?", a: ["Respiration", "Photosynthesis", "Evaporation", "Digestion"], c: 1 },
    { q: "Which gas do trees absorb from the atmosphere?", a: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], c: 1 },
    { q: "What is the tallest species of tree on Earth?", a: ["Pine", "Oak", "Redwood", "Maple"], c: 2 },
    { q: "What do we call a forest that gets huge amounts of rain?", a: ["Desert", "Tundra", "Rainforest", "Savanna"], c: 2 },
    { q: "Which season has trees dropping their colorful leaves?", a: ["Spring", "Summer", "Autumn / Fall", "Winter"], c: 2 },
    { q: "What is the green chemical in leaves that captures light?", a: ["Water", "Chlorophyll", "Iron", "Carbon"], c: 1 },
    { q: "What do we call a very dry sandy place with very few plants?", a: ["Forest", "Swamp", "Desert", "Jungle"], c: 2 },
    { q: "Which animal is famous for building wooden dams in streams?", a: ["Otter", "Beaver", "Platypus", "Seal"], c: 1 },
    { q: "What do we call the sweet juice inside flowers that bees drink?", a: ["Honey", "Sap", "Nectar", "Water"], c: 2 },
    { q: "What turns a caterpillar into a butterfly?", a: ["Metamorphosis", "Erosion", "Respiration", "Photosynthesis"], c: 0 },
    { q: "What do we call the slow wearing away of rocks by wind and water?", a: ["Eruption", "Erosion", "Sediment", "Gravity"], c: 1 },
    { q: "What is the study of how plants and animals interact with their homes?", a: ["Astronomy", "Ecology", "Geology", "Physics"], c: 1 },
    { q: "Which of these is a decomposer, recycling dead plants in soil?", a: ["Mushroom / Fungi", "Grass", "Rabbit", "Deer"], c: 0 },
    { q: "What is the main source of energy for all life on Earth?", a: ["The Moon", "The Ocean", "The Sun", "Wind"], c: 2 },
    { q: "What do we call a baby tree growing from a seed?", a: ["Sprout / Sapling", "Spore", "Twig", "Bush"], c: 0 }
  ],
  vocabulary: [
    { q: "Which word is a synonym for 'Huge'?", a: ["Tiny", "Large", "Heavy", "Small"], c: 1 },
    { q: "Which word is an antonym for 'Dark'?", a: ["Black", "Light", "Dim", "Cold"], c: 1 },
    { q: "Which word is spelled correctly?", a: ["Beautiful", "Beautifull", "Butiful", "Beatiful"], c: 0 },
    { q: "What is the plural of the word 'Child'?", a: ["Childs", "Children", "Childrens", "Childes"], c: 1 },
    { q: "What punctuation mark is used at the end of a question?", a: ["Comma", "Period", "Question Mark", "Exclamation Point"], c: 2 },
    { q: "Which word describes a person who is very smart?", a: ["Ignorant", "Intelligent", "Clumsy", "Weak"], c: 1 },
    { q: "Which word represents the action of moving fast?", a: ["Run", "Sleep", "Sit", "Stand"], c: 0 },
    { q: "Which of these is a noun?", a: ["Quickly", "Jump", "Dog", "Blue"], c: 2 },
    { q: "Which of these is a verb?", a: ["Book", "Read", "Soft", "Slowly"], c: 1 },
    { q: "Which of these is an adjective?", a: ["Table", "Run", "Beautiful", "Happily"], c: 2 },
    { q: "What is the opposite of 'Difficult'?", a: ["Hard", "Rough", "Easy", "Complicated"], c: 2 },
    { q: "Which word represents a collection of maps?", a: ["Dictionary", "Encyclopedia", "Atlas", "Novel"], c: 2 },
    { q: "What is a word that sounds the same as another but has a different meaning?", a: ["Synonym", "Antonym", "Homophone", "Acronym"], c: 2 },
    { q: "What is the prefix in the word 'Unhappy'?", a: ["Un", "Happy", "Py", "Ha"], c: 0 },
    { q: "What is the suffix in the word 'Quickly'?", a: ["Quick", "Ly", "Ic", "Ui"], c: 1 }
  ],
  math_geometry: [
    { q: "How many sides does a triangle have?", a: ["3", "4", "5", "6"], c: 0 },
    { q: "What is the sum of angles in a flat triangle?", a: ["90 degrees", "180 degrees", "270 degrees", "360 degrees"], c: 1 },
    { q: "What do you call a corner where two lines meet in a shape?", a: ["Side", "Vertex", "Edge", "Face"], c: 1 },
    { q: "What shape has four equal sides and 90-degree corners?", a: ["Rectangle", "Rhombus", "Square", "Parallelogram"], c: 2 },
    { q: "How many degrees are in a straight line?", a: ["90", "180", "270", "360"], c: 1 },
    { q: "What is the distance around the outside of a circle called?", a: ["Diameter", "Radius", "Circumference", "Area"], c: 2 },
    { q: "What line connects the center of a circle to its outer edge?", a: ["Diameter", "Radius", "Chord", "Tangent"], c: 1 },
    { q: "What do you call an angle that is greater than 90 degrees but less than 180?", a: ["Acute", "Obtuse", "Right", "Reflex"], c: 1 },
    { q: "What do you call an angle that is less than 90 degrees?", a: ["Obtuse", "Right", "Acute", "Straight"], c: 2 },
    { q: "How many dimensions does a solid 3D cube have?", a: ["1", "2", "3", "4"], c: 2 },
    { q: "What is the term for two lines that never meet and stay the same distance apart?", a: ["Perpendicular", "Parallel", "Intersecting", "Diagonal"], c: 1 },
    { q: "How many faces does a standard cube have?", a: ["4", "6", "8", "12"], c: 1 },
    { q: "What shape has eight sides?", a: ["Hexagon", "Pentagon", "Octagon", "Decagon"], c: 2 },
    { q: "What is the formula for the area of a rectangle?", a: ["Side x Side", "Length x Width", "Base x Height / 2", "2 x (Length + Width)"], c: 1 },
    { q: "How many edges does a 3D pyramid with a square base have?", a: ["5", "6", "8", "10"], c: 2 }
  ],
  solar_system: [
    { q: "Which planet is closest to the Sun?", a: ["Venus", "Earth", "Mercury", "Mars"], c: 2 },
    { q: "What is the largest planet in our Solar System?", a: ["Saturn", "Jupiter", "Uranus", "Neptune"], c: 1 },
    { q: "Which planet is famous for its bright, wide rings?", a: ["Jupiter", "Saturn", "Uranus", "Neptune"], c: 1 },
    { q: "Which planet is known as the 'Red Planet'?", a: ["Venus", "Mars", "Jupiter", "Mercury"], c: 1 },
    { q: "Which is the hottest planet in our solar system?", a: ["Mercury", "Venus", "Mars", "Jupiter"], c: 1 },
    { q: "What is the name of our Solar System's home galaxy?", a: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"], c: 1 },
    { q: "What is the giant ball of hot plasma at the center of our solar system?", a: ["Jupiter", "The Moon", "The Sun", "Sirius"], c: 2 },
    { q: "Which planet rotates backwards compared to most other planets?", a: ["Mars", "Venus", "Jupiter", "Saturn"], c: 1 },
    { q: "What lies between the orbits of Mars and Jupiter?", a: ["Kuiper Belt", "Oort Cloud", "Asteroid Belt", "Ring System"], c: 2 },
    { q: "Which moon is the largest in our solar system, orbiting Jupiter?", a: ["Titan", "Ganymede", "Europa", "Io"], c: 1 },
    { q: "Which planet is farthest from the Sun in our active solar system?", a: ["Uranus", "Neptune", "Saturn", "Pluto"], c: 1 },
    { q: "What is the name of the spacecraft that carried Neil Armstrong to the moon?", a: ["Apollo 11", "Voyager 1", "Sputnik", "Hubble"], c: 0 },
    { q: "What force keeps the planets in orbit around the Sun?", a: ["Magnetism", "Gravity", "Friction", "Centrifugal"], c: 1 },
    { q: "What is a celestial body that is not quite a planet, like Pluto, called?", a: ["Asteroid", "Meteor", "Dwarf Planet", "Comet"], c: 2 },
    { q: "What are comets mostly made of?", a: ["Metal", "Ice, dust, and rock", "Gas", "Lava"], c: 1 }
  ],
  dinosaurs_science: [
    { q: "What geological era did dinosaurs live in?", a: ["Mesozoic", "Cenozoic", "Paleozoic", "Precambrian"], c: 0 },
    { q: "What is the study of ancient fossils called?", a: ["Archaeology", "Geology", "Paleontology", "Anthropology"], c: 2 },
    { q: "Which dinosaur period was the oldest, when dinosaurs first appeared?", a: ["Jurassic", "Triassic", "Cretaceous", "Neogene"], c: 1 },
    { q: "In which period did famous giants like T-Rex and Triceratops live?", a: ["Triassic", "Jurassic", "Cretaceous", "Permian"], c: 2 },
    { q: "What rock type are most dinosaur fossils found in?", a: ["Igneous", "Metamorphic", "Sedimentary", "Obsidian"], c: 2 },
    { q: "What are modern birds highly believed to have evolved from?", a: ["Pterodactyls", "Theropod Dinosaurs", "Sauropods", "Mammals"], c: 1 },
    { q: "What substance preserves ancient insects perfectly for millions of years?", a: ["Fossilized Wood", "Amber (Fossilized Tree Resin)", "Coal", "Ice"], c: 1 },
    { q: "Which massive marine reptile was a top ocean predator, not a dinosaur?", a: ["Spinosaurus", "Mosasaurus", "Megalodon", "Plesiosaur"], c: 1 },
    { q: "What did herbivorous dinosaurs use to grind up tough plants in their stomachs?", a: ["Sharp teeth", "Gastroliths (Stomach Stones)", "Acid", "Claws"], c: 1 },
    { q: "What event is widely believed to have caused the extinction of the dinosaurs?", a: ["Ice Age", "Asteroid Impact", "Volcanic eruptions", "Disease"], c: 1 },
    { q: "What is the hard, mineralized remains of a prehistoric animal called?", a: ["Bone", "Fossil", "Crystal", "Stone"], c: 1 },
    { q: "Which dinosaur had the smallest brain compared to its body size?", a: ["Stegosaurus", "Velociraptor", "Tyrannosaurus", "Troodon"], c: 0 },
    { q: "Which dinosaur is considered one of the smartest due to its brain-to-body ratio?", a: ["Triceratops", "Brachiosaurus", "Troodon / Velociraptor", "Ankylosaurus"], c: 2 },
    { q: "How did dinosaurs reproduce?", a: ["Laying eggs", "Live birth", "Spores", "Budding"], c: 0 },
    { q: "What was the supercontinent called when dinosaurs first appeared in the Triassic?", a: ["Laurasia", "Gondwana", "Pangaea", "Atlantis"], c: 2 }
  ],
  human_biology: [
    { q: "Which system is responsible for defending your body against germs?", a: ["Digestive", "Nervous", "Immune", "Circulatory"], c: 2 },
    { q: "What are the tiny units that make up all living things?", a: ["Atoms", "Cells", "Molecules", "Organs"], c: 1 },
    { q: "Which organ digests your food using acid?", a: ["Heart", "Lungs", "Stomach", "Kidney"], c: 2 },
    { q: "What type of blood cells fight infections?", a: ["Red Blood Cells", "White Blood Cells", "Platelets", "Plasma"], c: 1 },
    { q: "Which system gives our body structure and protects our organs?", a: ["Muscular", "Skeletal", "Nervous", "Respiratory"], c: 1 },
    { q: "What is the chemical inside cells that holds genetic instructions?", a: ["RNA", "DNA", "Protein", "Glucose"], c: 1 },
    { q: "What connects your brain to the rest of your body, sending signals?", a: ["Spinal Cord / Nervous System", "Veins", "Muscles", "Bones"], c: 0 },
    { q: "Which organ produces insulin to regulate sugar levels?", a: ["Liver", "Kidneys", "Pancreas", "Gallbladder"], c: 2 },
    { q: "Which part of the respiratory system is commonly called the windpipe?", a: ["Larynx", "Pharynx", "Trachea", "Bronchus"], c: 2 },
    { q: "What chemical element is essential for building strong bones?", a: ["Iron", "Calcium", "Potassium", "Sodium"], c: 1 },
    { q: "Where does most of the absorption of nutrients take place in the body?", a: ["Stomach", "Large Intestine", "Small Intestine", "Esophagus"], c: 2 },
    { q: "What is the main function of red blood cells?", a: ["Fight germs", "Carry oxygen", "Clot blood", "Produce energy"], c: 1 },
    { q: "What are the tiny blood vessels where oxygen is exchanged with cells?", a: ["Arteries", "Veins", "Capillaries", "Ventricles"], c: 2 },
    { q: "What muscular tube connects your mouth to your stomach?", a: ["Trachea", "Esophagus", "Urethra", "Intestine"], c: 1 },
    { q: "Which organ cleanses toxins from your blood?", a: ["Kidneys", "Liver", "Lungs", "Stomach"], c: 1 }
  ],
  earth_sciences: [
    { q: "What is the middle layer of Earth, lying below the crust?", a: ["Inner Core", "Outer Core", "Mantle", "Crust"], c: 2 },
    { q: "What do we call molten rock when it is still underground?", a: ["Lava", "Magma", "Basalt", "Obsidian"], c: 1 },
    { q: "What is molten rock called once it erupts onto Earth's surface?", a: ["Magma", "Lava", "Pumice", "Ash"], c: 1 },
    { q: "What process recycles water through evaporation, condensation, and rain?", a: ["Photosynthesis", "Rock Cycle", "Water Cycle", "Erosion"], c: 2 },
    { q: "What type of rock is formed by cooling lava or magma?", a: ["Sedimentary", "Igneous", "Metamorphic", "Sandstone"], c: 1 },
    { q: "What type of rock is formed from compacted sand, mud, and shells?", a: ["Igneous", "Metamorphic", "Sedimentary", "Granite"], c: 2 },
    { q: "What type of rock is formed when heat and pressure alter existing rocks?", a: ["Sedimentary", "Igneous", "Metamorphic", "Basalt"], c: 2 },
    { q: "What scale is used to measure the intensity of earthquakes?", a: ["Celsius Scale", "Richter Scale", "Beaufort Scale", "Mohs Scale"], c: 1 },
    { q: "What causes Earth's tectonic plates to move slowly?", a: ["Wind", "Ocean currents", "Convection currents in the mantle", "Moon gravity"], c: 2 },
    { q: "What is the solid outermost layer of Earth called?", a: ["Mantle", "Crust", "Atmosphere", "Core"], c: 1 },
    { q: "What gas makes up the majority of Earth's atmosphere?", a: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], c: 2 },
    { q: "What is the slow wearing away of soil and rocks by wind and water?", a: ["Erosion", "Weathering", "Deposition", "Siltation"], c: 0 },
    { q: "What massive sheets of ice move slowly down mountain valleys?", a: ["Icebergs", "Glaciers", "Avalanches", "Ice Floes"], c: 1 },
    { q: "What protects Earth from dangerous solar radiation?", a: ["Ozone Layer / Magnetic Field", "Clouds", "Ocean water", "The Moon"], c: 0 },
    { q: "What do we call the supercontinent that existed 250 million years ago?", a: ["Gondwana", "Pangaea", "Laurasia", "Rodinia"], c: 1 }
  ],
  physics_fun: [
    { q: "What force pulls objects toward each other, keeping us on the ground?", a: ["Magnetism", "Electricity", "Gravity", "Friction"], c: 2 },
    { q: "What force opposes motion when two surfaces rub together?", a: ["Gravity", "Friction", "Inertia", "Buoyancy"], c: 1 },
    { q: "What form of energy is produced by vibrating objects?", a: ["Light", "Heat", "Sound", "Electricity"], c: 2 },
    { q: "Which simple machine uses a wheel and a rope to lift heavy objects?", a: ["Lever", "Pulley", "Inclined Plane", "Wedge"], c: 1 },
    { q: "What materials allow electricity or heat to pass through them easily?", a: ["Insulators", "Conductors", "Resistors", "Semiconductors"], c: 1 },
    { q: "What materials block or slow down the flow of electricity?", a: ["Conductors", "Insulators", "Metals", "Electrolytes"], c: 1 },
    { q: "What basic particle has a negative charge and flows in electrical currents?", a: ["Proton", "Neutron", "Electron", "Positron"], c: 2 },
    { q: "Which simple machine is a flat surface tilted at an angle, like a ramp?", a: ["Lever", "Screw", "Inclined Plane", "Wedge"], c: 2 },
    { q: "What color is formed when all colors of visible light are combined?", a: ["Black", "Grey", "White", "Transparent"], c: 2 },
    { q: "What color is formed by the complete absence of light?", a: ["White", "Black", "Charcoal", "Shadow"], c: 1 },
    { q: "What describes the bending of light as it passes from air into water?", a: ["Reflection", "Refraction", "Absorption", "Diffraction"], c: 1 },
    { q: "What is the speed of sound approximately at sea level?", a: ["343 m/s", "1000 m/s", "1500 m/s", "300,000 km/s"], c: 0 },
    { q: "Which simple machine is a rigid bar that pivots around a fixed point?", a: ["Pulley", "Lever", "Wheel and Axle", "Screw"], c: 1 },
    { q: "What is the pivot point of a lever called?", a: ["Effort", "Load", "Fulcrum", "Pivot"], c: 2 },
    { q: "What states that an object at rest will stay at rest unless acted on by a force?", a: ["Gravity", "Inertia / Newton's 1st Law", "Friction", "Momentum"], c: 1 }
  ],
  chemistry_magic: [
    { q: "What is the chemical formula for water?", a: ["CO2", "H2O", "O2", "NaCl"], c: 1 },
    { q: "What represents the basic building blocks of all matter?", a: ["Cells", "Atoms", "Molecules", "Elements"], c: 1 },
    { q: "What chart organizes all known chemical elements?", a: ["Periodic Table", "Bar Chart", "Geological Scale", "Star Map"], c: 0 },
    { q: "What gas is highly flammable and is the lightest element on the Periodic Table?", a: ["Oxygen", "Hydrogen", "Helium", "Nitrogen"], c: 1 },
    { q: "What is the chemical formula for Carbon Dioxide?", a: ["CO", "CO2", "O2", "C2O"], c: 1 },
    { q: "What chemical substance has a pH level below 7?", a: ["Base / Alkaline", "Acid", "Neutral", "Salt"], c: 1 },
    { q: "What chemical substance has a pH level above 7?", a: ["Acid", "Base / Alkaline", "Salt", "Neutral"], c: 1 },
    { q: "What is the pH level of pure neutral water?", a: ["1", "5", "7", "14"], c: 2 },
    { q: "What do we call a chemical reaction that releases heat or light?", a: ["Endothermic", "Exothermic", "Catalytic", "Neutralizing"], c: 1 },
    { q: "What is the chemical name for common table salt?", a: ["Sodium Chloride (NaCl)", "Calcium Carbonate", "Sodium Bicarbonate", "Potassium Iodide"], c: 0 },
    { q: "What gas is produced when baking soda is mixed with vinegar?", a: ["Oxygen", "Hydrogen", "Carbon Dioxide", "Nitrogen"], c: 2 },
    { q: "What state of matter has a fixed volume but takes the shape of its container?", a: ["Solid", "Liquid", "Gas", "Plasma"], c: 1 },
    { q: "What state of matter expands to fill any container and has no fixed shape?", a: ["Liquid", "Solid", "Gas", "Plasma"], c: 2 },
    { q: "What is the process of a liquid turning into a gas called?", a: ["Melting", "Freezing", "Evaporation", "Condensation"], c: 2 },
    { q: "What subatomic particles have a positive charge and sit in the nucleus?", a: ["Electrons", "Neutrons", "Protons", "Quarks"], c: 2 }
  ],
  world_landmarks: [
    { q: "In which country is the ancient stone monument Stonehenge?", a: ["Ireland", "France", "United Kingdom", "Scotland"], c: 2 },
    { q: "Which city is famous for the Statue of Liberty?", a: ["Boston", "New York City", "Los Angeles", "Chicago"], c: 1 },
    { q: "In which country can you visit the ancient ruins of Petra?", a: ["Egypt", "Turkey", "Jordan", "Greece"], c: 2 },
    { q: "Where can you visit the leaning Tower of Pisa?", a: ["Spain", "France", "Italy", "Greece"], c: 2 },
    { q: "Which ancient landmark runs for thousands of miles across northern China?", a: ["Great Wall of China", "Silk Road", "Grand Canal", "Terracotta Army"], c: 0 },
    { q: "In which country is the massive red sandstone monolith Uluru?", a: ["South Africa", "Australia", "Brazil", "India"], c: 1 },
    { q: "In which city can you see the modern opera house with sail-like roofs?", a: ["London", "Sydney", "New York", "Paris"], c: 1 },
    { q: "Where is the ancient white marble mausoleum Taj Mahal?", a: ["India", "Pakistan", "Nepal", "Thailand"], c: 0 },
    { q: "In which country is the ancient mountain citadel Machu Picchu?", a: ["Ecuador", "Peru", "Chile", "Colombia"], c: 1 },
    { q: "Which landmark represents the massive clock tower in London?", a: ["Eiffel Tower", "Big Ben / Elizabeth Tower", "Empire State", "Colosseum"], c: 1 },
    { q: "Which country has the Pyramids of Giza?", a: ["Mexico", "Peru", "Egypt", "Sudan"], c: 2 },
    { q: "In which city is the massive arch landmark Eiffel Tower?", a: ["Berlin", "Rome", "Paris", "London"], c: 2 },
    { q: "Where is the ancient stone amphitheater Colosseum?", a: ["Greece", "Italy", "Spain", "Egypt"], c: 1 },
    { q: "Which landmark represents the massive suspension bridge in San Francisco?", a: ["Brooklyn Bridge", "Golden Gate Bridge", "Tower Bridge", "Sydney Harbour Bridge"], c: 1 },
    { q: "In which country is the beautiful ancient temple complex Angkor Wat?", a: ["Thailand", "Vietnam", "Cambodia", "Laos"], c: 2 }
  ],
  ancient_civilizations: [
    { q: "Which civilization was famous for hieroglyphics and mummification?", a: ["Romans", "Greeks", "Egyptians", "Persians"], c: 2 },
    { q: "Which civilization invented democratic voting systems and held the first Olympics?", a: ["Romans", "Greeks", "Aztecs", "Babylonians"], c: 1 },
    { q: "Which empire built thousands of miles of paved roads and spoke Latin?", a: ["Greek Empire", "Roman Empire", "Persian Empire", "Mayan Empire"], c: 1 },
    { q: "What was the ancient river valley civilization located between the Tigris and Euphrates rivers?", a: ["Egypt", "Mesopotamia", "Indus Valley", "China"], c: 1 },
    { q: "Which Mesoamerican civilization built stepped stone pyramids in dense jungles?", a: ["Aztecs", "Incas", "Maya", "Romans"], c: 2 },
    { q: "Which ancient civilization developed in the Andes mountains, utilizing Machu Picchu?", a: ["Aztecs", "Incas", "Maya", "Toltecs"], c: 1 },
    { q: "What massive stone structures served as tombs for Egyptian pharaohs?", a: ["Temples", "Obelisks", "Pyramids", "Ziggurats"], c: 2 },
    { q: "What ancient code represents the oldest written laws, from Babylon?", a: ["Code of Hammurabi", "Twelve Tables", "Magna Carta", "Justinian Code"], c: 0 },
    { q: "Which river valley civilization developed around Mohenjo-Daro and Harappa?", a: ["Nile Valley", "Mesopotamia", "Indus Valley", "Yellow River"], c: 2 },
    { q: "What represents the oldest writing system in ancient Mesopotamia?", a: ["Hieroglyphics", "Cuneiform", "Alphabet", "Runes"], c: 1 },
    { q: "Which city-state was the arch-rival of Athens in ancient Greece?", a: ["Thebes", "Sparta", "Corinth", "Troy"], c: 1 },
    { q: "Who was the legendary young pharaoh of Egypt whose intact tomb was found in 1922?", a: ["Ramses II", "King Tutankhamun", "Akhenaten", "Khufu"], c: 1 },
    { q: "Which empire was ruled by Cyrus the Great and clashed with Greece?", a: ["Roman Empire", "Persian Empire", "Ottoman Empire", "Byzantine Empire"], c: 1 },
    { q: "What is the ancient Chinese fortification built to keep out invaders?", a: ["Great Wall", "Grand Canal", "Silk Road", "Terracotta Army"], c: 0 },
    { q: "What ancient Greek epic poem describes the siege of Troy?", a: ["The Odyssey", "The Iliad", "The Aeneid", "Gilgamesh"], c: 1 }
  ]
};

// --- DYNAMIC CATEGORY METADATA (56 total) ---
const CATEGORY_META = {
  // Kids (20)
  vehicles: { name: "Vehicles", desc: "Cars, planes and speedy rides", icon: "🚗", shelf: "kids", order: 0 },
  countries: { name: "Countries", desc: "Explore the world", icon: "🌍", shelf: "kids", order: 1 },
  space: { name: "Space", desc: "Planets and stars", icon: "🌌", shelf: "kids", order: 2 },
  dinosaurs: { name: "Dinosaurs", desc: "Ancient giant creatures", icon: "🦖", shelf: "kids", order: 3 },
  places: { name: "Places", desc: "Amazing places around us", icon: "🏰", shelf: "kids", order: 4 },
  sea_creatures: { name: "Sea Creatures", desc: "Deep ocean adventures", icon: "🐠", shelf: "kids", order: 5 },
  birds: { name: "Birds", desc: "Flying friends", icon: "🐦", shelf: "kids", order: 6 },
  insects: { name: "Insects", desc: "Tiny creatures everywhere", icon: "🐞", shelf: "kids", order: 7 },
  weather: { name: "Weather", desc: "Sun, rain and storms", icon: "🌦", shelf: "kids", order: 8 },
  time: { name: "Time", desc: "Days, months and clocks", icon: "⏰", shelf: "kids", order: 9 },
  history: { name: "History", desc: "Legends and tales of past", icon: "📜", shelf: "kids", order: 10 },
  body: { name: "Human Body", desc: "Anatomy and human senses", icon: "🦴", shelf: "kids", order: 11 },
  plants: { name: "Plants", desc: "Green foliage and botany", icon: "🌸", shelf: "kids", order: 12 },
  safety: { name: "Safety Patrol", desc: "Rules and safe actions", icon: "🚨", shelf: "kids", order: 13 },
  jobs: { name: "Cool Careers", desc: "Professions in our society", icon: "🧑‍⚕️", shelf: "kids", order: 14 },
  dinosaurs_advanced: { name: "Mega Dinosaurs", desc: "Deep fossil excavations", icon: "🦴", shelf: "kids", order: 15 },
  geography: { name: "Geography", desc: "Rivers, land and peaks", icon: "🏔️", shelf: "kids", order: 16 },
  inventions: { name: "Inventions", desc: "Epoch-making creations", icon: "💡", shelf: "kids", order: 17 },
  space_advanced: { name: "Cosmic Voids", desc: "Black holes and nebulas", icon: "🌌", shelf: "kids", order: 18 },
  animals_pets: { name: "Animal Pets", desc: "Dogs, cats and hopping kits", icon: "🐶", shelf: "kids", order: 19 },

  // Games (18)
  adventure: { name: "Adventure", desc: "RPGs and dragon quests", icon: "⚔️", shelf: "games", order: 0 },
  puzzle_master: { name: "Puzzle Master", desc: "Tricky riddles and logic", icon: "🧩", shelf: "games", order: 1 },
  treasure_hunt: { name: "Treasure Hunt", desc: "Gems, maps and gold chests", icon: "💎", shelf: "games", order: 2 },
  mythical_creatures: { name: "Mythical Creatures", desc: "Phoenixes and beasts", icon: "🐉", shelf: "games", order: 3 },
  challenges: { name: "Challenges", desc: "Hard logic core puzzles", icon: "🏆", shelf: "games", order: 4 },
  daily_missions: { name: "Habit Quests", desc: "Health, hygiene and habits", icon: "🔥", shelf: "games", order: 5 },
  skill_tests: { name: "Skill Tests", desc: "Mental calculations & matching", icon: "🎯", shelf: "games", order: 6 },
  random_quest: { name: "Random Quest", desc: "Mixed trivia collection", icon: "🎲", shelf: "games", order: 7 },
  rpg_bosses: { name: "RPG Duelists", desc: "Spells, classes and potions", icon: "🧙‍♀️", shelf: "games", order: 8 },
  cyber_trivia: { name: "Cyber Trivia", desc: "Coding and retro hardware", icon: "💻", shelf: "games", order: 9 },
  escape_room: { name: "Escape Room", desc: "Codes, locks and UV clues", icon: "🚪", shelf: "games", order: 10 },
  strategy: { name: "Grand Strategy", desc: "Chess arrays and gambits", icon: "♟️", shelf: "games", order: 11 },
  detective: { name: "Case Files", desc: "Fingerprints and alibis", icon: "🔍", shelf: "games", order: 12 },
  riddler: { name: "Riddler Crypt", desc: "Wordplay and paradoxes", icon: "🗝️", shelf: "games", order: 13 },
  survival_skills: { name: "Wilderness", desc: "Shelters, fire and SOS", icon: "⛺", shelf: "games", order: 14 },
  arcade_classics: { name: "Retro Arcades", desc: "Pong, Pacman and bricks", icon: "🕹️", shelf: "games", order: 15 },
  fantasy_worlds: { name: "Fantasy Realms", desc: "Elves, portals and magic", icon: "🪄", shelf: "games", order: 16 },
  superheroes: { name: "Superheroes", desc: "Capes, identities and steel", icon: "🦸‍♂️", shelf: "games", order: 17 },

  // Educational (18)
  numbers: { name: "Numbers", desc: "Basic counting blocks", icon: "🔢", shelf: "educational", order: 0 },
  alphabet: { name: "Alphabet", desc: "Letters, vowels and words", icon: "🔤", shelf: "educational", order: 1 },
  colors: { name: "Colors", desc: "Mix and match tones", icon: "🎨", shelf: "educational", order: 2 },
  shapes: { name: "Shapes", desc: "Geometrical outlines", icon: "📐", shelf: "educational", order: 3 },
  math: { name: "Math", desc: "Addition and divisions", icon: "➕", shelf: "educational", order: 4 },
  science: { name: "Science", desc: "Atoms, matter and elements", icon: "🧪", shelf: "educational", order: 5 },
  music: { name: "Music", desc: "Instruments and keys", icon: "🎵", shelf: "educational", order: 6 },
  nature: { name: "Nature", desc: "Ecology, sprouts and leaves", icon: "🌱", shelf: "educational", order: 7 },
  vocabulary: { name: "Vocabulary", desc: "Synonyms and spelling bees", icon: "📖", shelf: "educational", order: 8 },
  math_geometry: { name: "Geometry Space", desc: "Degrees, angles and vertexes", icon: "📐", shelf: "educational", order: 9 },
  solar_system: { name: "Solar System", desc: "Sun orbits and space crafts", icon: "🪐", shelf: "educational", order: 10 },
  dinosaurs_science: { name: "Paleo Science", desc: "Pangaea and prehistoric eras", icon: "🦕", shelf: "educational", order: 11 },
  human_biology: { name: "Body Biology", desc: "Organs, cells and DNA", icon: "🧬", shelf: "educational", order: 12 },
  earth_sciences: { name: "Earth Science", desc: "Tectonic plates & volcanoes", icon: "🌋", shelf: "educational", order: 13 },
  physics_fun: { name: "Fun Physics", desc: "Gravity, levers and friction", icon: "🧲", shelf: "educational", order: 14 },
  chemistry_magic: { name: "Chem Elements", desc: "Acids, chemical formulas & salts", icon: "🧪", shelf: "educational", order: 15 },
  world_landmarks: { name: "World Landmarks", desc: "Stonehenge and Eiffel peaks", icon: "🗼", shelf: "educational", order: 16 },
  ancient_civilizations: { name: "Ancient Worlds", desc: "Pyramids and Roman code", icon: "🏺", shelf: "educational", order: 17 }
};

// --- AUDIO SYNTHESIZER ENGINE ---
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

const AudioEngine = {
  playClick() {
    if (!gameSettings.soundFx) return;
    initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  },

  playCorrect() {
    if (!gameSettings.soundFx) return;
    initAudio();
    const now = audioCtx.currentTime;
    const playTone = (freq, start, duration) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.08, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + duration);
    };
    playTone(523.25, now, 0.1);     // C5
    playTone(659.25, now + 0.06, 0.1); // E5
    playTone(783.99, now + 0.12, 0.2); // G5
  },

  playIncorrect() {
    if (!gameSettings.soundFx) return;
    initAudio();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(130, now);
    osc.frequency.linearRampToValueAtTime(90, now + 0.25);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(now + 0.25);
  },

  playBossDamage() {
    if (!gameSettings.soundFx) return;
    initAudio();
    const now = audioCtx.currentTime;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc1.type = 'triangle';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(80, now);
    osc1.frequency.exponentialRampToValueAtTime(30, now + 0.4);
    osc2.frequency.setValueAtTime(82, now);
    osc2.frequency.exponentialRampToValueAtTime(32, now + 0.4);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.4);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);
    osc1.start();
    osc2.start();
    osc1.stop(now + 0.4);
    osc2.stop(now + 0.4);
  },

  playLevelUp() {
    if (!gameSettings.soundFx) return;
    initAudio();
    const now = audioCtx.currentTime;
    const playTone = (freq, start, duration) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.08, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + duration);
    };
    playTone(523.25, now, 0.12);      // C5
    playTone(587.33, now + 0.08, 0.12); // D5
    playTone(659.25, now + 0.16, 0.12); // E5
    playTone(783.99, now + 0.24, 0.12); // G5
    playTone(880.00, now + 0.32, 0.12); // A5
    playTone(1046.50, now + 0.4, 0.4);  // C6
  },

  playBadgeUnlock() {
    if (!gameSettings.soundFx) return;
    initAudio();
    const now = audioCtx.currentTime;
    for (let i = 0; i < 8; i++) {
      const freq = 1200 + i * 250;
      const time = now + i * 0.05;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.04, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(time);
      osc.stop(time + 0.15);
    }
  },

  playVictoryArpeggio() {
    if (!gameSettings.soundFx) return;
    initAudio();
    const now = audioCtx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C4, E4, G4, C5, E5, G5, C6
    notes.forEach((freq, index) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + index * 0.08);
      gain.gain.setValueAtTime(0.08, now + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.4);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + index * 0.08);
      osc.stop(now + index * 0.08 + 0.4);
    });
  }
};

// --- GAME CONFIG & STATE ---
let gameState = {
  email: "",
  username: "Guest Explorer",
  avatar: "🧙‍♂️",
  level: 1,
  xp: 0,
  coins: 0,
  streak: 0,
  questsCompletedCount: 0,
  lastLoginDate: null,
  lastClaimedDaily: null,
  activeMode: "normal",
  activeTheme: "neon",
  
  // Custom states
  questProgress: {},
  achievements: [],
  correctCount: 0,
  wrongCount: 0,
  dailyMissions: [],
  lastMissionDate: null,
  
  // Play state
  activeCategory: null,
  questionIndex: 0,
  correctAnswersCount: 0,
  survivalHearts: 3,
  lightningSeconds: 30,
  lightningTimerRef: null,
  
  // Endless
  endlessCorrectCount: 0,
  endlessActiveIndex: 0,
  endlessActivePool: [],
  
  // Boss
  bossActive: false,
  bossHp: 100,
  playerHp: 100,
  bossQuestionIndex: 0,
  bossQuestionsPool: []
};

let gameSettings = {
  soundFx: true
};

// --- CANVAS CONFETTI EFFECT ---
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiParticles = [];
let confettiTimer = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Confetti {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 8 + 5;
    this.color = `hsl(${Math.random() * 360}, 90%, 60%)`;
    this.speedX = Math.random() * 12 - 6;
    this.speedY = Math.random() * -12 - 5;
    this.gravity = 0.35;
    this.alpha = 1;
    this.decay = Math.random() * 0.015 + 0.01;
  }
  update() {
    this.speedY += this.gravity;
    this.x += this.speedX;
    this.y += this.speedY;
    this.alpha -= this.decay;
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.size, this.size);
    ctx.restore();
  }
}

function triggerConfetti() {
  confettiParticles = [];
  const bottomY = window.innerHeight + 10;
  for (let i = 0; i < 60; i++) {
    confettiParticles.push(new Confetti(50, bottomY - 50));
    confettiParticles.push(new Confetti(window.innerWidth - 50, bottomY - 50));
  }
  if (!confettiTimer) {
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = confettiParticles.length - 1; i >= 0; i--) {
    const p = confettiParticles[i];
    p.update();
    if (p.alpha <= 0) {
      confettiParticles.splice(i, 1);
    } else {
      p.draw();
    }
  }
  if (confettiParticles.length > 0) {
    confettiTimer = requestAnimationFrame(animateConfetti);
  } else {
    confettiTimer = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// --- DOM REGISTRATIONS ---
const elements = {
  // Layout views
  authLayout: document.getElementById('auth-layout'),
  gameLayout: document.getElementById('game-layout'),
  
  // Auth screen nodes
  splashScreen: document.getElementById('splash-screen'),
  welcomeScreen: document.getElementById('welcome-screen'),
  loginScreen: document.getElementById('login-screen'),
  signupScreen: document.getElementById('signup-screen'),
  forgotPasswordScreen: document.getElementById('forgot-password-screen'),
  profileScreen: document.getElementById('profile-screen'),
  dashboardScreen: document.getElementById('dashboard-screen'),
  quizScreen: document.getElementById('quiz-screen'),
  bossScreen: document.getElementById('boss-screen'),
  
  // Buttons
  welcomeLoginBtn: document.getElementById('welcome-login-btn'),
  welcomeSignupBtn: document.getElementById('welcome-signup-btn'),
  loginBackBtn: document.getElementById('login-back-btn'),
  signupBackBtn: document.getElementById('signup-back-btn'),
  forgotBackBtn: document.getElementById('forgot-back-btn'),
  forgotPasswordLink: document.getElementById('forgot-password-link'),
  signupSwitchBtn: document.getElementById('signup-switch-btn'),
  loginSwitchBtn: document.getElementById('login-switch-btn'),
  logoutBtn: document.getElementById('logout-btn'),
  headerAvatarBtn: document.getElementById('header-avatar-btn'),
  profileBackDashboardBtn: document.getElementById('profile-back-dashboard-btn'),
  saveProfileBtn: document.getElementById('save-profile-btn'),
  
  // Forms
  loginForm: document.getElementById('login-form'),
  signupForm: document.getElementById('signup-form'),
  forgotForm: document.getElementById('forgot-form'),
  
  // Form inputs
  loginEmail: document.getElementById('login-email'),
  loginPassword: document.getElementById('login-password'),
  googleLoginBtn: document.getElementById('google-login-btn'),
  signupUsername: document.getElementById('signup-username'),
  signupEmail: document.getElementById('signup-email'),
  signupPassword: document.getElementById('signup-password'),
  signupConfirmPassword: document.getElementById('signup-confirm-password'),
  signupAvatarGrid: document.getElementById('signup-avatar-grid'),
  editUsernameInput: document.getElementById('edit-username-input'),
  editAvatarGrid: document.getElementById('edit-avatar-grid'),
  forgotEmail: document.getElementById('forgot-email'),
  
  // Dashboard headers
  profileUsername: document.getElementById('profile-username'),
  profileLevelBadge: document.getElementById('profile-level-badge'),
  xpBarFill: document.getElementById('xp-bar-fill'),
  xpBarText: document.getElementById('xp-bar-text'),
  headerCoinsVal: document.getElementById('header-coins-val'),
  headerStreakVal: document.getElementById('header-streak-val'),
  headerStreakPill: document.getElementById('header-streak-pill'),
  headerQuestsVal: document.getElementById('header-quests-val'),
  dailyChestClaimBtn: document.getElementById('daily-chest-claim-btn'),
  
  // Quest shelves grids
  shelfKids: document.getElementById('shelf-kids'),
  shelfGames: document.getElementById('shelf-games'),
  shelfEducational: document.getElementById('shelf-educational'),
  gridKids: document.getElementById('grid-kids'),
  gridGames: document.getElementById('grid-games'),
  gridEducational: document.getElementById('grid-educational'),
  leaderboardContainer: document.getElementById('leaderboard-container'),
  achievementsContainer: document.getElementById('achievements-container'),
  missionsContainer: document.getElementById('missions-container'),
  
  // Quiz play arena
  quizBackBtn: document.getElementById('quiz-back-btn'),
  quizProgressText: document.getElementById('quiz-progress-text'),
  quizProgressBarFill: document.getElementById('quiz-progress-bar-fill'),
  lightningTimerBox: document.getElementById('lightning-timer-box'),
  lightningTimeVal: document.getElementById('lightning-time-val'),
  survivalHeartsBox: document.getElementById('survival-hearts-box'),
  activeQuestTag: document.getElementById('active-quest-tag'),
  questionText: document.getElementById('question-text'),
  quizOptionsContainer: document.getElementById('quiz-options-container'),
  quizFeedbackBar: document.getElementById('quiz-feedback-bar'),
  quizArenaCard: document.getElementById('quiz-arena-card'),
  
  // Boss
  bossName: document.getElementById('boss-name'),
  bossAvatar: document.getElementById('boss-avatar'),
  bossHpText: document.getElementById('boss-hp-text'),
  bossHpBar: document.getElementById('boss-hp-bar'),
  playerHpText: document.getElementById('player-hp-text'),
  playerHpBar: document.getElementById('player-hp-bar'),
  bossQuestionNumber: document.getElementById('boss-question-number'),
  bossQuestionText: document.getElementById('boss-question-text'),
  bossOptionsContainer: document.getElementById('boss-options-container'),
  bossShowcaseBox: document.getElementById('boss-showcase-box'),
  
  // Profile Screen Details
  profileCardAvatar: document.getElementById('profile-card-avatar'),
  profileCardUsername: document.getElementById('profile-card-username'),
  profileCardLevelBadge: document.getElementById('profile-card-level-badge'),
  profileCardEmail: document.getElementById('profile-card-email'),
  profileCardXpText: document.getElementById('profile-card-xp-text'),
  profileCardXpFill: document.getElementById('profile-card-xp-fill'),
  
  profileStatCoins: document.getElementById('profile-stat-coins'),
  profileStatStreak: document.getElementById('profile-stat-streak'),
  profileStatQuests: document.getElementById('profile-stat-quests'),
  profileStatCorrect: document.getElementById('profile-stat-correct'),
  profileStatWrong: document.getElementById('profile-stat-wrong'),
  profileStatBadges: document.getElementById('profile-stat-badges'),
  
  // Overlays
  dailyRewardOverlay: document.getElementById('daily-reward-overlay'),
  chestBoxEmoji: document.getElementById('chest-box-emoji'),
  chestRewardsRevealed: document.getElementById('chest-rewards-revealed'),
  chestRewardCoins: document.getElementById('chest-reward-coins'),
  chestRewardXp: document.getElementById('chest-reward-xp'),
  chestActionBtn: document.getElementById('chest-action-btn'),
  
  levelCompleteOverlay: document.getElementById('level-complete-overlay'),
  completeStarsBox: document.getElementById('complete-stars-box'),
  completeTitle: document.getElementById('complete-title'),
  completeMessage: document.getElementById('complete-message'),
  completeAccuracy: document.getElementById('complete-accuracy'),
  completeGemsEarned: document.getElementById('complete-gems-earned'),
  completeXpEarned: document.getElementById('complete-xp-earned'),
  completeContinueBtn: document.getElementById('complete-continue-btn'),
  
  gameOverOverlay: document.getElementById('game-over-overlay'),
  gameOverRestartBtn: document.getElementById('game-over-restart-btn'),
  gameOverAnswered: document.getElementById('game-over-answered'),
  gameOverStreak: document.getElementById('game-over-streak')
};

// State variables for form interaction
let selectedSignupAvatar = "🧙‍♂️";
let selectedEditAvatar = "🧙‍♂️";

// --- DUAL MODE MOCK AUTH & DATA SYSTEM ---
function hashPassword(pwd) {
  // Simple custom string shift hash for demonstration
  return btoa(pwd.split("").reverse().join(""));
}

function getStoredUsers() {
  const users = localStorage.getItem(MOCK_STORAGE_KEY_USERS);
  return users ? JSON.parse(users) : [];
}

function saveUsersList(users) {
  localStorage.setItem(MOCK_STORAGE_KEY_USERS, JSON.stringify(users));
}

function registerNewUser(username, email, password, avatar) {
  const users = getStoredUsers();
  const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    alert("❌ Error: A hero with this email already exists!");
    return false;
  }
  
  const defaultState = {
    email: email.toLowerCase(),
    passwordHash: hashPassword(password),
    username: username,
    avatar: avatar || "🧙‍♂️",
    level: 1,
    xp: 0,
    coins: 100,
    streak: 0,
    questsCompletedCount: 0,
    lastLoginDate: null,
    lastClaimedDaily: null,
    questProgress: {},
    achievements: [],
    correctCount: 0,
    wrongCount: 0,
    activeTheme: "neon",
    activeMode: "normal",
    dailyMissions: [],
    lastMissionDate: null
  };
  
  users.push(defaultState);
  saveUsersList(users);
  return true;
}

function loginUser(email, password) {
  const users = getStoredUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === hashPassword(password));
  if (!user) {
    alert("❌ Credentials invalid: Please check email or password.");
    return null;
  }
  return user;
}

function saveGameState() {
  if (!gameState.email) return;
  const users = getStoredUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === gameState.email.toLowerCase());
  if (idx !== -1) {
    users[idx] = { ...users[idx], ...gameState };
    saveUsersList(users);
  }
}

function loadGameState(email) {
  const users = getStoredUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (user) {
    gameState = { ...gameState, ...user };
    
    // Switch themes & active elements
    switchTheme(gameState.activeTheme);
    document.querySelectorAll('.mode-btn').forEach(btn => {
      if (btn.dataset.mode === gameState.activeMode) btn.classList.add('active');
      else btn.classList.remove('active');
    });
    
    updateStatsHeader();
    renderQuestBoard();
    evaluateStreakOnLogin();
    evaluateMissionsOnLogin();
  }
}

// --- DYNAMIC VIEW SWITCHERS ---
function showAuthScreen(screenId) {
  // Hide all screens in auth layout
  elements.splashScreen.classList.add('hidden');
  elements.welcomeScreen.classList.add('hidden');
  elements.loginScreen.classList.add('hidden');
  elements.signupScreen.classList.add('hidden');
  elements.forgotPasswordScreen.classList.add('hidden');
  
  // Show target
  document.getElementById(screenId).classList.remove('hidden');
}

function hideAuthLayoutAndRevealGame() {
  elements.authLayout.classList.add('hidden');
  elements.gameLayout.classList.remove('hidden');
}

function revealAuthLayout() {
  elements.gameLayout.classList.add('hidden');
  elements.authLayout.classList.remove('hidden');
}

// --- RENDERING AVATAR GRIDS ---
function populateAvatarGrids() {
  // Signup grid
  elements.signupAvatarGrid.innerHTML = "";
  AVATARS.forEach(emoji => {
    const node = document.createElement('div');
    node.className = `avatar-node ${emoji === selectedSignupAvatar ? 'selected' : ''}`;
    node.textContent = emoji;
    node.addEventListener('click', () => {
      AudioEngine.playClick();
      selectedSignupAvatar = emoji;
      elements.signupAvatarGrid.querySelectorAll('.avatar-node').forEach(n => n.classList.remove('selected'));
      node.classList.add('selected');
    });
    elements.signupAvatarGrid.appendChild(node);
  });
  
  // Profile edit grid
  elements.editAvatarGrid.innerHTML = "";
  AVATARS.forEach(emoji => {
    const node = document.createElement('div');
    node.className = `avatar-node ${emoji === selectedEditAvatar ? 'selected' : ''}`;
    node.textContent = emoji;
    node.addEventListener('click', () => {
      AudioEngine.playClick();
      selectedEditAvatar = emoji;
      elements.editAvatarGrid.querySelectorAll('.avatar-node').forEach(n => n.classList.remove('selected'));
      node.classList.add('selected');
    });
    elements.editAvatarGrid.appendChild(node);
  });
}

// --- STREAK CALENDAR & REWARDS SYSTEM ---
function evaluateStreakOnLogin() {
  const now = new Date();
  if (!gameState.lastLoginDate) {
    gameState.streak = 1;
    gameState.lastLoginDate = now.toISOString();
    saveGameState();
    updateStatsHeader();
    return;
  }
  
  const lastLogin = new Date(gameState.lastLoginDate);
  const dateNow = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dateLast = new Date(lastLogin.getFullYear(), lastLogin.getMonth(), lastLogin.getDate());
  const diffDays = Math.floor((dateNow - dateLast) / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) {
    // Consecutive day
    gameState.streak++;
    saveGameState();
    setTimeout(() => {
      awardStreakRewards(gameState.streak);
    }, 1000);
  } else if (diffDays > 1) {
    // Reset streak
    gameState.streak = 1;
    saveGameState();
    setTimeout(() => {
      alert("🔥 Oh no! You missed a day. Your Learning Streak was reset! Start a new one today!");
    }, 1000);
  }
  
  gameState.lastLoginDate = now.toISOString();
  saveGameState();
  updateStatsHeader();
}

function awardStreakRewards(streak) {
  AudioEngine.playVictoryArpeggio();
  triggerConfetti();
  let rewardMsg = "";
  
  if (streak === 1) {
    awardXP(10);
    rewardMsg = "+10 XP 🔮!";
  } else if (streak === 2) {
    gameState.coins += 20;
    rewardMsg = "+20 Gems 💎!";
  } else if (streak === 3) {
    gameState.coins += 50;
    awardXP(100);
    rewardMsg = "Mystery Chest reward! +50 Gems 💎 and +100 XP 🔮!";
  } else if (streak === 7) {
    unlockAchievement("streak_master");
    rewardMsg = "Rare badge unlocked: STREAK MASTER 🏆!";
  } else {
    gameState.coins += 10;
    awardXP(20);
    rewardMsg = "+10 Gems 💎 and +20 XP 🔮!";
  }
  
  alert(`🔥 STREAK COMBO x${streak}! 🔥\n${rewardMsg}`);
  saveGameState();
  updateStatsHeader();
}

// --- DAILY MISSIONS SYSTEM ---
const MISSION_POOL = [
  { id: "quizzes", desc: "Complete 3 Quizzes", target: 3, rewardCoins: 30, rewardXp: 50 },
  { id: "perfect", desc: "Get a perfect 100% score", target: 1, rewardCoins: 50, rewardXp: 80 },
  { id: "correct", desc: "Answer 10 correct answers", target: 10, rewardCoins: 25, rewardXp: 40 },
  { id: "lightning", desc: "Play 1 Lightning Mode quiz", target: 1, rewardCoins: 20, rewardXp: 30 },
  { id: "boss", desc: "Clash in a Boss Battle", target: 1, rewardCoins: 60, rewardXp: 100 },
  { id: "chest", desc: "Open Daily Mystery Chest", target: 1, rewardCoins: 15, rewardXp: 25 }
];

function evaluateMissionsOnLogin() {
  const todayStr = new Date().toDateString();
  if (!gameState.lastMissionDate || gameState.lastMissionDate !== todayStr || !gameState.dailyMissions || gameState.dailyMissions.length === 0) {
    generateDailyMissions();
  }
  renderDailyMissions();
}

function generateDailyMissions() {
  const shuffled = [...MISSION_POOL].sort(() => 0.5 - Math.random());
  gameState.dailyMissions = shuffled.slice(0, 3).map(m => ({
    ...m,
    current: 0,
    completed: false
  }));
  gameState.lastMissionDate = new Date().toDateString();
  saveGameState();
}

function updateMissionProgress(actionType, amount) {
  if (!gameState.dailyMissions) return;
  let changed = false;
  
  gameState.dailyMissions.forEach(m => {
    if (m.id === actionType && !m.completed) {
      m.current = Math.min(m.target, m.current + amount);
      changed = true;
      if (m.current >= m.target) {
        m.completed = true;
        gameState.coins += m.rewardCoins;
        awardXP(m.rewardXp);
        setTimeout(() => {
          AudioEngine.playLevelUp();
          triggerConfetti();
          alert(`📜 GUILD QUEST COMPLETED! 📜\n"${m.desc}"\nRewarded +${m.rewardCoins} Gems 💎 and +${m.rewardXp} XP 🔮!`);
        }, 600);
      }
    }
  });
  
  if (changed) {
    saveGameState();
    renderDailyMissions();
  }
}

function renderDailyMissions() {
  if (!elements.missionsContainer) return;
  elements.missionsContainer.innerHTML = "";
  
  if (!gameState.dailyMissions || gameState.dailyMissions.length === 0) {
    elements.missionsContainer.innerHTML = `<p style="font-size: 0.8rem; color: var(--text-secondary); text-align: center; padding: 1rem;">No quests active.</p>`;
    return;
  }
  
  gameState.dailyMissions.forEach(m => {
    const item = document.createElement("div");
    item.className = `mission-item ${m.completed ? 'completed' : ''}`;
    item.innerHTML = `
      <div class="mission-checkbox">${m.completed ? '✓' : ''}</div>
      <div class="mission-info">
        <span class="mission-title">${m.desc}</span>
        <span class="mission-progress-text">${m.current}/${m.target} done</span>
      </div>
      <span class="mission-reward">+${m.rewardCoins}💎</span>
    `;
    elements.missionsContainer.appendChild(item);
  });
}

// --- DYNAMIC XP LEVEL UP SYSTEM ---
function awardXP(amount) {
  gameState.xp += amount;
  const xpNeeded = gameState.level * 100;
  
  if (gameState.xp >= xpNeeded) {
    gameState.xp -= xpNeeded;
    gameState.level++;
    saveGameState();
    setTimeout(() => {
      AudioEngine.playLevelUp();
      triggerConfetti();
      alert(`🎉 LEVEL UP! You reached Level ${gameState.level}!`);
      updateStatsHeader();
    }, 400);
  }
  
  saveGameState();
  spawnXpPopup(amount);
  updateStatsHeader();
}

function spawnXpPopup(amount) {
  const container = document.getElementById('xp-float-container');
  if (!container) return;
  const popup = document.createElement('div');
  popup.className = 'xp-float-popup';
  popup.textContent = `+${amount} XP`;
  popup.style.top = `60px`;
  popup.style.left = `120px`;
  container.appendChild(popup);
  setTimeout(() => {
    popup.remove();
  }, 800);
}

function updateStatsHeader() {
  elements.profileUsername.textContent = gameState.username;
  elements.profileLevelBadge.textContent = `LV ${gameState.level}`;
  
  const xpNeeded = gameState.level * 100;
  const pct = (gameState.xp / xpNeeded) * 100;
  elements.xpBarFill.style.width = `${pct}%`;
  elements.xpBarText.textContent = `${gameState.xp} / ${xpNeeded} XP`;
  
  elements.headerCoinsVal.textContent = gameState.coins;
  elements.headerStreakVal.textContent = gameState.streak;
  elements.headerQuestsVal.textContent = gameState.questsCompletedCount;
  
  document.querySelector('.avatar-emoji').textContent = gameState.avatar;
  
  if (gameState.streak > 0) {
    elements.headerStreakPill.classList.add('active-streak');
  } else {
    elements.headerStreakPill.classList.remove('active-streak');
  }
}

// --- LOCKS SYSTEM ---
function isQuestLocked(catKey) {
  const meta = CATEGORY_META[catKey];
  if (!meta) return true;
  
  // Specific required locks
  if (catKey === "space") {
    const petProg = gameState.questProgress["animals_pets"];
    if (!petProg || petProg.pct < 50) return true;
  }
  if (catKey === "dinosaurs") {
    const vehProg = gameState.questProgress["vehicles"];
    if (!vehProg || vehProg.pct < 50) return true;
  }
  
  // Standard sequential lock
  if (meta.order === 0) return false;
  
  const predecessor = Object.keys(CATEGORY_META).find(key => 
    CATEGORY_META[key].shelf === meta.shelf && CATEGORY_META[key].order === meta.order - 1
  );
  if (!predecessor) return false;
  
  const predProg = gameState.questProgress[predecessor];
  if (!predProg || predProg.pct < 50) return true;
  
  return false;
}

function checkKnowledgeMasterBadge() {
  const allKeys = Object.keys(QUEST_DATABASE);
  const allCompleted = allKeys.every(key => {
    const prog = gameState.questProgress[key];
    return prog && prog.pct >= 50;
  });
  if (allCompleted) {
    unlockAchievement("knowledge_master");
  }
}

// --- QUEST BOARD RENDERING ENGINE ---
function renderQuestBoard() {
  elements.gridKids.innerHTML = "";
  elements.gridGames.innerHTML = "";
  elements.gridEducational.innerHTML = "";
  
  const sortedKeys = Object.keys(CATEGORY_META).sort((a, b) => CATEGORY_META[a].order - CATEGORY_META[b].order);
  
  sortedKeys.forEach(catKey => {
    const meta = CATEGORY_META[catKey];
    const progress = gameState.questProgress[catKey] || { pct: 0, stars: 0 };
    const locked = isQuestLocked(catKey);
    
    const card = document.createElement('div');
    card.className = `quest-card ${locked ? 'locked' : ''}`;
    card.dataset.category = catKey;
    
    const radius = 18;
    const circ = 2 * Math.PI * radius;
    const strokeOffset = circ - (progress.pct / 100) * circ;
    
    let innerHTML = `
      <div class="quest-card-header">
        <div class="quest-card-icon">${meta.icon}</div>
        <div class="progress-ring-badge">
          <svg>
            <circle class="progress-ring-circle-bg" cx="22" cy="22" r="${radius}"></circle>
            <circle class="progress-ring-circle-fill" cx="22" cy="22" r="${radius}" 
                    style="stroke-dasharray: ${circ}; stroke-dashoffset: ${strokeOffset};"></circle>
          </svg>
          <span class="progress-pct-val">${progress.pct}%</span>
        </div>
      </div>
      <div class="quest-card-info">
        <h4>${meta.name}</h4>
        <p>${meta.desc}</p>
      </div>
      <div class="star-row" style="margin-top: auto; font-size: 0.8rem; gap: 0.2rem; display: flex;">
        <span style="color: ${progress.stars >= 1 ? 'var(--accent-gold)' : 'rgba(255,255,255,0.06)'}">⭐</span>
        <span style="color: ${progress.stars >= 2 ? 'var(--accent-gold)' : 'rgba(255,255,255,0.06)'}">⭐</span>
        <span style="color: ${progress.stars >= 3 ? 'var(--accent-gold)' : 'rgba(255,255,255,0.06)'}">⭐</span>
      </div>
    `;
    
    if (locked) {
      innerHTML += `
        <div class="quest-lock-overlay">
          <div class="lock-badge">🔒</div>
          <span class="lock-label">Locked</span>
        </div>
      `;
    }
    
    card.innerHTML = innerHTML;
    
    if (locked) {
      card.addEventListener('click', () => {
        AudioEngine.playIncorrect();
        card.classList.add('locked-shake');
        setTimeout(() => { card.classList.remove('locked-shake'); }, 400);
      });
    } else {
      card.addEventListener('click', () => {
        AudioEngine.playClick();
        startQuest(catKey);
      });
    }
    
    if (meta.shelf === "kids") elements.gridKids.appendChild(card);
    if (meta.shelf === "games") elements.gridGames.appendChild(card);
    if (meta.shelf === "educational") elements.gridEducational.appendChild(card);
  });
  
  renderLeaderboard();
  renderAchievements();
  renderDailyMissions();
}

// --- LEADERBOARD & AI GENERATOR ---
const AI_COMPETITORS = [
  { name: "SpaceNinja 🌌", baseLevel: 12, xpSeed: 4400, avatar: "🥷" },
  { name: "BookWorm 📚", baseLevel: 9, xpSeed: 3200, avatar: "🐛" },
  { name: "QuizKing 👑", baseLevel: 8, xpSeed: 2800, avatar: "🦁" },
  { name: "CosmicStar ⭐", baseLevel: 6, xpSeed: 2100, avatar: "👩‍🚀" },
  { name: "PixelHero 👾", baseLevel: 4, xpSeed: 1400, avatar: "🤖" },
  { name: "SmartEgg 🥚", baseLevel: 2, xpSeed: 600, avatar: "🐣" }
];

function renderLeaderboard() {
  elements.leaderboardContainer.innerHTML = "";
  const playerScoreVal = gameState.coins + (gameState.level * 200) + (gameState.questsCompletedCount * 50);
  
  const competitorsList = AI_COMPETITORS.map(ai => ({
    name: ai.name,
    level: ai.baseLevel,
    score: ai.xpSeed + (gameState.questsCompletedCount * 40),
    avatar: ai.avatar,
    isPlayer: false
  }));
  
  competitorsList.push({
    name: `${gameState.username} (You)`,
    level: gameState.level,
    score: playerScoreVal,
    avatar: gameState.avatar,
    isPlayer: true
  });
  
  competitorsList.sort((a, b) => b.score - a.score);
  
  competitorsList.forEach((item, index) => {
    const li = document.createElement('div');
    li.className = `leaderboard-item ${item.isPlayer ? 'player-rank' : ''}`;
    
    let rankDisplay = `<span class="rank-number">#${index + 1}</span>`;
    if (index === 0) rankDisplay = `<span class="rank-crown">👑</span>`;
    if (index === 1) rankDisplay = `<span class="rank-crown" style="filter: grayscale(1)">🥈</span>`;
    if (index === 2) rankDisplay = `<span class="rank-crown" style="filter: sepia(1)">🥉</span>`;
    
    li.innerHTML = `
      <div class="rank-profile">
        ${rankDisplay}
        <span class="rank-avatar">${item.avatar}</span>
        <div class="rank-name-row">
          <span class="rank-name">${item.name}</span>
          <span class="rank-level">Level ${item.level}</span>
        </div>
      </div>
      <span class="rank-score">${item.score} pts</span>
    `;
    elements.leaderboardContainer.appendChild(li);
  });
}

// --- ACHIEVEMENTS VAULT ---
const ACHIEVEMENT_LIST = [
  { id: "first_win", name: "First Win", desc: "Complete any quiz category with success.", icon: "🏅" },
  { id: "quiz_master", name: "Quiz Master", desc: "Reach character Level 5.", icon: "🧙‍♂️" },
  { id: "animal_expert", name: "Animal Expert", desc: "Solve Sea Creatures with 100% score.", icon: "🐠" },
  { id: "space_explorer", name: "Space Explorer", desc: "Unlock Space with 3 Stars.", icon: "🌌" },
  { id: "7_streak", name: "7 Day Streak", desc: "Reach a continuous streak of 7.", icon: "🔥" },
  { id: "perfect_score", name: "Perfect Score", desc: "Answer all 15 questions right in one quest.", icon: "💯" },
  { id: "fast_thinker", name: "Fast Thinker", desc: "Get 12+ correct in Lightning Round.", icon: "⚡" },
  { id: "streak_master", name: "Streak Master", desc: "Unlocked via Day 7 login reward!", icon: "👑" },
  { id: "knowledge_master", name: "Knowledge Master", desc: "Fully complete all 56 learning categories!", icon: "🏅" }
];

function renderAchievements() {
  elements.achievementsContainer.innerHTML = "";
  ACHIEVEMENT_LIST.forEach(ach => {
    const unlocked = gameState.achievements.includes(ach.id);
    const div = document.createElement('div');
    div.className = `achievement-node ${unlocked ? '' : 'locked'}`;
    div.title = ach.desc;
    div.innerHTML = `
      <span class="achievement-icon">${ach.icon}</span>
      <span class="achievement-name">${ach.name}</span>
      <span class="achievement-desc">${ach.desc}</span>
    `;
    elements.achievementsContainer.appendChild(div);
  });
}

function unlockAchievement(id) {
  if (gameState.achievements.includes(id)) return;
  gameState.achievements.push(id);
  saveGameState();
  
  const ach = ACHIEVEMENT_LIST.find(a => a.id === id);
  if (ach) {
    setTimeout(() => {
      AudioEngine.playBadgeUnlock();
      triggerConfetti();
      alert(`🏆 ACHIEVEMENT UNLOCKED: ${ach.name}!\n"${ach.desc}"`);
      renderQuestBoard();
    }, 800);
  }
}

function evaluateProgressAchievements(catKey, correctAnswersCount) {
  if (correctAnswersCount >= 8) unlockAchievement("first_win");
  if (correctAnswersCount === 15) unlockAchievement("perfect_score");
  if (gameState.level >= 5) unlockAchievement("quiz_master");
  if (catKey === "space" && correctAnswersCount === 15) unlockAchievement("space_explorer");
  if (catKey === "sea_creatures" && correctAnswersCount === 15) unlockAchievement("animal_expert");
  if (gameState.activeMode === "lightning" && correctAnswersCount >= 12) unlockAchievement("fast_thinker");
  if (gameState.streak >= 7) unlockAchievement("7_streak");
}

// --- ACTIVE QUEST LOOPS ---
function startQuest(categoryKey) {
  gameState.activeCategory = categoryKey;
  gameState.questionIndex = 0;
  gameState.correctAnswersCount = 0;
  gameState.survivalHearts = 3;
  gameState.bossActive = false;
  
  elements.activeQuestTag.textContent = CATEGORY_META[categoryKey].name;
  elements.lightningTimerBox.classList.add('hidden');
  elements.survivalHeartsBox.classList.add('hidden');
  
  if (gameState.activeMode === "lightning") {
    elements.lightningTimerBox.classList.remove('hidden');
    startLightningTimer();
  } else if (gameState.activeMode === "survival") {
    elements.survivalHeartsBox.classList.remove('hidden');
    resetSurvivalHeartsUI();
  } else if (gameState.activeMode === "endless") {
    startEndlessMode();
    return;
  }
  
  elements.dashboardScreen.classList.add('hidden');
  elements.quizScreen.classList.remove('hidden');
  loadQuestion();
}

function loadQuestion() {
  elements.quizFeedbackBar.classList.add('hidden');
  const pool = QUEST_DATABASE[gameState.activeCategory];
  const qObj = pool[gameState.questionIndex];
  
  elements.quizProgressText.textContent = `Question ${gameState.questionIndex + 1}/${pool.length}`;
  const progressPct = (gameState.questionIndex / pool.length) * 100;
  elements.quizProgressBarFill.style.width = `${progressPct}%`;
  elements.questionText.textContent = qObj.q;
  
  elements.quizOptionsContainer.innerHTML = "";
  qObj.a.forEach((choice, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    const letter = ["A", "B", "C", "D"][index];
    btn.innerHTML = `
      <span class="option-letter">${letter}</span>
      <span class="option-val">${choice}</span>
    `;
    btn.addEventListener('click', () => {
      selectOption(index, btn);
    });
    elements.quizOptionsContainer.appendChild(btn);
  });
}

function selectOption(selectedIndex, buttonNode) {
  const pool = QUEST_DATABASE[gameState.activeCategory];
  const qObj = pool[gameState.questionIndex];
  const buttons = elements.quizOptionsContainer.querySelectorAll('.option-btn');
  
  buttons.forEach(btn => btn.classList.add('disabled'));
  if (gameState.activeMode === "lightning") {
    clearInterval(gameState.lightningTimerRef);
  }
  
  if (selectedIndex === qObj.c) {
    buttonNode.classList.add('correct');
    elements.quizArenaCard.classList.add('correct-pulse');
    AudioEngine.playCorrect();
    awardXP(10);
    gameState.correctAnswersCount++;
    gameState.correctCount++;
    updateMissionProgress("correct", 1);
    
    elements.quizFeedbackBar.textContent = `Correct! +10 XP 🌟`;
    elements.quizFeedbackBar.classList.remove('hidden');
  } else {
    buttonNode.classList.add('incorrect');
    buttons[qObj.c].classList.add('correct');
    elements.quizArenaCard.classList.add('wrong-pulse');
    AudioEngine.playIncorrect();
    gameState.wrongCount++;
    
    elements.quizFeedbackBar.textContent = `Incorrect! Keep studying!`;
    elements.quizFeedbackBar.classList.remove('hidden');
    
    if (gameState.activeMode === "survival") {
      gameState.survivalHearts--;
      updateSurvivalHeartsUI();
      if (gameState.survivalHearts <= 0) {
        setTimeout(() => { triggerGameOver(); }, 600);
        return;
      }
    }
  }
  
  setTimeout(() => {
    elements.quizArenaCard.classList.remove('correct-pulse', 'wrong-pulse');
    gameState.questionIndex++;
    if (gameState.questionIndex >= pool.length) {
      completeQuest();
    } else {
      if (gameState.activeMode === "lightning") {
        startLightningTimer();
      }
      loadQuestion();
    }
  }, 1200);
}

function completeQuest() {
  clearInterval(gameState.lightningTimerRef);
  const pool = QUEST_DATABASE[gameState.activeCategory];
  const scorePct = Math.round((gameState.correctAnswersCount / pool.length) * 100);
  
  let stars = 0;
  if (gameState.correctAnswersCount === 15) stars = 3;
  else if (gameState.correctAnswersCount >= 11) stars = 2;
  else if (gameState.correctAnswersCount >= 8) stars = 1;
  
  const coinsGained = (gameState.correctAnswersCount * 2) + (stars === 3 ? 20 : 0);
  gameState.coins += coinsGained;
  
  const prevProgress = gameState.questProgress[gameState.activeCategory] || { pct: 0, stars: 0 };
  if (scorePct > prevProgress.pct) {
    gameState.questProgress[gameState.activeCategory] = {
      pct: scorePct,
      stars: Math.max(stars, prevProgress.stars)
    };
  }
  
  if (prevProgress.pct < 50 && scorePct >= 50) {
    gameState.questsCompletedCount++;
    evaluateBossLockToggle();
  }
  
  evaluateProgressAchievements(gameState.activeCategory, gameState.correctAnswersCount);
  checkKnowledgeMasterBadge();
  
  // Missions update
  updateMissionProgress("quizzes", 1);
  if (scorePct === 100) {
    updateMissionProgress("perfect", 1);
  }
  if (gameState.activeMode === "lightning") {
    updateMissionProgress("lightning", 1);
  }
  
  saveGameState();
  
  elements.completeTitle.textContent = scorePct >= 50 ? "Quest Accomplished! 🏆" : "Quest Completed!";
  elements.completeMessage.textContent = scorePct >= 50 ? `Fantastic! You cleared the ${CATEGORY_META[gameState.activeCategory].name} Quest!` : "Keep studying and try again to unlock the next quest!";
  elements.completeAccuracy.textContent = `${gameState.correctAnswersCount}/${pool.length} (${scorePct}%)`;
  elements.completeGemsEarned.textContent = `+${coinsGained} 💎`;
  elements.completeXpEarned.textContent = `+${gameState.correctAnswersCount * 10} XP`;
  
  const starEls = elements.completeStarsBox.querySelectorAll('.star-point');
  starEls.forEach((el, index) => {
    if (index < stars) el.classList.add('active');
    else el.classList.remove('active');
  });
  
  if (scorePct >= 50) {
    AudioEngine.playVictoryArpeggio();
    triggerConfetti();
  } else {
    AudioEngine.playIncorrect();
  }
  
  elements.levelCompleteOverlay.classList.remove('hidden');
}

function triggerGameOver() {
  clearInterval(gameState.lightningTimerRef);
  AudioEngine.playIncorrect();
  elements.gameOverAnswered.textContent = `${gameState.questionIndex} Questions`;
  elements.gameOverStreak.textContent = `${gameState.streak}x 🔥`;
  elements.gameOverOverlay.classList.remove('hidden');
}

// --- LIGHTNING TIMER ---
function startLightningTimer() {
  clearInterval(gameState.lightningTimerRef);
  gameState.lightningSeconds = 30;
  elements.lightningTimeVal.textContent = `${gameState.lightningSeconds}s`;
  elements.lightningTimerBox.classList.remove('timer-critical');
  
  gameState.lightningTimerRef = setInterval(() => {
    gameState.lightningSeconds--;
    elements.lightningTimeVal.textContent = `${gameState.lightningSeconds}s`;
    
    if (gameState.lightningSeconds <= 8) {
      elements.lightningTimerBox.classList.add('timer-critical');
    }
    
    if (gameState.lightningSeconds <= 0) {
      clearInterval(gameState.lightningTimerRef);
      evaluateTimeOut();
    }
  }, 1000);
}

function evaluateTimeOut() {
  elements.quizArenaCard.classList.add('wrong-pulse');
  AudioEngine.playIncorrect();
  gameState.wrongCount++;
  saveGameState();
  
  if (gameState.activeMode === "survival") {
    gameState.survivalHearts--;
    updateSurvivalHeartsUI();
    if (gameState.survivalHearts <= 0) {
      triggerGameOver();
      return;
    }
  }
  
  setTimeout(() => {
    elements.quizArenaCard.classList.remove('wrong-pulse');
    gameState.questionIndex++;
    const pool = QUEST_DATABASE[gameState.activeCategory];
    if (gameState.questionIndex >= pool.length) {
      completeQuest();
    } else {
      startLightningTimer();
      loadQuestion();
    }
  }, 800);
}

// --- SURVIVAL HEARTS ---
function resetSurvivalHeartsUI() {
  const hearts = elements.survivalHeartsBox.querySelectorAll('.heart-life');
  hearts.forEach(h => h.classList.remove('lost'));
}

function updateSurvivalHeartsUI() {
  const hearts = elements.survivalHeartsBox.querySelectorAll('.heart-life');
  hearts.forEach((h, index) => {
    if (index >= gameState.survivalHearts) {
      h.classList.add('lost');
    }
  });
}

// --- ENDLESS MODE ---
function startEndlessMode() {
  gameState.endlessCorrectCount = 0;
  gameState.endlessActiveIndex = 0;
  gameState.survivalHearts = 3;
  
  let combinedPool = [];
  Object.keys(QUEST_DATABASE).forEach(catKey => {
    if (!isQuestLocked(catKey)) {
      combinedPool = combinedPool.concat(QUEST_DATABASE[catKey]);
    }
  });
  
  if (combinedPool.length === 0) {
    combinedPool = QUEST_DATABASE.vehicles;
  }
  
  // Shuffle
  for (let i = combinedPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [combinedPool[i], combinedPool[j]] = [combinedPool[j], combinedPool[i]];
  }
  gameState.endlessActivePool = combinedPool;
  
  elements.lightningTimerBox.classList.add('hidden');
  elements.survivalHeartsBox.classList.remove('hidden');
  resetSurvivalHeartsUI();
  
  elements.activeQuestTag.textContent = "Endless Mode 🌀";
  elements.dashboardScreen.classList.add('hidden');
  elements.quizScreen.classList.remove('hidden');
  loadEndlessQuestion();
}

function loadEndlessQuestion() {
  elements.quizFeedbackBar.classList.add('hidden');
  if (gameState.endlessActiveIndex >= gameState.endlessActivePool.length) {
    gameState.endlessActiveIndex = 0;
  }
  const qObj = gameState.endlessActivePool[gameState.endlessActiveIndex];
  
  elements.quizProgressText.textContent = `Score: ${gameState.endlessCorrectCount}`;
  elements.quizProgressBarFill.style.width = `100%`;
  elements.questionText.textContent = qObj.q;
  
  elements.quizOptionsContainer.innerHTML = "";
  qObj.a.forEach((choice, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    const letter = ["A", "B", "C", "D"][index];
    btn.innerHTML = `
      <span class="option-letter">${letter}</span>
      <span class="option-val">${choice}</span>
    `;
    btn.addEventListener('click', () => {
      selectEndlessOption(index, btn, qObj);
    });
    elements.quizOptionsContainer.appendChild(btn);
  });
}

function selectEndlessOption(selectedIndex, buttonNode, qObj) {
  const buttons = elements.quizOptionsContainer.querySelectorAll('.option-btn');
  buttons.forEach(b => b.classList.add('disabled'));
  
  if (selectedIndex === qObj.c) {
    buttonNode.classList.add('correct');
    elements.quizArenaCard.classList.add('correct-pulse');
    AudioEngine.playCorrect();
    gameState.endlessCorrectCount++;
    gameState.correctCount++;
    updateMissionProgress("correct", 1);
    awardXP(10);
    
    elements.quizFeedbackBar.textContent = `Correct! +10 XP 🌟`;
    elements.quizFeedbackBar.classList.remove('hidden');
  } else {
    buttonNode.classList.add('incorrect');
    buttons[qObj.c].classList.add('correct');
    elements.quizArenaCard.classList.add('wrong-pulse');
    AudioEngine.playIncorrect();
    gameState.wrongCount++;
    gameState.survivalHearts--;
    updateSurvivalHeartsUI();
    
    elements.quizFeedbackBar.textContent = `Incorrect! Hearts: ${gameState.survivalHearts}`;
    elements.quizFeedbackBar.classList.remove('hidden');
    
    if (gameState.survivalHearts <= 0) {
      setTimeout(() => { triggerEndlessGameOver(); }, 800);
      return;
    }
  }
  
  setTimeout(() => {
    elements.quizArenaCard.classList.remove('correct-pulse', 'wrong-pulse');
    gameState.endlessActiveIndex++;
    loadEndlessQuestion();
  }, 1200);
}

function triggerEndlessGameOver() {
  AudioEngine.playIncorrect();
  const rewardCoins = Math.floor(gameState.endlessCorrectCount / 2);
  gameState.coins += rewardCoins;
  saveGameState();
  
  elements.gameOverTitle.textContent = "Endless Run Over!";
  elements.gameOverMessage.textContent = `You reached a remarkable score in endless mode! Earned +${rewardCoins} Gems!`;
  elements.gameOverAnswered.textContent = `${gameState.endlessCorrectCount} Correct`;
  elements.gameOverStreak.textContent = `${gameState.streak}x 🔥`;
  elements.gameOverOverlay.classList.remove('hidden');
}

// --- BOSS BATTLES SYSTEM ---
const BOSSES = [
  { name: "Ignis The Fire Dragon 🐉", emoji: "🐉", hp: 100 },
  { name: "Gorgon The Sea Serpent 🐙", emoji: "🐙", hp: 100 },
  { name: "Sylph The Sky Eagle 🦅", emoji: "🦅", hp: 120 },
  { name: "Titan The Golem 🗿", emoji: "🗿", hp: 150 }
];

function evaluateBossLockToggle() {
  if (gameState.questsCompletedCount > 0 && gameState.questsCompletedCount % 3 === 0) {
    if (!gameState.bossActive) {
      gameState.bossActive = true;
      saveGameState();
      setTimeout(() => { launchBossWarning(); }, 600);
    }
  }
}

function launchBossWarning() {
  AudioEngine.playIncorrect();
  const selectBoss = BOSSES[Math.floor(Math.random() * BOSSES.length)];
  
  gameState.bossHp = selectBoss.hp;
  gameState.playerHp = 100;
  gameState.bossQuestionIndex = 0;
  
  let completedKeys = Object.keys(QUEST_DATABASE).filter(key => {
    return gameState.questProgress[key] && gameState.questProgress[key].pct >= 50;
  });
  
  let bossPool = [];
  completedKeys.forEach(key => {
    bossPool = bossPool.concat(QUEST_DATABASE[key]);
  });
  
  if (bossPool.length === 0) {
    bossPool = QUEST_DATABASE.random_quest;
  }
  
  // Shuffle
  for (let i = bossPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bossPool[i], bossPool[j]] = [bossPool[j], bossPool[i]];
  }
  gameState.bossQuestionsPool = bossPool.slice(0, 10);
  
  elements.bossName.textContent = selectBoss.name;
  elements.bossAvatar.textContent = selectBoss.emoji;
  
  alert(`⚠️ INCOMING BOSS BATTLE! ⚠️\nPrepare to face ${selectBoss.name}!\nAnswer questions correctly to strike damage. Avoid errors to survive!`);
  
  elements.dashboardScreen.classList.add('hidden');
  elements.bossScreen.classList.remove('hidden');
  loadBossQuestion();
}

function loadBossQuestion() {
  const qObj = gameState.bossQuestionsPool[gameState.bossQuestionIndex];
  elements.bossQuestionNumber.textContent = `Staged Duel: Question ${gameState.bossQuestionIndex + 1}/10`;
  elements.bossQuestionText.textContent = qObj.q;
  
  elements.bossHpText.textContent = `${gameState.bossHp} HP`;
  elements.bossHpBar.style.width = `${(gameState.bossHp / 100) * 100}%`;
  
  elements.playerHpText.textContent = `${gameState.playerHp} HP`;
  elements.playerHpBar.style.width = `${gameState.playerHp}%`;
  
  elements.bossOptionsContainer.innerHTML = "";
  qObj.a.forEach((choice, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    const letter = ["A", "B", "C", "D"][index];
    btn.innerHTML = `
      <span class="option-letter">${letter}</span>
      <span class="option-val">${choice}</span>
    `;
    btn.addEventListener('click', () => {
      selectBossOption(index, btn, qObj);
    });
    elements.bossOptionsContainer.appendChild(btn);
  });
}

function selectBossOption(selectedIndex, buttonNode, qObj) {
  const buttons = elements.bossOptionsContainer.querySelectorAll('.option-btn');
  buttons.forEach(b => b.classList.add('disabled'));
  
  if (selectedIndex === qObj.c) {
    buttonNode.classList.add('correct');
    elements.bossShowcaseBox.classList.add('boss-damage-shake');
    AudioEngine.playBossDamage();
    gameState.bossHp = Math.max(0, gameState.bossHp - 15);
    awardXP(15);
    gameState.correctCount++;
    updateMissionProgress("correct", 1);
  } else {
    buttonNode.classList.add('incorrect');
    buttons[qObj.c].classList.add('correct');
    AudioEngine.playIncorrect();
    gameState.playerHp = Math.max(0, gameState.playerHp - 20);
    gameState.wrongCount++;
  }
  
  setTimeout(() => {
    elements.bossShowcaseBox.classList.remove('boss-damage-shake');
    if (gameState.bossHp <= 0) {
      defeatBoss();
    } else if (gameState.playerHp <= 0) {
      failBoss();
    } else {
      gameState.bossQuestionIndex++;
      if (gameState.bossQuestionIndex >= gameState.bossQuestionsPool.length) {
        failBoss();
      } else {
        loadBossQuestion();
      }
    }
  }, 1200);
}

function defeatBoss() {
  triggerConfetti();
  AudioEngine.playVictoryArpeggio();
  
  gameState.coins += 100;
  awardXP(200);
  gameState.bossActive = false;
  
  updateMissionProgress("boss", 1);
  saveGameState();
  
  alert(`🏆 VICTORY! You defeated the Boss!\nRewarded +100 Gems 💎 and +200 XP 🔮!`);
  
  elements.bossScreen.classList.add('hidden');
  elements.dashboardScreen.classList.remove('hidden');
  renderQuestBoard();
}

function failBoss() {
  AudioEngine.playIncorrect();
  gameState.bossActive = false;
  saveGameState();
  
  alert(`💀 DEFEATED! The Boss overpowered you. Train, unlock more quests, and try again!`);
  
  elements.bossScreen.classList.add('hidden');
  elements.dashboardScreen.classList.remove('hidden');
  renderQuestBoard();
}

// --- DAILY REWARD MYSTERY CHEST ---
function claimDailyChest() {
  initAudio();
  if (elements.dailyChestClaimBtn.classList.contains('claimed')) return;
  
  elements.chestBoxEmoji.textContent = "📦";
  elements.chestRewardsRevealed.classList.add('hidden');
  elements.chestActionBtn.classList.remove('hidden');
  elements.chestActionBtn.textContent = "Tap to Open Box! 🗝️";
  elements.dailyRewardOverlay.classList.remove('hidden');
}

function triggerChestOpen() {
  AudioEngine.playVictoryArpeggio();
  elements.chestBoxEmoji.textContent = "🎁";
  
  const coinsDrop = 50;
  const xpDrop = 100;
  
  gameState.coins += coinsDrop;
  awardXP(xpDrop);
  
  gameState.lastClaimedDaily = new Date().toISOString();
  updateMissionProgress("chest", 1);
  saveGameState();
  
  elements.chestRewardCoins.textContent = `+${coinsDrop}`;
  elements.chestRewardXp.textContent = `+${xpDrop}`;
  
  elements.chestRewardsRevealed.classList.remove('hidden');
  elements.chestActionBtn.textContent = "Claimed! 🚀";
  elements.chestActionBtn.classList.add('disabled');
  
  elements.dailyChestClaimBtn.classList.add('claimed');
  elements.dailyChestClaimBtn.innerHTML = `<span>⏳</span> Claimed`;
}

// --- PROFILE VIEW LOADING ---
function loadProfileScreen() {
  // Sync view states
  elements.profileCardAvatar.textContent = gameState.avatar;
  elements.profileCardUsername.textContent = gameState.username;
  elements.profileCardLevelBadge.textContent = `LV ${gameState.level}`;
  elements.profileCardEmail.textContent = gameState.email;
  
  const xpNeeded = gameState.level * 100;
  elements.profileCardXpText.textContent = `${gameState.xp} / ${xpNeeded} XP`;
  elements.profileCardXpFill.style.width = `${(gameState.xp / xpNeeded) * 100}%`;
  
  elements.profileStatCoins.textContent = gameState.coins;
  elements.profileStatStreak.textContent = gameState.streak;
  elements.profileStatQuests.textContent = gameState.questsCompletedCount;
  elements.profileStatCorrect.textContent = gameState.correctCount;
  elements.profileStatWrong.textContent = gameState.wrongCount;
  elements.profileStatBadges.textContent = gameState.achievements.length;
  
  elements.editUsernameInput.value = gameState.username;
  selectedEditAvatar = gameState.avatar;
  
  populateAvatarGrids();
  
  elements.dashboardScreen.classList.add('hidden');
  elements.profileScreen.classList.remove('hidden');
}

// --- SETUP THEME DYNAMICS ---
function switchTheme(themeId) {
  initAudio();
  gameState.activeTheme = themeId;
  document.body.dataset.theme = themeId;
  
  document.querySelectorAll('.theme-btn').forEach(btn => {
    if (btn.dataset.themeId === themeId) btn.classList.add('active');
    else btn.classList.remove('active');
  });
}

// --- EVENT LISTENERS INITIALIZATION ---
function setupEventListeners() {
  // Welcome View Links
  elements.welcomeLoginBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    showAuthScreen("login-screen");
  });
  elements.welcomeSignupBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    showAuthScreen("signup-screen");
  });
  elements.loginBackBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    showAuthScreen("welcome-screen");
  });
  elements.signupBackBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    showAuthScreen("welcome-screen");
  });
  elements.forgotBackBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    showAuthScreen("login-screen");
  });
  elements.forgotPasswordLink.addEventListener('click', () => {
    AudioEngine.playClick();
    showAuthScreen("forgot-password-screen");
  });
  elements.signupSwitchBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    showAuthScreen("signup-screen");
  });
  elements.loginSwitchBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    showAuthScreen("login-screen");
  });
  
  // Submit Forms
  elements.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    AudioEngine.playClick();
    const email = elements.loginEmail.value;
    const pwd = elements.loginPassword.value;
    const user = loginUser(email, pwd);
    if (user) {
      localStorage.setItem(MOCK_STORAGE_KEY_CURRENT, user.email);
      loadGameState(user.email);
      hideAuthLayoutAndRevealGame();
      AudioEngine.playVictoryArpeggio();
    }
  });
  
  elements.signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    AudioEngine.playClick();
    const username = elements.signupUsername.value;
    const email = elements.signupEmail.value;
    const pwd = elements.signupPassword.value;
    const cpwd = elements.signupConfirmPassword.value;
    
    if (pwd.length < 6) {
      alert("❌ Password must be at least 6 characters long.");
      return;
    }
    if (pwd !== cpwd) {
      alert("❌ Passwords do not match.");
      return;
    }
    
    const success = registerNewUser(username, email, pwd, selectedSignupAvatar);
    if (success) {
      localStorage.setItem(MOCK_STORAGE_KEY_CURRENT, email.toLowerCase());
      loadGameState(email.toLowerCase());
      hideAuthLayoutAndRevealGame();
      AudioEngine.playLevelUp();
      triggerConfetti();
    }
  });
  
  elements.googleLoginBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    alert("🔮 Invoking Google RPG Portal...\nAuthenticating Knight of the Realm.");
    const email = "googleknight@quest.com";
    const users = getStoredUsers();
    const exists = users.find(u => u.email.toLowerCase() === email);
    if (!exists) {
      registerNewUser("GoogleKnight", email, "googlepass123", "🛸");
    }
    localStorage.setItem(MOCK_STORAGE_KEY_CURRENT, email);
    loadGameState(email);
    hideAuthLayoutAndRevealGame();
    AudioEngine.playVictoryArpeggio();
  });
  
  elements.forgotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    AudioEngine.playClick();
    alert("📜 A magical recovery scroll has been sent to your email to restore your character's memory!");
    showAuthScreen("login-screen");
  });
  
  // Dashboard Action Panel
  elements.headerAvatarBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    loadProfileScreen();
  });
  
  elements.profileBackDashboardBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    elements.profileScreen.classList.add('hidden');
    elements.dashboardScreen.classList.remove('hidden');
    renderQuestBoard();
  });
  
  elements.logoutBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    localStorage.removeItem(MOCK_STORAGE_KEY_CURRENT);
    revealAuthLayout();
    showAuthScreen("welcome-screen");
  });
  
  elements.saveProfileBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    const newName = elements.editUsernameInput.value.trim();
    if (!newName) {
      alert("❌ Nickname cannot be empty.");
      return;
    }
    gameState.username = newName;
    gameState.avatar = selectedEditAvatar;
    saveGameState();
    updateStatsHeader();
    alert("💾 Hero Customizations Saved!");
    
    // Back to dashboard
    elements.profileScreen.classList.add('hidden');
    elements.dashboardScreen.classList.remove('hidden');
    renderQuestBoard();
  });
  
  // Modals & Overlay triggers
  elements.dailyChestClaimBtn.addEventListener('click', claimDailyChest);
  elements.chestActionBtn.addEventListener('click', () => {
    if (elements.chestActionBtn.classList.contains('disabled')) {
      elements.dailyRewardOverlay.classList.add('hidden');
    } else {
      triggerChestOpen();
    }
  });
  
  elements.quizBackBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    clearInterval(gameState.lightningTimerRef);
    elements.quizScreen.classList.add('hidden');
    elements.dashboardScreen.classList.remove('hidden');
    renderQuestBoard();
  });
  
  elements.completeContinueBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    elements.levelCompleteOverlay.classList.add('hidden');
    elements.quizScreen.classList.add('hidden');
    elements.dashboardScreen.classList.remove('hidden');
    renderQuestBoard();
  });
  
  elements.gameOverRestartBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    elements.gameOverOverlay.classList.add('hidden');
    elements.quizScreen.classList.add('hidden');
    elements.dashboardScreen.classList.remove('hidden');
    renderQuestBoard();
  });
  
  // Theme selection toggles
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTheme(btn.dataset.themeId);
      gameState.activeTheme = btn.dataset.themeId;
      saveGameState();
    });
  });
  
  // Mode selection toggles
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      AudioEngine.playClick();
      const mode = btn.dataset.mode;
      gameState.activeMode = mode;
      document.querySelectorAll('.mode-btn').forEach(b => {
        if (b.dataset.mode === mode) b.classList.add('active');
        else b.classList.remove('active');
      });
      saveGameState();
    });
  });
  
  // Shelf tabs toggles
  document.querySelectorAll('.shelf-tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      AudioEngine.playClick();
      const shelf = tab.dataset.shelf;
      document.querySelectorAll('.shelf-tab-btn').forEach(t => {
        if (t.dataset.shelf === shelf) t.classList.add('active');
        else t.classList.remove('active');
      });
      
      elements.shelfKids.classList.add('hidden');
      elements.shelfGames.classList.add('hidden');
      elements.shelfEducational.classList.add('hidden');
      
      if (shelf === "kids") elements.shelfKids.classList.remove('hidden');
      if (shelf === "games") elements.shelfGames.classList.remove('hidden');
      if (shelf === "educational") elements.shelfEducational.classList.remove('hidden');
    });
  });
  
  // Overlay click dismissals
  document.querySelectorAll('.overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.add('hidden');
      }
    });
  });
}

// --- BOOT AND RESUME SYSTEM ---
function boot() {
  populateAvatarGrids();
  setupEventListeners();
  
  // Check if session exists
  const current = localStorage.getItem(MOCK_STORAGE_KEY_CURRENT);
  if (current) {
    loadGameState(current);
    hideAuthLayoutAndRevealGame();
  } else {
    // Show splash for 2.2 seconds then go to welcome
    showAuthScreen("splash-screen");
    setTimeout(() => {
      showAuthScreen("welcome-screen");
    }, 2200);
  }
}

window.onload = boot;
