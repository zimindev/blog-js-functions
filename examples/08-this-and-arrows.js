const timer = {
  seconds: 0,
  start() {
    setInterval(() => {
      this.seconds++; // the arrow took this from start()
    }, 1000);
  },
};
