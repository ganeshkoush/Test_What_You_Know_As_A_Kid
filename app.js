/**
 * Quest Learning Adventure - Core Game Engine
 * Features: 390 MCQs (15 per category), Custom Web Audio Synth, 
 * 4 Themes, 4 Modes, Sequenced Unlocks, Boss Battles, Achievements, & Leaderboard
 */

// --- 390 MULTIPLE CHOICE QUESTIONS DATABASE ---
const QUEST_DATABASE = {
  // === LEARNING / KIDS QUESTS (10 Categories) ===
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
    { q: "What does A.M. stand for in time telling?", a: ["After Midday", "Ante Meridiem (Before Midday)", "Always Morning", "After Midnight"], c: 1 },
    { q: "What does P.M. stand for?", a: ["Post Meridiem (After Midday)", "Past Morning", "Prior Midday", "Phone Message"], c: 0 },
    { q: "How many days are in a week?", a: ["5", "7", "10", "12"], c: 1 },
    { q: "On a clock, what does the short hand show?", a: ["Seconds", "Minutes", "Hours", "Days"], c: 2 },
    { q: "What do we call a period of 100 years?", a: ["Decade", "Century", "Millennium", "Era"], c: 1 },
    { q: "How many days are usually in July?", a: ["28", "29", "30", "31"], c: 3 },
    { q: "What do we call a period of 10 years?", a: ["Century", "Decade", "Millennium", "Score"], c: 1 }
  ],

  // === GAME-LIKE QUESTS (8 Categories) ===
  adventure: [
    { q: "What item is used by adventurers to navigate in forests?", a: ["Shield", "Compass", "Key", "Mirror"], c: 1 },
    { q: "Which magical item gives you infinite health or revives you?", a: ["Elixir of Life", "Phoenix Down / Potion", "Invisibility Cloak", "Bomb"], c: 1 },
    { q: "Who guides the hero on their quest in RPGs?", a: ["The Boss", "The NPC / Mentor", "The Goblin", "The Merchant"], c: 1 },
    { q: "What is a dragon's favorite place to sleep?", a: ["A cloud", "A cave of gold", "Under the ocean", "In a house"], c: 1 },
    { q: "What weapon is usually chosen by stealthy elven heroes?", a: ["Broadsword", "Bow and Arrow", "War Hammer", "Shield"], c: 1 },
    { q: "Which magical boot helps you run super fast?", a: ["Gravity Boots", "Speed Boots", "Iron Boots", "Winged Boots"], c: 1 },
    { q: "What do you open with a rusty dungeon key?", a: ["Window", "Treasure Chest / Locked Door", "Book", "Map"], c: 1 },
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
    { q: "What can you catch but not throw?", a: ["Cold / Fever", "Ball", "Frisbee", "Fish"], c: 0 },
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
    { q: "What mythical metal is said to be stronger than steel but light?", a: ["Copper", "Mithril / Titanium", "Gold", "Lead"], c: 1 },
    { q: "What do you call gold bars?", a: ["Coins", "Ingots / Bullion", "Nuggets", "Slabs"], c: 1 },
    { q: "What is a pirate's ship flag called?", a: ["Skull Flag", "Jolly Roger", "Black Banner", "Crossbones"], c: 1 },
    { q: "Where do pirates bury treasure?", a: ["In the sky", "Desert Island", "In the school", "In a mall"], c: 1 },
    { q: "What do you call a chest that mimics a box but attacks you?", a: ["Mimic", "Ghost", "Goblin", "Trap"], c: 0 },
    { q: "What instrument helps you find buried metal?", a: ["Compass", "Metal Detector", "Telescope", "Radar"], c: 1 },
    { q: "What color is pure gold?", a: ["Silver", "Yellow", "Copper", "White"], c: 1 },
    { q: "What do pirates use to look at distant ships?", a: ["Glasses", "Spyglass / Telescope", "Camera", "Mirror"], c: 1 },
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
    { q: "What monster has snakes for hair and turns you to stone?", a: ["Medusa / Gorgon", "Harpy", "Sphinx", "Hydra"], c: 0 },
    { q: "What giant snake is said to wrap around the world?", a: ["Loch Ness", "Jormungandr (World Serpent)", "Basilisk", "Python"], c: 1 },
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
    { q: "Why should we recycle paper and plastic?", a: ["To reduce waste", "To save resources", "Both of these", "Neither"], c: 2 },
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
    { q: "Who painting the ceiling of the Sistine Chapel?", a: ["Da Vinci", "Michelangelo", "Raphael", "Donatello"], c: 1 },
    { q: "Which country is famous for kangaroos?", a: ["Africa", "Australia", "India", "Canada"], c: 1 },
    { q: "Which shape has no corners?", a: ["Square", "Triangle", "Circle", "Pentagon"], c: 2 },
    { q: "What is the capital city of France?", a: ["Berlin", "London", "Paris", "Rome"], c: 2 },
    { q: "How many continents are on Earth?", a: ["5", "6", "7", "8"], c: 2 },
    { q: "Which animal is known for changing colors?", a: ["Frog", "Chameleon", "Snake", "Lizard"], c: 1 },
    { q: "What is the square of 9?", a: ["18", "72", "81", "99"], c: 2 },
    { q: "Which organ filters our blood?", a: ["Heart", "Lungs", "Kidneys", "Brain"], c: 2 },
    { q: "How many stars are on the US Flag?", a: ["48", "50", "52", "60"], c: 1 },
    { q: "What is the freezing point of water?", a: ["0°C", "32°C", "100°C", "both 0°C & 32°F"], c: 3 },
    { q: "Which language is spoken by the most native speakers?", a: ["English", "Mandarin", "Spanish", "Hindi"], c: 1 },
    { q: "What do we call a baby dog?", a: ["Kitten", "Puppy", "Cub", "Calf"], c: 1 },
    { q: "Which animal has the longest lifespan?", a: ["Elephant", "Blue Whale", "Giant Tortoise", "Human"], c: 2 }
  ],

  // === EDUCATIONAL QUESTS (8 Categories) ===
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
    { q: "How many notes are in a standard basic musical scale?", a: ["5", "7", "8", "12"], c: 1 },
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
  ]
};

