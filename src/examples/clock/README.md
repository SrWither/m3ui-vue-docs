# Clock example

A clock app, Chime, built only with [m3ui-vue](https://m3ui.dev) components: the classic showcase of
Material 3 Expressive, with shapes that morph, big display type and springy controls. Phone first, with a
navigation rail on wide screens. Live at [m3ui.dev/examples/clock](https://m3ui.dev/examples/clock).

## Structure

```
clock/
├── ClockExample.vue         MScaffold (short navigation bar, FAB per tab, snackbars) or a rail on wide screens,
│                            the header, the new-alarm time picker, the add-city sheet, the ringing screen;
│                            loads Roboto Flex for the big numbers
├── useClock.ts              shared state: the time (one frame loop), alarms (saved), timer, stopwatch, ringing
├── chime.ts                 the ringing sound, played with the Web Audio API
├── time.ts                  times in other time zones with Intl
├── snackbar.ts              the scaffold's snackbar, provided to the views
├── data.ts                  cities, the first alarms, timer presets
├── components/
│   ├── AnalogClock.vue      a Pixel-style dial on an MShape: rounded hands, an orbiting seconds dot
│   └── RingingScreen.vue    full screen while ringing: a shape morphing to the beat, Snooze / +1:00 and Stop
└── views/
    ├── ClockView.vue        the dial, the time in display type, next alarm, the world clock cards
    ├── AlarmsView.vue       alarm cards: MTimePickerModal, MSwitch, repeat days (connected MButtonGroup),
    │                        label, vibrate, Preview, Delete with Undo (useUndo through the scaffold's snackbar)
    ├── TimerView.vue        MScrollField wheels and presets; the wavy MCircleProgressBar, play/pause MToggleButton
    └── StopwatchView.vue    a turning MShape that morphs into a circle when paused, laps
```

## How it works

- **One clock for everything.** `useClock` runs a single `requestAnimationFrame` loop while the app is open: it
  updates `now` (the dials' seconds sweep and the stopwatch's hundredths read it), checks the alarms once a
  minute and ends the timer. The timer and stopwatch store times, not counters (`endsAt`, `startedAt`), so they
  stay right on another tab, in the background or after a slow frame.
- **Snackbars and Undo.** The views reach `MScaffold`'s `showSnackbar()` through `provide`. Deleting an alarm
  goes through `useUndo` with its `notify` option pointed at the scaffold, so the FAB moves up out of the way
  and Undo puts the alarm back. Turning an alarm on says when it will ring, as Android's clock does.
- **Expressive pieces.** The dial and the world clock's small dials are `MShape`s (a sun by day, a circle by
  night). The stopwatch's shape turns while running and springs into a circle on pause. The ringing screen
  steps through six shapes to the chime's beat. Play/pause is an `MToggleButton`, which changes shape when
  pressed and when checked.
- **The sound** is a short rising arpeggio of bell-like tones (a sine plus a quiet octave, struck and left to
  decay) repeated until you stop it. Try it with Preview on an alarm, or a 1-minute timer.
