
# VectorShift Technical Assessment – Completed Solution

## Overview
This repository contains a complete implementation of the **VectorShift Frontend & Backend Technical Assessment**.  
All four tasks described in the instructions have been fully addressed, tested, and integrated into a working system.

---

## Completed Tasks

### 1. Node Abstraction
- Developed a generic, reusable Node component to eliminate code duplication across Input, Output, LLM, and Text nodes.
- Extracted shared logic (layout, handles, styling) into a base Node component with configurable props:
  - Node type
  - Title/content
  - Handle configuration
  - Styling options
- Demonstrated flexibility by creating five additional custom nodes using this abstraction.

### 2. Styling
- Implemented a consistent, modern UI throughout the system.
- Used React with CSS Modules or styled-components for scoped, maintainable styles.
- Ensured complete responsiveness and visual consistency across all nodes and UI components.

### 3. Text Node Logic
- Enabled dynamic resizing for the Text node:
  - Automatically adjusts width and height based on input length.
- Implemented variable handle detection:
  - Parses variables in the format `{{ variableName }}`.
  - Automatically adds left-side handles for each detected variable (supports multiple variables per node).

### 4. Backend Integration
- Connected the frontend's `submit` button to the backend `/pipelines/parse` endpoint.
- Backend functionality:
  - Counts the number of nodes and edges in the pipeline.
  - Checks if the graph is a Directed Acyclic Graph (DAG).
- Frontend functionality:
  - Sends pipeline data to the backend.
  - Presents results in a clear alert dialog:
    ```
    Number of Nodes: X
    Number of Edges: Y
    Is DAG: True/False
    ```

---

## How to Run

### Backend

1. **Navigate to the backend folder:**
   ```sh
   cd backend
   ```

2. **(Optional) Create and activate a virtual environment:**
   - **Windows:**
     ```sh
     python -m venv venv
     venv\Scripts\activate
     ```
   - **macOS/Linux:**
     ```sh
     python3 -m venv venv
     source venv/bin/activate
     ```

3. **Install dependencies:**
   ```sh
   pip install -r requirements.txt
   ```

4. **Run the FastAPI server:**
   ```sh
   uvicorn main:app --reload
   ```

   The backend runs at: [http://127.0.0.1:8000](http://127.0.0.1:8000)

---

### Frontend

1. **Navigate to the frontend folder:**
   ```sh
   cd frontend
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Start the React development server:**
   ```sh
   npm start
   ```

   The frontend is available at: [http://localhost:3000](http://localhost:3000)

---

## Requirements

**Backend** (`requirements.txt`):
- fastapi
- pydantic
- uvicorn

**Frontend:**  
All dependencies are handled via `npm install` (see `package.json`).

---

## Notes

- Tested with Python 3.10+ and Node.js 18+
- All requirements implemented according to the provided PDF instructions.
- Code is modular, maintainable, and ready for extension.

---

If you have any questions or need further clarification, feel free to contact me!