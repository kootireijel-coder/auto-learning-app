export interface EnginePart {
  id: string;
  name: string;
  description: string;
  funFact: string;
  category: 'core' | 'fuel' | 'ignition' | 'cooling';
  order: number;
  icon: string;
  connectionHint: string;
}

export const ENGINE_PARTS: EnginePart[] = [
  {
    id: 'engine_block',
    name: 'Engine Block',
    description: 'The foundation of the engine. It houses the cylinders and provides mounting points for other components.',
    funFact: 'Modern engine blocks are usually made from aluminum alloy, which is lighter than the cast iron used in older engines.',
    category: 'core',
    order: 1,
    icon: 'cube',
    connectionHint: 'This is the base - everything else connects to it!',
  },
  {
    id: 'crankshaft',
    name: 'Crankshaft',
    description: 'Converts the up-and-down motion of pistons into rotational motion that drives the wheels.',
    funFact: 'A crankshaft in a high-performance engine can spin at over 9,000 RPM!',
    category: 'core',
    order: 2,
    icon: 'sync',
    connectionHint: 'Sits inside the engine block, connected to the pistons via connecting rods.',
  },
  {
    id: 'pistons',
    name: 'Pistons',
    description: 'Move up and down inside the cylinders, compressing air-fuel mixture and transferring energy to the crankshaft.',
    funFact: 'Pistons can experience temperatures over 600°F (315°C) during combustion.',
    category: 'core',
    order: 3,
    icon: 'arrow-up',
    connectionHint: 'Connect to crankshaft via rods. They move up/down inside cylinders.',
  },
  {
    id: 'cylinder_head',
    name: 'Cylinder Head',
    description: 'Sits on top of the engine block and contains valves, spark plugs, and combustion chambers.',
    funFact: 'The shape of the combustion chamber in the cylinder head greatly affects engine efficiency.',
    category: 'core',
    order: 4,
    icon: 'layers',
    connectionHint: 'Bolts onto the top of the engine block, sealing the cylinders.',
  },
  {
    id: 'camshaft',
    name: 'Camshaft',
    description: 'Controls the opening and closing of intake and exhaust valves with precisely timed lobes.',
    funFact: 'Variable valve timing (VVT) systems can adjust camshaft position to optimize performance across different RPM ranges.',
    category: 'core',
    order: 5,
    icon: 'git-branch',
    connectionHint: 'Located in or above the cylinder head. Connected to crankshaft via timing belt.',
  },
  {
    id: 'fuel_injectors',
    name: 'Fuel Injectors',
    description: 'Spray precise amounts of fuel into the engine at exactly the right moment for combustion.',
    funFact: 'Modern fuel injectors can open and close up to 1,000 times per minute!',
    category: 'fuel',
    order: 6,
    icon: 'water',
    connectionHint: 'Mount into the intake manifold or directly into the cylinder head.',
  },
  {
    id: 'spark_plugs',
    name: 'Spark Plugs',
    description: 'Create the electrical spark that ignites the air-fuel mixture in gasoline engines.',
    funFact: 'A spark plug fires about 400 times per minute at idle and up to 3,000 times per minute at highway speeds.',
    category: 'ignition',
    order: 7,
    icon: 'flash',
    connectionHint: 'Thread into the cylinder head, with the tip exposed to the combustion chamber.',
  },
  {
    id: 'timing_belt',
    name: 'Timing Belt',
    description: 'Synchronizes the rotation of the crankshaft and camshaft to ensure valves open and close at the right time.',
    funFact: 'A broken timing belt can cause pistons to collide with valves, resulting in major engine damage.',
    category: 'core',
    order: 8,
    icon: 'repeat',
    connectionHint: 'Wraps around pulleys on the crankshaft and camshaft to keep them in sync.',
  },
];

export interface DiagnosticChallenge {
  id: string;
  title: string;
  description: string;
  symptoms: string[];
  correctAnswer: string;
  options: string[];
  optionLabels: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
  explanation: string;
  wrongExplanations: Record<string, string>;
  mechanicTip: string;
}

