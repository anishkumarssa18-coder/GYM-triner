
import { WorkoutDay, MuscleGroup, Exercise } from './types';

// Direct HD MP4 Video Assets organized by target group
const VIDEO_ASSETS = {
  shoulder: "https://v.pexels.com/video-files/4367540/4367540-uhd_2560_1440_30fps.mp4",
  back: "https://v.pexels.com/video-files/4367543/4367543-uhd_2560_1440_30fps.mp4",
  chest: "https://v.pexels.com/video-files/4367537/4367537-uhd_2560_1440_30fps.mp4",
  legs: "https://v.pexels.com/video-files/4754026/4754026-uhd_2560_1440_30fps.mp4",
  biceps: "https://v.pexels.com/video-files/4367544/4367544-uhd_2560_1440_30fps.mp4",
  triceps: "https://v.pexels.com/video-files/4367533/4367533-uhd_2560_1440_30fps.mp4",
  forearms: "https://v.pexels.com/video-files/3823055/3823055-uhd_2560_1440_30fps.mp4",
  abs: "https://v.pexels.com/video-files/4046649/4046649-uhd_2560_1440_30fps.mp4"
};

export const WORKOUT_PLAN: WorkoutDay[] = [
  {
    day: 1,
    title: MuscleGroup.Shoulder,
    description: "Build powerful, capped shoulders with focus on all three heads and traps.",
    warmUp: {
      duration: "5-10 mins",
      exercises: ["Arm Circles (30s)", "Shoulder Dislocations (15 reps)", "Face Pulls (20 reps)", "Light Jog (2 mins)"],
      importance: "Increases blood flow to the delicate shoulder capsules and improves joint lubrication."
    },
    mainWorkout: [
      { name: "Barbell Overhead Press", target: "Front Delts", sets: "4", reps: "8-10", rest: "120s", execution: ["Stand shoulder-width.", "Press bar vertically.", "Lock out top."], breathing: "Exhale on press.", mistakes: ["Arching back."], videoUrl: VIDEO_ASSETS.shoulder },
      { name: "Dumbbell Shoulder Press", target: "Shoulders", sets: "3", reps: "10-12", rest: "90s", execution: ["Sit with DBs.", "Press up.", "Lower slowly."], breathing: "Exhale on effort.", mistakes: ["Banging weights."], videoUrl: VIDEO_ASSETS.shoulder },
      { name: "Dumbbell Lateral Raise", target: "Side Delts", sets: "4", reps: "15", rest: "60s", execution: ["Raise weights to sides.", "Control descent."], breathing: "Exhale up.", mistakes: ["Swinging."], videoUrl: VIDEO_ASSETS.shoulder },
      { name: "Front Raise (DB/Plate)", target: "Front Delts", sets: "3", reps: "12", rest: "60s", execution: ["Lift weight forward to eye level."], breathing: "Exhale on lift.", mistakes: ["Using momentum."], videoUrl: VIDEO_ASSETS.shoulder },
      { name: "Rear Delt Fly", target: "Rear Delts", sets: "4", reps: "15", rest: "60s", execution: ["Bent over, pull weights back."], breathing: "Exhale on pull.", mistakes: ["Shrugging."], videoUrl: VIDEO_ASSETS.shoulder },
      { name: "Arnold Press", target: "Full Delts", sets: "3", reps: "12", rest: "90s", execution: ["Rotate palms as you press up."], breathing: "Standard rhythmic.", mistakes: ["Fast rotation."], videoUrl: VIDEO_ASSETS.shoulder },
      { name: "Upright Row", target: "Shoulders/Traps", sets: "3", reps: "12", rest: "60s", execution: ["Pull weight to chin, elbows high."], breathing: "Exhale up.", mistakes: ["Too heavy weight."], videoUrl: VIDEO_ASSETS.shoulder },
      { name: "Dumbbell Shrugs", target: "Traps", sets: "4", reps: "15", rest: "60s", execution: ["Shrug shoulders to ears."], breathing: "Exhale up.", mistakes: ["Rolling shoulders."], videoUrl: VIDEO_ASSETS.shoulder }
    ],
    finisher: { name: "Lateral Burnout", description: "50 reps light weight.", beginnerAlt: "25 reps." },
    coolDown: { stretches: ["Cross-body Stretch"], recoveryTips: ["Ice shoulders."] },
    safetyTips: ["Retract scapula."],
    nutrition: { pre: "Oats.", post: "Whey.", hydration: "500ml water." },
    motivation: "Capped delts are earned."
  },
  {
    day: 2,
    title: MuscleGroup.Back,
    description: "Width and thickness protocol.",
    warmUp: { duration: "10m", exercises: ["Cat-Cow", "Lat Pulldown Light"], importance: "Prepares lats." },
    mainWorkout: [
      { name: "Pull-Ups", target: "Upper Lats", sets: "4", reps: "Fail", rest: "120s", execution: ["Wide grip.", "Chest to bar."], breathing: "Exhale up.", mistakes: ["Half reps."], videoUrl: VIDEO_ASSETS.back },
      { name: "Lat Pulldown", target: "Lats", sets: "4", reps: "10-12", rest: "90s", execution: ["Pull to upper chest."], breathing: "Exhale down.", mistakes: ["Pulling behind neck."], videoUrl: VIDEO_ASSETS.back },
      { name: "Barbell Bent-Over Row", target: "Mid-Back", sets: "4", reps: "8-10", rest: "120s", execution: ["Hinge hips.", "Row to stomach."], breathing: "Exhale on row.", mistakes: ["Rounding back."], videoUrl: VIDEO_ASSETS.back },
      { name: "Seated Cable Row", target: "Mid-Back", sets: "4", reps: "12", rest: "90s", execution: ["Squeeze blades."], breathing: "Exhale on pull.", mistakes: ["Rocking."], videoUrl: VIDEO_ASSETS.back },
      { name: "One-Arm Dumbbell Row", target: "Lats", sets: "3", reps: "12", rest: "60s", execution: ["One knee on bench.", "Pull DB to hip."], breathing: "Exhale up.", mistakes: ["Twisting torso."], videoUrl: VIDEO_ASSETS.back },
      { name: "Deadlift", target: "Posterior Chain", sets: "3", reps: "5", rest: "180s", execution: ["Neutral spine.", "Drive through heels."], breathing: "Brace core.", mistakes: ["Rounded back."], videoUrl: VIDEO_ASSETS.back },
      { name: "T-Bar Row", target: "Back Thickness", sets: "3", reps: "10", rest: "90s", execution: ["Straddle bar.", "Pull to chest."], breathing: "Exhale up.", mistakes: ["Standing too tall."], videoUrl: VIDEO_ASSETS.back },
      { name: "Face Pull", target: "Rear Delts/Traps", sets: "3", reps: "15", rest: "60s", execution: ["Pull rope to eyes.", "Pull ends apart."], breathing: "Exhale on pull.", mistakes: ["Pulling to chin."], videoUrl: VIDEO_ASSETS.back }
    ],
    finisher: { name: "Lat Flare", description: "Hold bottom of pulldown 30s.", beginnerAlt: "15s." },
    coolDown: { stretches: ["Lat Stretch"], recoveryTips: ["Foam roll."] },
    safetyTips: ["Lats, not traps."],
    nutrition: { pre: "Rice.", post: "Chicken.", hydration: "Sip often." },
    motivation: "Champions are made from the back."
  },
  {
    day: 3,
    title: MuscleGroup.Chest,
    description: "Slab-like pec development.",
    warmUp: { duration: "5m", exercises: ["Push-ups", "Band Pull-aparts"], importance: "Joint warmth." },
    mainWorkout: [
      { name: "Barbell Bench Press", target: "Mid Chest", sets: "4", reps: "6-8", rest: "120s", execution: ["Touch chest.", "Explosive up."], breathing: "Exhale on press.", mistakes: ["Elbows flared."], videoUrl: VIDEO_ASSETS.chest },
      { name: "Dumbbell Bench Press", target: "Chest", sets: "4", reps: "10-12", rest: "90s", execution: ["Converging path."], breathing: "Exhale up.", mistakes: ["Short ROM."], videoUrl: VIDEO_ASSETS.chest },
      { name: "Incline Dumbbell Press", target: "Upper Chest", sets: "4", reps: "10", rest: "90s", execution: ["30 degree incline."], breathing: "Exhale up.", mistakes: ["Too steep."], videoUrl: VIDEO_ASSETS.chest },
      { name: "Decline Bench Press", target: "Lower Chest", sets: "3", reps: "12", rest: "90s", execution: ["Secure legs.", "Lower to nipple line."], breathing: "Exhale up.", mistakes: ["Spotter needed."], videoUrl: VIDEO_ASSETS.chest },
      { name: "Chest Fly (DB/Cable)", target: "Inner Chest", sets: "3", reps: "15", rest: "60s", execution: ["Hug the tree motion."], breathing: "Exhale on squeeze.", mistakes: ["Straight arms."], videoUrl: VIDEO_ASSETS.chest },
      { name: "Push-Ups", target: "Overall Chest", sets: "3", reps: "Fail", rest: "60s", execution: ["Rigid body.", "Nose to floor."], breathing: "Exhale up.", mistakes: ["Saggy hips."], videoUrl: VIDEO_ASSETS.chest },
      { name: "Dips (Chest Focus)", target: "Lower Chest", sets: "3", reps: "10-12", rest: "90s", execution: ["Lean forward.", "Flare elbows slightly."], breathing: "Exhale up.", mistakes: ["Upright torso."], videoUrl: VIDEO_ASSETS.chest },
      { name: "Pec Deck Machine", target: "Chest Isolation", sets: "3", reps: "15", rest: "60s", execution: ["Squeeze handles together."], breathing: "Exhale on squeeze.", mistakes: ["Shrugging."], videoUrl: VIDEO_ASSETS.chest }
    ],
    finisher: { name: "Cable Crossover Burn", description: "30 reps low weight.", beginnerAlt: "15 reps." },
    coolDown: { stretches: ["Doorway Stretch"], recoveryTips: ["Active walk."] },
    safetyTips: ["Spotter mandatory."],
    nutrition: { pre: "Banana.", post: "Steak.", hydration: "High." },
    motivation: "Armor for the heart."
  },
  {
    day: 4,
    title: MuscleGroup.Legs,
    description: "The pillar of strength.",
    warmUp: { duration: "10m", exercises: ["Air Squats", "Leg Swings"], importance: "Knee health." },
    mainWorkout: [
      { name: "Barbell Squats", target: "Quads/Glutes", sets: "4", reps: "8-10", rest: "180s", execution: ["Parallel depth.", "Drive heels."], breathing: "Brace/Exhale.", mistakes: ["Knees cave."], videoUrl: VIDEO_ASSETS.legs },
      { name: "Leg Press", target: "Quads", sets: "4", reps: "12", rest: "120s", execution: ["Don't lock knees."], breathing: "Exhale on push.", mistakes: ["Too deep."], videoUrl: VIDEO_ASSETS.legs },
      { name: "Romanian Deadlift", target: "Hamstrings", sets: "4", reps: "10", rest: "90s", execution: ["Hinge hips back.", "Stretch hams."], breathing: "Exhale up.", mistakes: ["Bending knees."], videoUrl: VIDEO_ASSETS.legs },
      { name: "Walking Lunges", target: "Quads/Balance", sets: "3", reps: "20", rest: "60s", execution: ["Big steps.", "Knee to floor."], breathing: "Rhythmic.", mistakes: ["Leaning forward."], videoUrl: VIDEO_ASSETS.legs },
      { name: "Leg Extension", target: "Quads", sets: "3", reps: "15", rest: "60s", execution: ["Squeeze at top."], breathing: "Exhale up.", mistakes: ["Bouncing."], videoUrl: VIDEO_ASSETS.legs },
      { name: "Leg Curl", target: "Hamstrings", sets: "3", reps: "15", rest: "60s", execution: ["Curl to glutes."], breathing: "Exhale on curl.", mistakes: ["Lifting hips."], videoUrl: VIDEO_ASSETS.legs },
      { name: "Standing Calf Raises", target: "Gastrocnemius", sets: "4", reps: "20", rest: "45s", execution: ["High on toes.", "Deep stretch."], breathing: "Exhale up.", mistakes: ["Fast bouncing."], videoUrl: VIDEO_ASSETS.legs },
      { name: "Seated Calf Raises", target: "Soleus", sets: "4", reps: "20", rest: "45s", execution: ["Knees at 90.", "Controlled reps."], breathing: "Standard.", mistakes: ["Half ROM."], videoUrl: VIDEO_ASSETS.legs }
    ],
    finisher: { name: "Wall Sit", description: "Hold for 2 mins.", beginnerAlt: "1 min." },
    coolDown: { stretches: ["Couch Stretch"], recoveryTips: ["Magnesium."] },
    safetyTips: ["Brace core."],
    nutrition: { pre: "Carbs.", post: "Massive meal.", hydration: "Critical." },
    motivation: "Wheels for the war."
  },
  {
    day: 5,
    title: MuscleGroup.Biceps,
    description: "Peak and thickness biceps protocol.",
    warmUp: { duration: "5m", exercises: ["Arm Circles", "Light DB Curls"], importance: "Elbow health." },
    mainWorkout: [
      { name: "Barbell Curl", target: "Overall Biceps", sets: "4", reps: "10", rest: "60s", execution: ["No swing.", "Full ROM."], breathing: "Exhale up.", mistakes: ["Hip drive."], videoUrl: VIDEO_ASSETS.biceps },
      { name: "Dumbbell Curl", target: "Biceps", sets: "3", reps: "12", rest: "60s", execution: ["Rotate palms up."], breathing: "Exhale up.", mistakes: ["Swinging."], videoUrl: VIDEO_ASSETS.biceps },
      { name: "Hammer Curl", target: "Brachialis", sets: "3", reps: "12", rest: "60s", execution: ["Neutral grip."], breathing: "Exhale up.", mistakes: ["Wrist curl."], videoUrl: VIDEO_ASSETS.biceps },
      { name: "Preacher Curl", target: "Short Head", sets: "3", reps: "12", rest: "60s", execution: ["Elbows on pad.", "Stop short of lockout."], breathing: "Exhale up.", mistakes: ["Full lockout."], videoUrl: VIDEO_ASSETS.biceps },
      { name: "Concentration Curl", target: "Peak", sets: "3", reps: "15", rest: "45s", execution: ["Arm against inner thigh."], breathing: "Exhale on squeeze.", mistakes: ["Using back."], videoUrl: VIDEO_ASSETS.biceps },
      { name: "EZ-Bar Curl", target: "Overall Biceps", sets: "3", reps: "10", rest: "60s", execution: ["Better wrist angle."], breathing: "Exhale up.", mistakes: ["Elbows moving."], videoUrl: VIDEO_ASSETS.biceps },
      { name: "Cable Curl", target: "Constant Tension", sets: "3", reps: "15", rest: "45s", execution: ["Straight bar on cable."], breathing: "Exhale up.", mistakes: ["Leaning back."], videoUrl: VIDEO_ASSETS.biceps },
      { name: "Incline Dumbbell Curl", target: "Long Head", sets: "3", reps: "12", rest: "60s", execution: ["Sit on incline.", "Arms behind torso."], breathing: "Exhale up.", mistakes: ["Moving elbows."], videoUrl: VIDEO_ASSETS.biceps }
    ],
    finisher: { name: "Spider Curl Burn", description: "21-reps method.", beginnerAlt: "Standard 15 reps." },
    coolDown: { stretches: ["Bicep Wall Stretch"], recoveryTips: ["Rest."] },
    safetyTips: ["Control the negative."],
    nutrition: { pre: "Fruit.", post: "Whey.", hydration: "Normal." },
    motivation: "The peak is built in the negative."
  },
  {
    day: 6,
    title: MuscleGroup.Triceps,
    description: "horseshoe triceps development.",
    warmUp: { duration: "5m", exercises: ["Pushdowns Light"], importance: "Elbow warmth." },
    mainWorkout: [
      { name: "Close-Grip Bench Press", target: "Overall Triceps", sets: "4", reps: "8-10", rest: "90s", execution: ["Shoulder width grip.", "Elbows tucked."], breathing: "Exhale up.", mistakes: ["Too narrow grip."], videoUrl: VIDEO_ASSETS.triceps },
      { name: "Tricep Pushdown", target: "Lateral Head", sets: "4", reps: "12", rest: "60s", execution: ["Keep elbows pinned."], breathing: "Exhale down.", mistakes: ["Shoulders forward."], videoUrl: VIDEO_ASSETS.triceps },
      { name: "Overhead Tricep Extension", target: "Long Head", sets: "3", reps: "12", rest: "60s", execution: ["Weight behind head."], breathing: "Exhale up.", mistakes: ["Elbows flare."], videoUrl: VIDEO_ASSETS.triceps },
      { name: "Skull Crushers", target: "Long Head", sets: "3", reps: "12", rest: "90s", execution: ["Bar to forehead.", "Upper arms still."], breathing: "Exhale up.", mistakes: ["Hitting face."], videoUrl: VIDEO_ASSETS.triceps },
      { name: "Dips (Triceps Focus)", target: "Overall Triceps", sets: "3", reps: "10-12", rest: "90s", execution: ["Upright torso.", "Elbows back."], breathing: "Exhale up.", mistakes: ["Leaning forward."], videoUrl: VIDEO_ASSETS.triceps },
      { name: "Cable Rope Extension", target: "Lateral/Medial", sets: "3", reps: "15", rest: "60s", execution: ["Split rope at bottom."], breathing: "Exhale down.", mistakes: ["Using momentum."], videoUrl: VIDEO_ASSETS.triceps },
      { name: "Dumbbell Kickback", target: "Lateral Head", sets: "3", reps: "15", rest: "45s", execution: ["Upper arm parallel to floor."], breathing: "Exhale on extension.", mistakes: ["Dropping elbow."], videoUrl: VIDEO_ASSETS.triceps },
      { name: "Bench Dips", target: "Overall Triceps", sets: "3", reps: "Fail", rest: "60s", execution: ["Hands on bench edge."], breathing: "Exhale up.", mistakes: ["Hips too far."], videoUrl: VIDEO_ASSETS.triceps }
    ],
    finisher: { name: "Pushdown Triple Drop", description: "3 drops, no rest.", beginnerAlt: "Standard set." },
    coolDown: { stretches: ["Overhead Stretch"], recoveryTips: ["Ice elbow."] },
    safetyTips: ["Protect elbows."],
    nutrition: { pre: "Coffee.", post: "Eggs.", hydration: "Normal." },
    motivation: "Triceps make the arm."
  },
  {
    day: 7,
    title: MuscleGroup.Forearms,
    description: "Iron grip and forearm hypertrophy.",
    warmUp: { duration: "5m", exercises: ["Wrist Circles", "Towel Squeeze"], importance: "Wrist health." },
    mainWorkout: [
      { name: "Wrist Curl", target: "Forearm Flexors", sets: "4", reps: "20", rest: "45s", execution: ["Barbell on lap.", "Curl wrists up."], breathing: "Standard.", mistakes: ["Moving elbows."], videoUrl: VIDEO_ASSETS.forearms },
      { name: "Reverse Wrist Curl", target: "Forearm Extensors", sets: "4", reps: "20", rest: "45s", execution: ["Overhand grip.", "Curl wrists back."], breathing: "Standard.", mistakes: ["Weight too heavy."], videoUrl: VIDEO_ASSETS.forearms },
      { name: "Reverse Barbell Curl", target: "Brachioradialis", sets: "3", reps: "12", rest: "60s", execution: ["Overhand grip curl."], breathing: "Exhale up.", mistakes: ["Swing."], videoUrl: VIDEO_ASSETS.forearms },
      { name: "Hammer Curl", target: "Brachioradialis", sets: "3", reps: "12", rest: "60s", execution: ["Neutral grip."], breathing: "Exhale up.", mistakes: ["Cheating."], videoUrl: VIDEO_ASSETS.forearms },
      { name: "Farmer's Walk", target: "Grip/Traps", sets: "4", reps: "60s", rest: "60s", execution: ["Walk with heavy DBs."], breathing: "Short breaths.", mistakes: ["Shrugging."], videoUrl: VIDEO_ASSETS.forearms },
      { name: "Plate Pinch Hold", target: "Grip Strength", sets: "3", reps: "Fail", rest: "45s", execution: ["Hold plate by fingers."], breathing: "Hold.", mistakes: ["Using thumb too much."], videoUrl: VIDEO_ASSETS.forearms },
      { name: "Dead Hang", target: "Overall Grip", sets: "3", reps: "Fail", rest: "60s", execution: ["Hang from pull-up bar."], breathing: "Slow.", mistakes: ["Swinging."], videoUrl: VIDEO_ASSETS.forearms },
      { name: "Towel Grip Pull-Ups", target: "Elite Grip", sets: "3", reps: "Fail", rest: "90s", execution: ["Hang towels over bar.", "Grip towels and pull."], breathing: "Exhale up.", mistakes: ["Slipping."], videoUrl: VIDEO_ASSETS.forearms }
    ],
    finisher: { name: "Hand Squeezer", description: "100 reps.", beginnerAlt: "50 reps." },
    coolDown: { stretches: ["Forearm Flexor Stretch"], recoveryTips: ["Massage."] },
    safetyTips: ["Watch wrist strain."],
    nutrition: { pre: "Nuts.", post: "Normal.", hydration: "Low." },
    motivation: "A strong grip never lets go."
  },
  {
    day: 8,
    title: MuscleGroup.Abs,
    description: "Core stability and defined abs.",
    warmUp: { duration: "5m", exercises: ["Plank 1m"], importance: "Core activation." },
    mainWorkout: [
      { name: "Crunches", target: "Upper Abs", sets: "4", reps: "25", rest: "45s", execution: ["Small motion.", "Shoulders off floor."], breathing: "Exhale on crunch.", mistakes: ["Pulling neck."], videoUrl: VIDEO_ASSETS.abs },
      { name: "Leg Raises (Lying/Hanging)", target: "Lower Abs", sets: "4", reps: "15", rest: "60s", execution: ["Lift legs to 90."], breathing: "Exhale on lift.", mistakes: ["Lower back arch."], videoUrl: VIDEO_ASSETS.abs },
      { name: "Plank", target: "Core Stability", sets: "3", reps: "60s", rest: "60s", execution: ["Flat back.", "Tense everything."], breathing: "Short breaths.", mistakes: ["Butt high."], videoUrl: VIDEO_ASSETS.abs },
      { name: "Bicycle Crunch", target: "Obliques", sets: "3", reps: "20", rest: "45s", execution: ["Elbow to opposite knee."], breathing: "Standard.", mistakes: ["Too fast."], videoUrl: VIDEO_ASSETS.abs },
      { name: "Russian Twist", target: "Obliques", sets: "3", reps: "30", rest: "45s", execution: ["Feet up.", "Rotate weight."], breathing: "Standard.", mistakes: ["Moving legs."], videoUrl: VIDEO_ASSETS.abs },
      { name: "Mountain Climbers", target: "Dynamic Core", sets: "3", reps: "50", rest: "30s", execution: ["Knees to chest.", "Push-up pos."], breathing: "Fast.", mistakes: ["Hips bouncing."], videoUrl: VIDEO_ASSETS.abs },
      { name: "Hanging Knee Raises", target: "Lower Abs", sets: "3", reps: "15", rest: "60s", execution: ["Hang.", "Knees to chest."], breathing: "Exhale up.", mistakes: ["Swinging."], videoUrl: VIDEO_ASSETS.abs },
      { name: "Ab Wheel Rollout", target: "Overall Core", sets: "3", reps: "10", rest: "90s", execution: ["Roll out flat.", "Pull back."], breathing: "Inhale out.", mistakes: ["Lower back dip."], videoUrl: VIDEO_ASSETS.abs }
    ],
    finisher: { name: "Hollow Hold", description: "Hold 60s.", beginnerAlt: "30s." },
    coolDown: { stretches: ["Cobra Stretch"], recoveryTips: ["Rest."] },
    safetyTips: ["Lower back flat."],
    nutrition: { pre: "Light.", post: "Normal.", hydration: "Normal." },
    motivation: "Abs are forged in the gym, revealed in the kitchen."
  }
];
