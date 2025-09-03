module.exports = function check(str, bracketsConfig) {
  const openBrackets = new Map();
  const closeBrackets = new Map();
  const sameBrackets = new Set();

  bracketsConfig.forEach(([open, close]) => {
    if (open === close) {
      sameBrackets.add(open);
    } else {
      openBrackets.set(open, close);
      closeBrackets.set(close, open);
    }
  });

  const stack = [];
  let isValid = true;

  str.split('').forEach((char) => {
    if (!isValid) return;

    if (sameBrackets.has(char)) {
      if (stack.length && stack[stack.length - 1] === char) {
        stack.pop();
      } else {
        stack.push(char);
      }
    } else if (openBrackets.has(char)) {
      stack.push(char);
    } else if (closeBrackets.has(char)) {
      if (!stack.length || stack.pop() !== closeBrackets.get(char)) {
        isValid = false;
      }
    }
  });

  return isValid && stack.length === 0;
};