export const DIAGNOSTIC_CHALLENGES: DiagnosticChallenge[] = [
  {
    id: 'check_engine_1',
    title: 'Check Engine Light - Rough Idle',
    description: 'The engine runs rough at idle and the check engine light is on.',
    symptoms: ['Rough idling', 'Check engine light', 'Slight vibration'],
    correctAnswer: 'spark_plugs',
    options: ['spark_plugs', 'fuel_pump', 'alternator', 'transmission'],
    optionLabels: ['Worn Spark Plugs', 'Failing Fuel Pump', 'Bad Alternator', 'Transmission Issue'],
    difficulty: 'easy',
    xpReward: 50,
    explanation: 'Rough idle combined with a check engine light often indicates worn spark plugs that are not firing consistently. When spark plugs wear out, they can misfire, causing uneven combustion.',
    wrongExplanations: {
      'fuel_pump': 'A failing fuel pump would cause stalling or no-start conditions, not just rough idle. The engine would struggle at all speeds, not just idle.',
      'alternator': 'A bad alternator affects electrical systems and charging. You\'d see dimming lights and battery warning first, not rough idle.',
      'transmission': 'Transmission issues cause problems when shifting or moving, not while idling in park or neutral.',
    },
    mechanicTip: 'Pro tip: Check spark plug gap and color. A worn plug often has a wider gap and may show deposits.',
  },
  {
    id: 'overheating_1',
    title: 'Engine Overheating',
    description: 'Temperature gauge is in the red zone and steam is coming from under the hood.',
    symptoms: ['High temperature reading', 'Steam from hood', 'Sweet smell'],
    correctAnswer: 'coolant_leak',
    options: ['coolant_leak', 'low_oil', 'bad_battery', 'worn_brakes'],
    optionLabels: ['Coolant Leak', 'Low Oil Level', 'Bad Battery', 'Worn Brake Pads'],
    difficulty: 'easy',
    xpReward: 50,
    explanation: 'Steam and a sweet smell typically indicate a coolant leak. The sweet smell is from the ethylene glycol in coolant. When coolant leaks onto hot engine parts, it evaporates as steam.',
    wrongExplanations: {
      'low_oil': 'Low oil causes overheating too, but without steam or sweet smell. You\'d hear engine knocking or see the oil pressure light first.',
      'bad_battery': 'A bad battery doesn\'t cause overheating. It affects starting and electrical systems, not engine temperature.',
      'worn_brakes': 'Brake problems would cause squealing or pulling, not engine overheating. Brakes are separate from the cooling system.',
    },
    mechanicTip: 'Never open a radiator cap when the engine is hot! Wait for it to cool down to avoid burns.',
  },
  {
    id: 'starting_problem_1',
    title: 'Car Won\'t Start - Clicking Sound',
    description: 'When turning the key, you hear rapid clicking but the engine doesn\'t turn over.',
    symptoms: ['Rapid clicking sound', 'Dashboard lights dim when trying to start', 'Engine won\'t crank'],
    correctAnswer: 'dead_battery',
    options: ['dead_battery', 'bad_starter', 'empty_fuel', 'clogged_filter'],
    optionLabels: ['Dead Battery', 'Bad Starter Motor', 'Empty Fuel Tank', 'Clogged Air Filter'],
    difficulty: 'easy',
    xpReward: 50,
    explanation: 'Rapid clicking and dimming lights are classic signs of a dead or weak battery. The battery has enough power for the solenoid (clicking) but not enough to turn the engine.',
    wrongExplanations: {
      'bad_starter': 'A bad starter makes a single loud click or grinding noise, not rapid clicking. Lights wouldn\'t dim with a bad starter.',
      'empty_fuel': 'With no fuel, the engine would crank normally (no clicking) but just wouldn\'t start. The starter would spin freely.',
      'clogged_filter': 'A clogged filter lets the engine crank but run poorly. It doesn\'t prevent the starter from working.',
    },
    mechanicTip: 'Jump-starting can get you going, but get the battery tested. A battery over 4 years old may need replacement.',
  },
  {
    id: 'noise_1',
    title: 'Squealing Noise When Starting',
    description: 'A loud squealing noise occurs for a few seconds every time you start the car.',
    symptoms: ['High-pitched squeal at startup', 'Noise goes away after a few seconds', 'Happens in cold weather more'],
    correctAnswer: 'serpentine_belt',
    options: ['serpentine_belt', 'brake_pads', 'wheel_bearing', 'exhaust_leak'],
    optionLabels: ['Worn Serpentine Belt', 'Worn Brake Pads', 'Bad Wheel Bearing', 'Exhaust Leak'],
    difficulty: 'medium',
    xpReward: 75,
    explanation: 'A squealing noise at startup that fades is typically a worn or loose serpentine belt slipping on the pulleys. Cold weather makes the rubber belt stiffer, causing more slip.',
    wrongExplanations: {
      'brake_pads': 'Brake squealing happens when braking, not at startup. It\'s a metal-on-metal sound when pads are worn.',
      'wheel_bearing': 'Bad wheel bearings make a humming or grinding noise while driving, not a squeal at startup.',
      'exhaust_leak': 'Exhaust leaks cause a rumbling or ticking sound, especially during acceleration, not a high-pitched squeal.',
    },
    mechanicTip: 'Check belt tension and look for cracks. A belt should deflect about 1/2 inch when pressed firmly.',
  },
  {
    id: 'performance_1',
    title: 'Poor Acceleration',
    description: 'The car feels sluggish and struggles to accelerate, especially uphill.',
    symptoms: ['Slow acceleration', 'Engine feels underpowered', 'Possible black smoke from exhaust'],
    correctAnswer: 'clogged_air_filter',
    options: ['clogged_air_filter', 'flat_tire', 'bad_shocks', 'low_coolant'],
    optionLabels: ['Clogged Air Filter', 'Flat Tire', 'Worn Shock Absorbers', 'Low Coolant'],
    difficulty: 'medium',
    xpReward: 75,
    explanation: 'A clogged air filter restricts airflow to the engine, reducing power. Black smoke indicates the engine is running rich (too much fuel, not enough air). The ECU adds extra fuel to compensate.',
    wrongExplanations: {
      'flat_tire': 'A flat tire causes pulling to one side and makes the car harder to control, but doesn\'t cause black smoke or power loss.',
      'bad_shocks': 'Worn shocks affect ride comfort and handling, not engine power. You\'d notice bouncing and poor cornering.',
      'low_coolant': 'Low coolant causes overheating issues, not power loss. Temperature gauge would rise before acceleration suffered.',
    },
    mechanicTip: 'Hold your air filter up to light. If you can\'t see through it, it\'s time to replace it!',
  },
  {
    id: 'fuel_1',
    title: 'Decreased Fuel Economy',
    description: 'You\'re filling up the gas tank more often than usual without changing driving habits.',
    symptoms: ['Lower MPG', 'No warning lights', 'Engine runs normally'],
    correctAnswer: 'oxygen_sensor',
    options: ['oxygen_sensor', 'bad_tires', 'dirty_oil', 'ac_problem'],
    optionLabels: ['Failing Oxygen Sensor', 'Underinflated Tires', 'Dirty Engine Oil', 'A/C Compressor Issue'],
    difficulty: 'hard',
    xpReward: 100,
    explanation: 'A failing oxygen sensor can\'t accurately measure exhaust gases, causing the engine computer to use incorrect (usually richer) fuel mixtures. This wastes fuel without triggering a warning light initially.',
    wrongExplanations: {
      'bad_tires': 'Underinflated tires reduce MPG by about 3%, not dramatically. You\'d also notice poor handling and uneven wear.',
      'dirty_oil': 'Old oil slightly reduces efficiency but doesn\'t cause significant MPG drops. It affects engine longevity more than fuel economy.',
      'ac_problem': 'A/C issues cause cooling problems or noise, not constant fuel waste. A/C only uses fuel when it\'s running.',
    },
    mechanicTip: 'O2 sensors typically last 60,000-90,000 miles. Replacing them preventively can improve fuel economy.',
  },
  {
    id: 'vibration_1',
    title: 'Steering Wheel Shakes at Highway Speed',
    description: 'The steering wheel vibrates noticeably when driving at highway speeds (60+ mph).',
    symptoms: ['Vibration at high speed', 'Steering wheel shakes', 'Vibration stops at lower speeds'],
    correctAnswer: 'wheel_balance',
    options: ['wheel_balance', 'engine_mount', 'transmission', 'fuel_filter'],
    optionLabels: ['Unbalanced Wheels', 'Broken Engine Mount', 'Transmission Slipping', 'Clogged Fuel Filter'],
    difficulty: 'medium',
    xpReward: 75,
    explanation: 'Steering wheel vibration at highway speeds is almost always caused by unbalanced wheels or tires. The imbalance creates a wobble that becomes more pronounced at higher RPMs.',
    wrongExplanations: {
      'engine_mount': 'A broken engine mount causes vibration at idle and acceleration, not specifically at highway speeds. It\'s felt through the whole car.',
      'transmission': 'Transmission problems cause jerking during gear changes or slipping, not steering wheel vibration at constant speed.',
      'fuel_filter': 'A clogged fuel filter causes hesitation and power loss, not vibrations. It affects fuel delivery, not wheel balance.',
    },
    mechanicTip: 'Wheel balancing is cheap (around $15-40 per wheel) and should be done whenever you get new tires or hit a big pothole.',
  },
  {
    id: 'brakes_1',
    title: 'Car Pulls to One Side When Braking',
    description: 'When you apply the brakes, the car pulls strongly to the left.',
    symptoms: ['Pulls left when braking', 'Braking feels uneven', 'May hear scraping sound on one side'],
    correctAnswer: 'stuck_caliper',
    options: ['stuck_caliper', 'bad_alignment', 'low_fluid', 'worn_rotors'],
    optionLabels: ['Stuck Brake Caliper', 'Bad Wheel Alignment', 'Low Brake Fluid', 'Worn Brake Rotors'],
    difficulty: 'hard',
    xpReward: 100,
    explanation: 'A stuck brake caliper on one side applies uneven braking force, causing the car to pull. The caliper might be seized or have a stuck piston, preventing proper brake pad engagement.',
    wrongExplanations: {
      'bad_alignment': 'Bad alignment causes pulling while driving normally, not just when braking. The pull would be constant.',
      'low_fluid': 'Low brake fluid affects overall braking power but doesn\'t cause pulling to one side. Both sides would be equally weak.',
      'worn_rotors': 'Worn rotors cause pulsation in the brake pedal and noise, but don\'t cause directional pulling unless severely warped.',
    },
    mechanicTip: 'Touch each wheel after driving - a stuck caliper makes that wheel noticeably hotter than the others.',
  },
  {
    id: 'electrical_1',
    title: 'Flickering Dashboard Lights',
    description: 'Dashboard lights and headlights flicker randomly while driving, especially when using accessories.',
    symptoms: ['Flickering lights', 'Dims when using power windows', 'Battery light comes on occasionally'],
    correctAnswer: 'alternator',
    options: ['alternator', 'battery', 'fuse_box', 'headlight_bulb'],
    optionLabels: ['Failing Alternator', 'Old Battery', 'Blown Fuse', 'Bad Headlight Bulb'],
    difficulty: 'hard',
    xpReward: 100,
    explanation: 'A failing alternator can\'t maintain consistent voltage output, causing lights to flicker. When you use accessories, the extra load exposes the alternator\'s weakness. The battery light confirms charging system issues.',
    wrongExplanations: {
      'battery': 'A weak battery causes starting problems but doesn\'t cause flickering while the engine is running (when the alternator should be powering everything).',
      'fuse_box': 'A blown fuse would cause complete failure of specific circuits, not intermittent flickering of multiple systems.',
      'headlight_bulb': 'A bad bulb would fail completely or have one dim headlight, not cause dashboard lights to flicker too.',
    },
    mechanicTip: 'Most auto parts stores will test your alternator for free. A healthy alternator outputs 13.8-14.2 volts.',
  },
];
