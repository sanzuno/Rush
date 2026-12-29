import { load } from "./loader.js"

export function attachCamera(attachedObj, offsetX, fixedY) {
    onUpdate(() => {
        camPos(attachedObj.pos.x + offsetX, fixedY)
    })
}
