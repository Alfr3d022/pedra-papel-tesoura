let Valor = 0
input.onGesture(Gesture.Shake, function () {
    Valor = randint(1, 3)
    if (Valor == 1) {
        basic.showIcon(IconNames.Scissors)
    } else if (Valor == 2) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.SmallSquare)
    }
})
