import { level1Layout, level1Mappings } from "./content/level1/level1Layout.js"
import { level1Config } from "./content/level1/config.js"
import { Player } from "./entities/player.js"
import kaboom from "./libs/kaboom.mjs"
import { attachCamera } from "./utils/camera.js"
import { Level } from "./utils/level.js"
import { uiManager } from "./utils/UIManager.js"
import { load } from "./utils/loader.js"

kaboom({
    width: 1280,
    height: 720,
    letterbox: true
})

load.fonts()
load.sounds()
load.assets()
const scenes = {

    menu: () => {
        uiManager.displayMainMenu()
    },
    1: () => {


        

        setGravity(1400)

        const level1 = new Level()
        level1.drawBackground("void")
        level1.drawBackground("void-1")
        level1.drawBackground("void-2")
        level1.drawMapLayout(level1Layout, level1Mappings)

        const player = new Player (
            level1Config.playerStartPosX,
            level1Config.playerStartPosY,
            level1Config.playerSpeed,
            level1Config.jumpForce,
            level1Config.nbLives,
            1,
            true
        )
        player.enablePassthrough()
        player.enableCoinPickUp()
        player.update()
        uiManager.addDarkBg()
        uiManager.displayCoinCount()
        player.updateCoinCount(uiManager.coinCountUI)
        
        uiManager.displayLivesCount()
        player.updateLives(uiManager.livesCountUI)

        attachCamera(player.gameObj, 0, 200)

        level1.drawWaves("clouds", "wave")
    },
    gameover: () => {
      uiManager.displayGameOverScreen()
    },
    end: () => {
     uiManager.displayEndGameScreen()
    },
}


for(const key in scenes ) {
    scene(key, scenes[key])
}


go("menu")
