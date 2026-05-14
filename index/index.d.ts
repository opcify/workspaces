export interface WorkspaceAgentIndexEntry {
  dir: string;
  name: string;
  role: string;
  description: string;
  model?: string;
  skillKeys: string[];
}
export interface WorkspaceIndexEntry {
  key: string;
  path: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  skills: string[];
  taskTemplates: string[];
  demoData: boolean;
  agents: WorkspaceAgentIndexEntry[];
}
export interface WorkspacesIndex {
  version: string;
  repo: string;
  workspaces: WorkspaceIndexEntry[];
}
declare const index: WorkspacesIndex;
export default index;
