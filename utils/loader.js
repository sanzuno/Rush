export const load = {
    fonts: () => {
        loadFont("Round", "./assets/Round9x13.ttf")
    },
    assets: () => {
        loadSprite("void", "./assets/void.png")
        loadSprite("void-1", "./assets/void1.png")
        loadSprite("void-2", "./assets/void2.png")
        loadSprite("logo", "./assets/logo.png")
        
    },
    sounds: () => {
        loadSound("confirm-ui", "./assets/confirm-ui.wav")
    }
}