// --- AUDIO SYNTHESIZER MODULE ---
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
  }
};

// --- GAME CONFIG & STATE ---
let gameState = {
  level: 1,
  xp: 0,
  coins: 0,
  streak: 0,
  questsCompletedCount: 0,
  lastClaimedDaily: null,
  activeMode: "normal",
  activeTheme: "neon",
  
  // Sequential locks dictionary
  questProgress: {},
  achievements: [],
  
  // Game Loop states
  activeCategory: null,
  questionIndex: 0,
  correctAnswersCount: 0,
  survivalHearts: 3,
  lightningSeconds: 30,
  lightningTimerRef: null,
  
  // Endless mode running variables
  endlessCorrectCount: 0,
  endlessActiveIndex: 0,
  endlessActivePool: [],
  
  // Boss Battle states
  bossActive: false,
  bossHp: 100,
  playerHp: 100,
  bossQuestionIndex: 0,
  bossQuestionsPool: []
};

let gameSettings = {
  soundFx: true
};

// --- CONFETTI ANIMATION ---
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
  // Stats
  profileUsername: document.getElementById('profile-username'),
  profileLevelBadge: document.getElementById('profile-level-badge'),
  xpBarFill: document.getElementById('xp-bar-fill'),
  xpBarText: document.getElementById('xp-bar-text'),
  headerCoinsVal: document.getElementById('header-coins-val'),
  headerStreakVal: document.getElementById('header-streak-val'),
  headerStreakPill: document.getElementById('header-streak-pill'),
  headerQuestsVal: document.getElementById('header-quests-val'),
  dailyChestClaimBtn: document.getElementById('daily-chest-claim-btn'),
  
  // Containers
  shelfKids: document.getElementById('shelf-kids'),
  shelfGames: document.getElementById('shelf-games'),
  shelfEducational: document.getElementById('shelf-educational'),
  gridKids: document.getElementById('grid-kids'),
  gridGames: document.getElementById('grid-games'),
  gridEducational: document.getElementById('grid-educational'),
  leaderboardContainer: document.getElementById('leaderboard-container'),
  achievementsContainer: document.getElementById('achievements-container'),
  
  // Screens
  dashboardScreen: document.getElementById('dashboard-screen'),
  quizScreen: document.getElementById('quiz-screen'),
  bossScreen: document.getElementById('boss-screen'),
  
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
  
  // Modals
  dailyRewardOverlay: document.getElementById('daily-reward-overlay'),
  chestModalIcon: document.getElementById('chest-modal-icon'),
  chestBoxVisual: document.getElementById('chest-box-visual'),
  chestBoxEmoji: document.getElementById('chest-box-emoji'),
  chestRewardsRevealed: document.getElementById('chest-rewards-revealed'),
  chestRewardCoins: document.getElementById('chest-reward-coins'),
  chestRewardXp: document.getElementById('chest-reward-xp'),
  chestActionBtn: document.getElementById('chest-action-btn'),
  
  levelCompleteOverlay: document.getElementById('level-complete-overlay'),
  completeCardBox: document.getElementById('complete-card-box'),
  completeIcon: document.getElementById('complete-icon'),
  completeTitle: document.getElementById('complete-title'),
  completeMessage: document.getElementById('complete-message'),
  completeStarsBox: document.getElementById('complete-stars-box'),
  completeAccuracy: document.getElementById('complete-accuracy'),
  completeGemsEarned: document.getElementById('complete-gems-earned'),
  completeXpEarned: document.getElementById('complete-xp-earned'),
  completeContinueBtn: document.getElementById('complete-continue-btn'),
  
  gameOverOverlay: document.getElementById('game-over-overlay'),
  gameOverRestartBtn: document.getElementById('game-over-restart-btn'),
  gameOverAnswered: document.getElementById('game-over-answered'),
  gameOverStreak: document.getElementById('game-over-streak')
};

