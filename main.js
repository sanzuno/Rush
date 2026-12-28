import kaboom from "./libs/kaboom.mjs"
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