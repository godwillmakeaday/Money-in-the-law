# Termux Quick Start

```bash
pkg update
pkg install nodejs-lts git unzip
termux-setup-storage
cd ~/storage/downloads
unzip Money_in_the_Law_Website.zip
cd money-in-the-law-website
npm install
cp .env.example .env.local
npm run dev -- --hostname 0.0.0.0
```

Open `http://127.0.0.1:3000` in Chrome. Keep the Termux session running while you view the website.