// --- DATA PERSISTENCE & BOOT ---
function saveGame() {
  const saveObj = {
    level: gameState.level,
    xp: gameState.xp,
    coins: gameState.coins,
    streak: gameState.streak,
    questsCompletedCount: gameState.questsCompletedCount,
    lastClaimedDaily: gameState.lastClaimedDaily,
    questProgress: gameState.questProgress,
    achievements: gameState.achievements
  };
  localStorage.setItem('qla_save', JSON.stringify(saveObj));
  updateStatsHeader();
}

function loadGame() {
  const saved = localStorage.getItem('qla_save');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      gameState.level = parsed.level || 1;
      gameState.xp = parsed.xp || 0;
      gameState.coins = parsed.coins || 0;
      gameState.streak = parsed.streak || 0;
      gameState.questsCompletedCount = parsed.questsCompletedCount || 0;
      gameState.lastClaimedDaily = parsed.lastClaimedDaily || null;
      gameState.questProgress = parsed.questProgress || {};
      gameState.achievements = parsed.achievements || [];
    } catch (e) {
      console.error("Failed to parse save file", e);
    }
  }
  
  // Synchronize Daily chest button claimed state
  if (gameState.lastClaimedDaily) {
    const lastClaim = new Date(gameState.lastClaimedDaily);
    const now = new Date();
    // 24 Hours Lock
    if (now.getTime() - lastClaim.getTime() < 24 * 60 * 60 * 1000) {
      elements.dailyChestClaimBtn.classList.add('claimed');
      elements.dailyChestClaimBtn.innerHTML = `<span>⏳</span> Claimed`;
    }
  }

  updateStatsHeader();
}

// --- DYNAMIC XP LEVEL UP SYSTEM ---
function awardXP(amount) {
  gameState.xp += amount;
  const xpNeeded = gameState.level * 100;
  
  if (gameState.xp >= xpNeeded) {
    gameState.xp -= xpNeeded;
    gameState.level++;
    saveGame();
    // Level Up chimes & sparkles
    setTimeout(() => {
      AudioEngine.playLevelUp();
      triggerConfetti();
      alert(`🎉 LEVEL UP! You reached Level ${gameState.level}!`);
    }, 400);
  }
  
  saveGame();
  spawnXpPopup(amount);
}

function spawnXpPopup(amount) {
  const container = document.getElementById('xp-float-container');
  const popup = document.createElement('div');
  popup.className = 'xp-float-popup';
  popup.textContent = `+${amount} XP`;
  
  // Position near profile avatar
  popup.style.top = `60px`;
  popup.style.left = `120px`;
  
  container.appendChild(popup);
  
  setTimeout(() => {
    popup.remove();
  }, 800);
}

function updateStatsHeader() {
  elements.profileLevelBadge.textContent = `LV ${gameState.level}`;
  
  const xpNeeded = gameState.level * 100;
  const pct = (gameState.xp / xpNeeded) * 100;
  elements.xpBarFill.style.width = `${pct}%`;
  elements.xpBarText.textContent = `${gameState.xp} / ${xpNeeded} XP`;
  
  elements.headerCoinsVal.textContent = gameState.coins;
  elements.headerStreakVal.textContent = gameState.streak;
  elements.headerQuestsVal.textContent = gameState.questsCompletedCount;
  
  if (gameState.streak > 0) {
    elements.headerStreakPill.classList.add('active-streak');
  } else {
    elements.headerStreakPill.classList.remove('active-streak');
  }
}

