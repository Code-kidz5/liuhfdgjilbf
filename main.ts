PlanetX_AILens.initModule()
PlanetX_AILens.switchfunc(PlanetX_AILens.FuncList.Face)
basic.forever(function () {
    PlanetX_AILens.cameraImage()
    if (PlanetX_AILens.checkFace()) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
