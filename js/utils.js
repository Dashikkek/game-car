function createElementInfo(element) {
    return {
        coords: getCoords(element),
        width: element.clientWidth,
        height: element.clientHeight,
        visible: true,
        ignoreAppearance: false,
    }
}

function getCoords(element) {
    const matrix = window.getComputedStyle(element).transform;
    const array = matrix.split(',');
    const y = array[array.length - 1];
    const x = array[array.length - 2];
    const numericY = parseFloat(y);
    const numericX = parseFloat(x);

    return { x: numericX, y: numericY }
}

function hasCollision(elem1Info, elem2Info) {
    const carYTop = elem1Info.coords.y;
    const carYBottom = elem1Info.coords.y + elem1Info.height;

    const carXLeft = elem1Info.coords.x - (elem1Info.width / 2);
    const carXRight = elem1Info.coords.x + (elem1Info.width / 2);
    
    const coinYTop = elem2Info.coords.y;
    const coinYBottom = elem2Info.coords.y + elem2Info.height;

    const coinXLeft = elem2Info.coords.x - (elem2Info.width / 2);
    const coinXRight = elem2Info.coords.x + (elem2Info.width / 2); 

    if (carYTop > coinYBottom || carYBottom < coinYTop) {
        return false;
    }

    if (carXLeft > coinXRight || carXRight < coinXLeft) {
        return false;
    }

    return true;
}