🎵 Spotify Clone

A fully functional Spotify-inspired music player built using HTML, CSS, and JavaScript.
This project replicates core music player features including playback control, progress tracking, volume management, modal UI, and dynamic song switching.

✨ Features

> ▶️ Play / Pause functionality

> ⏩ Forward and backward (±5 seconds)

>🔄 Dynamic song switching

>📊 Real-time progress bar sync

>🎚 Click-to-seek progress control

>🔊 Volume slider (0–100%)

>🔇 Mute / Unmute toggle

>🎬 Animated playing GIF indicator

>🪟 Modal music player UI

>🌫 Background blur overlay

>🔁 Auto-reset when song ends

>❌ Close modal on overlay click

>🛠 Tech Stack

>HTML5

>CSS3 (Flexbox, transitions, blur effects)

>JavaScript (ES6)

>Font Awesome (icons)

📁 Project Structure
```
├── css/
│   ├── base.css
│   ├── components.css
│   ├── layout.css
│   └── variable.css
│
├── images/
├── songs/
│
├── app.js
├── index.html
└── README.md
```

⚙️ How It Works

>A single global Audio object is used.

>Song changes update audio.src instead of creating new audio instances.

>timeupdate event keeps the progress bar synchronized.

>loadedmetadata sets the correct song duration.

>ended event resets the UI when playback completes.

>Overlay prevents interaction with background content.

🚀 Installation & Usage

>Clone the repository:
```
git clone https://github.com/2004M-chitranshu791113/spotify-clone.git
```


>Open the project folder.

>Open index.html in your browser.

>No build tools or dependencies required.

📚 Key Learning Outcomes

>DOM manipulation

>Event handling

>HTML5 Audio API usage

>Dynamic UI updates

>State management

>Modal and overlay implementation

>Preventing multiple audio instances

>Handling media events properly

🔮 Future Improvements

>Playlist queue system

>Shuffle and repeat modes

>Total song duration display

>Fully responsive mobile layout

>Local storage support

>Search functionality

>Backend integration

📜 License

This project is for educational purposes only.
Not affiliated with Spotify.

🖼️ Project Preview

<img src="images/Screenshot-1.png" width="600">
<img src="images/Screenshot-2.png" width="600">
<img src="images/Screenshot-3.png" width="600">
