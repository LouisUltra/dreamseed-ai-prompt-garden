const scenarioCopy = {
  product: "你是一名擅长 AI 产品 0 到 1 验证的产品架构师。",
  agent: "你是一名擅长设计可靠 Agent 工作流的 AI 工程顾问。",
  content: "你是一名擅长 AI 辅助创作流程的创意总监。",
  research: "你是一名擅长资料归纳、事实校验和结论提炼的研究助手。",
};

const form = document.querySelector("#promptForm");
const output = document.querySelector("#output");
const copyButton = document.querySelector("#copyPrompt");
const statusLabel = document.querySelector("#status");

function buildPrompt() {
  const scenario = document.querySelector("#scenario").value;
  const goal = document.querySelector("#goal").value.trim();
  const audience = document.querySelector("#audience").value.trim();
  const format = document.querySelector("#format").value;
  const tone = document.querySelector("#tone").value;

  return `${scenarioCopy[scenario]}

请围绕以下任务生成一份${format}：

任务目标：
${goal || "请先帮助我澄清任务目标，并提出可执行方向。"}

目标受众：
${audience || "需要先判断最合适的目标受众。"}

要求：
1. 使用${tone}的表达方式。
2. 先给出核心结论，再展开关键步骤。
3. 明确说明假设、风险和下一步行动。
4. 尽量让输出可以直接用于 AI 创作、Agent 搭建或产品原型验证。`;
}

function renderPrompt() {
  output.textContent = buildPrompt();
}

async function copyPrompt() {
  await navigator.clipboard.writeText(output.textContent);
  statusLabel.textContent = "已复制";
  window.setTimeout(() => {
    statusLabel.textContent = "实时生成";
  }, 1600);
}

form.addEventListener("input", renderPrompt);
copyButton.addEventListener("click", copyPrompt);
renderPrompt();
