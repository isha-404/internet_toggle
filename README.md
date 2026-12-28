# 🌐 Internet Toggle Switch

A lightweight Chrome Extension that allows users to enable or disable internet access within the Chrome browser using a simple toggle switch.
PS: it does not disable the device's actual wi-fi or internet connection.

## ✨ Features

- **One-Click Toggle:** Turn internet access ON or OFF directly from the Chrome toolbar.
- **Live Status Indicator:** Displays the current network-blocking state (ONLINE or OFFLINE).
- **Dynamic Rule Management:** Uses Chrome's Declarative Net Request API to manage network-blocking rules.
- **Persistent State:** Maintains the blocking rule even after closing and reopening the popup.
- **Simple Interface:** Minimal and user-friendly popup design.

## 🛠️ Technologies Used

- **HTML5** – Structure of the extension popup.
- **CSS3** – Styling and visual appearance.
- **JavaScript** – Toggle functionality and event handling.
- **Chrome Extension Manifest V3** – Extension configuration.
- **Declarative Net Request API** – Controls browser requests through dynamic rules.

## 📂 Project Structure

```text
task_wifi/
│
├── manifest.json    # Extension configuration
├── popup.html       # Popup interface
├── popup.css        # Popup styling
└── popup.js         # Toggle functionality
```

## 🚀 Installation & Setup

Follow these steps to install the extension locally:

1. Download or clone this repository.
2. Open Google Chrome.
3. Navigate to `chrome://extensions/`.
4. Enable **Developer mode** using the toggle in the top-right corner.
5. Click **Load unpacked**.
6. Select the `task_wifi` project folder.
7. The Internet Toggle Switch extension will appear in your Chrome toolbar.

## ⚙️ How It Works

The extension uses Chrome's `declarativeNetRequest` API to control network requests.

1. When the popup opens, it checks the existing dynamic rules to determine the current state.
2. If no blocking rule exists, the interface displays **ONLINE**.
3. When the user clicks **Turn Internet Off**, the extension adds a dynamic rule that blocks matching network requests.
4. When the user clicks **Turn Internet On**, the extension removes the blocking rule.
5. The popup updates its status and button text accordingly.

## ⚠️ Limitations

- The extension controls network requests made through Chrome; IT DOES NOT DISABLE THE DEVICE'S ACTUAL WI-FI OR INTERNET CONNECTION.
- Other browsers and applications remain unaffected.
- Browser-internal pages and certain privileged requests may not be affected by extension rules.
- Existing network connections and browser behavior may not always change immediately.

<!-- ## 🔮 Future Improvements

- Add keyboard shortcuts for quickly toggling network access.
- Introduce scheduled internet blocking.
- Add customizable website-blocking options.
- Improve status feedback and error handling. -->

## 📌 Project Information

**Project Name:** Internet Toggle Switch

**Version:** 1.0

**Platform:** Google Chrome

**Extension Type:** Chrome Browser Extension (Manifest V3)

---

*Built to explore Chrome Extension development and browser-level network request management.*
