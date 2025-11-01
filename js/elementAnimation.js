function elementAnimation(speed, elem, elemInfo, elemInitialYCoord) {
    let newYCoord = elemInfo.coords.y + speed;
    let newXCoord = elemInfo.coords.x;

    if (newYCoord > window.innerHeight) {
        newYCoord = elemInitialYCoord;

        const direction = parseInt(Math.random() * 2);
        const maxXCoord = (roadWidth / 2 + 1 - elemInfo.width / 2)
        const randomXCoord = parseInt(Math.random() * maxXCoord);

        if (direction === 0) {
            newXCoord = -randomXCoord;
        }
        else if (direction === 1) {
            newXCoord = randomXCoord;
        }
        
        if (!elemInfo.ignoreAppearance) {
            elem.style.display = 'initial';
            elemInfo.visible = true;
        }

        newXCoord = direction === 0 ? -randomXCoord : randomXCoord;
    }

    elemInfo.coords.y = newYCoord;
    elemInfo.coords.x = newXCoord;
    elem.style.transform = `translate(${newXCoord}px, ${newYCoord}px)`;
}