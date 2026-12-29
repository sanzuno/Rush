export const load = {
    fonts: () => {
        loadFont("Round", "./assets/Round9x13.ttf")
    },
    assets: () => {
        loadSprite("void", "./assets/void.png")
        loadSprite("void-1", "./assets/void1.png")
        loadSprite("void-2", "./assets/void2.png")
        loadSprite("logo", "./assets/logo.png")
        loadSprite("coin", "./assets/Coin.png")
        loadSprite("bridge", "./assets/Bridge.png")
        loadSprite("coin-icon", "./assets/Coins_Ui.png")
        loadSprite("star-icon", "./assets/Stars_Ui.png")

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
        loadSprite("player", "./assets/Player.png", {
        sliceX: 4,
        sliceY: 6,
        anims: {
            idle: {
            from: 0,
            to: 3,
            loop: true,
            },
            run: {
            from: 4,
            to: 7,
            loop: true,
            },
            "jump-up": 8,
            "jump-down": 9,
        },
        })

        
    },
    sounds: () => {
        loadSound("confirm-ui", "./assets/confirm-ui.wav")
        loadSound("jump", "./assets/jump.wav")
        loadSound("hit", "./assets/hit.wav")
        loadSound("coin", "./assets/coin.wav")
    }
}