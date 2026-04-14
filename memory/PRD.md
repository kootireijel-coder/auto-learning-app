# Auto Apprentice - Product Requirements Document

## Overview
Auto Apprentice is a mobile-first web app that teaches users how cars work through interactive simulation. It focuses on engine building, basic diagnostics, and simple tuning.

## Core Philosophy
- Users learn by doing, not reading
- Every interaction should teach cause and effect
- Mix of game (progression, levels), learning tool (clear explanations), and simulator (interactive systems)

## MVP Features

### 1. Home Dashboard
- Progress overview (XP, Level)
- Quick stats (parts built, diagnostics completed, badges)
- Module navigation cards
- Quick tips

### 2. Engine Lab
- Interactive engine assembly simulation
- 8 engine parts to learn and install:
  - Engine Block
  - Crankshaft
  - Pistons
  - Cylinder Head
  - Camshaft
  - Fuel Injectors
  - Spark Plugs
  - Timing Belt
- Part details with descriptions and fun facts
- Sequential installation (parts must be installed in order)
- Visual feedback for progress
- XP rewards (+25 XP per part)

### 3. Diagnostics Center
- 6 diagnostic challenges with varying difficulty
- Scenario-based problem solving
- Multiple choice answers
- Detailed explanations after each answer
- XP rewards (50-100 XP based on difficulty)

### 4. Profile & Progress
- User level and XP tracking
- Level progression system (Beginner → Ultimate)
- 6 Achievement badges:
  - First Steps (place first part)
  - Engine Builder (complete engine)
  - Diagnostician (complete first diagnostic)
  - Rising Mechanic (reach level 5)
  - Sharp Eye (5 diagnostics correct)
  - Speed Demon (fast engine assembly)
- Module progress tracking
- Statistics overview
- Reset progress option

### 5. Workshop Training (New)
- Card on Home screen above Engine Lab
- Navigates to dedicated Workshop screen
- Module-based learning layout with 4 modules:
  1. Safety & Lifting (available — navigates to /safety-lifting)
     - 6 tasks: Identify Lifting Points (available), Use Hydraulic Jack, Use Axle Stands, Safety Precautions, 2-Post Hoist, 4-Post Hoist (locked)
     - Tapping first task navigates to /task-detail screen
     - "Identify Lifting Points" has full structured content: What It Is, Key Points, Common Mistakes, Risks, How to Test, Why It Matters
     - Interactive scenario quiz: "jack under engine sump" with 3 options, instant correct/incorrect feedback + explanation
  2. Tyres & Wheels (locked)
  3. Braking System (locked)
  4. Steering & Suspension (locked)
- Purple accent (#A78BFA) to distinguish from other modules

## Technical Stack
- Frontend: Expo React Native with TypeScript
- State Management: Zustand with AsyncStorage persistence
- UI: Custom components with Linear Gradient
- Navigation: Expo Router with tab-based navigation
- Backend: FastAPI + MongoDB (for future cloud sync)

## Level System
- Level 1: Beginner (0 XP)
- Level 2: Apprentice (100 XP)
- Level 3: Junior Mechanic (250 XP)
- Level 4: Mechanic (500 XP)
- Level 5: Senior Mechanic (1000 XP)
- Level 6: Expert (2000 XP)
- Level 7: Master Mechanic (3500 XP)
- Level 8: Grand Master (5500 XP)
- Level 9: Legend (8000 XP)
- Level 10: Ultimate (12000 XP)

## Design Principles
- Dark theme with teal (#4ECDC4) and coral (#FF6B6B) accents
- Touch-friendly targets (minimum 44pt)
- Clean, modern UI
- Smooth transitions and feedback
- Educational popups for learning
