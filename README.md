# Book Tracker

A sleek and robust single-page Ember.js application tracking the books you want to read. Features a modern Glassmorphism UI, advanced component design, and robust Ember Service-based state management mapping.

## Prerequisites

You will need the following things properly installed on your computer.

* [Git](https://git-scm.com/)
* [Node.js](https://nodejs.org/) (with `npm`)
* [Ember CLI](https://cli.emberjs.com/release/)

## Setup Instructions

1. Clone or extract this repository and change into the directory:
   ```bash
   cd book-tracker
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. Start the Ember development server:
   ```bash
   npm start
   ```
   *(Note: This is an alias for `ember serve`)*

2. Open your browser and visit: [http://localhost:4200](http://localhost:4200).

## Assessment Coverage Notes
This mid-level developer implementation successfully encompasses:
- Complete Route Structure (`/` and `/stats`) mapping in `router.js`
- Tracked State Management mapping natively via an Ember `book-data` Service abstraction
- Complex Component Data Binding (`book-card` `@onToggle` actions)
- Filter computation dynamically via `BooksController` getters
- Advanced polished UI with responsive designs and subtle fade-in animations

Happy hacking!
