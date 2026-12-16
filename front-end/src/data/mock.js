// Sample data for the pitch prototype. Replace with Supabase queries (see lib/api.js).
export const colleges = ['College of Information Systems and Technology Management', 'College of Engineering', 'College of Nursing', 'College of Accountancy']
export const programs = [
  { code: 'BSCS', name: 'BS Computer Science' },
  { code: 'BSIT', name: 'BS Information Technology' },
  { code: 'BSN', name: 'BS Nursing' },
  { code: 'BSA', name: 'BS Accountancy' },
]
export const years = ['1st Year', '2nd Year', '3rd Year', '4th Year']
export const categories = ['Reviewer', 'Lecture notes', 'Slides', 'Book']
const r = (u, a, rel, count) => ({ u, a, r: rel, count })

// sample descriptions, shown on the View page
const descs = {
  1: 'Covers DFAs, NFAs, regular expressions and subset construction for the midterm. Includes worked examples and a short practice set at the end.',
  2: 'Slides on singly and doubly linked lists, plus stack operations (push, pop, peek) with diagrams and sample code.',
  3: 'Week 1 to 6 lecture notes: computer systems, number systems, and basic problem solving.',
  4: 'Finals coverage: pushdown automata, context-free grammars and Turing machines, with sample exam-style questions.',
  5: 'Binary trees, BSTs and traversal orders (inorder, preorder, postorder) with step-by-step examples.',
  6: 'Intro to networking: OSI and TCP/IP models, IP addressing and common protocols.',
  7: 'Organized notes on the skeletal and muscular systems, with labeled diagrams for quick review.',
  8: 'Summary of cost concepts, job order and process costing, with formulas and sample computations.',
}

const d = (id, title, type, program, year, course, by, ratings, extra = {}) => ({
  id, title, type, program, year, course, by, ay: '2025-2026', ratings, verified: true, category: 'Reviewer', reviews: [], upvotes: 10 + id, desc: descs[id] ?? '', snippets: [], ...extra,
})
export const docs = [
  d(1, 'Automata - Midterm Reviewer', 'PDF', 'BSCS', '3rd Year', 'Automata', 'Erin Acuña', r(4.7, 4.8, 4.6, 19), { upvotes: 24, snippets: [{ page: 12, text: 'Subset construction converts an NFA into an equivalent DFA.' }, { page: 4, text: 'A DFA has exactly one move per input; an NFA may have several.' }] }),
  d(2, 'Linked Lists and Stacks Slides', 'PPTX', 'BSCS', '2nd Year', 'DSA', 'Lalaine Loyola', r(4.9, 4.8, 4.9, 12), { category: 'Slides' }),
  d(3, 'Intro to Computing Notes', 'DOCX', 'BSCS', '1st Year', 'Intro to Computing', 'Gabrielle Guevarra', r(4.2, 4.0, 4.4, 8), { category: 'Lecture notes' }),
  d(4, 'Automata - Finals Reviewer', 'PDF', 'BSCS', '3rd Year', 'Automata', 'Erin Acuña', r(4.1, 4.3, 4.0, 15), { snippets: [{ page: 7, text: 'A regular expression describes a regular language.' }] }),
  d(5, 'Data Structures: Trees', 'PDF', 'BSCS', '2nd Year', 'DSA', 'Mika Reyes', r(4.5, 4.4, 4.6, 10)),
  d(6, 'Networking Basics', 'PPTX', 'BSIT', '2nd Year', 'Networking', 'Jolo Santos', r(4.0, 3.9, 4.2, 6), { category: 'Slides' }),
  d(7, 'Anatomy Notes', 'DOCX', 'BSN', '1st Year', 'Anatomy', 'Ana Dizon', r(4.8, 4.7, 4.8, 21), { category: 'Lecture notes' }),
  d(8, 'Cost Accounting Summary', 'PDF', 'BSA', '3rd Year', 'Cost Accounting', 'Paolo Mendoza', r(4.3, 4.5, 4.2, 9), { verified: false }),
]
export const sampleReviews = [
  { id: 'r1', by: 'Jolo Santos', u: 5, a: 5, r: 5, text: 'Matched our midterm coverage well.' },
  { id: 'r2', by: 'Ana Dizon', u: 4, a: 3, r: 4, text: 'Page 4 has a wrong traversal order. Please double-check.' },
]
export const decks = [
  { id: 'd1', docId: 1, title: 'Automata - Midterm Reviewer', cards: [
    { q: 'What does DFA stand for?', a: 'Deterministic Finite Automaton' },
    { q: 'What does NFA stand for?', a: 'Nondeterministic Finite Automaton' },
    { q: 'What describes a regular language?', a: 'A regular expression' },
    { q: 'What memory does a pushdown automaton add?', a: 'A stack' } ] },
  { id: 'd2', docId: 5, title: 'Data Structures - Trees', cards: [] },
]
// Study Buddy answers only from these sample notes (the real one would query verified files).
export const notes = [
  { keys: ['difference', 'dfa', 'nfa'], page: 4, text: 'A DFA has exactly one next state for each input and no empty moves. An NFA can have several next states or empty moves, so it is easier to design but needs more work to run.' },
  { keys: ['convert', 'subset', 'construction'], page: 12, text: 'Subset construction converts an NFA into an equivalent DFA by treating each set of NFA states as a single DFA state.' },
  { keys: ['regular', 'expression', 'language'], page: 7, text: 'A regular expression describes a regular language, which a finite automaton can recognize.' },
]