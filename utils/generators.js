function* fibonacchi() {
  let x = 0;
  let y = 1;

  while (true) {
    yield y;
    [x, y] = [y, x + y];
  }
}

function* take(n, iterable) {
  const iterator = iterable[Symbol.iterator]();

  while (n-- > 0) {
    const result = iterator.next();

    if (result.done) {
      return;
    }

    yield result.value;
  }
}

function* parallel(...iterables) {
  let iterators = iterables.map((i) => i[Symbol.iterator]());

  let index = 0;

  while (iterators.length > 0) {
    if (index >= iterators.length) {
      index = 0;
    }

    const result = iterators[index].next();

    if (result.done) {
      iterators.splice(index, 1);
    } else {
      yield result.value;
      index++;
    }
  }
}

export { fibonacchi, take, parallel };
