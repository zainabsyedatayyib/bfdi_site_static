# BFDI Quiz: Technical Guide

The quiz is a single-page, single-player browser game built with vanilla HTML,
CSS, and JavaScript. It has no server-side game logic and does not send scores
anywhere.

## Files and responsibilities

- [`../public/html/quiz.html`](../public/html/quiz.html) defines the start screen,
  active-game area, results screen, progress indicator, answer container, and
  accessibility labels. It loads the shared global styles, quiz styles, and
  `quiz.js`.
- [`../public/css/quiz.css`](../public/css/quiz.css) styles the quiz independently
  from the homepage. It controls the layouts, colors, responsive behavior,
  feedback states, and reduced-motion behavior.
- [`../public/js/quiz.js`](../public/js/quiz.js) contains the question bank,
  random selection, countdown, scoring, rendering, and screen transitions.

The quiz page is linked from the homepage's “Like, Super-Fun Stuff!” section.
The quiz does not read [`../api/characters.json`](../api/characters.json) at
runtime; the contestant questions were written by hand from it and may drift
from it, which is fine because they can be edited directly.

## Question data and randomization

`quiz.js` defines two constants that control the run:

- `QUESTION_COUNT` is 10.
- `QUESTION_TIME` is 20 seconds.

`QUESTIONS` is a single static bank of hand-written questions: show-history
trivia plus contestant questions. Each record contains a prompt, the exact
correct-answer string, and four answer strings. Contestant questions also set
`category: 'CONTESTANT DETAIL'`; records without a category default to
`SHOW DEEP CUT`.

`createQuestionSet()` shuffles the whole bank, takes the first
`QUESTION_COUNT` records, and shuffles the four answers for each question.
`shuffle()` implements the Fisher–Yates algorithm: it walks the
array from the last item toward the first and swaps each item with a randomly
selected item at or before its current position. It copies its input first, so
it does not mutate the `QUESTIONS` array.

To add or change a question, edit its entry in `QUESTIONS` directly. The `answer`
string must exactly match one of the `options` strings.

The question object used at runtime has this general shape:

```js
{
  category: 'SHOW DEEP CUT',
  question: 'A question prompt',
  answer: 'The exact correct choice',
  options: ['Choice A', 'Choice B', 'Choice C', 'Choice D']
}
```

A new shuffled set is created on page load and whenever the player starts or
restarts a run.

## Game lifecycle

The script waits for `DOMContentLoaded` before calling `initQuiz()`, ensuring
the HTML elements are available before JavaScript queries them by ID.

1. **Load:** `initQuiz()` builds the first question set. There is no async
   loading step.
2. **Start:** The start button's handler resets the score and question index,
   creates a new question set, and calls `renderQuestion()`.
3. **Render:** `renderQuestion()` hides the start and results screens, reveals
   the game, updates the counter and progress bar, resets the 20-second timer,
   and creates four answer buttons.
4. **Answer:** Clicking an answer calls `chooseAnswer()`. The timer also calls
   it with `null` when time reaches zero. The `answered` flag prevents a click
   and timeout (or repeated clicks) from scoring the same question more than
   once.
5. **Feedback:** `chooseAnswer()` stops the interval, disables all choices,
   highlights the right answer, marks a selected wrong answer if applicable,
   updates the score and progress, and reveals feedback and the next button.
6. **Advance:** The next button increments `currentIndex`. It renders another
   question or calls `showResults()` after the tenth one.
7. **Results/replay:** `showResults()` hides the game and displays the score,
   number correct, and a message based on the number correct. “Play again”
   starts a fresh run; it does not persist or compare scores between runs.

The next and replay buttons receive keyboard focus when their new screens are
shown. Feedback uses a live status region, the progress bar updates its
`aria-valuenow`, and the timer exposes the remaining seconds through an
accessible label.

## Scoring and timer

The timer is implemented with `window.setInterval()` and stores its interval
identifier in `timerId`. Each tick subtracts one from `secondsRemaining` and
updates the visible number and accessible label. The timer changes appearance
when five seconds or less remain.

Correct answers earn:

```text
1,000 + (seconds remaining × 25) points
```

For example, answering with 12 seconds left earns `1,300` points. A wrong
answer or timeout earns no points. The timer is cleared after an answer and
before a new question or result screen, preventing overlapping countdowns.

## DOM safety and visual behavior

Answer buttons are created with DOM methods. The choice label is inserted with
`textContent`, rather than parsed as HTML, and the correct answer is compared
as a string. This avoids treating data values as markup.

The three main views are toggled with the HTML `hidden` property. The stylesheet
includes `[hidden] { display: none !important; }` so display rules do not
accidentally reveal inactive views. The mobile breakpoint changes the answers
from two columns to one; reduced-motion preferences shorten or disable
transitions and animations.

## Comprehension questions

Try answering these before opening the answer key:

1. Why does the quiz no longer need to fetch `characters.json`?
2. How does a round choose its 10 questions from the bank?
3. What work does Fisher–Yates do here, and why is the source question bank not
   shuffled in place?
4. What prevents both a timeout and a late click from scoring the same
   question?
5. How many points does a correct answer earn with 8 seconds left?
6. What would happen if a contestant question's facts drift from
   `characters.json`?
7. How is a new round created when the player chooses “Play again”?
8. Name two accessibility features provided by the game.
9. Why is `textContent` used when displaying answer choices?
10. Is the score stored between page loads or sent to a server?

<details>
<summary>Answer key</summary>

1. All questions are hand-written in `QUESTIONS`, so no data has to be loaded
   or validated at runtime.
2. The whole bank is shuffled and the first `QUESTION_COUNT` records are used,
   so a round can contain any mix of show and contestant questions.
3. It randomizes question and answer order by swapping items in a copied array.
   Copying keeps `QUESTIONS` unchanged for later rounds.
4. The `answered` boolean is checked and set at the beginning of
   `chooseAnswer()`.
5. `1,000 + (8 × 25) = 1,200` points.
6. Nothing breaks; the question just keeps its old wording until someone edits
   it by hand.
7. The score and index are reset, a newly shuffled question set is built, and
   the first question is rendered.
8. Examples include an `aria-live` feedback region, an accessible progress bar,
   a timer label, and focus being moved to the next/replay button.
9. It displays the choice as text instead of interpreting it as HTML markup.
10. No. The score exists only in the page's JavaScript state for the current
    run.

</details>
