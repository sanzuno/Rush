import { level1Layout, level1Mappings } from "./content/level1/level1Layout.js"
import { Player } from "./entities/player.js"
import kaboom from "./libs/kaboom.mjs"
import { Level } from "./utils/level.js"
import { load } from "./utils/loader.js"
import { uiManager } from "./utils/UIManager.js"

kaboom({
    width: 1280,
    height: 720,
    letterbox: true
})

load.assets()
load.fonts()
load.sounds()


const scenes = {
    menu: () => {
        uiManager.displayMainMenu()
    },
    contorls: () => {

    },
    1: () => {
        const level1 = new Level()
        level1.drawBackground("void")
        level1.drawBackground("void-1")
        level1.drawBackground("void-2")
        level1.drawMapLayout(level1Layout, level1Mappings)
        level1.drawWaves("clouds", "wave")
    },
    gameover: () => {

    },
    end: () => {

    }
}

for(const key in scenes ) {
    scene(key, scenes[key])
}


go("menu")