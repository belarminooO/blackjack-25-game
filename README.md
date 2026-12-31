<a id="readme-top"></a>

<!-- PROJECT HEADER -->
<div align="center">
  <h3 align="center">Blackjack 25</h3>

  <p align="center">
    A Blackjack game with a target of 25 points, in object-oriented JavaScript
    <br />
    <a href="#about-the-project"><strong>Explore the Documentation »</strong></a>
    <br />
    <br />
    <a href="https://github.com/belarminooO/blackjack-25-game/issues">Report Bug</a>
    ·
    <a href="https://github.com/belarminooO/blackjack-25-game/issues">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#features--key-highlights">Features & Key Highlights</a></li>
      </ul>
    </li>
    <li><a href="#architecture">Architecture</a></li>
    <li>
      <a href="#how-it-works">How It Works</a>
      <ul>
        <li><a href="#life-of-a-round">Life of a Round</a></li>
      </ul>
    </li>
    <li><a href="#lessons-learned">Lessons Learned</a></li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation--running-locally">Installation & Running Locally</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

---

<!-- ABOUT THE PROJECT -->
## About The Project

**Blackjack 25** is a browser version of the classic card game with a twist: the target is 25 points instead of 21. The player asks for cards or stops, the dealer answers, and the closest hand to 25 wins. A higher target means longer hands and more risk in each decision.

The project was developed from scratch in **2024** for the *Multimedia Content Production (Produção de Conteúdos Multimédia)* course at **[ISEL (Instituto Superior de Engenharia de Lisboa)](https://www.isel.pt/)**. The main goal was to separate the rules of a game from its interface, using classes and DOM events without a framework.

A `Blackjack` class knows the deck, the hands, the points and the state of the game, but it does not know that a page exists. Another file listens to the buttons and draws the cards. Thanks to this division, the rules have automated tests that run without a browser.

<div align="center">
  <a href="preview/blackjack.mp4"><img src="preview/blackjack.webp" alt="Blackjack 25: some rounds" width="800"></a>
  <br>
  <a href="preview/blackjack.mp4">Click here to watch/download the video demo »</a>
</div>

### Built With

* ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
* ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
* ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
* ![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
* ![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

### Features & Key Highlights

**Target of 25 Points:** the usual Blackjack rules, with a higher limit. The dealer stops asking for cards at 21.

<div align="center">
  <img src="preview/playing.png" alt="Round in progress" width="800">
  <br>
  <em>Round in progress</em>
</div>

**Complete Results:** the game identifies wins, losses, draws and hands above the limit.

<div align="center">
  <table>
    <tr>
      <td align="center"><img src="preview/result-1.png" alt="End of a round" width="390"><br><em>End of a round</em></td>
      <td align="center"><img src="preview/result-2.png" alt="End of another round" width="390"><br><em>End of another round</em></td>
    </tr>
  </table>
</div>

**Smart Aces:** an ace is worth 11 or 1, according to the hand.

**Full Deck:** 52 cards are shuffled in each game, and no card can appear twice.

**Saved Scoreboard:** the results stay in the browser between visits.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- ARCHITECTURE -->
## Architecture

```mermaid
flowchart LR
    U[Player] --> M[blackjack_manager.js]
    M --> O[blackjack_object.js]
    O --> M
    M --> D[Cards on the page]
    M <--> L[(localStorage)]
```

| File | Responsibility |
| --- | --- |
| `js/blackjack_object.js` | Deck, hands, points and result of the game |
| `js/blackjack_manager.js` | Buttons, cards on the page and scoreboard |
| `tests` | Rules of the game |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- HOW IT WORKS -->
## How It Works

### Life of a Round

```mermaid
stateDiagram-v2
    [*] --> PlayerTurn: first cards
    PlayerTurn --> PlayerTurn: new card
    PlayerTurn --> Lost: more than 25 points
    PlayerTurn --> DealerTurn: stand
    DealerTurn --> DealerTurn: new card
    DealerTurn --> Result: dealer stops
    Lost --> [*]
    Result --> [*]: closest hand to 25 wins
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- LESSONS LEARNED -->
## Lessons Learned

* **State before interface:** with the rules in a class, they can be tested without a browser.
* **Clear states:** the game always knows who won, who lost and whether it has ended.
* **Shuffle well:** cards are taken from random positions until the deck ends, so every order is possible.
* **Aces need a loop:** a hand can have several aces, and each one may have to change from 11 to 1.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

* A modern browser
* Python 3, to serve the files
* Node.js 22 or later, only for the tests

### Installation & Running Locally

1. Clone the repository
   ```bash
   git clone https://github.com/belarminooO/blackjack-25-game.git
   cd blackjack-25-game
   ```
2. Start a local server
   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1
   ```
3. Open `http://localhost:8000` in the browser.
4. Run the tests (optional)
   ```bash
   npm test
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- USAGE -->
## Usage

Start a game, ask for cards or stand, and try to get closer to 25 than the dealer.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- CONTACT -->
## Contact

Belarmino Sacate

<img src="https://skillicons.dev/icons?i=linkedin" width="20" alt="LinkedIn"/> [LinkedIn Profile](https://www.linkedin.com/in/belarmino-sacate-1b830037b/)

<img src="https://skillicons.dev/icons?i=gmail" width="20" alt="Email"/> [belarmino.s.bs@gmail.com](mailto:belarmino.s.bs@gmail.com)

Project Link: [https://github.com/belarminooO/blackjack-25-game](https://github.com/belarminooO/blackjack-25-game)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [ISEL (Instituto Superior de Engenharia de Lisboa)](https://www.isel.pt/)
* [Bootstrap](https://getbootstrap.com/)
* [MDN Web Docs](https://developer.mozilla.org/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>
