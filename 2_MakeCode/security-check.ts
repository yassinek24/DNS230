input.onLoudSound(function () {
    if (input.switchRight()) {
        MusiqueEnCours = true
        control.runInParallel(function () {
            Musique()
            MusiqueEnCours = false
        })
        while (MusiqueEnCours) {
            Animation()
        }
        light.clear()
    }
})
input.buttonA.onEvent(ButtonEvent.Click, function () {
    MusiqueEnCours = true
    Musique()
    MusiqueEnCours = false
})
function Animation () {
    light.showRing(
    `red red red red red red red red red red`
    )
    pause(200)
    light.showRing(
    `blue blue blue blue blue blue blue blue blue blue`
    )
    pause(200)
}
function Musique () {
    for (let i = 0; i < 4; i++) {
        if (MusiqueEnCours) {
            music.playMelody("C5 C5 F F C5 C5 F F ", 220)
        }
    }
}
input.buttonB.onEvent(ButtonEvent.Click, function () {
    MusiqueEnCours = true
    for (let i = 0; i < 8; i++) {
        if (MusiqueEnCours) {
            Animation()
        }
    }
    MusiqueEnCours = false
    light.clear()
})
input.onSwitchMoved(SwitchDirection.Left, function () {
    MusiqueEnCours = false
    music.stopAllSounds()
    light.clear()
})
let MusiqueEnCours = false
light.setAll(0x00ff00)
music.jumpUp.playUntilDone()
