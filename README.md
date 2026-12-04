# Turing Machine (Ext JS)

A small browser-based Turing machine simulator built with **Ext JS 6**.
Enter two binary numbers, load the *binary addition* program and step the
machine's head along the tape.

> The UI is in Polish (*Taśma* = tape, *Następny krok* = next step, *Dodawanie* = addition).

## Features

- Tape view with the current head position highlighted
- Program table showing every rule of the loaded machine (state, instruction, next state)
- Binary addition program (`app/machines/Add.js`)
- Step-by-step head movement

## Run it

There is no build step. Ext JS is loaded from a CDN, so serve the `public_html`
folder with any static web server:

```bash
cd public_html
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## How to use

1. Type two binary numbers into **Liczba 1** and **Liczba 2**.
2. Click **Dodawanie** to load the addition program and write the input on the tape.
3. Click **Następny krok** to move the head one cell to the right.

## Program format

Each rule in a machine is `[state, instruction, next state]`, where the instruction is
`read write move`:

| Symbol      | Meaning                          |
|-------------|----------------------------------|
| `_`         | blank cell                       |
| `*`         | any symbol (read) / no change (write) / stay (move) |
| `l` / `r`   | move the head left / right       |
| `halt`      | stop the machine                 |

For example, `["4x", "0 x r", "0"]` means: in state `4x`, if the head reads `0`,
write `x`, move right and go to state `0`.

## Project structure

```
public_html/
├── index.html                      # loads Ext JS (CDN) and app.js
├── app.js                          # Ext.application entry point
└── app/
    ├── view/
    │   ├── Home.js                 # main layout: tape, program grid, menu
    │   └── Tape.js                 # tape component, one button per cell
    ├── controller/
    │   └── StepController.js       # moves the head along the tape
    └── machines/
        └── Add.js                  # binary addition program
```

## Status

This is a learning project. The program table and tape work, and the head can be
stepped across the tape. Executing the rules (reading and writing symbols, changing
state) and the subtraction, multiplication and division programs are not implemented yet.

## Built with

- [Ext JS 6.0.0](https://www.sencha.com/products/extjs/) (GPL v3 build, via [cdnjs](https://cdnjs.com/libraries/extjs)), Triton theme
