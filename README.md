# Bite360: Intelligent Bite & Sting Emergency Assistance System

An EPICS undergraduate prototype designed to organize early emergency response for animal bites and insect stings in rural India.

## Core Technical Features
- **Describe & Match Engine:** Parses text/clue descriptions (colour, pattern, size, hood, sound, habitat, active time) and ranks candidate species using a weighted clue-scoring function with mismatch penalties.
- **Conservative Safety Rule:** Automatically retains an `UNKNOWN` (treat-as-dangerous) state if the top match score is below 75%, the lead over the second candidate is under 15 percentage points, or a venomous lookalike falls within 20 points.
- **Treatment-Aware Hospital Routing (Dijkstra):** Models road networks as a weighted graph `G = (V, E)` and runs Dijkstra's shortest-path algorithm to find the nearest facility that satisfies the required treatment profile (e.g., ASV + ventilator, ASV + clotting lab, Rabies vaccine + RIG), with automatic re-routing if a facility does not respond.

## Tech Stack & Verification
- **Core Logic & Testing:** C++17 (`g++`) — 7 demonstration scenarios verified (snake lookalikes, cobra, scorpion, dog bite, multiple bee stings, doctor non-response re-route, unknown bite).
- **Interface Shell:** HTML5, CSS3, JavaScript.

*Note: Bite360 is an academic decision-support prototype and not a substitute for clinical diagnosis or emergency services.*
