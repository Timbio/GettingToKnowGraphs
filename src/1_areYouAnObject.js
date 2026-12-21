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

const childRef = obj.child;
// It is is an Object and it is not empty
if (typeof childRef === "object" && childRef !== null) {
  console.log("Im an Object and Im not empty");
} else {
  console.log("Im not and Object and not Null ");
}