// --- CATEGORY METADATA DEFINITIONS ---
const CATEGORY_META = {
  // Kids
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

  // Games
  adventure: { name: "Adventure", desc: "RPGs and dragon quests", icon: "⚔️", shelf: "games", order: 0 },
  puzzle_master: { name: "Puzzle Master", desc: "Tricky riddles and logic", icon: "🧩", shelf: "games", order: 1 },
  treasure_hunt: { name: "Treasure Hunt", desc: "Gems, maps and gold chests", icon: "💎", shelf: "games", order: 2 },
  mythical_creatures: { name: "Mythical Creatures", desc: "Phoenixes and beasts", icon: "🐉", shelf: "games", order: 3 },
  challenges: { name: "Challenges", desc: "Hard logic core puzzles", icon: "🏆", shelf: "games", order: 4 },
  daily_missions: { name: "Daily Missions", desc: "Health, hygiene and habits", icon: "🔥", shelf: "games", order: 5 },
  skill_tests: { name: "Skill Tests", desc: "Mental calculations & matching", icon: "🎯", shelf: "games", order: 6 },
  random_quest: { name: "Random Quest", desc: "Mixed trivia collection", icon: "🎲", shelf: "games", order: 7 },

  // Educational
  numbers: { name: "Numbers", desc: "Basic counting blocks", icon: "🔢", shelf: "educational", order: 0 },
  alphabet: { name: "Alphabet", desc: "Letters, vowels and words", icon: "🔤", shelf: "educational", order: 1 },
  colors: { name: "Colors", desc: "Mix and match tones", icon: "🎨", shelf: "educational", order: 2 },
  shapes: { name: "Shapes", desc: "Geometrical outlines", icon: "📐", shelf: "educational", order: 3 },
  math: { name: "Math", desc: "Addition and divisions", icon: "➕", shelf: "educational", order: 4 },
  science: { name: "Science", desc: "Atoms, matter and elements", icon: "🧪", shelf: "educational", order: 5 },
  music: { name: "Music", desc: "Instruments and keys", icon: "🎵", shelf: "educational", order: 6 },
  nature: { name: "Nature", desc: "Ecology, sprouts and leaves", icon: "🌱", shelf: "educational", order: 7 }
};

// Sequential locks mapping (Category Order dictates locks)
function isQuestLocked(catKey) {
  const meta = CATEGORY_META[catKey];
  if (!meta) return true;
  if (meta.order === 0) return false; // First item is always unlocked
  
  // Find predecessor in same shelf
  const predecessor = Object.keys(CATEGORY_META).find(key => 
    CATEGORY_META[key].shelf === meta.shelf && CATEGORY_META[key].order === meta.order - 1
  );
  
  if (!predecessor) return false;
  
  // Predecessor must be completed with at least 50% score (8/15 correct)
  const predProg = gameState.questProgress[predecessor];
  if (!predProg || predProg.pct < 50) return true;
  
  return false;
}

// --- DASHBOARD RENDERING ENGINE ---
function renderQuestBoard() {
  elements.gridKids.innerHTML = "";
  elements.gridGames.innerHTML = "";
  elements.gridEducational.innerHTML = "";
  
  Object.keys(CATEGORY_META).forEach(catKey => {
    const meta = CATEGORY_META[catKey];
    const progress = gameState.questProgress[catKey] || { pct: 0, stars: 0 };
    const locked = isQuestLocked(catKey);
    
    // Create card
    const card = document.createElement('div');
    card.className = `quest-card ${locked ? 'locked' : ''}`;
    card.dataset.category = catKey;
    
    // Progress Ring dashboard rendering
    // SVG circular math (radius 18, circumference = 2 * PI * r = 113)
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
      <div class="star-row" style="margin-top: auto; font-size: 0.8rem; gap: 0.2rem;">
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
    
    // Listeners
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
    
    // Append to correct shelf
    if (meta.shelf === "kids") elements.gridKids.appendChild(card);
    if (meta.shelf === "games") elements.gridGames.appendChild(card);
    if (meta.shelf === "educational") elements.gridEducational.appendChild(card);
  });
  
  renderLeaderboard();
  renderAchievements();
}

