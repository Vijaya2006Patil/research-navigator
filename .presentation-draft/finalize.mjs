import path from "node:path";
import { pathToFileURL } from "node:url";

const skillDir="C:/Users/dell/.codex/plugins/cache/openai-primary-runtime/presentations/26.1209.12334/skills/presentations";
const workspaceDir=process.cwd();
const candidatePath=path.join(workspaceDir,".presentation-draft","candidate.pptx");
const finalPath=path.join(workspaceDir,"deliverables","Research_Navigator_Mini_Project_Styled.pptx");
process.env.RUNTIME_NODE_MODULES="C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1209-1414-0_26.1209.1414.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules";
process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES=process.env.RUNTIME_NODE_MODULES;
const {finalizePresentation}=await import(pathToFileURL(path.join(skillDir,"container_tools/artifact_tool_utils.mjs")).href);
const result=await finalizePresentation({
  workspaceDir,
  candidatePath,
  finalPath,
  pythonExecutable:"C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1209-1414-0_26.1209.1414.0_x64__3k8sg7r9htsxt/dependencies/python/python.exe",
  integrityValidatorPath:path.join(skillDir,"container_tools/inspect_presentation_package_integrity.py"),
  layoutValidatorPath:path.join(skillDir,"container_tools/inspect_presentation_layout_geometry.py"),
  expectedSlideSizeEmu:"9144000,5143500",
  sourcePresentationPath:path.join(workspaceDir,"deliverables","Research_Navigator_Mini_Project.pptx"),
  requestedSlideCount:13,

  requiredNativeTableOwnerSlides:[],
  requiredNativeChartOwnerSlides:[],
  layoutArgs:["--expected-slide-size-emu","9144000,5143500","--validate-bullet-geometry","--cover-role","preserve"],
  fontPolicy:{basis:"default"},
  verifyArtifactToolImport:true,

  receiptPath:path.join(workspaceDir,".presentation-draft","validation.json"),
});
console.log(JSON.stringify(result));
