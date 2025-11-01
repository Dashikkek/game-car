function carMoveToTop(car, carInfo) {
  return () => {
    const newY = carInfo.coords.y - 5;

    if (newY < 0) {
      return;
    }

    carInfo.coords.y = newY;
    transform(car, carInfo.coords.x, newY);
    carInfo.move.top = requestAnimationFrame(carMoveToTop(car, carInfo));
  };
}

function carMoveToBottom(car, carInfo) {
  return () => {
    const newY = carInfo.coords.y + 5;

    if (newY > roadHeight - carInfo.height) {
      return;
    }
    carInfo.coords.y = newY;
    transform(car, carInfo.coords.x, newY);
    carInfo.move.bottom = requestAnimationFrame(carMoveToBottom(car, carInfo));
  };
}

function carMoveToLeft(car, carInfo) {
  return () => {
    const newX = carInfo.coords.x - 5;

    if (newX < -((roadWidth - carInfo.width) / 2)) {
      return;
    }
    carInfo.coords.x = newX;
    transform(car, newX, carInfo.coords.y);
    carInfo.move.left = requestAnimationFrame(carMoveToLeft(car, carInfo));
  };
}

function carMoveToRight(car, carInfo) {
  return () => {
    const newX = carInfo.coords.x + 5;

    if (newX > (roadWidth - carInfo.width) / 2) {
      return;
    }
    carInfo.coords.x = newX;
    transform(car, newX, carInfo.coords.y);
    carInfo.move.right = requestAnimationFrame(carMoveToRight(car, carInfo));
  };
}

function transform(car, x, y) {
  car.style.transform = `translate(${x}px, ${y}px)`;
}