// --- SIMULATED WEEKLY LEADERBOARD ---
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
  
  // Calculate player's simulated score based on total coins + level * 200
  const playerScoreVal = gameState.coins + (gameState.level * 200) + gameState.questsCompletedCount * 50;
  
  const competitorsList = AI_COMPETITORS.map(ai => {
    // Competitor scores adjust slightly around their seeds
    return {
      name: ai.name,
      level: ai.baseLevel,
      score: ai.xpSeed + (gameState.questsCompletedCount * 40),
      avatar: ai.avatar,
      isPlayer: false
    };
  });
  
  competitorsList.push({
    name: `${gameState.profileUsername.textContent} (You)`,
    level: gameState.level,
    score: playerScoreVal,
    avatar: "🧙‍♂️",
    isPlayer: true
  });
  
  // Sort descending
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
  { id: "quiz_master", name: "Quiz Master", desc: "Unlock and reach character Level 5.", icon: "🧙‍♂️" },
  { id: "animal_expert", name: "Animal Expert", desc: "Solve Sea Creatures with 100% score.", icon: "🐠" },
  { id: "space_explorer", name: "Space Explorer", desc: "Unlock Space with 3 Stars.", icon: "🌌" },
  { id: "7_streak", name: "7 Day Streak", desc: "Reach a continuous streak of 7.", icon: "🔥" },
  { id: "perfect_score", name: "Perfect Score", desc: "Answer all 15 questions right in one quest.", icon: "💯" },
  { id: "fast_thinker", name: "Fast Thinker", desc: "Get 12+ correct in Lightning Round.", icon: "⚡" }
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
  saveGame();
  
  const ach = ACHIEVEMENT_LIST.find(a => a.id === id);
  if (ach) {
    setTimeout(() => {
      AudioEngine.playLevelUp();
      triggerConfetti();
      alert(`🏆 ACHIEVEMENT UNLOCKED: ${ach.name}!\n"${ach.desc}"`);
      renderQuestBoard();
    }, 800);
  }
}

// --- STATE CHECKERS FOR ACHIEVEMENTS ---
function evaluateProgressAchievements(catKey, correctAnswersCount) {
  if (correctAnswersCount >= 8) {
    unlockAchievement("first_win");
  }
  if (correctAnswersCount === 15) {
    unlockAchievement("perfect_score");
  }
  if (gameState.level >= 5) {
    unlockAchievement("quiz_master");
  }
  if (catKey === "space" && correctAnswersCount === 15) {
    unlockAchievement("space_explorer");
  }
  if (catKey === "sea_creatures" && correctAnswersCount === 15) {
    unlockAchievement("animal_expert");
  }
  if (gameState.activeMode === "lightning" && correctAnswersCount >= 12) {
    unlockAchievement("fast_thinker");
  }
  if (gameState.streak >= 7) {
    unlockAchievement("7_streak");
  }
}

