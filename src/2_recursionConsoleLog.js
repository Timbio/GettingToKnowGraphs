const obj = {
  bar: "bar",
  child: {
    grand: {
      greatgrand: {
        leaf: "Im a leave",
      },
    },
  },
};

function leafRecursion(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "object" && value !== null) {
      console.log(key);
      leafRecursion(value);
    } else {
      console.log("Leaf:", value);
    }
  }
}

leafRecursion(obj);
