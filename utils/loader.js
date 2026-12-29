export const load = {
    fonts: () => {
        loadFont("Round", "./assets/Round9x13.ttf")
    },
    assets: () => {
        loadSprite("void", "./assets/void.png")
        loadSprite("void-1", "./assets/void1.png")
        loadSprite("void-2", "./assets/void2.png")
        loadSprite("logo", "./assets/logo.png")
        loadSprite("coin", "./assets/coin.png")
        loadSprite("bridge", "./assets/Bridge.png")
      loadSprite("brick-tileset", "./assets/Brick_Tileset.png", {
            sliceX: 3,
            sliceY: 4,
            anims: {
                tm: 1,
                tr: 2,
                ml: 3,
                mm: 4,
                mr: 5,
                bl: 6,
                bm: 7,
                br: 8
            }
        }),
        loadSprite("brick-oneway-tileset", "./assets/Brick_Oneway.png", {
            sliceX: 3,
            sliceY: 4,
            anims: {
                tl: 0,
                tm: 1,
                tr: 2,
                ml: 3,
                mm: 4,
                mr: 5,
                bl: 6,
                bm: 7,
                br: 8,
            },
        })
 loadSprite("clouds", "./assets/Clouds.png", {
            sliceX: 8,
            sliceY: 1,
            anims: {
                wave: {
                    from: 0,
                    to: 7,
                    speed: 16,
                    loop: true,
                }
            },
        })

        
    },
    sounds: () => {
        loadSound("confirm-ui", "./assets/confirm-ui.wav")
    }
}