// --- ACTIVE QUEST LOOPS ---
function startQuest(categoryKey) {
  gameState.activeCategory = categoryKey;
  gameState.questionIndex = 0;
  gameState.correctAnswersCount = 0;
  gameState.survivalHearts = 3;
  gameState.bossActive = false;
  
  // Set Quest Active Title Tag
  elements.activeQuestTag.textContent = CATEGORY_META[categoryKey].name;
  
  // Mode UI resets
  elements.lightningTimerBox.classList.add('hidden');
  elements.survivalHeartsBox.classList.add('hidden');
  
  if (gameState.activeMode === "lightning") {
    elements.lightningTimerBox.classList.remove('hidden');
    startLightningTimer();
  } else if (gameState.activeMode === "survival") {
    elements.survivalHeartsBox.classList.remove('hidden');
    resetSurvivalHeartsUI();
  } else if (gameState.activeMode === "endless") {
    // Endless mode creates a randomized mixed pool of all unlocked questions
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
  
  // Load Options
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
  
  // Stop clicks
  buttons.forEach(btn => btn.classList.add('disabled'));
  
  // Reset lightning timer if running
  if (gameState.activeMode === "lightning") {
    clearInterval(gameState.lightningTimerRef);
  }
  
  if (selectedIndex === qObj.c) {
    // Correct Option
    buttonNode.classList.add('correct');
    elements.quizArenaCard.classList.add('correct-pulse');
    AudioEngine.playCorrect();
    
    // XP Drops
    awardXP(10);
    gameState.correctAnswersCount++;
    gameState.streak++;
    
    elements.quizFeedbackBar.textContent = `Correct! +10 XP 🌟`;
    elements.quizFeedbackBar.classList.remove('hidden');
  } else {
    // Wrong Option
    buttonNode.classList.add('incorrect');
    buttons[qObj.c].classList.add('correct'); // Highlight correct answer
    elements.quizArenaCard.classList.add('wrong-pulse');
    AudioEngine.playIncorrect();
    
    // Reset streak on error
    gameState.streak = 0;
    
    elements.quizFeedbackBar.textContent = `Incorrect! Keep learning!`;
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

// --- GAME ACTIONS: COMPLETE & FAILURES ---
function completeQuest() {
  clearInterval(gameState.lightningTimerRef);
  
  const pool = QUEST_DATABASE[gameState.activeCategory];
  const scorePct = Math.round((gameState.correctAnswersCount / pool.length) * 100);
  
  // Earn Stars:
  // 15 Correct = 3 Stars, 11-14 = 2 Stars, 8-10 = 1 Star, <8 = 0 Stars
  let stars = 0;
  if (gameState.correctAnswersCount === 15) stars = 3;
  else if (gameState.correctAnswersCount >= 11) stars = 2;
  else if (gameState.correctAnswersCount >= 8) stars = 1;
  
  // Coins reward: 2 coins per correct answer + 20 coins star bonus for perfect
  const coinsGained = (gameState.correctAnswersCount * 2) + (stars === 3 ? 20 : 0);
  gameState.coins += coinsGained;
  
  // Track quest progress
  const prevProgress = gameState.questProgress[gameState.activeCategory] || { pct: 0, stars: 0 };
  
  // Only save if progress is higher
  if (scorePct > prevProgress.pct) {
    gameState.questProgress[gameState.activeCategory] = {
      pct: scorePct,
      stars: Math.max(stars, prevProgress.stars)
    };
  }
  
  // Check if this quest completion completes a new category
  if (prevProgress.pct < 50 && scorePct >= 50) {
    gameState.questsCompletedCount++;
    evaluateBossLockToggle(); // Check if Boss Battle locks into place!
  }
  
  evaluateProgressAchievements(gameState.activeCategory, gameState.correctAnswersCount);
  saveGame();
  
  // Display completion overlay
  elements.completeTitle.textContent = scorePct >= 50 ? "Quest Accomplished! 🏆" : "Quest Completed!";
  elements.completeMessage.textContent = scorePct >= 50 ? `Fantastic! You cleared the ${CATEGORY_META[gameState.activeCategory].name} Quest!` : "Keep studying and try again to unlock the next quest!";
  elements.completeAccuracy.textContent = `${gameState.correctAnswersCount}/${pool.length} (${scorePct}%)`;
  elements.completeGemsEarned.textContent = `+${coinsGained} 💎`;
  elements.completeXpEarned.textContent = `+${gameState.correctAnswersCount * 10} XP`;
  
  // Apply stars visuals
  const starEls = elements.completeStarsBox.querySelectorAll('.star-point');
  starEls.forEach((el, index) => {
    if (index < stars) el.classList.add('active');
    else el.classList.remove('active');
  });
  
  if (scorePct >= 50) {
    AudioEngine.playLevelUp();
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

// --- LIGHTNING MODE TIMER ---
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
      // Auto wrong selection
      evaluateTimeOut();
    }
  }, 1000);
}

function evaluateTimeOut() {
  elements.quizArenaCard.classList.add('wrong-pulse');
  AudioEngine.playIncorrect();
  gameState.streak = 0;
  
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

// --- SURVIVAL HEARTS CONTROLLER ---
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

// --- ENDLESS MODE LOOP ---
function startEndlessMode() {
  gameState.endlessCorrectCount = 0;
  gameState.endlessActiveIndex = 0;
  gameState.streak = 0;
  gameState.survivalHearts = 3;
  
  // Combine all unlocked questions into an endless pool
  let combinedPool = [];
  Object.keys(QUEST_DATABASE).forEach(catKey => {
    if (!isQuestLocked(catKey)) {
      combinedPool = combinedPool.concat(QUEST_DATABASE[catKey]);
    }
  });
  
  // Shuffle pool using Fisher-Yates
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
  
  // Safeguard: recycle pool if empty
  if (gameState.endlessActiveIndex >= gameState.endlessActivePool.length) {
    gameState.endlessActiveIndex = 0;
  }
  
  const qObj = gameState.endlessActivePool[gameState.endlessActiveIndex];
  
  elements.quizProgressText.textContent = `Score: ${gameState.endlessCorrectCount}`;
  elements.quizProgressBarFill.style.width = `100%`; // Static endless glow
  
  elements.questionText.textContent = qObj.q;
  
  // Options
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
    gameState.streak++;
    awardXP(10);
    
    elements.quizFeedbackBar.textContent = `Correct! +10 XP 🌟`;
    elements.quizFeedbackBar.classList.remove('hidden');
  } else {
    buttonNode.classList.add('incorrect');
    buttons[qObj.c].classList.add('correct');
    elements.quizArenaCard.classList.add('wrong-pulse');
    AudioEngine.playIncorrect();
    
    gameState.streak = 0;
    gameState.survivalHearts--;
    updateSurvivalHeartsUI();
    
    elements.quizFeedbackBar.textContent = `Incorrect! Hearts: ${gameState.survivalHearts}`;
    elements.quizFeedbackBar.classList.remove('hidden');
    
    if (gameState.survivalHearts <= 0) {
      setTimeout(() => {
        triggerEndlessGameOver();
      }, 800);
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
  
  // Gold payout in endless: 1 coin per 2 correct answers
  const rewardCoins = Math.floor(gameState.endlessCorrectCount / 2);
  gameState.coins += rewardCoins;
  saveGame();
  
  elements.gameOverTitle.textContent = "Endless Run Over!";
  elements.gameOverMessage.textContent = `You reached a remarkable score in endless mode! Earned +${rewardCoins} Gems!`;
  elements.gameOverAnswered.textContent = `${gameState.endlessCorrectCount} Correct`;
  elements.gameOverStreak.textContent = `${gameState.streak}x 🔥`;
  
  elements.gameOverOverlay.classList.remove('hidden');
}

// --- MIXED BOSS BATTLES SYSTEM ---
const BOSSES = [
  { name: "Ignis The Fire Dragon 🐉", emoji: "🐉", hp: 100 },
  { name: "Gorgon The Sea Serpent 🐙", emoji: "🐙", hp: 100 },
  { name: "Sylph The Sky Eagle 🦅", emoji: "🦅", hp: 120 },
  { name: "Titan The Golem 🗿", emoji: "🗿", hp: 150 }
];

function evaluateBossLockToggle() {
  // Triggers Boss Battle after every 3 completed categories
  if (gameState.questsCompletedCount > 0 && gameState.questsCompletedCount % 3 === 0) {
    if (!gameState.bossActive) {
      gameState.bossActive = true;
      saveGame();
      setTimeout(() => {
        launchBossWarning();
      }, 600);
    }
  }
}

function launchBossWarning() {
  AudioEngine.playIncorrect();
  const selectBoss = BOSSES[Math.floor(Math.random() * BOSSES.length)];
  
  // Set Boss battle state
  gameState.bossHp = selectBoss.hp;
  gameState.playerHp = 100;
  gameState.bossQuestionIndex = 0;
  
  // Compile randomized pool of 10 difficult questions from completed quests
  let completedKeys = Object.keys(QUEST_DATABASE).filter(key => {
    return gameState.questProgress[key] && gameState.questProgress[key].pct >= 50;
  });
  
  let bossPool = [];
  completedKeys.forEach(key => {
    bossPool = bossPool.concat(QUEST_DATABASE[key]);
  });
  
  // Fallback to random if not enough completed
  if (bossPool.length === 0) {
    bossPool = QUEST_DATABASE.random_quest;
  }
  
  // Shuffle and select 10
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
  
  // Update HP bars UI
  elements.bossHpText.textContent = `${gameState.bossHp} HP`;
  elements.bossHpBar.style.width = `${(gameState.bossHp / 100) * 100}%`;
  
  elements.playerHpText.textContent = `${gameState.playerHp} HP`;
  elements.playerHpBar.style.width = `${gameState.playerHp}%`;
  
  // Options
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
    // Player deals damage to boss!
    buttonNode.classList.add('correct');
    elements.bossShowcaseBox.classList.add('boss-damage-shake');
    AudioEngine.playBossDamage();
    
    // Correct deals 15 damage
    gameState.bossHp = Math.max(0, gameState.bossHp - 15);
    awardXP(15);
  } else {
    // Boss deals damage to player!
    buttonNode.classList.add('incorrect');
    buttons[qObj.c].classList.add('correct');
    AudioEngine.playIncorrect();
    
    // Incorrect deals 20 damage
    gameState.playerHp = Math.max(0, gameState.playerHp - 20);
    gameState.streak = 0;
  }
  
  setTimeout(() => {
    elements.bossShowcaseBox.classList.remove('boss-damage-shake');
    
    // Evaluate health
    if (gameState.bossHp <= 0) {
      defeatBoss();
    } else if (gameState.playerHp <= 0) {
      failBoss();
    } else {
      gameState.bossQuestionIndex++;
      if (gameState.bossQuestionIndex >= gameState.bossQuestionsPool.length) {
        // If pool is exhausted and both survive, player fails to defeat the boss
        failBoss();
      } else {
        loadBossQuestion();
      }
    }
  }, 1200);
}

function defeatBoss() {
  triggerConfetti();
  AudioEngine.playLevelUp();
  
  // Major rewards!
  gameState.coins += 100;
  awardXP(200);
  gameState.bossActive = false;
  saveGame();
  
  alert(`🏆 VICTORY! You defeated the Boss!\nRewarded +100 Gems 💎 and +200 XP 🔮!`);
  
  elements.bossScreen.classList.add('hidden');
  elements.dashboardScreen.classList.remove('hidden');
  renderQuestBoard();
}

function failBoss() {
  AudioEngine.playIncorrect();
  gameState.bossActive = false;
  saveGame();
  
  alert(`💀 DEFEATED! The Boss overpowered you. Train, unlock more quests, and try again!`);
  
  elements.bossScreen.classList.add('hidden');
  elements.dashboardScreen.classList.remove('hidden');
  renderQuestBoard();
}

// --- DAILY REWARD MYSTERY CHEST ---
function claimDailyChest() {
  initAudio();
  if (elements.dailyChestClaimBtn.classList.contains('claimed')) return;
  
  // Open daily chest popup
  elements.chestBoxEmoji.textContent = "📦";
  elements.chestRewardsRevealed.classList.add('hidden');
  elements.chestActionBtn.classList.remove('hidden');
  elements.chestActionBtn.textContent = "Tap to Open Box! 🗝️";
  
  elements.dailyRewardOverlay.classList.remove('hidden');
}

function triggerChestOpen() {
  AudioEngine.playLevelUp();
  elements.chestBoxEmoji.textContent = "🎁";
  
  // Dynamic drop amounts
  const coinsDrop = 50;
  const xpDrop = 100;
  
  gameState.coins += coinsDrop;
  awardXP(xpDrop);
  
  // Set cooldown
  gameState.lastClaimedDaily = new Date().toISOString();
  saveGame();
  
  // Reveal items
  elements.chestRewardCoins.textContent = `+${coinsDrop}`;
  elements.chestRewardXp.textContent = `+${xpDrop}`;
  
  elements.chestRewardsRevealed.classList.remove('hidden');
  elements.chestActionBtn.textContent = "Claimed! 🚀";
  elements.chestActionBtn.classList.add('disabled');
  
  // Lock daily button on header
  elements.dailyChestClaimBtn.classList.add('claimed');
  elements.dailyChestClaimBtn.innerHTML = `<span>⏳</span> Claimed`;
}

// --- SETUP THEME DYNAMICS ---
function switchTheme(themeId) {
  initAudio();
  gameState.activeTheme = themeId;
  document.body.dataset.theme = themeId;
  
  // Highlight active button
  document.querySelectorAll('.theme-btn').forEach(btn => {
    if (btn.dataset.themeId === themeId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// --- SETUP EVENT LISTENERS ---
function setupEventListeners() {
  // Daily Reward Button
  elements.dailyChestClaimBtn.addEventListener('click', claimDailyChest);
  elements.chestBoxEmoji.addEventListener('click', () => {
    if (!elements.chestRewardsRevealed.classList.contains('hidden')) return;
    triggerChestOpen();
  });
  elements.chestActionBtn.addEventListener('click', () => {
    if (elements.chestActionBtn.classList.contains('disabled')) {
      elements.dailyRewardOverlay.classList.add('hidden');
    } else {
      triggerChestOpen();
    }
  });

  // Theme Switches
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTheme(btn.dataset.themeId);
    });
  });

  // Mode Selection Switches
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      AudioEngine.playClick();
      const mode = btn.dataset.mode;
      gameState.activeMode = mode;
      
      document.querySelectorAll('.mode-btn').forEach(b => {
        if (b.dataset.mode === mode) b.classList.add('active');
        else b.classList.remove('active');
      });
    });
  });

  // Shelf Tabs Switches
  document.querySelectorAll('.shelf-tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      AudioEngine.playClick();
      const shelf = tab.dataset.shelf;
      
      document.querySelectorAll('.shelf-tab-btn').forEach(t => {
        if (t.dataset.shelf === shelf) t.classList.add('active');
        else t.classList.remove('active');
      });
      
      // Toggle drawers
      elements.shelfKids.classList.add('hidden');
      elements.shelfGames.classList.add('hidden');
      elements.shelfEducational.classList.add('hidden');
      
      if (shelf === "kids") elements.shelfKids.classList.remove('hidden');
      if (shelf === "games") elements.shelfGames.classList.remove('hidden');
      if (shelf === "educational") elements.shelfEducational.classList.remove('hidden');
    });
  });

  // Escape Play Arena Back buttons
  elements.quizBackBtn.addEventListener('click', () => {
    AudioEngine.playClick();
    clearInterval(gameState.lightningTimerRef);
    elements.quizScreen.classList.add('hidden');
    elements.dashboardScreen.classList.remove('hidden');
    renderQuestBoard();
  });

  // Continue Buttons after complete/failures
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

  // Clicking overlay dark background closes it
  document.querySelectorAll('.overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.add('hidden');
      }
    });
  });
}

// --- INITIALIZE APP ---
function init() {
  loadGame();
  setupEventListeners();
  renderQuestBoard();
}

window.onload = init;
