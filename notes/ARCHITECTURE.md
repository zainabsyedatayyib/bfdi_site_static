# Project Architecture

This project is a static, browser-side BFDI fan site. It uses vanilla HTML,
CSS, and JavaScript; there is no application server or custom backend in the
repository. A static web host serves the pages and files below.

## Component and data architecture

```mermaid
flowchart TD
    Visitor[Visitor]
    Host[Static web host]

    subgraph Browser[Browser]
        Home[index.html<br/>Homepage]
        Character[char-page.html<br/>Character profile]
        Missing[whoopsie.html<br/>Missing character]
        Roulette[roulette.html<br/>Firey's Roulette]
        ApiPage[api.html<br/>API documentation]

        HomeScript[scripts.js<br/>Homepage interactions]
        HomeFeatures[Menu, dropdown, dialog,<br/>fun fact, character hover]
        CharacterScript[char-page.js<br/>Character lookup and rendering]
        RouletteScript[roulette.js<br/>Game logic and scores]
        Styles[Shared and page-specific CSS]
        Images[imgs/ and local font files]
    end

    Data[characters.json<br/>Character records]
    GSAP[GSAP 3.12.5<br/>cdnjs CDN]
    External[External services and media<br/>FormSubmit, Tenor, image/CDN links]

    Visitor --> Host
    Host --> Home
    Host --> Character
    Host --> Missing
    Host --> Roulette
    Host --> ApiPage
    Host --> Data
    Host --> Styles
    Host --> Images

    Home --> HomeScript
    HomeScript --> HomeFeatures
    Home --> Styles
    Home --> Images
    Home -->|featured links and search form| Character
    Home -->|game link| Roulette
    Home -->|API link| ApiPage

    Character --> CharacterScript
    Character --> Styles
    Character --> Images
    CharacterScript -->|imports character records| Data
    CharacterScript -->|redirects when key is absent| Missing
    Missing --> ApiPage
    Missing --> Home

    Roulette --> RouletteScript
    Roulette --> Styles
    Roulette --> Images
    RouletteScript -->|animations| GSAP
    Roulette --> Home

    ApiPage -->|documents and links to| Data
    Home --> External
    Character --> External
    ApiPage --> Home
```

The API is a static JSON file at the site root, not a server-side endpoint.
Character profiles import it directly as a JavaScript module and use the
`char` query parameter as a key in `things2search`. Character image values can
refer to local assets or external URLs.

## User and runtime flow

```mermaid
flowchart TD
    Start([Visitor opens the site]) --> Homepage[Homepage]

    Homepage --> Browse[Choose a featured character]
    Homepage --> Search[Submit character name or key]
    Homepage --> Game[Open Firey's Roulette]
    Homepage --> Api[Open Character API information]

    Browse --> CharacterPage[char-page.html?char=...]
    Search --> CharacterPage
    CharacterPage --> LoadData[Load characters.json]
    LoadData --> Found{Does things2search contain the key?}
    Found -->|Yes| Render[Render name, role, description, image, allies, and enemies]
    Found -->|No| NotFound[whoopsie.html?char=...]
    Render --> Wiki[Optional: open character's Fandom wiki]
    NotFound --> Api
    NotFound --> Homepage

    Api --> ReadData[View or download api/characters.json]
    Api --> Homepage

    Game --> LoadGame[Load roulette page and roulette.js]
    LoadGame --> LoadGSAP[Load GSAP from cdnjs]
    LoadGSAP --> Throw[Throw Firey by button or Space key]
    Throw --> Outcome{Random outcome}
    Outcome -->|Perfect| Success[Increment perfect count]
    Outcome -->|Upside down| Poke[Increment poke count]
    Outcome -->|Falls| Fall[Increment falls count]
    Success --> Respawn[Animate Firey back to hand]
    Poke --> Respawn
    Fall --> Respawn
    Respawn --> Throw
    Game --> Homepage
```
