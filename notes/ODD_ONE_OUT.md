# Odd One Out: how to fix the game

These notes describe an earlier version of [`odd1out.html`](../public/html/odd1out.html). Line numbers and some issues may have changed since they were written. The example is an alternative implementation, not the current game code.

## What the game should do

For the example below, one round has 10–50 pictures, exactly one odd picture, and three lives. A correct choice wins the round. The third wrong choice loses it. After either result, the player can start another round.

```text
                  page loads / Play again
                            |
                            v
                    start a new round
            reset lives, choose images and odd position
                            |
                            v
                    show the choices
                            |
                     wait for a click
                       /          \
                  odd choice     regular choice
                      |                |
                      v                v
                 show win         subtract one life
                 clear board          /       \
                      |        lives > 0     lives = 0
                      |             |             |
                      |        wait again      show loss
                      |                           |
                      +------------+--------------+
                                   v
                           offer Play again
```

The browser must get control back after the choices are drawn. A click happens later, so you start **one** round and let event handlers respond to the player; you do not keep a `while` loop running while waiting.

## Where the current JavaScript needs work

1. **The `while` at line 217:** it repeats synchronously while `lives` remains 1–3. Once the other errors are fixed, this would keep generating rounds without waiting for a click, potentially freezing the page. Put the round setup in a `startRound()` function instead.
2. **The random odd position at line 220:** `random_amount + 1` can produce `random_amount`, but the loop's last index is `random_amount - 1`. That means some boards have no odd image. Use `Math.floor(Math.random() * random_amount)`.
3. **The `for` at line 248:** `i == 0` compares rather than initializes, and `i` has not been declared. Use `for (let i = 0; i < random_amount; i++)`.
4. **Inside that `for` at lines 249–257:** `createElement` creates an image in memory, but it does not put it on the page. Append each image to `.allthechoices`.
5. **The event listeners at lines 259–260:** `getElementsByClassName()` returns a collection, not an individual element. It does not have `addEventListener`. Attach the appropriate listener to each newly created image inside the loop.
6. **The loss check in `tryagain()` at lines 273–277:** it checks for zero *before* taking the life away, so the third wrong click leaves the game at zero without ending it. Subtract first, update the display, and check afterward.
7. **`endthegame()` at lines 295–305:** `img` was declared inside the loop and is not available here; `classList` is not a function; and an HTML collection does not have `.remove()`. Clearing the board with `board.replaceChildren()` is simpler. Do not immediately overwrite the win/loss message or reset lives here: keep the result visible until a new round starts.
8. **Image URLs at lines 235–237:** the two Blocky URLs point to Fandom *file description pages*, not direct image files. Replace them with verified direct image URLs or local image paths. The two decorative images at lines 189–190 also point to file pages and should use direct image URLs. An `<img>` needs image data, not an HTML page.

## A complete suggested implementation

This is one possible implementation, not the only one. It does not change the grid and it keeps the image choices from the earlier version. The two Blocky file-page URLs are left visible so you can replace them yourself; the error handler reports a failed image instead of silently presenting an unplayable round.

### 1. Add a replay button

In the HTML, immediately **after** the closing `</div>` of `.allthechoices` (currently around line 207), add:

```html
<button id="playAgain" type="button" hidden>Play again</button>
```

`hidden` keeps the button out of view during a round. The script reveals it when the round ends.

### 2. Replace the contents of the existing `<script>`

Keep the `<script>` and `</script>` tags; replace everything between them with the following:

```js
const board = document.querySelector(".allthechoices");
const status = document.getElementById("gameStatus");
const livesCount = document.getElementById("livesCount");
const playAgain = document.getElementById("playAgain");

let lives = 3;
let roundActive = false;

function updateLives() {
    livesCount.textContent = lives > 0
        ? Array(lives).fill("●").join(" ")
        : "—";
}

function showStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state;
}

function endRound(message, state) {
    roundActive = false;
    board.replaceChildren();
    showStatus(message, state);
    playAgain.hidden = false;
}

function tryAgain() {
    if (!roundActive) return;

    lives -= 1;
    updateLives();

    if (lives === 0) {
        endRound("Round over.", "lost");
    } else {
        showStatus("Not that one. Try again!", "wrong");
    }
}

function youFoundIt() {
    if (!roundActive) return;
    endRound("You found it!", "success");
}

function startRound() {
    lives = 3;
    roundActive = true;
    board.replaceChildren();
    playAgain.hidden = true;
    updateLives();
    showStatus("Choose the odd one.", "ready");

    const randomAmount = Math.floor(Math.random() * 41) + 10;
    const whichImgNum = Math.floor(Math.random() * 5) + 1;
    const oddIndex = Math.floor(Math.random() * randomAmount);
    let mainImg;
    let oddImg;

    switch (whichImgNum) {
        case 1:
            mainImg = "https://static.wikia.nocookie.net/battlefordreamisland/images/1/14/Tpot_renders0018.png/revision/latest?cb=20250202025229";
            oddImg = "https://static.wikia.nocookie.net/battlefordreamisland/images/2/2d/Cake_IDFB.png/revision/latest?cb=20230113163221";
            break;
        case 2:
            mainImg = "https://static.wikia.nocookie.net/battlefordreamisland/images/8/86/HD_David.png/revision/latest?cb=20261025001454";
            oddImg = "https://static.wikia.nocookie.net/battlefordreamisland/images/d/d2/LewisDavidian.png/revision/latest?cb=20240331015346";
            break;
        case 3:
            mainImg = "../../imgs/fireyM.png";
            oddImg = "https://static.wikia.nocookie.net/battlefordreamisland/images/c/c3/BFDIA_Firey_Jr.png/revision/latest?cb=20200422083111";
            break;
        case 4:
            // Replace these file-page URLs with verified direct image URLs.
            mainImg = "https://battlefordreamisland.fandom.com/wiki/File:Blocky_1_Stand.svg";
            oddImg = "https://battlefordreamisland.fandom.com/wiki/File:Blocky_stand.png";
            break;
        case 5:
            mainImg = "https://static.wikia.nocookie.net/battlefordreamisland/images/1/13/LeafyVoting.png/revision/latest?cb=20250821204512";
            oddImg = "https://static.wikia.nocookie.net/battlefordreamisland/images/8/80/Tpot_renders0057.png/revision/latest?cb=20260902123239";
            break;
    }

    for (let i = 0; i < randomAmount; i++) {
        const img = document.createElement("img");
        const isOdd = i === oddIndex;

        img.classList.add(isOdd ? "choice_theodd1" : "choice_odd1outgame");
        img.alt = `Choice ${i + 1}`;
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.addEventListener("click", isOdd ? youFoundIt : tryAgain);
        img.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                img.click();
            }
        });
        img.addEventListener("error", () => {
            if (roundActive && img.isConnected) {
                endRound("An image could not load. Try another round.", "lost");
            }
        });
        img.src = isOdd ? oddImg : mainImg;
        board.appendChild(img);
    }
}

playAgain.addEventListener("click", startRound);
startRound();
```

### How the pieces fit together

- `startRound()` resets the display, picks one image pair, then creates the board. It runs once at page load and again only when the replay button is clicked.
- `Math.random()` produces a number from 0 up to, but not including, 1. Multiplying by 41 and flooring gives 0–40; adding 10 gives 10–50. Multiplying by `randomAmount` gives a valid index from 0 through `randomAmount - 1`.
- The `switch` selects one regular image and its odd counterpart. Exactly the image at `oddIndex` uses `oddImg`.
- Every image gets its own click handler **before** it is appended to the board. `tabIndex`, `role`, and the key handler also make choices operable with a keyboard. The generic accessible label avoids revealing which choice is odd.
- `tryAgain()` subtracts a life and updates the counter before deciding whether the player has lost. As written, every wrong activation costs a life, including selecting the same wrong image again.
- `endRound()` disables further round actions, clears the choices, displays the result, and reveals replay. It does not reset lives or overwrite the result. A new round resets both.
- `data-state` is already used by the page's CSS to color the status. `textContent` changes the words; `replaceChildren()` clears the board without looking up individual images.
- An image error ends the round with a visible message. `img.isConnected` prevents a late error from an old, removed image from ending a new round. External images can still fail due to availability or hosting restrictions; verified local assets are more reliable.

## Grid: responsive columns

The current `.allthechoices` grid automatically fits columns into the available width, up to six columns. Images remain at most 80px wide and rows are 140px tall. The 515px maximum grid width is `6 × 80 + 5 × 7`, including the gaps.

- More choices or fewer columns make the board taller, so page scrolling is expected. If the board is too tall, choose a smaller random range rather than shrinking the images.
- Add a visible keyboard focus style alongside the existing hover style:

  ```css
  .allthechoices img:focus-visible {
      outline: 3px solid #1a1a2e;
      outline-offset: 2px;
  }
  ```

  This complements the keyboard support in the suggested script.

## Check it yourself

1. Open the page and confirm that a board appears without freezing. Check several rounds: each should contain 10–50 images and exactly one odd image.
2. Choose a regular image three times. The lives display should count down to zero, the board should clear, and the loss message and replay button should remain visible. Replay should restore three lives.
3. Choose the odd image. The win message and replay button should remain visible; replay should create a fresh board.
4. Use Tab to focus a choice and Enter or Space to activate it. Check the focus indicator is visible.
5. Test a deliberately invalid image URL. The page should report the failed image and offer replay rather than letting a broken board continue.
6. Test the direct URLs for all five image pairs and both decorative images. In particular, fix the file-page URLs noted above before expecting those images to render.
7. Check a narrow window and a round with many choices. The number of columns should adapt, and the page should scroll rather than cut off choices.
