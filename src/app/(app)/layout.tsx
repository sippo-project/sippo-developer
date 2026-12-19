import { WorkspaceShell } from '@/features/workspace';

export default function AppLayout({ children }: LayoutProps<'/'>) {
  return <WorkspaceShell>{children}</WorkspaceShell>;
}
