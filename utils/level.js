export class Level {

    drwaMapLayout(levelLayout, mappings) {
        const layerSettings = {
            tileWidth: 16,
            tileHeight: 12,
            tiles:mappings
        }

        this.map = []
            for (const layerLayout of levelLayou) {
                this.map.push(addLevel(layerLayout, layerSettings))
            }

            for (const layer of this.map) {
                layer.use(scale(4))
            }
    }

    drawBackground(bgSpriteName) {
        add([
            sprite(bgSpriteName),
            fixed(), 
            scale(4)
        ])
    }
}