# Changelog

All notable changes to this project will be documented in this file.


## [1.1.0] - 2026-05-20

### Added

- **Advanced Spatial Survival (Requirement 19):** Integrated a Breadth-First Search (BFS) Flood Fill algorithm (`countAvailableSpace`) to calculate reachable tile steps dynamically, preventing dead ends.
- **Tail-Following Capability (Requirement 17):** Refactored hazard identification to allow movement into coordinate spaces occupied by a snake tail, provided that snake did not consume food on the preceding turn.
- **TDD Test Infrastructure (Requirement 19 & 20):** Established robust Jest suites (`floodfill.test.js` and `integration.test.js`) hitting 100% of functional modules.
- **Express Integration Testing:** Implemented full HTTP request testing using `supertest` via an exported `createApp` router factory, verifying the lifecycle pipeline.
- **Strict Quality Rules (Requirement 15):** Deployed a centralized `eslint.config.js` script with automated Jest environment validation.

### Changed

- **Food Tracking Isolation (Requirement 8):** Modified Manhattan distance tracking to prevent diagonal bias. Food choices are now passed through the space availability matrices of the Flood Fill data set instead of overriding safe moves.
- **Project Metadata Optimization (Requirement 1):** Swapped local runtime configurations to support a consistent project metadata design, applying the "Shacman" robotic head skin, an obsidian black profile canvas, and the absolute team author string.
- **Port Mapping Realignment:** Standardized communication ports across deployment configuration run scripts, removing 502 bad gateway runtime failures.

### Fixed

- **Boundary Vector Override:** Patched structural logic failures that historically caused instant Turn 1 boundary collisions whenever food properties appeared immediately out of bounds.
- **Asynchronous Test Execution Blocks:** Isolated network port binds using environmental flags, preventing active terminal sessions from hanging during verification sweeps.
=======
## [1.1.0] - 2026-05-20

### Added
* **Advanced Spatial Survival (Requirement 19):** Integrated a Breadth-First Search (BFS) Flood Fill algorithm (`countAvailableSpace`) to calculate reachable tile steps dynamically, preventing dead ends.
* **Tail-Following Capability (Requirement 17):** Refactored hazard identification to allow movement into coordinate spaces occupied by a snake tail, provided that snake did not consume food on the preceding turn.
* **TDD Test Infrastructure (Requirement 19 & 20):** Established robust Jest suites (`floodfill.test.js` and `integration.test.js`) hitting 100% of functional modules.
* **Express Integration Testing:** Implemented full HTTP request testing using `supertest` via an exported `createApp` router factory, verifying the lifecycle pipeline.
* **Strict Quality Rules (Requirement 15):** Deployed a centralized `eslint.config.js` script with automated Jest environment validation.

### Changed
* **Food Tracking Isolation (Requirement 8):** Modified Manhattan distance tracking to prevent diagonal bias. Food choices are now passed through the space availability matrices of the Flood Fill data set instead of overriding safe moves.
* **Project Metadata Optimization (Requirement 1):** Swapped local runtime configurations to support a consistent project metadata design, applying the "Shacman" robotic head skin, an obsidian black profile canvas, and the absolute team author string.
* **Port Mapping Realignment:** Standardized communication ports across deployment configuration run scripts, removing 502 bad gateway runtime failures.

### Fixed
* **Boundary Vector Override:** Patched structural logic failures that historically caused instant Turn 1 boundary collisions whenever food properties appeared immediately out of bounds.
* **Asynchronous Test Execution Blocks:** Isolated network port binds using environmental flags, preventing active terminal sessions from hanging during verification sweeps.


---

## [1.0.0] - 2026-04-10

### Added

- **Basic Avoidance System (Requirement 2, 3 & 4):** Programmed foundational vector safety checks to actively prevent self-collision, wall impacts, and direct collisions with rival snake bodies.
- **Targeting Logic (Requirement 8):** Introduced basic Manhattan distance calculations to identify and steer toward the closest food grid coordinates on the map.
### Changed

- **State Parsing Handling:** Refactored basic vector input objects to safely parse JSON payloads delivered by the Battlesnake game engine.

---

## [0.1.0] - 2026-02-15

### Added

- **Initial Setup:** Scaffolded the base Node.js web server runtime utilizing the Express framework.
- **API Route Handlers:** Implemented core handlers for standard Battlesnake engine endpoints (`GET /`, `POST /start`, `POST /move`, `POST /end`).
