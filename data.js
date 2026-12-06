const MISSIONS = [
  {
    "title": "01 · First Contact",
    "file": "welcome.corrupt",
    "method": "Caesar cipher",
    "hint": "Shift each letter 3 places BACKWARD.",
    "plain": [
      "FISH",
      "CAT"
    ],
    "restored": "welcome.txt",
    "story": "Hello, little agents. Our computer has lost its memories.\nTwo fragments make every file whole.\nPlease keep working together. — pawtocol",
    "encoding": "caesar"
  },
  {
    "title": "02 · Bits & Bytes",
    "file": "memory.corrupt",
    "method": "Binary ASCII",
    "hint": "Split into 8-bit groups. Use the ASCII table in Notes.txt.",
    "plain": [
      "PAW",
      "MEOW"
    ],
    "restored": "memory.txt",
    "story": "Memory restored: A kitten slept beside a humming computer.\nThe screen showed a single word: HOME.",
    "encoding": "binary"
  },
  {
    "title": "03 · Distant Signal",
    "file": "signal.corrupt",
    "method": "Morse code",
    "hint": "Dots and dashes represent letters. Spaces separate letters.",
    "plain": [
      "TUNA",
      "STAR"
    ],
    "restored": "signal.txt",
    "story": "Signal restored: The two agents were never meant to work alone.\nEach held a different half of the system key.",
    "encoding": "morse"
  },
  {
    "title": "04 · Mirror World",
    "file": "identity.corrupt",
    "method": "Atbash cipher",
    "hint": "Read the alphabet backwards: A↔Z, B↔Y, C↔X.",
    "plain": [
      "MILK",
      "YARN"
    ],
    "restored": "identity.txt",
    "story": "Identity restored: PAWTOCOL means Parallel Agent Workstation for Two-Operator Cipher Operations.\nIt was built to be repaired by two agents.",
    "encoding": "atbash"
  },
  {
    "title": "05 · Strange Alphabet",
    "file": "secret.corrupt",
    "method": "Substitution cipher",
    "hint": "Use the QWERTY alphabet mapping shown in Notes.txt.",
    "plain": [
      "COOKIE",
      "KITTEN"
    ],
    "restored": "secret.txt",
    "story": "Secret restored: The crash was a test of trust.\nThe final core needs both agents to confirm recovery.",
    "encoding": "substitution"
  },
  {
    "title": "06 · The Last File",
    "file": "system.corrupt",
    "method": "Double layer",
    "hint": "FIRST reverse the ciphertext, THEN shift letters backward by 3.",
    "plain": [
      "PURR",
      "TOGETHER"
    ],
    "restored": "system.txt",
    "story": "SYSTEM RESTORED.\nAll six files are safe, thanks to both agents.\nNo kitten left behind. ♡",
    "encoding": "mixed"
  }
];
const NOTES = [
  [
    "Start here",
    "Welcome to Notes.txt!\n\nTwo people play on ONE physical keyboard.\nEach player decodes a different fragment. Both must succeed.\n\nPLAYER 1: W A S D move; F chooses a key; G deletes; H submits.\nPLAYER 2: arrow keys move; Enter chooses a key; / deletes; Right Shift submits.\n\nA wrong submission counts as one mistake. After FOUR mistakes by either player, BOTH lose the mission. At three mistakes you have one last chance.\n\nOpen Files to start. Close or minimize the Notes window at any time."
  ],
  [
    "Caesar",
    "CAESAR CIPHER\n\nLetters are shifted around the alphabet.\nTo decode a +3 cipher, move each letter three places BACKWARD.\n\nExample: ILVK → FISH\nI → F, L → I, V → S, K → H\n\nThe alphabet wraps around: A shifted backward by 3 becomes X."
  ],
  [
    "Binary",
    "BINARY ASCII\n\nEach block of eight 0s and 1s represents a letter.\nConvert a binary block to a number, then find that number in the ASCII alphabet.\n\nExample: 01000001 → 65 → A\n01000010 → 66 → B\n01000011 → 67 → C\n\nA–Z correspond to decimal ASCII 65–90.\nIn Python, int(bits, 2) converts a binary block to decimal."
  ],
  [
    "Morse",
    "MORSE CODE\n\nA dot (.) and dash (-) sequence represents each letter.\nEach space in the mission separates letters.\n\nA: .-     \nB: -...   \nC: -.-.   \nD: -..    \nE: .      \nF: ..-.   \nG: --.    \nH: ....   \nI: ..     \nJ: .---   \nK: -.-    \nL: .-..   \nM: --     \nN: -.     \nO: ---    \nP: .--.   \nQ: --.-   \nR: .-.    \nS: ...    \nT: -      \nU: ..-    \nV: ...-   \nW: .--    \nX: -..-   \nY: -.--   \nZ: --..   "
  ],
  [
    "Atbash",
    "ATBASH CIPHER\n\nReplace each letter with its mirror in the reversed alphabet.\nA↔Z, B↔Y, C↔X, D↔W, etc.\n\nExample: XZG → CAT\n\nPlain:  ABCDEFGHIJKLMNOPQRSTUVWXYZ\nCipher: ZYXWVUTSRQPONMLKJIHGFEDCBA"
  ],
  [
    "Substitution",
    "SUBSTITUTION CIPHER\n\nEach regular alphabet letter maps to a different letter.\nUse this fixed table to decode Mission 05.\n\nPlain : ABCDEFGHIJKLMNOPQRSTUVWXYZ\nCipher: QWERTYUIOPASDFGHJKLZXCVBNM\n\nTo decode, find the encrypted letter in the CIPHER row, then read the matching letter from the PLAIN row.\n\nExample: EQZ → CAT"
  ],
  [
    "Double layer",
    "DOUBLE-LAYER ENCRYPTION\n\nMission 06 uses TWO steps.\n1. Reverse the entire encrypted text.\n2. Shift each resulting letter BACKWARD by 3.\n\nExample: WDF → FDW → CAT\n\nThe word must be reversed BEFORE decoding."
  ],
  [
    "Tips",
    "DECODING TIPS\n\n• Slow down before submitting.\n• Notes.txt can be reopened during missions.\n• Talk with your teammate; a shared victory needs both answers.\n• You can make up to three mistakes without failing. A fourth mistake ends the mission.\n• On-screen keys include letters, a delete key (⌫), and submit (✓).\n• Restarting a failed mission resets its mistakes.\n• Successfully restored files are collected in Archive."
  ]
];
