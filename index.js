// Claude Code 测试脚本

// 计算斐波那契数列的第 n 项
function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

// 示例调用
console.log("斐波那契数列示例:");
for (let i = 0; i <= 10; i++) {
  console.log(`fibonacci(${i}) = ${fibonacci(i)}`);
}

console.log("Hello, Claude Code!");
