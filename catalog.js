// Names and primary muscles adapted from https://github.com/yuhonas/free-exercise-db (public domain), with local additions and training tags.
const lifts=[
 [
  "3/4 Sit-Up",
  "Core",
  "Calisthenics"
 ],
 [
  "Ab Crunch Machine",
  "Core",
  "Bodybuilding"
 ],
 [
  "Ab Roller",
  "Core",
  "Bodybuilding"
 ],
 [
  "Advanced Kettlebell Windmill",
  "Core",
  "Bodybuilding"
 ],
 [
  "Air Bike",
  "Core",
  "Calisthenics"
 ],
 [
  "Alternate Hammer Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Alternate Heel Touchers",
  "Core",
  "Calisthenics"
 ],
 [
  "Alternate Incline Dumbbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Alternating Cable Shoulder Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Alternating Deltoid Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Alternating Floor Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Alternating Hang Clean",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Alternating Hanging Knee Raises",
  "Core",
  "Calisthenics"
 ],
 [
  "Alternating Kettlebell Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Alternating Kettlebell Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Alternating Renegade Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Anderson Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Anti-Gravity Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Archer Chin-Up",
  "Biceps",
  "Calisthenics"
 ],
 [
  "Archer Pull-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Archer Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Arnold Dumbbell Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Around The Worlds",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Australian Pull-Up",
  "Upper Back",
  "Calisthenics"
 ],
 [
  "Back Flyes - With Bands",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Balance Board",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Ball Leg Curl",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Band Good Morning",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Band Good Morning (Pull Through)",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Band Hip Adductions",
  "Hips",
  "Bodybuilding"
 ],
 [
  "Band Pull Apart",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Band Skull Crusher",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Band-Assisted Pull-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Banded Bench Press",
  "Chest",
  "Powerlifting"
 ],
 [
  "Bar Bodyweight Curl",
  "Biceps",
  "Calisthenics"
 ],
 [
  "Bar Muscle-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Barbell Ab Rollout",
  "Core",
  "Bodybuilding"
 ],
 [
  "Barbell Ab Rollout - On Knees",
  "Core",
  "Bodybuilding"
 ],
 [
  "Barbell Bench Press - Medium Grip",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Barbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Barbell Curls Lying Against An Incline",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Barbell Deadlift",
  "Glutes",
  "Bodybuilding"
 ],
 [
  "Barbell Full Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Barbell Glute Bridge",
  "Glutes",
  "Powerlifting"
 ],
 [
  "Barbell Guillotine Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Barbell Hack Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Barbell Hip Thrust",
  "Glutes",
  "Powerlifting"
 ],
 [
  "Barbell Incline Bench Press - Medium Grip",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Barbell Incline Shoulder Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Barbell Lunge",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Barbell Rear Delt Row",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Barbell Reverse Curl",
  "Forearms",
  "Powerlifting"
 ],
 [
  "Barbell Rollout",
  "Core",
  "Powerlifting"
 ],
 [
  "Barbell Rollout from Bench",
  "Core",
  "Bodybuilding"
 ],
 [
  "Barbell Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Barbell Seated Calf Raise",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Barbell Shoulder Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Barbell Shrug",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Barbell Shrug Behind The Back",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Barbell Side Bend",
  "Core",
  "Bodybuilding"
 ],
 [
  "Barbell Side Split Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Barbell Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Barbell Squat To A Bench",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Barbell Step Ups",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Barbell Walking Lunge",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Battling Ropes",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Belt Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Bench Dip",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Bench Press",
  "Chest",
  "Powerlifting"
 ],
 [
  "Bench Press - Powerlifting",
  "Triceps",
  "Powerlifting"
 ],
 [
  "Bench Press - With Bands",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Bench Press with Chains",
  "Triceps",
  "Powerlifting"
 ],
 [
  "Bent Over Barbell Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Bent Over Dumbbell Rear Delt Raise With Head On Bench",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Bent Over Low-Pulley Side Lateral",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Bent Over One-Arm Long Bar Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Bent Over Two-Arm Long Bar Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Bent Over Two-Dumbbell Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Bent Over Two-Dumbbell Row With Palms In",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Bent Press",
  "Core",
  "Bodybuilding"
 ],
 [
  "Bent-Arm Barbell Pullover",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Bent-Arm Dumbbell Pullover",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Bent-Knee Hip Raise",
  "Core",
  "Calisthenics"
 ],
 [
  "Biceps Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Block Pull",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Board Press",
  "Triceps",
  "Powerlifting"
 ],
 [
  "Body Tricep Press",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Body-Up",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Bodyweight Box Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Bodyweight Bulgarian Split Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Bodyweight Flyes",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Bodyweight Mid Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Bodyweight Skull Crusher",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Bodyweight Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Bodyweight Walking Lunge",
  "Quads",
  "Calisthenics"
 ],
 [
  "Bosu Ball Cable Crunch With Side Bends",
  "Core",
  "Bodybuilding"
 ],
 [
  "Bottoms Up",
  "Core",
  "Calisthenics"
 ],
 [
  "Bottoms-Up Clean From The Hang Position",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Box Pistol Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Box Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Box Squat with Bands",
  "Quads",
  "Powerlifting"
 ],
 [
  "Box Squat with Chains",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Bradford/Rocky Presses",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Butt Lift (Bridge)",
  "Glutes",
  "Calisthenics"
 ],
 [
  "Butt-Ups",
  "Core",
  "Calisthenics"
 ],
 [
  "Butterfly",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Cable Chest Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Cable Crossover",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Cable Crunch",
  "Core",
  "Bodybuilding"
 ],
 [
  "Cable Deadlifts",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Cable Hammer Curls - Rope Attachment",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Cable Hip Adduction",
  "Hips",
  "Bodybuilding"
 ],
 [
  "Cable Incline Pushdown",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Cable Incline Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Cable Internal Rotation",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Cable Iron Cross",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Cable Judo Flip",
  "Core",
  "Bodybuilding"
 ],
 [
  "Cable Lying Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Cable One Arm Tricep Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Cable Preacher Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Cable Rear Delt Fly",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Cable Reverse Crunch",
  "Core",
  "Bodybuilding"
 ],
 [
  "Cable Rope Overhead Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Cable Rope Rear-Delt Rows",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Cable Russian Twists",
  "Core",
  "Bodybuilding"
 ],
 [
  "Cable Seated Crunch",
  "Core",
  "Bodybuilding"
 ],
 [
  "Cable Seated Lateral Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Cable Shoulder Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Cable Shrugs",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Cable Wrist Curl",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Calf Press",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Calf Press On The Leg Press Machine",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Calf Raise",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Calf Raise On A Dumbbell",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Calf Raises - With Bands",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Calf-Machine Shoulder Shrug",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Car Drivers",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Chain Handle Extension",
  "Triceps",
  "Powerlifting"
 ],
 [
  "Chain Press",
  "Chest",
  "Powerlifting"
 ],
 [
  "Chair Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Chin-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Clap Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Clean and Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Clock Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Close-Grip Barbell Bench Press",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Close-Grip Chin-Up",
  "Biceps",
  "Calisthenics"
 ],
 [
  "Close-Grip Dumbbell Press",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Close-Grip EZ Bar Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Close-Grip EZ-Bar Curl with Band",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Close-Grip EZ-Bar Press",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Close-Grip Front Lat Pulldown",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Close-Grip Push-Up off of a Dumbbell",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Close-Grip Standing Barbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Cocoons",
  "Core",
  "Calisthenics"
 ],
 [
  "Commando Pull-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Concentration Curls",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Cossack Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Cross Body Hammer Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Cross Over - With Bands",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Cross-Body Crunch",
  "Core",
  "Calisthenics"
 ],
 [
  "Crunch - Hands Overhead",
  "Core",
  "Calisthenics"
 ],
 [
  "Crunch - Legs On Exercise Ball",
  "Core",
  "Bodybuilding"
 ],
 [
  "Crunches",
  "Core",
  "Calisthenics"
 ],
 [
  "Cuban Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Dead Bug",
  "Core",
  "Calisthenics"
 ],
 [
  "Deadlift",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Deadlift with Bands",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Deadlift with Chains",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Decline Barbell Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Decline Close-Grip Bench To Skull Crusher",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Decline Crunch",
  "Core",
  "Calisthenics"
 ],
 [
  "Decline Dumbbell Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Decline Dumbbell Flyes",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Decline Dumbbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Decline EZ Bar Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Decline Oblique Crunch",
  "Core",
  "Calisthenics"
 ],
 [
  "Decline Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Decline Reverse Crunch",
  "Core",
  "Calisthenics"
 ],
 [
  "Decline Smith Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Deficit Calf Raise",
  "Calves",
  "Calisthenics"
 ],
 [
  "Deficit Deadlift",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Deficit Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Diamond Push-Up",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Dip Machine",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Dips - Chest Version",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Dips - Triceps Version",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Donkey Calf Raises",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Double Kettlebell Alternating Hang Clean",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Double Kettlebell Jerk",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Double Kettlebell Push Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Double Kettlebell Snatch",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Double Kettlebell Windmill",
  "Core",
  "Bodybuilding"
 ],
 [
  "Downward Facing Balance",
  "Glutes",
  "Bodybuilding"
 ],
 [
  "Drag Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Dragon Flag",
  "Core",
  "Calisthenics"
 ],
 [
  "Dumbbell Alternate Bicep Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Dumbbell Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Dumbbell Bench Press with Neutral Grip",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Dumbbell Bicep Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Dumbbell Clean",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Dumbbell Floor Press",
  "Triceps",
  "Powerlifting"
 ],
 [
  "Dumbbell Flyes",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Dumbbell Incline Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Dumbbell Incline Shoulder Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Dumbbell Lunges",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Dumbbell Lying One-Arm Rear Lateral Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Dumbbell Lying Pronation",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Dumbbell Lying Rear Lateral Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Dumbbell Lying Supination",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Dumbbell One-Arm Shoulder Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Dumbbell One-Arm Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Dumbbell One-Arm Upright Row",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Dumbbell Prone Incline Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Dumbbell Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Dumbbell Rear Lunge",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Dumbbell Scaption",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Dumbbell Seated One-Leg Calf Raise",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Dumbbell Shoulder Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Dumbbell Shrug",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Dumbbell Side Bend",
  "Core",
  "Bodybuilding"
 ],
 [
  "Dumbbell Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Dumbbell Squat To A Bench",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Dumbbell Step Ups",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Dumbbell Tricep Extension -Pronated Grip",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "EZ-Bar Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "EZ-Bar Skullcrusher",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Elbow to Knee",
  "Core",
  "Calisthenics"
 ],
 [
  "Elevated Back Lunge",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Elevated Cable Rows",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Elevated Pike Push-Up",
  "Shoulders",
  "Calisthenics"
 ],
 [
  "Exercise Ball Crunch",
  "Core",
  "Bodybuilding"
 ],
 [
  "Exercise Ball Pull-In",
  "Core",
  "Bodybuilding"
 ],
 [
  "Explosive Chest-to-Bar Pull-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Extended Range One-Arm Kettlebell Floor Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "External Rotation",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "External Rotation with Band",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "External Rotation with Cable",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Face Pull",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Fat-Grip Barbell Curl",
  "Biceps",
  "Powerlifting"
 ],
 [
  "Feet-Up Bench Press",
  "Chest",
  "Powerlifting"
 ],
 [
  "Finger Curls",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Fingertip Push-Up",
  "Forearms",
  "Calisthenics"
 ],
 [
  "Flat Bench Cable Flyes",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Flat Bench Leg Pull-In",
  "Core",
  "Calisthenics"
 ],
 [
  "Flat Bench Lying Leg Raise",
  "Core",
  "Calisthenics"
 ],
 [
  "Flexor Incline Dumbbell Curls",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Floor Glute-Ham Raise",
  "Hamstrings",
  "Calisthenics"
 ],
 [
  "Floor Press",
  "Triceps",
  "Powerlifting"
 ],
 [
  "Floor Press with Chains",
  "Triceps",
  "Powerlifting"
 ],
 [
  "Flutter Kicks",
  "Glutes",
  "Calisthenics"
 ],
 [
  "Freehand Jump Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Freestanding Handstand Push-Up",
  "Shoulders",
  "Calisthenics"
 ],
 [
  "Frog Pump",
  "Glutes",
  "Calisthenics"
 ],
 [
  "Frog Sit-Ups",
  "Core",
  "Calisthenics"
 ],
 [
  "Front Barbell Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Front Barbell Squat To A Bench",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Front Cable Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Front Dumbbell Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Front Incline Dumbbell Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Front Lever Raise",
  "Lats",
  "Calisthenics"
 ],
 [
  "Front Plate Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Front Raise And Pullover",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Front Squat (Clean Grip)",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Front Squats With Two Kettlebells",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Front Two-Dumbbell Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Full Range-Of-Motion Lat Pulldown",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Gironda Sternum Chins",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Glute Bridge",
  "Glutes",
  "Calisthenics"
 ],
 [
  "Glute Kickback",
  "Glutes",
  "Calisthenics"
 ],
 [
  "Glute-Ham Raise",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Goblet Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Good Morning",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Good Morning off Pins",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Gorilla Chin/Crunch",
  "Core",
  "Calisthenics"
 ],
 [
  "Hack Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Hammer Curls",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Hammer Grip Incline DB Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Handstand Push-Ups",
  "Shoulders",
  "Calisthenics"
 ],
 [
  "Hanging Bar Good Morning",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Hanging Knee Raise",
  "Core",
  "Calisthenics"
 ],
 [
  "Hanging Leg Raise",
  "Core",
  "Calisthenics"
 ],
 [
  "Hanging Pike",
  "Core",
  "Calisthenics"
 ],
 [
  "High Cable Curls",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Hip Extension with Bands",
  "Glutes",
  "Bodybuilding"
 ],
 [
  "Hip Flexion with Band",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Hip Lift with Band",
  "Glutes",
  "Powerlifting"
 ],
 [
  "Hollow Body Rock",
  "Core",
  "Calisthenics"
 ],
 [
  "Hyperextensions (Back Extensions)",
  "Lower Back",
  "Bodybuilding"
 ],
 [
  "Hyperextensions With No Hyperextension Bench",
  "Lower Back",
  "Calisthenics"
 ],
 [
  "Incline Barbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Incline Bench Pull",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Incline Cable Chest Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Incline Cable Flye",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Incline Dumbbell Bench With Palms Facing In",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Incline Dumbbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Incline Dumbbell Flyes",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Incline Dumbbell Flyes - With A Twist",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Incline Dumbbell Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Incline Hammer Curls",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Incline Inner Biceps Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Incline Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Incline Push-Up Close-Grip",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Incline Push-Up Medium",
  "Chest",
  "Calisthenics"
 ],
 [
  "Incline Push-Up Reverse Grip",
  "Chest",
  "Calisthenics"
 ],
 [
  "Incline Push-Up Wide",
  "Chest",
  "Calisthenics"
 ],
 [
  "Internal Rotation with Band",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Inverted Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Inverted Row with Straps",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Iron Cross",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "JM Press",
  "Triceps",
  "Powerlifting"
 ],
 [
  "Jackknife Sit-Up",
  "Core",
  "Calisthenics"
 ],
 [
  "Janda Sit-Up",
  "Core",
  "Calisthenics"
 ],
 [
  "Jefferson Squats",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Jump Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Kettlebell Arnold Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Kettlebell Dead Clean",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Kettlebell Figure 8",
  "Core",
  "Bodybuilding"
 ],
 [
  "Kettlebell Halo",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Kettlebell Halo with Overhead Extension",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Kettlebell Hang Clean",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Kettlebell One-Legged Deadlift",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Kettlebell Overhead Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Kettlebell Pass Between The Legs",
  "Core",
  "Bodybuilding"
 ],
 [
  "Kettlebell Pirate Ships",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Kettlebell Pistol Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Kettlebell Seated Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Kettlebell Seesaw Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Kettlebell Sumo High Pull",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Kettlebell Thruster",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Kettlebell Turkish Get-Up (Lunge style)",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Kettlebell Turkish Get-Up (Squat style)",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Kettlebell Windmill",
  "Core",
  "Bodybuilding"
 ],
 [
  "Kipping Muscle Up",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Knee Ab Wheel Rollout",
  "Core",
  "Calisthenics"
 ],
 [
  "Knee Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Knee/Hip Raise On Parallel Bars",
  "Core",
  "Bodybuilding"
 ],
 [
  "Kneeling Cable Crunch With Alternating Oblique Twists",
  "Core",
  "Bodybuilding"
 ],
 [
  "Kneeling Cable Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Kneeling High Pulley Row",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Kneeling Single-Arm High Pulley Row",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Kneeling Squat",
  "Glutes",
  "Powerlifting"
 ],
 [
  "Knuckle Push-Up",
  "Forearms",
  "Calisthenics"
 ],
 [
  "Korean Dip",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Kroc Row",
  "Lats",
  "Powerlifting"
 ],
 [
  "L-Sit Pull-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Landmine 180's",
  "Core",
  "Bodybuilding"
 ],
 [
  "Landmine Linear Jammer",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Larsen Press",
  "Chest",
  "Powerlifting"
 ],
 [
  "Lat Pulldown",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Lateral Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Lateral Raise - With Bands",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Leg Curl",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Leg Extensions",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Leg Lift",
  "Glutes",
  "Calisthenics"
 ],
 [
  "Leg Press",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Leg Pull-In",
  "Core",
  "Calisthenics"
 ],
 [
  "Leg-Over Floor Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Leverage Chest Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Leverage Deadlift",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Leverage Decline Chest Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Leverage High Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Leverage Incline Chest Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Leverage Iso Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Leverage Shoulder Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Leverage Shrug",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "London Bridges",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Long-Pause Bench Press",
  "Chest",
  "Powerlifting"
 ],
 [
  "Low Cable Crossover",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Low Cable Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Low Pulley Row To Neck",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Lunge Pass Through",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Lunge Sprint",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Lying Cable Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Lying Cambered Barbell Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Lying Close-Grip Bar Curl On High Pulley",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Lying Close-Grip Barbell Triceps Extension Behind The Head",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Lying Close-Grip Barbell Triceps Press To Chin",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Lying Dumbbell Tricep Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Lying High Bench Barbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Lying Leg Curls",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Lying Machine Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Lying One-Arm Lateral Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Lying Rear Delt Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Lying Supine Dumbbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Lying T-Bar Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Lying Triceps Press",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Machine Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Machine Bicep Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Machine Preacher Curls",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Machine Shoulder (Military) Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Machine Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Middle Back Shrug",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Mixed Grip Chin",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Monster Walk",
  "Hips",
  "Bodybuilding"
 ],
 [
  "Muscle Up",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Narrow Stance Hack Squats",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Narrow Stance Leg Press",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Narrow Stance Squats",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Natural Glute Ham Raise",
  "Hamstrings",
  "Calisthenics"
 ],
 [
  "Neck Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Negative Pull-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Nordic Hamstring Curl",
  "Hamstrings",
  "Calisthenics"
 ],
 [
  "Oblique Crunches",
  "Core",
  "Calisthenics"
 ],
 [
  "Oblique Crunches - On The Floor",
  "Core",
  "Calisthenics"
 ],
 [
  "One Arm Chin-Up",
  "Lats",
  "Bodybuilding"
 ],
 [
  "One Arm Dumbbell Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "One Arm Dumbbell Preacher Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "One Arm Floor Press",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "One Arm Lat Pulldown",
  "Lats",
  "Bodybuilding"
 ],
 [
  "One Arm Pronated Dumbbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "One Arm Supinated Dumbbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "One Leg Barbell Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "One-Arm Dumbbell Row",
  "Lats",
  "Bodybuilding"
 ],
 [
  "One-Arm Flat Bench Dumbbell Flye",
  "Chest",
  "Bodybuilding"
 ],
 [
  "One-Arm High-Pulley Cable Side Bends",
  "Core",
  "Bodybuilding"
 ],
 [
  "One-Arm Incline Lateral Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Clean",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Clean and Jerk",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Floor Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Jerk",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Military Press To The Side",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Para Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Push Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Snatch",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Split Jerk",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Split Snatch",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "One-Arm Kettlebell Swings",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "One-Arm Long Bar Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "One-Arm Medicine Ball Slam",
  "Core",
  "Bodybuilding"
 ],
 [
  "One-Arm Open Palm Kettlebell Clean",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "One-Arm Overhead Kettlebell Squats",
  "Quads",
  "Bodybuilding"
 ],
 [
  "One-Arm Side Deadlift",
  "Quads",
  "Bodybuilding"
 ],
 [
  "One-Arm Side Laterals",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "One-Legged Cable Kickback",
  "Glutes",
  "Bodybuilding"
 ],
 [
  "Open Palm Kettlebell Clean",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Otis-Up",
  "Core",
  "Bodybuilding"
 ],
 [
  "Overhead Cable Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Overhead Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Pallof Press",
  "Core",
  "Bodybuilding"
 ],
 [
  "Pallof Press With Rotation",
  "Core",
  "Bodybuilding"
 ],
 [
  "Palms-Down Dumbbell Wrist Curl Over A Bench",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Palms-Down Wrist Curl Over A Bench",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Palms-Up Barbell Wrist Curl Over A Bench",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Palms-Up Dumbbell Wrist Curl Over A Bench",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Parallel Bar Dip",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Pause Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Paused Deadlift",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Paused Front Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Paused Overhead Press",
  "Shoulders",
  "Powerlifting"
 ],
 [
  "Paused Romanian Deadlift",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Paused Sumo Deadlift",
  "Glutes",
  "Powerlifting"
 ],
 [
  "Pendlay Row",
  "Upper Back",
  "Powerlifting"
 ],
 [
  "Physioball Hip Bridge",
  "Glutes",
  "Bodybuilding"
 ],
 [
  "Pike Push-Up",
  "Shoulders",
  "Calisthenics"
 ],
 [
  "Pin Overhead Press",
  "Shoulders",
  "Powerlifting"
 ],
 [
  "Pin Press",
  "Chest",
  "Powerlifting"
 ],
 [
  "Pin Presses",
  "Triceps",
  "Powerlifting"
 ],
 [
  "Pin Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Pistol Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Plate Pinch",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Plate Twist",
  "Core",
  "Bodybuilding"
 ],
 [
  "Platform Hamstring Slides",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Plie Dumbbell Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Plyo Kettlebell Pushups",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Power Clean",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Power Partials",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Preacher Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Preacher Hammer Dumbbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Press Sit-Up",
  "Core",
  "Bodybuilding"
 ],
 [
  "Prone Manual Hamstring",
  "Hamstrings",
  "Calisthenics"
 ],
 [
  "Pseudo Planche Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Pull Through",
  "Glutes",
  "Bodybuilding"
 ],
 [
  "Pull-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Push-Up Wide",
  "Chest",
  "Calisthenics"
 ],
 [
  "Push-Ups - Close Triceps Position",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Push-Ups With Feet Elevated",
  "Chest",
  "Calisthenics"
 ],
 [
  "Push-Ups With Feet On An Exercise Ball",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Pushups (Close and Wide Hand Positions)",
  "Chest",
  "Calisthenics"
 ],
 [
  "Rack Pull with Bands",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Rack Pulls",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Reverse Band Box Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Reverse Band Deadlift",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Reverse Band Power Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Reverse Band Sumo Deadlift",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Reverse Barbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Reverse Barbell Preacher Curls",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Reverse Cable Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Reverse Crunch",
  "Core",
  "Calisthenics"
 ],
 [
  "Reverse Flyes",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Reverse Flyes With External Rotation",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Reverse Grip Bent-Over Rows",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Reverse Grip Triceps Pushdown",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Reverse Hyperextension",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Reverse Machine Flyes",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Reverse Nordic Curl",
  "Quads",
  "Calisthenics"
 ],
 [
  "Reverse Plate Curls",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Reverse Triceps Bench Press",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Reverse-Band Bench Press",
  "Chest",
  "Powerlifting"
 ],
 [
  "Ring Bodyweight Curl",
  "Biceps",
  "Calisthenics"
 ],
 [
  "Ring Chest Fly",
  "Chest",
  "Calisthenics"
 ],
 [
  "Ring Dip",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Ring Face Pull",
  "Shoulders",
  "Calisthenics"
 ],
 [
  "Ring Muscle-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Ring Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Ring Row",
  "Upper Back",
  "Calisthenics"
 ],
 [
  "Rocking Standing Calf Raise",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Rocky Pull-Ups/Pulldowns",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Romanian Deadlift",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Rope Climb",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Rope Crunch",
  "Core",
  "Bodybuilding"
 ],
 [
  "Rope Straight-Arm Pulldown",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Russian Twist",
  "Core",
  "Calisthenics"
 ],
 [
  "Safety Bar Calf Raise",
  "Calves",
  "Powerlifting"
 ],
 [
  "Safety Bar Good Morning",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Safety Bar Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Scapular Pull-Up",
  "Upper Back",
  "Calisthenics"
 ],
 [
  "Seal Row",
  "Upper Back",
  "Powerlifting"
 ],
 [
  "Seated Band Hamstring Curl",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Seated Barbell Military Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Seated Barbell Twist",
  "Core",
  "Bodybuilding"
 ],
 [
  "Seated Bent-Over One-Arm Dumbbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Seated Bent-Over Rear Delt Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Seated Bent-Over Two-Arm Dumbbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Seated Cable Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Seated Cable Shoulder Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Seated Calf Raise",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Seated Close-Grip Concentration Barbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Seated Dumbbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Seated Dumbbell Inner Biceps Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Seated Dumbbell Palms-Down Wrist Curl",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Seated Dumbbell Palms-Up Wrist Curl",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Seated Dumbbell Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Seated Flat Bench Leg Pull-In",
  "Core",
  "Calisthenics"
 ],
 [
  "Seated Good Mornings",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Seated Leg Curl",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Seated Leg Tucks",
  "Core",
  "Calisthenics"
 ],
 [
  "Seated One-Arm Dumbbell Palms-Down Wrist Curl",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Seated One-Arm Dumbbell Palms-Up Wrist Curl",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Seated One-arm Cable Pulley Rows",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Seated Palm-Up Barbell Wrist Curl",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Seated Palms-Down Barbell Wrist Curl",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Seated Side Lateral Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Seated Triceps Press",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Seated Two-Arm Palms-Up Low-Pulley Wrist Curl",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "See-Saw Press (Alternating Side Press)",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Shotgun Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Shoulder Press - With Bands",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Shrimp Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Side Bridge",
  "Core",
  "Calisthenics"
 ],
 [
  "Side Jackknife",
  "Core",
  "Calisthenics"
 ],
 [
  "Side Lateral Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Side Laterals to Front Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Side To Side Chins",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Single Dumbbell Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Single-Arm Cable Crossover",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Single-Arm Linear Jammer",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Single-Arm Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Single-Leg Bodyweight Hip Thrust",
  "Glutes",
  "Calisthenics"
 ],
 [
  "Single-Leg Bodyweight Romanian Deadlift",
  "Hamstrings",
  "Calisthenics"
 ],
 [
  "Single-Leg Calf Raise",
  "Calves",
  "Calisthenics"
 ],
 [
  "Single-Leg Glute Bridge",
  "Glutes",
  "Calisthenics"
 ],
 [
  "Single-Leg High Box Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Single-Leg Leg Extension",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Sissy Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Sit-Up",
  "Core",
  "Calisthenics"
 ],
 [
  "Skater Squat",
  "Quads",
  "Calisthenics"
 ],
 [
  "Skin the Cat",
  "Shoulders",
  "Calisthenics"
 ],
 [
  "Sled Overhead Backward Walk",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Sled Overhead Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Sled Reverse Flye",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Sled Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Sliding Leg Curl",
  "Hamstrings",
  "Calisthenics"
 ],
 [
  "Slingshot Bench Press",
  "Chest",
  "Powerlifting"
 ],
 [
  "Smith Incline Shoulder Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Smith Machine Behind the Back Shrug",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Smith Machine Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Smith Machine Bent Over Row",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Smith Machine Calf Raise",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Smith Machine Close-Grip Bench Press",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Smith Machine Decline Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Smith Machine Hang Power Clean",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Smith Machine Hip Raise",
  "Core",
  "Bodybuilding"
 ],
 [
  "Smith Machine Incline Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Smith Machine Leg Press",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Smith Machine One-Arm Upright Row",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Smith Machine Overhead Shoulder Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Smith Machine Pistol Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Smith Machine Reverse Calf Raises",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Smith Machine Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Smith Machine Stiff-Legged Deadlift",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Smith Machine Upright Row",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Smith Single-Leg Split Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Snatch Pull",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Snatch-Grip Deadlift",
  "Lower Back",
  "Powerlifting"
 ],
 [
  "Speed Band Overhead Triceps",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Speed Box Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Speed Squats",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Spell Caster",
  "Core",
  "Bodybuilding"
 ],
 [
  "Spider Crawl",
  "Core",
  "Calisthenics"
 ],
 [
  "Spider Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Split Squat with Dumbbells",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Spoto Press",
  "Chest",
  "Powerlifting"
 ],
 [
  "Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Squat Jerk",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Squat with Bands",
  "Quads",
  "Powerlifting"
 ],
 [
  "Squat with Chains",
  "Quads",
  "Powerlifting"
 ],
 [
  "Squat with Plate Movers",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Squats - With Bands",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Standing Ab Wheel Rollout",
  "Core",
  "Calisthenics"
 ],
 [
  "Standing Alternating Dumbbell Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Standing Barbell Calf Raise",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Standing Barbell Press Behind Neck",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Standing Bent-Over One-Arm Dumbbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Standing Bent-Over Two-Arm Dumbbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Standing Biceps Cable Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Standing Bradford Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Standing Cable Chest Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Standing Cable Lift",
  "Core",
  "Bodybuilding"
 ],
 [
  "Standing Cable Wood Chop",
  "Core",
  "Bodybuilding"
 ],
 [
  "Standing Calf Raises",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Standing Concentration Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Standing Dumbbell Calf Raise",
  "Calves",
  "Bodybuilding"
 ],
 [
  "Standing Dumbbell Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Standing Dumbbell Reverse Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Standing Dumbbell Straight-Arm Front Delt Raise Above Head",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Standing Dumbbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Standing Dumbbell Upright Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Standing Front Barbell Raise Over Head",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Standing Inner-Biceps Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Standing Leg Curl",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Standing Low-Pulley Deltoid Raise",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Standing Low-Pulley One-Arm Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Standing Military Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Standing Olympic Plate Hand Squeeze",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Standing One-Arm Cable Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Standing One-Arm Dumbbell Curl Over Incline Bench",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Standing One-Arm Dumbbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Standing Overhead Barbell Triceps Extension",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Standing Palm-In One-Arm Dumbbell Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Standing Palms-In Dumbbell Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Standing Palms-Up Barbell Behind The Back Wrist Curl",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Standing Rope Crunch",
  "Core",
  "Bodybuilding"
 ],
 [
  "Standing Towel Triceps Extension",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Step-up with Knee Raise",
  "Glutes",
  "Calisthenics"
 ],
 [
  "Stiff Leg Barbell Good Morning",
  "Lower Back",
  "Bodybuilding"
 ],
 [
  "Stiff-Legged Barbell Deadlift",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Stiff-Legged Dumbbell Deadlift",
  "Hamstrings",
  "Bodybuilding"
 ],
 [
  "Straight Bar Bench Mid Rows",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Straight Bar Dip",
  "Chest",
  "Calisthenics"
 ],
 [
  "Straight Raises on Incline Bench",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Straight-Arm Dumbbell Pullover",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Straight-Arm Pulldown",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Suitcase Deadlift",
  "Core",
  "Powerlifting"
 ],
 [
  "Sumo Block Pull",
  "Glutes",
  "Powerlifting"
 ],
 [
  "Sumo Deadlift",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Sumo Deadlift with Bands",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Sumo Deadlift with Chains",
  "Hamstrings",
  "Powerlifting"
 ],
 [
  "Suspended Fallout",
  "Core",
  "Bodybuilding"
 ],
 [
  "Suspended Push-Up",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Suspended Reverse Crunch",
  "Core",
  "Bodybuilding"
 ],
 [
  "Suspended Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Suspended Split Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Svend Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "T-Bar Row with Handle",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Tate Press",
  "Triceps",
  "Powerlifting"
 ],
 [
  "Tempo Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Thigh Abductor",
  "Hips",
  "Bodybuilding"
 ],
 [
  "Thigh Adductor",
  "Hips",
  "Bodybuilding"
 ],
 [
  "Tiger Bend Push-Up",
  "Triceps",
  "Calisthenics"
 ],
 [
  "Toes-to-Bar",
  "Core",
  "Calisthenics"
 ],
 [
  "Towel Pull-Up",
  "Forearms",
  "Calisthenics"
 ],
 [
  "Trap Bar Deadlift",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Tricep Dumbbell Kickback",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Triceps Overhead Extension with Rope",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Triceps Pushdown",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Triceps Pushdown - Rope Attachment",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Triceps Pushdown - V-Bar Attachment",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Tuck Crunch",
  "Core",
  "Calisthenics"
 ],
 [
  "Tuck Front Lever Row",
  "Lats",
  "Calisthenics"
 ],
 [
  "Tuck Planche Push-Up",
  "Shoulders",
  "Calisthenics"
 ],
 [
  "Tuck-Up",
  "Core",
  "Calisthenics"
 ],
 [
  "Two-Arm Dumbbell Preacher Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Two-Arm Kettlebell Clean",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Two-Arm Kettlebell Jerk",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Two-Arm Kettlebell Military Press",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Two-Arm Kettlebell Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Typewriter Pull-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Typewriter Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Underhand Cable Pulldowns",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Upright Barbell Row",
  "Shoulders",
  "Bodybuilding"
 ],
 [
  "Upright Cable Row",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "Upright Row - With Bands",
  "Upper Back",
  "Bodybuilding"
 ],
 [
  "V-Bar Pulldown",
  "Lats",
  "Bodybuilding"
 ],
 [
  "V-Bar Pullup",
  "Lats",
  "Calisthenics"
 ],
 [
  "V-Up",
  "Core",
  "Calisthenics"
 ],
 [
  "Wall Handstand Push-Up",
  "Shoulders",
  "Calisthenics"
 ],
 [
  "Wall Push-Up",
  "Chest",
  "Calisthenics"
 ],
 [
  "Wall Walk",
  "Shoulders",
  "Calisthenics"
 ],
 [
  "Weighted Ball Hyperextension",
  "Lower Back",
  "Bodybuilding"
 ],
 [
  "Weighted Ball Side Bend",
  "Core",
  "Bodybuilding"
 ],
 [
  "Weighted Bench Dip",
  "Triceps",
  "Bodybuilding"
 ],
 [
  "Weighted Crunches",
  "Core",
  "Bodybuilding"
 ],
 [
  "Weighted Jump Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Weighted Pull Ups",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Weighted Sissy Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Weighted Sit-Ups - With Bands",
  "Core",
  "Bodybuilding"
 ],
 [
  "Weighted Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Wide Stance Barbell Squat",
  "Quads",
  "Bodybuilding"
 ],
 [
  "Wide-Grip Barbell Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Wide-Grip Decline Barbell Bench Press",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Wide-Grip Decline Barbell Pullover",
  "Chest",
  "Bodybuilding"
 ],
 [
  "Wide-Grip Lat Pulldown",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Wide-Grip Pulldown Behind The Neck",
  "Lats",
  "Bodybuilding"
 ],
 [
  "Wide-Grip Rear Pull-Up",
  "Lats",
  "Calisthenics"
 ],
 [
  "Wide-Grip Standing Barbell Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Windshield Wiper",
  "Core",
  "Calisthenics"
 ],
 [
  "Wrist Roller",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Wrist Rotations with Straight Bar",
  "Forearms",
  "Bodybuilding"
 ],
 [
  "Z Press",
  "Shoulders",
  "Powerlifting"
 ],
 [
  "Zercher Squat",
  "Quads",
  "Powerlifting"
 ],
 [
  "Zottman Curl",
  "Biceps",
  "Bodybuilding"
 ],
 [
  "Zottman Preacher Curl",
  "Biceps",
  "Bodybuilding"
 ]
];