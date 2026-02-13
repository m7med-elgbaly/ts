

export function createStyles(overrides = {}) {

    const{
     padding,
     margin,
     borderRadius,
     backgroundColor,
    borderColor,
    borderStyle,
    borderWidth,
    boxShadow,
} = overrides;
  return {

    padding,
    margin,
    borderRadius,
    backgroundColor,
    borderColor,
    borderWidth,
    borderStyle,
    boxShadow,
  };
}