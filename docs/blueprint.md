# **App Name**: ReflexArena

## Core Features:

- Symbol Display: Dynamically display random symbols (circle, square, triangle, star) as the target.
- Click Handler: Detect user clicks on symbols and record the timestamp.
- Reaction Time Measurement: Calculate reaction time in milliseconds from click event to target display.
- Linera Transaction Submission: Send reaction time data as a transaction to the Linera microchain.
- On-chain Data Retrieval: Fetch and display real-time updates from blockchain transaction confirmations.
- Firebase Leaderboard: Store player data (wallet ID, best reaction time) and keep in sync with Linera microchain for data consistency. Use firebase cloud function to listen to the linera microchain
- Leaderboard Display: Real-time display of leaderboard: player name (wallet ID), best reaction time, and rank.

## Style Guidelines:

- Primary color: Vibrant blue (#29ABE2) for a modern, energetic feel, suggesting speed and responsiveness.
- Background color: Light gray (#F0F0F0), offering a clean, distraction-free environment.
- Accent color: Bright orange (#FF9933) for highlighting target symbols and key UI elements to grab the user's attention.
- Body and headline font: 'Inter', a grotesque-style sans-serif for a modern and objective feel.
- Simple, geometric symbols (circle, square, triangle, star) that are easy to recognize at a glance.
- Responsive layout with the symbol display area in the center and the leaderboard on the right, adapting to both desktop and mobile screens.
- Brief explosion animation or color flash on correct clicks, giving instant positive feedback to the player.