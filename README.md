# 🔐 Password Guard

A browser-based password strength and security analyzer, built as an educational cybersecurity project.

## Features

- Live password score out of 100 while you type
- Five strength levels, from Very Weak to Very Strong, with a colour-coded progress bar
- Detects common passwords, predictable words, repeated characters, sequences and keyboard patterns
- Analysis list and feedback to help improve the password
- Generates 16-character passwords using `crypto.getRandomValues()`
- Copy button, show/hide toggle and Enter key support
- Celebration popup for scores of 90 and above

## Technologies

HTML, CSS and JavaScript (no libraries or backend).

## How to Run

1. Download or clone this repository.
2. Open `index.html` in a web browser.

## How Scoring Works

| Check | Points |
|---|---|
| Length: under 8 / 8–11 / 12–15 / 16+ | 5 / 20 / 35 / 40 |
| Lowercase, uppercase, number, special character | 15 each |
| Common password | −45 |
| Predictable word | −25 |
| Keyboard pattern | −15 |
| Repeated characters | −10 |
| Sequential characters | −10 |

Passwords that are shorter than 8 characters, common or predictable are capped at 45. The final score stays between 0 and 100.

## Privacy

The password is checked entirely in your browser. The app does not send or save it.

## Disclaimer

This project is for learning. A high score does not guarantee that a password is safe. Use a different password for every account.

## Author

Payal Ambekar
